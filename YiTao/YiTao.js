// 一淘去广告：删推广/红包/CPC/活动横幅/攻略/功能图标行/底栏AI
(function(){
  try{
    const obj=JSON.parse($response.body);
    const d=obj&&obj.data;
    if(d){
      if(d.page&&d.page.pageTheme) delete d.page.pageTheme.aiNavEntry;
      const scrub=o=>{if(!o||typeof o!=='object')return;for(const k in o){if(k==='aiNavEntry')delete o[k];else scrub(o[k]);}};scrub(obj);
      const data=d.data;
      if(d.container&&d.container.main&&/guess_fav/.test(d.container.main.name||'')&&data) data.bodyList=[];
      const scrubCard=o=>{if(!o||typeof o!=='object')return;for(const k in o){if(k==='cardList'&&Array.isArray(o[k]))o[k]=[];else scrubCard(o[k]);}};scrubCard(obj);
      if(data){
        const clean=list=>Array.isArray(list)?list.filter(it=>{
          const f=it.fields||{};
          if(f.promotionEntryList||f.redPacket||f.myRedPacketDO||f.cartSameItem) return false;
          const t=(f.utData&&f.utData.etaoCardType)||'';
          if(t.indexOf('cpc')>-1) return false;
          if(f.assets) return false; // 活动横幅
          if(Array.isArray(f.data)&&f.data[0]&&f.data[0].img&&f.data[0].url) return false; // 我的页横幅
          if(Array.isArray(f.data)&&f.data[0]&&/返利/.test(f.data[0].title||'')) return false; // 安心攻略
          if(f.data&&Array.isArray(f.data.items)&&f.data.items[0]&&f.data.items[0].enkey==='etao_order') return false; // 图标行
          if(f.walletBalance!==undefined){f.walletBalance='';delete f.mindImg;}
          return true;
        }):list;
        data.bodyList=clean(data.bodyList);
        data.headerList=data.headerList; // 保留顶部搜索区
        data.footerList=clean(data.footerList);
      }
    }
    $done({body:JSON.stringify(obj)});
  }catch(e){ $done({}); }
})();
