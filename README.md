# Loon-Rules

自用的 Loon 去广告插件与脚本。全部 `.plugin` 放在仓库根目录，脚本放各自的 App 文件夹。

---

## 一、总表

| App | 插件文件（根目录） | 脚本 | 备注 |
|---|---|---|---|
| 拼多多 | `PDDPure.plugin` | `PDD/PDDPure.v15.js` | 底栏入口保留，只清大促换皮/动图/红点角标 |
| 京东（本仓版） | `JDPure.plugin` | `JD/JDPure.v23.js` | 首页顶栏/金刚区/楼层全部保留 |
| 京东（QX 同源版） | `JDPure-qx.plugin` | QX-Rules 仓 `JD/JDPure.homekeep.js` | 与圈 X 版同一套净化逻辑 |
| 淘宝 | `Taobao.plugin` | `Taobao/Taobao.js` + `TaobaoBadge.js` | 首页金刚区默认保留 |
| 京东比价 | `JDPrice.plugin` | `JDPrice/jd_price.js` | 需先在慢慢买 App 获取 ck |
| 什么值得买 | `SMZDM.plugin` | `SMZDM/smzdm-feed-ad-clean.js` | 兴趣金刚区保留前 5 个 |
| 彩云天气 | `CaiYun.plugin` | `CaiYun/caiyun.js` | 由圈 X 版转换，不含会员段 |
| 一淘 | `YiTao.plugin` | `YiTao/YiTao.js` | 抓包自写 |
| 中国联通 | `Unicom.plugin` | `Unicom/unicom-ad-clean.js` / `unicom-icons.js` / `unicom_sign.js` | 净化 + 每日自动签到 |
| 12306 | `12306.plugin` | `12306/12306.js` | 开屏 + 埋点拦截 |
| 酷安 | `Coolapk.plugin` | `Coolapk/coolapk.js` | 自写版 |
| 汽水音乐 | `QiShuiMusic.plugin` | `QiShuiMusic/qishui.js` | 与圈 X 版共用同一份脚本 |
| 京喜 | `JingXi.plugin` | 无（纯规则） | 京喜/京粉联盟引流位 + 埋点 |
| 吉象优选 | `JiXiang.plugin` | 无（纯规则） | 悬浮广告/广告列表/开屏接口 |

---

## 二、各插件说明

### 拼多多
`PDDPure.plugin`，去开屏/弹窗，精简首页/商品页/个人中心，底栏全部入口保留（只清大促换皮/动图/红点角标）。基于 Hey-sayiwanna/Surge-Modules 修改。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/PDDPure.plugin

### 京东
`JDPure.plugin`，去开屏/弹窗，首页顶栏/金刚区/楼层全部保留，购物车/消息/逛页精简。基于 Hey-sayiwanna/Surge-Modules 修改。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/JDPure.plugin

`JDPure-qx.plugin` 是与圈 X 版同源的移植版，脚本走 QX-Rules 仓的 `JDPure.homekeep.js`，二选一使用。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/JDPure-qx.plugin

### 淘宝
`Taobao.plugin`，首页金刚区默认保留，其他去广告照常。基于 xingjiu29/Taobao。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Taobao.plugin

### 京东比价
`JDPrice.plugin`，详情页历史价格，需先打开慢慢买获取 ck。基于 wf021325/qx。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/JDPrice.plugin

### 什么值得买
`SMZDM.plugin`，去信息流广告/首页红包/好价促销/我的页推广/开屏悬浮/AI 头像，兴趣金刚区保留前 5 个。由 QX-Rules 版转换。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/SMZDM.plugin

### 彩云天气
`CaiYun.plugin`，去会员引导卡/首页运营大图/AI 语音/底栏「小助手」/「会员年终钜惠」横幅、图片页与地图页 AD 卡位、会员过期弹窗、消息中心广告、发现页轮播与官方活动与信息流、工具箱宫格、搜索推荐词。由 QX-Rules 版转换（不含会员段）。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/CaiYun.plugin

### 一淘
`YiTao.plugin`，删首页推广块/红包块/底栏 AI 入口/我的页推广，搜索栏保留。基于抓包自写。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/YiTao.plugin

### 中国联通
`Unicom.plugin`，去广告净化 + 每日多账号自动签到，App 内「我的 → 我的订单旁 → 净化设置」改开关。由 Surge 模块转换。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Unicom.plugin

### 12306
`12306.plugin`，去开屏广告 + 埋点上报拦截。首页推广模块在加密接口里，删不掉。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/12306.plugin

### 酷安
`Coolapk.plugin`，去开屏、首页信息流赞助卡/值得买/红包卡、详情/评论推广、发现页酷品入口。首次启用建议清缓存或重装酷安。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/Coolapk.plugin

### 汽水音乐
`QiShuiMusic.plugin`，去开屏（广告配置摘开屏位 + DSP 素材清空）与信息流视频广告，拦会员推广弹窗（upsell），清理我的页横幅/播放页会员引导/活动位/热搜榜；保留「看视频领时长」激励视频链路与免费听时长/音质数据。首次启用建议卸载重装。

一键导入：https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/lt11422/Loon-Rules/main/QiShuiMusic.plugin

### 京喜 / 吉象优选
- `JingXi.plugin`：拦京喜/京粉联盟广告与引流位、京东埋点上报。
- `JiXiang.plugin`：拦悬浮广告/广告列表/开屏广告接口；首页轮播推广与商品流同在加密配置接口，整拦会误删商品流（已实测），不动。

---

## 三、注意事项

1. 更新插件后要重载 Loon 配置，再杀进程冷启动一次；只点资源更新不会重载 `[Mitm]` 主机表。
2. 证书：MitM 总开关打开、hostname 列表包含对应域名、证书已安装且已信任。
3. `raw.githubusercontent.com` 抽风时，把 `raw.githubusercontent.com/` 换成 `cdn.jsdelivr.net/gh/`，`/main/` 换成 `@main/`。
4. 本仓不放整份 Loon 配置文件：里面有 MitM 证书私钥和带 token 的订阅链接，公开仓库不合适。

---

## 四、更新日志

### 2027-01-02
- 汽水音乐去广告 v2.0（与圈 X 版同步，QiShuiMusic/qishui.js 共用同一份）：
  - 修视频开屏漏放（creative_type=2），ad_launch_list 整表清空，补 ads/retrieve（slot 100）兜底。
  - 新增 ads/config 摘开屏位（ad_type=1），激励视频 ad_type=2 保留，「看视频领时长」不受影响。
  - commerce_info 改为只清「会员3元开通」文案和退订挽留弹窗，不整包拦，保住免费听时长/音质/金币入口。
  - feed 广告 slot 过滤扩到全部 feed 接口；media_ads 与 upsell 改 reject-dict。
  - 穿山甲激励域名（pangolin-sdk-toutiao*.com、ad.zijieapi.com）强制 DIRECT，通用去广告规则 reject 它们时领时长会失败。
- 清理 `QiShuiMusic.plugin` 尾部说明清单注释；README 结构对齐 QX-Rules（总表 + 分插件说明 + 注意事项 + 更新日志）。

### 2027-01-01
- 新增汽水音乐去广告插件（QiShuiMusic.plugin + QiShuiMusic/qishui.js，抓包依据）；首次启用建议卸载重装。（v1.0 已被 2027-01-02 v2.0 取代）
- 淘宝：新增隐藏顶栏「新年焕新」开关（tab_hide_xinnianhuanxin，默认开启）；插件更新后参数面板可能缓存旧开关列表，手动更新一次插件即可。
- 新增酷安去广告插件（Coolapk.plugin + Coolapk/coolapk.js，自写版替换原可莉引用）：
  - 首页删赞助卡、值得买/红包卡、图标行（iconLinkGridCard）；详情/评论删推广与带货；发现页删酷品入口。
  - 首次启用建议清缓存或重装酷安。

### 2026-12-31
- 什么值得买（SMZDM.plugin）：
  - 首页推荐流删新广告卡（model_type=ads / cell_type=23008），此前只删 adx_template 空壳导致漏删。
  - 首页原创文章/笔记全删（cell_type=22001），只留好价商品卡；搜索文章/值友说/视频同删（38010/38011/38012）。
  - 好价详情页活动横幅删除（other_modul 的 activity_banner）。
- 新增京喜（JingXi.plugin）、吉象优选（JiXiang.plugin）去广告，分开两个；吉象首页推广与商品流共用加密接口，整包拦会删商品流，已回退。

### 2026-12-29
- 什么值得买：删首页年终活动横幅（yixing_banner + theme 换皮），兴趣频道行全删。

### 2026-12-28
- 中国联通插件上线（Unicom.plugin）：净化 + 每日自动签到，由 Surge 模块转换。
- 12306 插件上线（12306.plugin）：去开屏 + 埋点拦截，开屏脚本自写；首页推广加密删不掉。
- 拼多多百亿补贴活动卡放行（widget 接口不再清空，卡片保留）。
- 淘宝 106.11.0.0/16 DIRECT 例外：修复闲鱼发图，淘宝广告未回；淘宝两条阿里 IP 段拦截不要删，删了广告回来。

### 2026-12-27
- 彩云天气插件上线（CaiYun.plugin），由圈 X 版转换，去广告全部搬过来；会员段未含（见脚本末尾注释）。

### 2026-12-26
- 淘宝插件新增隐藏顶栏「超级立减」「省钱周」开关，默认开启。
- 一淘插件上线（YiTao.plugin）：删首页推广/红包块/底栏 AI 入口/我的页推广，搜索栏保留。

### 2026-12-25
- 新建仓库。
- 拼多多插件（PDDPure.plugin）底栏全部入口保留版上线：只清大促换皮/动图/红点。
- 京东插件（JDPure.plugin）首页保留版上线：顶栏/金刚区/楼层全部保留。
- 什么值得买插件（SMZDM.plugin）上线，由圈 X 版转换。
