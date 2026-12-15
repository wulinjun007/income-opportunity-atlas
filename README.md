# 副业与收入机会图谱

[打开网站](https://wulinjun007.github.io/income-opportunity-atlas/) · [试单练习](https://wulinjun007.github.io/income-opportunity-atlas/#case) · [AI 工作台](https://wulinjun007.github.io/income-opportunity-atlas/lab.html) · [接单自查](https://wulinjun007.github.io/income-opportunity-atlas/review.html)

这是一个可搜索的个人机会研究网站。它把历史想法、归档候选和平台调查分开呈现，并为每条方向说明可能的买方、交付物、收入机制、关键风险及下一步需要验证的证据。

本网站的公开版经过匿名整理；它不展示个人财务、雇主、内部项目材料或私人原文。页面中提到的方向均不表示已开始经营、已有客户或已经盈利。

## 本次更新 · 2026-12-16

以模拟游戏 UX 咨询为例，比较未提供流水、实际入账一次、入账两次时的交付范围。首页有一段 24 秒短片、可下载的回复示例与工时试算。首图由 AI 生成，片中事件与金额均为虚构。线上交互演示不向模型发送数据。

- [工作流排名、图解与试跑指令](research/workflows/ranking.md) · [项目数据](research/workflows/tools.json)
- [真实模型记录与复现步骤](research/field/trial/report.md) · [本地试跑包](https://wulinjun007.github.io/income-opportunity-atlas/research/field/trial.zip)
- [需求与证据](research/field/brief.md) · [设计对标](research/field/design-50.md) · [工作流主题原榜](research/field/topic-20.md) · [风险检查](research/field/risks.md)

依照相同的 U01 样本试跑过 LangGraph、CrewAI、Haystack。超时与退回方式详见报告。包内离线验证不会调用模型，主动重跑会用到已配置的本机和远程模型。维护工作台数据时，修改 tools.json 后将同一数组同步至 catalog.js，供离线打开。

## 运行与部署

纯静态 HTML/CSS/JavaScript，不需要构建或付费服务。打开 `index.html` 即可阅读；本地服务器可用 `python3 -m http.server 8080`。仓库通过 GitHub Pages 从 `main` 分支根目录发布。

## 数据维护

- `data.js`：机会、全球一手资料、GitHub 工具项目。新条目需填写证据类型、风险和验证问题。
- `research/证据与方法.md`：来源分层、纳入范围和限制。
- `research/github-top20.md` 与 `research/github-top20.json`：本次重新检索的候选榜及原始快照。

外部链接与规则按 **2026-12-13（北京时间）** 核查。平台规则和仓库状态可能变化，请以原始页面的当前版本为准。收藏只保存于当前浏览器的 `localStorage`，不会上传到服务器。

## 许可与内容边界

本仓库暂未授予统一的再使用许可。链接到的外部项目保留其各自许可证；网站列出工具不意味着拥有其代码、素材或商业数据的转售权。
