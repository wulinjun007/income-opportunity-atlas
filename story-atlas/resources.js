const stages = [
["BookOpen","版权授权","小说与剧目","确认作者、版权方和任务方之间的授权链，逐项核对平台、地域、期限以及能否改编或投放。留存书面许可。"],
["FileCheck2","领取任务","平台与机构","选定书目或剧集，记录任务编号、结算方式、有效行为和截止日期。机构代结算还要核对合同主体。"],
["Clapperboard","内容创作","图文与视频","从一段剧情出发制作图文、口播、解说或漫剧，核对素材来源、声音和 AI 标识。工作室也可在这里收取制作费。"],
["Megaphone","渠道分发","发布与投放","在授权账号使用规定的关键词、链接或小程序组件。多账号分别记录题材与版本，投流前确认允许商业广告。"],
["MousePointerClick","用户转化","阅读与付费","用户进入对应页面，完成新客激活、有效阅读、看剧、看广告或购买。点击只是中间指标。"],
["ChartNoAxesCombined","数据归因","追踪与复盘","按作品核对点击与有效行为，并检查归因期限、去重规则、退款扣回和审核状态，保留结算报表。"],
["Wallet","收益结算","佣金与分账","按协议核算有效行动、订单净额或广告分成，扣除约定费用再对账。发行和 IP 合作另看渠道成本、回款顺序与权利期限。"]
];
const paths = [
["小说推文","从一段书评开始","选题与改写",["选一本授权明确、自己读过的小说，确认活动入口。","同一段情节写三个不同开头，保留相同的书名和入口。","发布后对照每条作品的有效阅读或新客数，保留表现好的叙事方式。"],"每千次播放带来的有效阅读数",0],
["短剧推广","用一场戏验证转化","剪辑与解说",["领取可二创的片段并确认剧目审核状态。","用两种讲述视角重做一场戏，挂载对应剧集。","分别核对点击后的观看深度、退款和实际结算。"],"每百次点击的有效观看或净付费订单",15],
["AI 漫剧","先完成三集样片","分镜与美术",["用原创或有改编许可的短故事，固定人物和服装设定。","用六格分镜做首集，检查人物、光线和声音的连续性。","做好生成标识，测试三集追更并统计每集返工时间。"],"追更比例与每分钟成片成本",18],
["多账号测试","验证后再扩展题材","运营与复盘",["先用一个账号取得可对账的结果，再按题材设计第二个账号。","仅使用合法持有的账号与不同的原创内容，固定观察时长。","每周核对净收入、人工和推广成本，停掉持续亏损的方向。"],"每个账号的净结算与投入工时",26]
];
const douyin = "https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/open-capacity/";
const spark = "https://open.kuaishou.com/docs/operate/reviewSpecification/sparkProject/sparkProject.html";
const platforms = [
["番茄达人中心","国内","官方入口","创作者任务","登录后核对作品、任务权限和结算条件，实际可领项目因账号而异。","https://kol.fanqieopen.com/page/index"],
["抖音小程序推广计划","国内","官方文档","支付与广告分成","在抖音搜索“小程序推广计划”。分清支付、广告与按日活计费的任务。",douyin+"business/advertiser/popularize"],
["巨量星图","国内","官方入口","达人商单","按达人或机构身份进入，核实可接任务、交付要求和分佣方式。","https://www.xingtu.cn/"],
["快手星火计划","国内","官方文档","小程序推广","在快手搜索“星火计划”。核对任务类型、服务费和实际结算主体。",spark],
["快手磁力聚星","国内","官方文档","指派合作","适合对接客户。小程序推广需按合作要求设置承接页和组件。","https://open.kuaishou.com/docs/introduction/quickStartGuide/business/dealmaking"],
["U客直谈","国内","第三方","商务信息撮合","供需信息由合作方发布。另查主体、授权链、合同、提现、费用及代理层级。","https://www.ukezhitan.com/"],
["抖音小说经营指南","国内","官方文档","小说小程序","面向开发者与内容经营者，查阅读场景、挂载资格和变现能力。",douyin+"solutions/vertical/novel-solution"],
["微短剧经营指南","国内","官方文档","备案与分销","面向短剧商家。核对行业准入、内容入库、播放和授权分销的条件。",douyin+"solutions/vertical/micro-drama"],
["Apple 服务合作伙伴","海外","官方规则","图书推荐佣金","推广者获准加入后，使用追踪链接推荐 Apple Books。仅合格交易计佣，先核对店面和设备范围。","https://performance-partners.apple.com/commissions-payments"],
["Apple Books","海外","官方规则","电子书版税","作者或出版方直接销售电子书，符合条件的作品可获 70% 版税。先确认发行区域、收款与税务资料。","https://authors.apple.com/measure"],
["Amazon KDP","海外","官方规则","电子书出版","拥有数字出版许可者可选择 35% 或 70% 版税方案。售价、销售地区及配送成本影响实收。","https://kdp.amazon.com/en_US/help/topic/G200634500"],
["Kakuyomu","海外","官方规则","日本网文连载","日文作者可通过广告和读者礼物积累奖励。按平台帮助说明，兑换现金需日本国内银行账户。","https://kakuyomu.jp/help/entry/faq_loyalty"],
["Inkitt","海外","官方入口","小说与影视改编","作者发布原创故事，有机会进入 Galatea 出版或影视改编选拔。入选及分账取决于后续合同。","https://www.inkitt.com/writers"],
["WEBTOON CANVAS","海外","官方规则","漫画广告分成","连载作者可在达到条件后申请广告计划。普通展示与激励广告的门槛不同，需核对所属语言区。","https://m.webtoons.com/en/notice/detail?noticeNo=3567"],
["YouTube Shorts","海外","官方规则","短视频广告分成","在开放地区加入合作伙伴计划并接受 Shorts 变现条款。非原创片段可能无法计入收益。","https://support.google.com/youtube/answer/12504220?hl=en"],
["TikTok 创作者奖励","海外","官方规则","原创视频奖励","先核对账号所在地区和资格。适合制作超过一分钟的原创剧情，赞助内容不计入该奖励。","https://support.tiktok.com/zh_Hant/business-and-creator/creator-rewards-program/how-is-the-creator-rewards-program-different-from-the-tiktok-creator-fund"],
["TikTok Series","海外","官方规则","付费系列","符合资格的创作者可将自有剧集组成付费系列。先看账号有无申请入口，再核实内容权利和收款条件。","https://support.tiktok.com/zh_Hant/business-and-creator/tiktok-series/about-tiktok-series"]
];
const tools = [
["kovidgoyal/calibre","calibre","电子书整理","整理授权书库、校对书目信息与电子书格式。格式转换不改变原有传播权限。"],
["mifi/lossless-cut","LosslessCut","素材粗剪","标记已授权原片中的可用片段，按关键帧快速切分。逐帧精剪需要复核切点。"],
["openai/whisper","Whisper","旁白转写","将自录的讲书或荐剧音频转成字幕初稿。人名、多音字和方言需手动校对。"],
["SubtitleEdit/subtitleedit","Subtitle Edit","字幕校对","调整字幕断句、时间轴和译文长度。先检查系统要求，再导出目标平台支持的格式。"],
[5,"drama-skills","小说改编","从原著拆成分集梗概和镜头提示词。适合已有 AI 助手的编剧，需人工审稿。"],
[2,"Toonflow","分镜预演","用画布组织剧本和角色，在 3D 场景中安排机位。生成前先确认所选模型的费用。"],
[10,"LocalMiniDrama","镜头管理","整理参考图、首尾帧和分镜表。优先检查系统兼容性，外部模型调用可能传输素材。"],
[20,"LumenX","配音合成","从角色资产到多音色对白与时间线导出。需要配置模型接口和合成环境。"]
];
const rules = [
["版权与授权链","检查权利人、授权媒介、地区、期限和可剪辑范围。全文转载、直播整剧、改编和再分销分别确认许可。","抖音微短剧经营指南",platforms[7][5]],
["剧目备案与审核","向片方核实剧目类别、适用的发行许可或审核及编号要求。推广前检查正片和宣传素材。","国家广播电视总局《微短剧发展管理办法》","https://www.nrta.gov.cn/art/2026/7/31/art_113_73785.html"],
["AI 生成内容标识","发布生成合成内容时主动声明并使用平台标识功能，保留生成标识。合成角色或声音前另查肖像和声音许可。","国家网信办《人工智能生成合成内容标识办法》","https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm"],
["剧情与营销披露","如实区分虚构、转载、个人观点与营销内容。避免虚假付费承诺、低俗噱头和误导性标题。","国家网信办短视频标注答问","https://www.cac.gov.cn/2026-05/12/c_1780328273108117.htm"],
["外链与支付安全","核实收款主体、书面协议、手续费与提现条件。避免陌生私账收款、收费入群买授权及强制发展代理。"],
["虚假拉新与刷量","不购买点击、激活或订单。核对是否通过内容审核、有效行为是否达标，以及由平台还是机构付款。","快手星火计划结算规则",spark],
["账号矩阵与数据保护","逐号管理实名、授权、素材和发布记录。不收购账号，不将客户明细或未公开剧本上传到未经许可的服务。"],
["投放预算与收益承诺","先约定每天能承受的最高成本，复盘扣除退款、渠道费与制作费后的净额。警惕保本或稳赚宣传。"],
["合同与跨境结算","明确交付、验收、费用、退款和权利回收。出海时核对译制范围、平台覆盖、收款地与税务要求，必要时请专业人士复核。"]
];
const ranking = [
 [
  "Dujltqzv/Some-Many-Books",
  27223,
  "书目清单，排除"
 ],
 [
  "HBAI-Ltd/Toonflow-app",
  24296,
  "分镜预演和镜头制作"
 ],
 [
  "Sle2p/AniCh",
  9270,
  "观看客户端，排除"
 ],
 [
  "dramaclaw/dramaclaw",
  6547,
  "剧本到视频的生成引擎"
 ],
 [
  "zenstory-ai/drama-skills",
  5682,
  "改编与审稿流程"
 ],
 [
  "lixiaoxiao9888-create/manju-laoli-skill",
  3833,
  "漫剧分工参考"
 ],
 [
  "cirosantilli/china-dictatorship",
  3398,
  "非创作项目，排除"
 ],
 [
  "UnderleveledBuilder/awesome-short-drama-skills",
  3329,
  "分镜与提示词资源索引"
 ],
 [
  "magicblack/maccms10",
  2949,
  "内容管理，未选入"
 ],
 [
  "xuanyustudio/LocalMiniDrama",
  2661,
  "参考图与分镜表导出"
 ],
 [
  "shuyu-labs/BigBanana-AI-Director",
  2514,
  "导演和镜头规划"
 ],
 [
  "xhongc/ai_story",
  2211,
  "故事视频制作"
 ],
 [
  "gege-circle/.github",
  2152,
  "社区介绍，排除"
 ],
 [
  "ch6vip/novel-sound",
  2054,
  "内容聚合客户端，排除"
 ],
 [
  "shijue-aid/aid-studio",
  2036,
  "多模型分镜与配音"
 ],
 [
  "BidingCC/BuildingAI",
  1956,
  "通用应用框架，未选入"
 ],
 [
  "Stonewuu/ai-fusion-video",
  1872,
  "多步骤视频生成"
 ],
 [
  "freestylefly/director_ai",
  1856,
  "移动端制作参考"
 ],
 [
  "LingGuoAI/LingGuo-Drama",
  1713,
  "自动化制片参考"
 ],
 [
  "alibaba/lumenx",
  1550,
  "多语言配音与视频合成"
 ]
];
const searchUrl = "https://github.com/search?q=%E6%BC%AB%E5%89%A7+in%3Aname%2Cdescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc";
