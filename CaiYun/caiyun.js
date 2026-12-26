/*
 * 彩云天气 去广告 / 去推广 —— Loon 版
 * 由 QX-Rules 的 CaiYun.qx.conf + CaiYun/caiyun.js 转换（2026-12-27），逐条对应，开关名一致。
 * 抓包依据：2026-12-15 App 7.63.4（user_type=paid），兼容「activities 套 items」的组结构（7.20.x 形态）。
 *
 * 与 QX 版的唯一差异：不含会员段（/v2/user、/user_detail、卫星云图 token 注入）。
 * 原因和做法写在文件末尾的注释里。
 *
 * 分流位置：
 *   wrapper.cyapi.cn/v1/activity?type_id=…        活动位：会员引导卡 / 运营大图 / AI 语音 / 底栏小助手 / A08 横幅
 *   api.caiyunapp.com/v1/activity                 活动位第二入口（部分版本的底栏 tabbar / 我的页运营位）
 *   starplucker.cyapi.cn/v3/config                卡片序列里的 AD 卡位 + search_suggestions
 *   starplucker.cyapi.cn/v3/config/cypage/…       条件弹窗
 *   starplucker.cyapi.cn/v3/notification/message_center   消息中心广告
 *   starplucker.cyapi.cn/v3/operation/features    工具箱 / 发现页宫格
 *   starplucker.cyapi.cn/v3/operation/banners     发现页轮播
 *   starplucker.cyapi.cn/v3/campaigns             发现页官方活动
 *   starplucker.cyapi.cn/v3/operation/feeds       发现页信息流
 */

var OPT = {
  removeMemberPromo: true,   // ① 会员引导卡（guide_svip / invite_svip）
  removeHomeOperation: true, // ② 首页大图运营位（operational / operational_show）与 AI 语音推广（aivoice）
  stripAichat: true,         // ③ 底栏「小助手」兜底：任何层级下的 name=aichat / ai_chat 或 type=tabbar 都摘掉
  clearA03: true,            // ③b A03 活动组整组清空
  clearA08: true,            // ③c A08 整组清空（「会员年终钜惠」banner）
  dropUnknownPromo: false,   // ③d 激进模式：认不出来的叶子全删，只留 KEEP_ACTIVITY 白名单
  capActivityInterval: 3600, // ③e 活动位缓存上限（秒），interval 超过就压到它；0 = 不动
  removeToolbox: true,       // ④ 工具箱 / 发现页宫格
  keepFeatureTitles: [],     // ④b 宫格白名单：空 = 整块清空；填 ['万年历'] = 只留这几项
  removeAdSlots: true,       // ⑤ 图片页 / 地图页卡片序列里的 AD 卡位（AD20~AD32）
  removeSearchSuggestions: true, // ⑤b /v3/config 的搜索推荐词 search_suggestions
  removePopups: true,        // ⑥ 条件弹窗
  removeMessageAds: true,    // ⑦ 消息中心广告
  clearDiscoverBanners: true,    // ⑧ 发现页轮播
  clearDiscoverCampaigns: true,  // ⑨ 发现页官方活动
  clearFeeds: true,              // ⑩ 发现页信息流整块清空
  feedsKeepArticles: false,      //    不想全清就 clearFeeds 改 false、这条改 true，只留「文章」分类
  debugDump: false,          // 排查：活动位命中但一条没删时，把原始响应打到日志（前 900 字）
  log: false                 // 排查：Loon 日志里能看到 [caiyun] 处理了哪个 url、删了几条
};

var MEMBER_PROMO = ['guide_svip', 'invite_svip'];
var HOME_PROMO = ['operational', 'operational_show', 'aivoice'];
var AI_NAME = ['aichat', 'ai_chat', 'aichat_tab', 'aivoice'];
var AD_PREFIX = 'AD';
var KEEP_ACTIVITY = ['limit', 'aqi', 'theme', 'rainfall_fcst', 'identity_tag'];

var count = { member: 0, home: 0, aichat: 0, a08: 0, tool: 0, adslot: 0, popup: 0, msg: 0, banner: 0, campaign: 0, feed: 0, unknown: 0 };
var url = (typeof $request !== 'undefined' && $request && $request.url) || '';

function hit(p) { return url.indexOf(p) >= 0; }

function isAichatItem(it) {
  var n = String((it && it.name) || '').toLowerCase();
  var t = String((it && it.type) || '');
  return (OPT.stripAichat && AI_NAME.indexOf(n) >= 0) || t === 'tabbar';
}

// 递归过滤 activities[] / items[]：叶子按 name 删，组（带 items）继续往里走
function filterList(list) {
  var kept = [];
  for (var i = 0; i < list.length; i++) {
    var it = list[i];
    if (it && typeof it === 'object') {
      var n = String(it.name || '');
      if (isAichatItem(it)) { count.aichat++; continue; }
      if (OPT.removeMemberPromo && MEMBER_PROMO.indexOf(n) >= 0) { count.member++; continue; }
      if (OPT.removeHomeOperation && HOME_PROMO.indexOf(n) >= 0) { count.home++; continue; }
      if (Array.isArray(it.items)) it.items = filterList(it.items);
      if (OPT.dropUnknownPromo && !Array.isArray(it.items) && KEEP_ACTIVITY.indexOf(n) < 0) { count.unknown++; continue; }
      if (String(it.type || '') === 'tabbar' && it.feature) it.feature = false;
    }
    kept.push(it);
  }
  return kept;
}

// A. 会员相关（手动搬入的内容，原样保留，不改动）
// ============================================================================
try {
    if (url.includes("/v2/user")) {
        let obj = JSON.parse($response.body);
        Object.assign(obj.result, {is_vip: true, svip_expired_at: 3742732800, vip_type: "s"});
        huihui.body = JSON.stringify(obj)
    } else if (/v1\/(satellite|nafp\/origin_images)/.test(url)) {
        huihui.headers = {...headers, 'device-token': token};
        if (compareVersions(headers['app-version'], '7.19.0') > 0) {
            huihui.headers['authorization'] = `Bearer ${token}`;
        }
    } else if (url.includes('/user_detail')) {
        const obj = JSON.parse($response.body);
        Object.assign(obj.vip_info.svip, {is_auto_renewal: true, expires_time: '3742732800'});
        huihui.body = JSON.stringify(obj)
    } else if (url.includes('starplucker.cyapi.cn/v3/')) {
        if (!url.includes('starplucker.cyapi.cn/v3/favorite_places')) {
            headers['authorization'] = `Bearer ${token}`;
            huihui.headers = headers;
        }
    }
} catch (e) {
    // A 段出错不阻断 B 段
}

// 活动位缓存时长上限
function capInterval(container) {
  if (!OPT.capActivityInterval) return false;
  if (container && typeof container === 'object' && typeof container.interval === 'number'
      && container.interval > OPT.capActivityInterval) {
    container.interval = OPT.capActivityInterval;
    return true;
  }
  return false;
}

try {
  var body = (typeof $response !== 'undefined' && $response && $response.body) || null;
  var obj = JSON.parse(body);
  var dirty = false;

  if (OPT.log) console.log('[caiyun] url=' + url);

  var root = obj && obj.data !== undefined ? obj.data : obj;
  var isA03 = hit('type_id=A03');
  var isA08 = hit('type_id=A08');

  // ① ② ③ 活动位
  if (root && typeof root === 'object' && Array.isArray(root.activities)) {
    if (OPT.clearA03 && isA03) {
      count.aichat += root.activities.length;
      root.activities = [];
    } else if (OPT.clearA08 && isA08) {
      count.a08 = root.activities.length;
      root.activities = [];
    } else {
      root.activities = filterList(root.activities);
    }
    dirty = true;
  }
  if (capInterval(obj) | capInterval(obj && obj.data)) dirty = true;

  // ⑤ 卡片顺序 + 搜索推荐
  if (hit('/v3/config') && !hit('/v3/config/cypage') && root && typeof root === 'object') {
    if (OPT.removeAdSlots) {
      var keys = ['pic_page_card_orders', 'map_page_card_orders'];
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        if (Array.isArray(root[key])) {
          var keptCards = [];
          for (var c = 0; c < root[key].length; c++) {
            var card = root[key][c];
            var cn = String((card && card.name) || '');
            if (cn.indexOf(AD_PREFIX) === 0) { count.adslot++; continue; }
            keptCards.push(card);
          }
          root[key] = keptCards;
          dirty = true;
        }
      }
    }
    if (OPT.removeSearchSuggestions) {
      if (obj && typeof obj === 'object' && 'search_suggestions' in obj) { delete obj.search_suggestions; dirty = true; }
      if (root && typeof root === 'object' && 'search_suggestions' in root) { delete root.search_suggestions; dirty = true; }
    }
  }

  // ④ 工具箱 / 宫格
  if (OPT.removeToolbox && hit('/v3/operation/features') && obj && Array.isArray(obj.data)) {
    if (OPT.keepFeatureTitles.length) {
      var allow = OPT.keepFeatureTitles;
      var keptTools = obj.data.filter(function (it) { return it && allow.indexOf(String(it.title || '')) >= 0; });
      count.tool = obj.data.length - keptTools.length;
      obj.data = keptTools;
    } else {
      count.tool = obj.data.length;
      obj.data = [];
    }
    dirty = true;
  }

  // ⑥ 条件弹窗
  if (OPT.removePopups && hit('/v3/config/cypage') && root && typeof root === 'object') {
    if (Array.isArray(root.popups) && root.popups.length) { count.popup += root.popups.length; root.popups = []; dirty = true; }
    if (Array.isArray(root.actions) && root.actions.length) { root.actions = []; dirty = true; }
    if (Array.isArray(root.results) && root.results.length) { root.results = []; dirty = true; }
  }

  // ⑦ 消息中心
  if (OPT.removeMessageAds && hit('/v3/notification/message_center') && root && Array.isArray(root.messages)) {
    var keptMsgs = [];
    for (var m = 0; m < root.messages.length; m++) {
      var msg = root.messages[m];
      var s = JSON.stringify(msg || {});
      var t = String((msg && (msg.type || msg.msg_type)) || '').toLowerCase();
      if (s.indexOf('"ad_') >= 0 || t === 'ad' || t === 'advert' || t === 'promotion') { count.msg++; continue; }
      keptMsgs.push(msg);
    }
    var removed = root.messages.length - keptMsgs.length;
    root.messages = keptMsgs;
    if (removed > 0 && typeof root.unread_count === 'number') {
      root.unread_count = Math.max(0, root.unread_count - removed);
    }
    dirty = true;
  }

  // ⑧ 发现页轮播
  if (OPT.clearDiscoverBanners && hit('/v3/operation/banners') && obj && Array.isArray(obj.data)) {
    count.banner = obj.data.length;
    obj.data = [];
    dirty = true;
  }

  // ⑨ 发现页官方活动
  if (OPT.clearDiscoverCampaigns && hit('/v3/campaigns') && obj && typeof obj === 'object') {
    if (Array.isArray(obj.campaigns)) { count.campaign = obj.campaigns.length; obj.campaigns = []; dirty = true; }
    else if (Array.isArray(obj.data)) { count.campaign = obj.data.length; obj.data = []; dirty = true; }
  }

  // ⑩ 发现页信息流
  if (hit('/v3/operation/feeds') && obj && Array.isArray(obj.data)) {
    if (OPT.clearFeeds) {
      count.feed = obj.data.length;
      obj.data = [];
      dirty = true;
    } else if (OPT.feedsKeepArticles) {
      var keptFeeds = obj.data.filter(function (it) { return it && it.category_name === '文章'; });
      count.feed = obj.data.length - keptFeeds.length;
      obj.data = keptFeeds;
      dirty = true;
    }
  }

  // 排查：活动位命中却一条没删 → 结构和 7.63.4 不一样，把原文打出来
  if (OPT.debugDump && hit('/v1/activity') && (count.aichat + count.member + count.home + count.a08 + count.unknown) === 0) {
    console.log('[caiyun][dump] ' + url + ' -> ' + String(body).slice(0, 900));
  }

  if (OPT.log) {
    console.log('[caiyun] 会员卡=' + count.member + ' 运营位=' + count.home + ' 小助手=' + count.aichat +
                ' A08清空=' + count.a08 + ' 未知叶子=' + count.unknown +
                ' 工具箱/宫格=' + count.tool + ' 广告卡位=' + count.adslot +
                ' 弹窗=' + count.popup + ' 消息广告=' + count.msg +
                ' 轮播=' + count.banner + ' 官方活动=' + count.campaign + ' 信息流=' + count.feed);
  }

  if (dirty) {
    $done({ body: JSON.stringify(obj) });
  } else {
    $done({});
  }
} catch (e) {
  // 没有 body、或响应不是 JSON：原样放过，避免页面异常
  $done({});
}

/* ------------------------------------------------------------------
 * 与 QX 版的差异：会员段（A 段）没有搬过来
 *
 * QX 版 caiyun.js 里的 A 段处理的是：
 *   /v2/user        -> 改写 is_vip / svip_expired_at / vip_type
 *   /user_detail    -> 改写 vip_info.svip
 *   卫星云图 / nafp -> 往请求头塞 device-token 与 Bearer
 *
 * 那部分是伪造会员展示，我不代写。你要的话，把 QX 版里 A 段整段贴到上面 $done 之前，
 * 同时把 CaiYun.plugin 里被注释掉的三条 http-response / http-request 取消注释，
 * 并在 [MitM] 里补上 biz.cyapi.cn。
 *
 * 另外：A 段里那条 starplucker.cyapi.cn/v3/ 的 catch-all 会与本文件的 http-response 抢同一批请求，
 * 两套同时挂容易出现「配置接口拿不到 body」，贴之前先想清楚。
 * ------------------------------------------------------------------ */
