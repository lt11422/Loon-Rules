// 一淘去广告：删首页推广块/红包/横幅/CPC 广告商品/底栏 AI 入口
(function(){
  try{
    const obj=JSON.parse($response.body);
    const d=obj&&obj.data;
    if(d){
      // 底栏 AI 入口
      if(d.page&&d.page.pageTheme) delete d.page.pageTheme.aiNavEntry;
      const data=d.data;
      if(data){
        const clean=list=>Array.isArray(list)?list.filter(it=>{
          const f=it.fields||{};
          if(f.promotionEntryList) return false;      // 推广块
          if(f.redPacket) return false;               // 红包块
          const t=(f.utData&&f.utData.etaoCardType)||'';
          if(t.indexOf('cpc')>-1) return false;       // CPC 广告商品
          return true;
        }):list;
        data.bodyList=clean(data.bodyList);
        data.headerList=clean(data.headerList);
        data.footerList=clean(data.footerList);
      }
    }
    $done({body:JSON.stringify(obj)});
  }catch(e){ $done({}); }
})();
