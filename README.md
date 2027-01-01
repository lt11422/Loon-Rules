# Loon-Rules

我自用的 Loon 去广告插件。

## 插件

- **拼多多**：`PDDPure.plugin`，去开屏/弹窗，精简首页/商品页/个人中心，底栏全部入口保留（只清大促换皮/动图/红点角标）。基于 Hey-sayiwanna/Surge-Modules 修改。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/PDDPure.plugin

- **京东**：`JDPure.plugin`，去开屏/弹窗，首页顶栏/金刚区/楼层全部保留，购物车/消息/逛页精简。基于 Hey-sayiwanna/Surge-Modules 修改。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/JDPure.plugin

- **淘宝完整版**：`Taobao.plugin`，首页金刚区默认保留，其他去广告照常。基于 xingjiu29/Taobao。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Taobao.plugin

- **京东比价**：`JDPrice.plugin`，详情页历史价格，需先打开慢慢买获取 ck。基于 wf021325/qx。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/JDPrice.plugin

- **什么值得买**：`SMZDM.plugin`，去信息流广告/首页红包/好价促销/我的页推广/开屏悬浮/AI头像，兴趣金刚区保留前5个。由 QX-Rules 版转换。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/SMZDM.plugin

- **彩云天气**：`CaiYun.plugin`，去会员引导卡/首页运营大图/AI语音/底栏「小助手」/「会员年终钜惠」横幅、图片页与地图页 AD 卡位、会员过期弹窗、消息中心广告、发现页轮播与官方活动与信息流、工具箱宫格、搜索推荐词。由 QX-Rules 版转换（不含会员段）。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/CaiYun.plugin

- **一淘**：`YiTao.plugin`，删首页推广块/红包块/底栏 AI 入口/我的页推广，搜索栏保留。基于抓包自写。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/YiTao.plugin

- **中国联通**：`Unicom.plugin`，去广告净化 + 每日多账号自动签到，App 内「我的 → 我的订单旁 → 净化设置」改开关。由 Surge 模块转换。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Unicom.plugin

- **12306**：`12306.plugin`，去开屏广告 + 埋点上报拦截。首页推广模块在加密接口里，删不掉。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/12306.plugin

- **酷安**：`Coolapk.plugin`，去开屏、首页信息流赞助卡/值得买/红包卡、详情/评论推广、发现页酷品入口。首次启用建议清缓存或重装酷安。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Coolapk.plugin

- **汽水音乐**：`QiShuiMusic.plugin`，去开屏（广告配置摘开屏位 + DSP 素材清空）与信息流视频广告，拦会员推广弹窗（upsell），清理我的页横幅/播放页会员引导/活动位/热搜榜；保留「看视频领时长」激励视频链路与免费听时长/音质数据。首次启用建议卸载重装。
  一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/QiShuiMusic.plugin

## 更新日志

### 2027-01-02
- 汽水音乐去广告 v2.0：与圈 X 版同步（QiShuiMusic/qishui.js 共用同一份）—— 修视频开屏漏放（creative_type=2）、补 ads/retrieve 兜底、新增 ads/config 摘开屏位（激励视频保留）、commerce_info 改为只清会员文案不整包拦（保住免费听时长/音质/金币）、feed 广告 slot 过滤扩到全部 feed 接口、media_ads 与 upsell 改 reject-dict。

### 2027-01-01
- 新增汽水音乐去广告插件（QiShuiMusic.plugin + QiShuiMusic/qishui.js，抓包依据）；首次启用建议卸载重装。
- 淘宝：新增隐藏顶栏「新年焕新」开关（默认开启）。
- 新增酷安去广告插件（Coolapk.plugin + Coolapk/coolapk.js）：去开屏、首页赞助卡/值得买/红包卡、详情/评论推广、发现页酷品入口；首次启用建议清缓存或重装酷安。

### 2026-12-31
- 什么值得买：删首页推荐流新广告卡（model_type=ads / cell_type=23008，一文一图模式），此前只删 adx_template 空壳广告位导致漏删；同日首页推荐流原创文章/笔记全删（cell_type=22001），只留好价商品卡；搜索结果文章/值友说/视频同删（cell_type 38010/38011/38012）；好价详情页活动横幅（签到礼包，other_modul 的 activity_banner）同删。

### 2026-12-29
- 什么值得买：删首页年终活动横幅（yixing_banner + theme 换皮），兴趣频道行全删。

### 2026-12-28
- 中国联通插件上线，净化 + 自动签到，由 Surge 模块转换。
- 12306 插件上线，去开屏广告 + 埋点拦截，开屏脚本自写。
- 拼多多百亿补贴活动卡放行（widget 接口不再清空）。

### 2026-12-27
- 彩云天气插件上线，由圈 X 版转换，去广告全部搬过来；会员段未含（见脚本末尾注释）。

### 2026-12-26
- 淘宝插件新增隐藏顶栏「超级立减」「省钱周」开关，默认开启。

### 2026-12-25
- 新建仓库，拼多多插件底栏全部入口保留版上线。
- 京东插件上线，首页保留版。
- 什么值得买插件上线，由圈 X 版转换。
