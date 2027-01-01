/*
 * 汽水音乐去广告脚本（Quantumult X / Loon 通用）  v2.0  2027-01-02
 * 抓包依据：汽水音乐 15.2.0（com.soda.music），iOS 27.3.1，2027-01-01 HAR 513 条
 * 配套：QX-Rules/QiShuiMusic.qx.conf、Loon-Rules/QiShuiMusic.plugin
 *
 * 处理的接口（全部在 beta-luna.douyin.com / api.qishui.com，需要 MITM）：
 *   1. api.qishui.com/luna/ads/config              广告位配置：摘掉开屏（ad_type=1），保留激励视频（ad_type=2）
 *   2. beta-luna.douyin.com/luna/ads/dsp/retrieve   开屏 DSP 广告：ad_launch_list 清空（图 creative_type=1 / 视频=2 都清）
 *   3. beta-luna.douyin.com/luna/ads/retrieve       开屏备用位 slot 100：ad_launch 清空
 *   4. beta-luna.douyin.com/luna/feed/*             feed items[] 里的广告 slot（type=slot / slot_wrapper.slot.type=feed_ads，rit 73007）
 *   5. beta-luna.douyin.com/luna/commerce/v2/commerce_info  只摘会员推销文案（「会员3元开通」/退订挽留弹窗）
 *   6. beta-luna.douyin.com/luna/card               播放页 preview_guide（「试听60秒，开会员听全曲」等）
 *   7. beta-luna.douyin.com/luna/me                 reward_ad_banner（「看视频免费听歌30分钟」）
 *   8. beta-luna.douyin.com/luna/search-block       search_chart_block（搜索页热搜榜）
 *   9. beta-luna.douyin.com/luna/activities         activity_map（搜索活动 banner / 搜索提示 / 搜索彩蛋 / 弹窗 / feed 运营组件）
 *
 * 不碰（重要）：
 *   · ads/config 的 ad_type=2（激励视频）、reward_config、feed_ads_config —— 「看视频领时长」要用
 *   · commerce_info 的 play_entitlements（免费听时长 expire_at / reward_tasks_finished）、benefit_base（音质档位）、treasure（金币入口）
 *   · membership.is_membership / membership_type 等真实会员状态
 *   · media_ads 由 conf 里 reject-dict 处理，不走本脚本
 */
const OPT = {
    splashConfig: true,    // ads/config：摘开屏位（ad_type=1）+ 清空 splash_config 广告源，保留激励视频
    dspRetrieve: true,     // ads/dsp/retrieve + ads/retrieve：开屏素材清空
    feedSlot: true,        // feed 接口 items[] 里的广告 slot
    commercePromo: true,   // commerce_info：只清会员推销文案与挽留弹窗
    cardGuide: true,       // card：preview_guide
    meBanner: true,        // me：reward_ad_banner
    searchTrend: true,     // search-block：热搜榜
    activities: true,      // activities：activity_map
    log: false             // 排障改 true，QX/Loon 日志里看 [qishui]
};

(function () {
    const url = ($request && $request.url) || '';
    const raw = $response && $response.body;
    const log = function () {
        if (OPT.log) console.log.apply(console, ['[qishui]'].concat(Array.prototype.slice.call(arguments)));
    };
    if (!raw) { $done({}); return; }
    let obj;
    try { obj = JSON.parse(raw); } catch (e) { $done({}); return; }
    if (!obj || typeof obj !== 'object') { $done({}); return; }
    let changed = false;

    if (OPT.splashConfig && url.indexOf('/luna/ads/config') !== -1) {
        // ad_unit_configs：ad_type 1=开屏（穿山甲 890793247 / 广点通 200 / 内部 100）、ad_type 2=激励视频（广点通 73009 / 穿山甲 953854361）
        if (Array.isArray(obj.ad_unit_configs)) {
            const before = obj.ad_unit_configs.length;
            obj.ad_unit_configs = obj.ad_unit_configs.filter(function (u) {
                const scene = (u && u.ad_supported_scene) || {};
                return scene.ad_type !== 1;
            });
            if (obj.ad_unit_configs.length !== before) {
                changed = true;
                log('ads/config ad_unit_configs', before, '->', obj.ad_unit_configs.length);
            }
        }
        // splash_config.adn_groups：2 组开屏广告源（adn_group_0 / adn_group_brand_dsp）；dsp_config.dsp_list：26 个 DSP 通道
        const sc = obj.splash_config;
        if (sc && typeof sc === 'object') {
            if (Array.isArray(sc.adn_groups) && sc.adn_groups.length) {
                sc.adn_groups = [];
                changed = true;
            }
            if (sc.dsp_config && Array.isArray(sc.dsp_config.dsp_list) && sc.dsp_config.dsp_list.length) {
                sc.dsp_config.dsp_list = [];
                changed = true;
            }
        }
    }
    else if (OPT.dspRetrieve && url.indexOf('/luna/ads/dsp/retrieve') !== -1) {
        // 开屏 DSP：ad_launch_list[0].creative_info.creative_type 1=图（pgdt.ugdtimg.com）/ 2=视频（adsmind.ugdtimg.com）
        // 旧脚本只过滤了图，视频开屏漏放；这里整表清空
        if (Array.isArray(obj.ad_launch_list) && obj.ad_launch_list.length) {
            log('dsp/retrieve ad_launch_list', obj.ad_launch_list.length, '-> 0');
            obj.ad_launch_list = [];
            changed = true;
        }
    }
    else if (OPT.dspRetrieve && url.indexOf('/luna/ads/retrieve') !== -1) {
        // 开屏备用位 slot 100（抓包 2 次都返回空，这里兜底）
        if (Array.isArray(obj.ad_launch) && obj.ad_launch.length) {
            obj.ad_launch = [];
            changed = true;
        }
    }
    else if (OPT.feedSlot && url.indexOf('/luna/feed/') !== -1) {
        // feed/song-tab items[]：{"type":"slot","entity":{"slot_wrapper":{"slot":{"id":"...","type":"feed_ads","rit_id":"73007"}}}}
        if (Array.isArray(obj.items)) {
            const before = obj.items.length;
            obj.items = obj.items.filter(function (it) {
                if (!it || typeof it !== 'object') return true;
                if (it.type === 'slot') return false;
                const s = it.entity && it.entity.slot_wrapper && it.entity.slot_wrapper.slot;
                if (s && (s.type === 'feed_ads' || s.rit_id)) return false;
                return true;
            });
            if (obj.items.length !== before) {
                log('feed slot', before, '->', obj.items.length);
                changed = true;
            }
        }
    }
    else if (OPT.commercePromo && url.indexOf('/luna/commerce/v2/commerce_info') !== -1) {
        // 只摘推销文案：整包 reject 会丢 play_entitlements（免费听时长）/ benefit_base（音质档位）/ treasure（金币入口）
        const m = obj.membership;
        if (m && typeof m === 'object') {
            if (m.vip_label_suffix) { m.vip_label_suffix = ''; changed = true; }                    // 「会员3元开通」
            if (m.modifier_vip_label_suffix) { m.modifier_vip_label_suffix = ''; changed = true; }  // 「3元开通」
        }
        const ex = obj.extra;
        if (ex && ex.vip_center_quit_retention_popup) { ex.vip_center_quit_retention_popup = null; changed = true; }  // 退订挽留弹窗「3元开会员」
        if (obj.offers && obj.offers.vip_center_quit_retention_popup) { obj.offers.vip_center_quit_retention_popup = null; changed = true; }
    }
    else if (OPT.cardGuide && url.indexOf('/luna/card') !== -1) {
        // preview_guide：「试听60秒，开会员听全曲」「本次免费听，开会员听整月」；服务端无引导时本来就是 null
        if (obj.preview_guide) { obj.preview_guide = null; changed = true; }
    }
    else if (OPT.meBanner && /\/luna\/me(\?|$)/.test(url)) {
        // reward_ad_banner：「看视频免费听歌30分钟 / 看满2个视频享1天会员畅听」
        if (obj.reward_ad_banner) { delete obj.reward_ad_banner; changed = true; }
    }
    else if (OPT.searchTrend && url.indexOf('/luna/search-block') !== -1) {
        // search_chart_block：热门搜索 / 热歌榜 / 新歌榜 / 音乐人歌曲榜
        if (obj.search_chart_block) { delete obj.search_chart_block; changed = true; }
    }
    else if (OPT.activities && url.indexOf('/luna/activities') !== -1) {
        // activity_map：search_banner / search_hint / search_code / popup / commercial_activity_banner / feed_widget
        if (obj.activity_map) { delete obj.activity_map; changed = true; }
    }

    if (!changed) { $done({}); return; }
    $done({ body: JSON.stringify(obj) });
})();
