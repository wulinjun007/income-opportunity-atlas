# 机会图谱的设计与编辑参考

2026 年 12 月 13 日，按北京时间记录。原始查询、仓库链接、Star 数和五处固定版本的原件见[数据快照](./design-50.json)。

## 选取方法

GitHub 仓库搜索使用 Stars 降序，每条查询最多取 50 个结果，排除归档仓库与 fork。以设计规范为主榜，同时取组件、动效、文字编辑与排版样本。筛选看它能否改变这张网站上的一处具体设计，排除纯系统架构、与当前产品无关的原生实现、重复入口和以绕过检测为目的的项目。补查的 Markdown 校验工具集中于文件格式，没有进入 50 项。

按仓库全名去重后，人工选取 12 项设计规范、16 项组件、12 项动效与图示、7 项编辑工具和 3 项排版参考。保留跨类别覆盖，再按 Star 数降序重排，同星按英文仓库名排序。**这 50 项是分层参考样本。** 同一个项目即使出现在多个搜索里也只计一次。Star 反映关注量，不衡量易用性。候选按仓库自述和主题筛选，其中五项深入核到指定行。表中做法是本站的设计建议，不代表安装了库、运行了技能或通过真人测试。

| 样本 | 查询 | 命中 | 取回 |
|---|---|---:|---:|
| [设计规范](https://github.com/search?q=topic%3Adesign-system+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `topic:design-system archived:false fork:false` | 10,597 | [50](https://api.github.com/search/repositories?q=topic%3Adesign-system+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |
| [交互组件](https://github.com/search?q=topic%3Aui-components+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `topic:ui-components archived:false fork:false` | 7,338 | [50](https://api.github.com/search/repositories?q=topic%3Aui-components+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |
| [动效与图示](https://github.com/search?q=topic%3Aanimation+topic%3Ajavascript+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `topic:animation topic:javascript archived:false fork:false` | 3,889 | [50](https://api.github.com/search/repositories?q=topic%3Aanimation+topic%3Ajavascript+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |
| [编辑与去模板](https://github.com/search?q=%22AI+writing%22+OR+%22AI+slop%22+OR+%22humanizer%22+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `"AI writing" OR "AI slop" OR "humanizer" in:description archived:false fork:false` | 8,774 | [50](https://api.github.com/search/repositories?q=%22AI+writing%22+OR+%22AI+slop%22+OR+%22humanizer%22+in%3Adescription+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |
| [中文与排版](https://github.com/search?q=topic%3Atypography+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `topic:typography archived:false fork:false` | 3,422 | [50](https://api.github.com/search/repositories?q=topic%3Atypography+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |
| [补查编辑校验](https://github.com/search?q=topic%3Alinting+topic%3Amarkdown+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) | `topic:linting topic:markdown archived:false fork:false` | 40 | [40](https://api.github.com/search/repositories?q=topic%3Alinting+topic%3Amarkdown+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=50) |

## 直接查过的五份原件

点击项目名可以查看锁定提交与对应行。

- [radix-ui/primitives](https://github.com/radix-ui/primitives/blob/a45c1dfac45c50e0ccfb0a1f6c3b7dae16e82ef1/packages/react/dialog/src/dialog.tsx#L337-L348)　DialogContent 将焦点留在已打开的对话框里，关闭时使触发控件重新获焦。若详情中的收藏触发了列表重绘，再按稳定 ID 找回对应行。
- [adobe/react-spectrum](https://github.com/adobe/react-spectrum/blob/0a1095a6a976069c521c96e0fab5d1ee3ec27e35/packages/react-aria-components/src/SearchField.tsx#L116-L174)　SearchField 单独连接标签、输入和清除按钮，并暴露空输入状态。验收时区分“什么都没输入”与“没有匹配项”。
- [formkit/auto-animate](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/src/index.ts#L1165-L1185)　初始化时读取减少动态偏好。对照检查普通模式和减少动态模式是否到达同一结果，尤其是超时和退回。
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable/blob/6a5c946804d4429fbc04662917b5f1d1cd276be9/README.md#L17-L31)　示例和评审流程把重复的图标底座、嵌套卡片等视觉惯性与可访问性、性能等技术问题分开检查。用统一样件比较两类修改。
- [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh/blob/f4518a8eab97b8bfebc66a89d34320a89bef6930/SKILL.md#L21-L30)　编辑时保留事实、归因和确定程度。将“有人咨询”写成“有人下单”属于事实错误，文案流畅不能弥补。

## Apple 页面与交互规范

- [Apple Mac](https://www.apple.com/mac/) 在 1120 × 760 的桌面浏览器里，先用短标题和同一基线的产品缩略图供人识别，再在浅灰区域提供系列筛选。借用到机会图谱上，可以先看一件可交付的样件，再切到其他方向。
- [Apple 布局规范](https://developer.apple.com/design/human-interface-guidelines/layout) 强调内容优先级、对齐和尺寸适配。手机上可以缩小插图，但关键动作必须仍能直接找到。
- [Apple 动效规范](https://developer.apple.com/design/human-interface-guidelines/motion) 要求动作传递状态、能按偏好减少。把超时和重试写成可读状态，动画结束前后都能看懂。
- [Adobe SearchField](https://react-aria.adobe.com/SearchField) 与 [W3C 对话框操作规范](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) 给出了可操作的外部基准。输入、清除、打开、按 Esc 返回应能全程用键盘完成。

## 参考样本 50 项

| 序 | 仓库 | Star | 检索组及原位 | 适用于本站的具体动作 |
|---:|---|---:|---|---|
| 1 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,870 | 设计规范 2 | 把版心、字号、行高及强调色各写成一条可复用规则。跨页面检查相同功能的样式。 |
| 2 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,820 | 设计规范 3 | 用浏览器截图对比原来的抽象装饰与具体试单样件，检查遮住标题后能否辨认业务。 |
| 3 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 125,922 | 编辑与去模板 1 | 拆开视觉评审和技术验收。首页删去重复圆角容器和无功能装饰，再测响应布局。 |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,484 | 设计规范 4 | 借鉴控件状态清单。逐个查看筛选按钮的默认、悬停、聚焦、选中和禁用状态。 |
| 5 | [juliangarnier/anime](https://github.com/juliangarnier/anime) | 75,687 | 动效与图示 1 | 将交接图按事实、起草、复核分段，允许逐步前进并直接查看终态。 |
| 6 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 69,867 | 编辑与去模板 2 | 拿掉站名和品牌色，检查内容能否靠样件本身与通用营销页区分。 |
| 7 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 54,155 | 交互组件 1 | 只给当前步骤或按钮反馈添加变化，避免标题逐字跳动耽误阅读。 |
| 8 | [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) | 52,805 | 交互组件 2 | 在手机上让关闭和返回始终可触达，检查安全区和横竖屏切换。 |
| 9 | [chenglou/pretext](https://github.com/chenglou/pretext) | 51,189 | 中文与排版 1 | 用真实长标题预估窄屏换行，最终仍在浏览器检查文字有没有被截断。 |
| 10 | [Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI) | 50,981 | 交互组件 3 | 把空结果信息放在筛选器附近，说明可改动的条件。 |
| 11 | [gradio-app/gradio](https://github.com/gradio-app/gradio) | 44,295 | 交互组件 4 | 样题演示让输入、处理动作和结果一一对应，并明确区分预置样例与实时推理。 |
| 12 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,192 | 设计规范 5 | 用语义颜色统一正文、次要信息和操作，单独检查浅灰底上的文字对比。 |
| 13 | [vuetifyjs/vuetify](https://github.com/vuetifyjs/vuetify) | 41,064 | 交互组件 5 | 大表格先显示项目、分项和总分，长证据按行展开。 |
| 14 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,796 | 设计规范 6 | 按内容何时放不下设断点。窄屏将左右两栏改成先问题、后证据。 |
| 15 | [greensock/GSAP](https://github.com/greensock/GSAP) | 32,192 | 动效与图示 2 | 给动画时间线设置明确段落，切换异常分支时取消未完成的旧动画。 |
| 16 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 28,301 | 设计规范 7 | 从真实界面逐项核对主标题、图示与行动入口的边线，在截图上找错位。 |
| 17 | [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | 26,456 | 交互组件 7 | 统一搜索、收藏、关闭图标的线宽和视框。纯图标按钮补可访问名称。 |
| 18 | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | 24,882 | 编辑与去模板 3 | 把“客户出现重复发奖”改成“客户担心断网重试后会重复发奖”，保留事实强度。 |
| 19 | [jlmakes/scrollreveal](https://github.com/jlmakes/scrollreveal) | 22,471 | 动效与图示 3 | 首屏和关键正文一开始就能读，滚入效果只作为次要反馈。 |
| 20 | [GeekyAnts/NativeBase](https://github.com/GeekyAnts/NativeBase) | 20,363 | 交互组件 9 | 以窄屏为基准检查图文顺序和触控间距，避免让长名称挤掉操作。 |
| 21 | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,783 | 交互组件 10 | 详情打开后限制焦点范围，按 Esc 关闭时把焦点交回原来那一行。 |
| 22 | [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 19,767 | 动效与图示 4 | 先剪出样题的开始、故障和恢复三个镜头，再检查封面能否独立识别任务。 |
| 23 | [mojs/mojs](https://github.com/mojs/mojs) | 18,985 | 动效与图示 5 | 只有收藏状态确实改变才触发一次短反馈。重复点击后以最终状态为准。 |
| 24 | [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 18,644 | 交互组件 11 | 筛选后只更新相关结果。无结果、加载失败和没有收藏分别给出恢复动作。 |
| 25 | [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16,134 | 交互组件 12 | 搜索提供明确标签和清空入口。清空后保留键盘焦点并播报结果数。 |
| 26 | [konvajs/konva](https://github.com/konvajs/konva) | 15,119 | 动效与图示 6 | 流程图中的节点和时间线分层。高亮当前阶段时，其他节点保留可读标签。 |
| 27 | [tamagui/tamagui](https://github.com/tamagui/tamagui) | 14,339 | 交互组件 15 | 同一份内容复用桌面与移动的语义结构，避免复制两份 ID 和事件。 |
| 28 | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | 14,194 | 编辑与去模板 4 | 删去每节结尾的重复总结，把“深入探索”改成能预测结果的“查看试单样件”。 |
| 29 | [formkit/auto-animate](https://github.com/formkit/auto-animate) | 14,013 | 动效与图示 7 | 列表发生增删时平滑过渡。系统要求减少动态时直接切到最终布局。 |
| 30 | [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) | 13,628 | 交互组件 16 | 演示将请求、生成结果和人工意见分开显示，退回时仍能看见旧稿。 |
| 31 | [mdbootstrap/TW-Elements](https://github.com/mdbootstrap/TW-Elements) | 13,196 | 交互组件 17 | 使用折叠详情容纳补充资料，折叠标题本身要能说明展开后会看到什么。 |
| 32 | [stenciljs/core](https://github.com/stenciljs/core) | 13,168 | 设计规范 9 | 把可复用的方向条目定义为稳定输入，标题、来源、动作各有明确用途。 |
| 33 | [primer/css](https://github.com/primer/css) | 13,068 | 设计规范 10 | 对齐列表主列和右侧操作。行内可比较的数据采用一致的间距和数字宽度。 |
| 34 | [segmentio/evergreen](https://github.com/segmentio/evergreen) | 12,428 | 交互组件 19 | 已保存反馈短且不遮挡正文。保存失败时在原操作处留下可复查的提示。 |
| 35 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,294 | 设计规范 11 | 比较行式、摘要式和图文式目录。重复字段多的研究条目优先用可扫读的行。 |
| 36 | [svgdotjs/svg.js](https://github.com/svgdotjs/svg.js) | 11,998 | 动效与图示 8 | 用可伸缩矢量箭头连接真实任务节点，保留文本等价说明和手机纵版。 |
| 37 | [mui/base-ui](https://github.com/mui/base-ui) | 11,629 | 设计规范 13 | 先让原生按钮、输入和对话框支持键盘，再叠加视觉效果。 |
| 38 | [material-components/material-web](https://github.com/material-components/material-web) | 11,537 | 设计规范 14 | 把多选和单选的视觉状态区分开。切换来源时保持当前查询。 |
| 39 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,714 | 设计规范 15 | 为标题、正文、注解和数字分别定义字阶，检查中文和英文项目名混排。 |
| 40 | [tweenjs/tween.js](https://github.com/tweenjs/tween.js) | 10,181 | 动效与图示 10 | 进度以实际完成步骤驱动，缓动只能连接已知位置，超时不能继续跑向完成。 |
| 41 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,415 | 交互组件 24 | 分段导航对当前页提供文字或下划线标记，移动端保留同一组入口。 |
| 42 | [NG-ZORRO/ng-zorro-antd](https://github.com/NG-ZORRO/ng-zorro-antd) | 9,204 | 交互组件 25 | 中文数据表中将得分右对齐，过长的仓库名在分隔符附近换行。 |
| 43 | [jonobr1/two.js](https://github.com/jonobr1/two.js) | 8,852 | 动效与图示 11 | 把等待、已通过、已退回绘成可区分的形状，并保留文字，黑白显示也能辨认。 |
| 44 | [kimmobrunfeldt/progressbar.js](https://github.com/kimmobrunfeldt/progressbar.js) | 7,843 | 动效与图示 12 | 进度条同步显示完成数和总数。未收到结果时写明等待原因。 |
| 45 | [AIScientists-Dev/academic-humanizer](https://github.com/AIScientists-Dev/academic-humanizer) | 7,534 | 编辑与去模板 8 | 让涉及金额、耗时和实测状态的文字紧邻来源、测量条件或缺口。 |
| 46 | [sivan/heti](https://github.com/sivan/heti) | 6,765 | 中文与排版 9 | 检查中英文间隔、中文标点避头尾，以及长段落的行宽和行距。 |
| 47 | [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) | 6,699 | 编辑与去模板 10 | 将空泛结论改写成具体动作，复查原文中每个条件和否定语是否还在。 |
| 48 | [bendc/animateplus](https://github.com/bendc/animateplus) | 5,942 | 动效与图示 14 | 用少量透明度或位移变化表达选中；连续切换时检查是否仍有残影。 |
| 49 | [shuding/react-wrap-balancer](https://github.com/shuding/react-wrap-balancer) | 4,210 | 中文与排版 13 | 让短标题自然平衡换行。320 像素下检查是否留下孤字或单独的句号。 |
| 50 | [Nanako0129/sepia](https://github.com/Nanako0129/sepia) | 4,089 | 编辑与去模板 12 | 逐页朗读按钮文案和说明，保留自然的中文短句，并按语境调整句长。 |

## 设计规范主榜原始前 20

保留同名不同义的命中，方便复查人工筛选。

| 原位 | 项目 | Star | 适用性 |
|---:|---|---:|---|
| 1 | [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 380,240 | 讲大规模系统架构与面试，与网页设计规范同名，排除。 |
| 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,870 | 把版心、字号、行高及强调色各写成一条可复用规则。跨页面检查相同功能的样式。 |
| 3 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,820 | 用浏览器截图对比原来的抽象装饰与具体试单样件，检查遮住标题后能否辨认业务。 |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,484 | 借鉴控件状态清单。逐个查看筛选按钮的默认、悬停、聚焦、选中和禁用状态。 |
| 5 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,192 | 用语义颜色统一正文、次要信息和操作，单独检查浅灰底上的文字对比。 |
| 6 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,796 | 按内容何时放不下设断点。窄屏将左右两栏改成先问题、后证据。 |
| 7 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 28,301 | 从真实界面逐项核对主标题、图示与行动入口的边线，在截图上找错位。 |
| 8 | [gztchan/awesome-design](https://github.com/gztchan/awesome-design) | 17,899 | 链接聚合，无法从一个组件的状态变化验证实际交互。 |
| 9 | [stenciljs/core](https://github.com/stenciljs/core) | 13,168 | 把可复用的方向条目定义为稳定输入，标题、来源、动作各有明确用途。 |
| 10 | [primer/css](https://github.com/primer/css) | 13,068 | 对齐列表主列和右侧操作。行内可比较的数据采用一致的间距和数字宽度。 |
| 11 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,294 | 比较行式、摘要式和图文式目录。重复字段多的研究条目优先用可扫读的行。 |
| 12 | [jdan/98.css](https://github.com/jdan/98.css) | 11,670 | 复古 Windows 界面，风格与本次目标不符。 |
| 13 | [mui/base-ui](https://github.com/mui/base-ui) | 11,629 | 先让原生按钮、输入和对话框支持键盘，再叠加视觉效果。 |
| 14 | [material-components/material-web](https://github.com/material-components/material-web) | 11,537 | 把多选和单选的视觉状态区分开。切换来源时保持当前查询。 |
| 15 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,714 | 为标题、正文、注解和数字分别定义字阶，检查中文和英文项目名混排。 |
| 16 | [akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten) | 10,670 | 原生组件库，移动端约束已有针对网页的对照。 |
| 17 | [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | 9,691 | 适用于密集企业数据表，纳入长榜对照的已有方案覆盖。 |
| 18 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,415 | 组件重复，计入交互组件组。 |
| 19 | [nuejs/nue](https://github.com/nuejs/nue) | 8,799 | 侧重整站框架和构建，对静态页面的改法不够直接。 |
| 20 | [grommet/grommet](https://github.com/grommet/grommet) | 8,350 | 响应式与主题化有价值，和已选设计系统的迁移点重复。 |

## 如何判定编辑是否有用

把原版与新版的站名遮住，请读者各自找到一次交付的对象、买方尚未提供的资料，以及没有成交凭据时应停下的步骤。记录首次选对的比例、找到答案所需时间和错误归因次数。若有人把“担心重发”读成“已发生重发”，先改句子与证据位置。主观的“像人写的”只能通过独立读者反馈评估，不能从静态词表、自动截图或仓库 Star 得出。
