# 工作流主题原榜
2026-12-13 北京时间。GitHub Search API，按 Stars 降序，取第一页 20 条。共 1502 条。用于寻找可迁移做法，业务排名另看工作台。
[复查查询](https://api.github.com/search/repositories?q=topic%3Aai-workflow+archived%3Afalse+fork%3Afalse&sort=stars&order=desc&per_page=20)

|序号|项目|Stars|本站可借鉴的做法或局限|
|--|--|--|--|
|1|[mindfold-ai/Trellis](https://github.com/mindfold-ai/Trellis)|15207|把范围与检查记录放一起|
|2|[Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas)|7432|待办有责任人，完成后回审|
|3|[foryourhealth111-pixel/Vibe-Skills](https://github.com/foryourhealth111-pixel/Vibe-Skills)|3874|从任务选技能，避免把热度当理由|
|4|[KhazP/vibe-coding-prompt-template](https://github.com/KhazP/vibe-coding-prompt-template)|3302|先写一页需求|
|5|[rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow)|2986|记录买方退回原因|
|6|[miantiao-me/hacker-podcast](https://github.com/miantiao-me/hacker-podcast)|2607|内容生产示例，缺少收款环节|
|7|[spec-kitty/spec-kitty](https://github.com/spec-kitty/spec-kitty)|1775|将个人规则与交付标准分开|
|8|[moyangzhan/langchain4j-aideepin](https://github.com/moyangzhan/langchain4j-aideepin)|1413|区分模型供应与知识库|
|9|[withkynam/vibecode-pro-max-kit](https://github.com/withkynam/vibecode-pro-max-kit)|1191|版本记录|
|10|[urzeye/ophel](https://github.com/urzeye/ophel)|1106|多会话分类，不能证明执行|
|11|[LearnPrompt/humanize-ppt](https://github.com/LearnPrompt/humanize-ppt)|1013|以样件代替空泛陈述|
|12|[alikon-art/DeterminFlow](https://github.com/alikon-art/DeterminFlow)|996|记录恢复点与人工批准|
|13|[Qiuner/birdview](https://github.com/Qiuner/birdview)|715|先摸清已有功能|
|14|[Lanqiao-Luca/ai-video-marker](https://github.com/Lanqiao-Luca/ai-video-marker)|685|用分镜拆解断网过程|
|15|[guiguiyan930-source/game-ui-design-workflow](https://github.com/guiguiyan930-source/game-ui-design-workflow)|533|把游戏设计约束留在项目中|
|16|[Lanqiao-Luca/ai-java-workflow](https://github.com/Lanqiao-Luca/ai-java-workflow)|529|工程测试与业务验收分开|
|17|[iusztinpaul/designing-real-world-ai-agents-workshop](https://github.com/iusztinpaul/designing-real-world-ai-agents-workshop)|527|比较单人基线与多步复核|
|18|[Tenney95/AI-Canvas-tauri](https://github.com/Tenney95/AI-Canvas-tauri)|480|短剧素材按角色和镜头整理|
|19|[cnfjlhj/ai-collab-playbook](https://github.com/cnfjlhj/ai-collab-playbook)|479|反证与检查清单|
|20|[clawplays/ospec](https://github.com/clawplays/ospec)|393|从目标导出判错条件|

## 五份 README 的取舍
Trellis 把项目要求与审查上下文分别保存。这里把口述咨询和复核意见分栏，退回时保留两份。Orkas 用 Commander 和 To-dos 安排代理，借它的任务归属，最终报价由人决定。DeterminFlow 区分审批、重试与恢复，所以把模型超时与范围退回拆成两条路。游戏 UI 工作流把项目事实放在 specs 下，移植成录屏、流水、请求编号三个检查点。第 17 项工作坊展示单代理和评估循环，保留单模型基线，额外复杂度必须对应能指出的漏项。以上是文档阅读，未在此榜上逐库试跑。