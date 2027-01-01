// 汽水音乐去广告：清理会员引导/活动/信息流广告位
const url = $request.url;
let body = $response.body;
if (!body) { $done({}); }
else {
  try {
    let obj = JSON.parse(body);
    if (url.includes('/luna/ads/dsp/retrieve') && Array.isArray(obj.ad_launch_list)) {
      obj.ad_launch_list = obj.ad_launch_list.filter(a => {
        const c = (a && a.creative_info) || {};
        return !(c.creative_type === 1 && Array.isArray(c.image_list) && c.image_list.length);
      });
    }
    else if (url.includes('/luna/card')) delete obj.preview_guide;
    else if (url.includes('/luna/me')) delete obj.reward_ad_banner;
    else if (url.includes('/luna/search-block')) delete obj.search_chart_block;
    else if (url.includes('/luna/activities')) delete obj.activity_map;
    else if (url.includes('/luna/feed/song-tab') && Array.isArray(obj.items)) {
      obj.items = obj.items.filter(i => i && i.type !== 'slot');
    }
    body = JSON.stringify(obj);
  } catch (e) {}
  $done({ body });
}
