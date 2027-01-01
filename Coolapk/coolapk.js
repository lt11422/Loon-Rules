// 酷安去广告：清理信息流/详情/评论里的赞助卡与推广位
const url = $request.url;
let body = $response.body;
if (!body) { $done({}); }
else {
  try {
    let obj = JSON.parse(body);
    const list = Array.isArray(obj.data) ? obj.data : null;
    if (url.includes('/feed/detail')) {
      const d = obj.data || {};
      for (const k of ['hotReplyRows', 'topReplyRows']) {
        if (Array.isArray(d[k])) d[k] = d[k].filter(i => i && i.id);
      }
      for (const k of ['detailSponsorCard', 'include_goods', 'include_goods_ids']) {
        if (d[k]) d[k] = [];
      }
    } else if (url.includes('/feed/replyList')) {
      if (list) obj.data = list.filter(i => i && i.id);
    } else if (url.includes('/main/dataList')) {
      if (list) obj.data = list.filter(i => i && i.entityTemplate !== 'sponsorCard' && i.title !== '精选配件');
    } else if (url.includes('/main/indexV8')) {
      const dropIds = [8639, 29349, 33006, 32557];
      if (list) obj.data = list.filter(i => i && i.entityTemplate !== 'sponsorCard' && i.entityTemplate !== 'iconLinkGridCard' && !dropIds.includes(i.entityId)
        && !(i.title || '').includes('值得买') && !(i.title || '').includes('红包'));
    } else if (url.includes('/main/init')) {
      // 944 热门搜索 / 945 开屏广告 / 6390 首页 Tab
      const dropIds = [944, 945, 6390];
      if (list) {
        obj.data = list.filter(i => i && !dropIds.includes(i.entityId)).map(i => {
          if (i.entityId === 20131 && Array.isArray(i.entities)) {
            i.entities = i.entities.filter(e => e && e.title !== '酷品');
          }
          return i;
        });
      }
    } else if (url.includes('/page/dataList')) {
      if (list) obj.data = list.filter(i => i && i.title !== '酷安热搜'
        && i.entityTemplate !== 'imageScaleCard' && i.entityTemplate !== 'sponsorCard');
    }
    body = JSON.stringify(obj);
  } catch (e) {}
  $done({ body });
}
