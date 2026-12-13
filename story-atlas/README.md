# 叙光 · 小说推文与短剧推广变现地图

[浏览网站](https://wulinjun007.github.io/income-opportunity-atlas/story-atlas/)

为中文创作者、剪辑师和内容团队整理的静态指南。覆盖 40 种变现方式、7 个产业环节、4 条入门路径、17 个平台与文档入口、8 个基础工具和 9 项风险检查。另有[四镜工作台](lab.html)与 20 项工作流对照。

## 运行

下载并解压后，用现代浏览器打开 index.html。运行无需构建、服务器、第三方脚本或密钥。外部资料需要联网。收藏仅保存在当前浏览器的本地存储，清除网站数据将移除收藏。部分浏览器会限制本地文件的持久存储。

GitHub Pages 从 main 分支根目录发布，专题位于 story-atlas/。所有页面资源均使用相对地址。

## 内容与维护

- index.html 和 site.css 负责布局与主题。cover.webp 和 routes.webp 是 AI 生成的插图。
- library.js 收录方法。记录顺序决定分类与路径引用，调整顺序时同步检查分类边界、优先项和路径索引。
- resources.js 包含流程、平台、资料链接、开源工具、风险及 2026-12-13 的 GitHub 检索快照。打开工具区的“查看检索榜单”可查候选项目和筛选理由。
- app.js 实现搜索、组合筛选、比较、收藏、弹窗和导航。icons.js 为 Lucide 0.468.0 图标子集，许可见 LUCIDE-LICENSE.txt。

资料链接用于核查公开规则，未测试私人账号的准入、任务报价和到账。成本、难度和天花板是编辑相对判断，定义见“评估标准”。使用第三方服务前需单独核验授权和数据处理范围。

## 分镜工作台

打开 lab.html，选择画面或播放《第三格》。点击“人工退回”走到修订页面，可对比两稿和导出 Markdown。网页只演练固定样例，浏览器记录当前演练步骤。报价与搜索条件仅在本页有效。key.webp 为四格 AI 插图，key.mp4 用静帧剪辑和原创合成音效制作。字幕见 key.vtt。点击外部项目原图才会访问对应的 GitHub 资源。

evidence.js 固定了检索当日的 GitHub 提交。分项为编辑按公开证据估分，合计最高 100 分。业务考虑原著、镜头、审稿与导出。协同考虑客户端、端点与角色交接。恢复考虑日志、检查点及退回。维护看提交时间和许可清晰度。未获得许可结论时需另查。三项试跑只代表各自组件与规则的局部能力，未部署这三套应用。其余为文档或演示。receipts.json 包含合成样题的复测记录。

## 本地复现

Python 3.10 以上，安装并启动 Ollama 且已有 qwen3:4b。进入本站文件夹，在同一个工作目录依次运行以下命令。请勿将生成的 trial-records 上传到公开仓库。

```sh
python3 trial.py baseline
python3 trial.py pair
python3 trial.py return4
python3 trial.py return4
python3 trial.py status
```

baseline 单次生成，pair 用两个独立上下文编写和审阅。return4 保留原稿并请求修改末镜。第二次完全相同的请求应显示 reuse。人工核对现场动作是否可拍、第三格仍锁着、纸上没有可读台词。可用 --dir 选择新的运行目录，--model 选择本机模型。无自动上线或支付逻辑。

脚本按步骤、地址、模型与请求正文计算指纹。先在 SQLite 登记，再发请求，最后保存回执。状态不明时会停止。仅在核实原调用未受理也未扣款后，使用 python3 trial.py reconcile --confirmed-no-job 完整任务ID 解锁。服务端已成功而本地缺失时保留挂起，手工核账，脚本不支持自动找回远程结果。不同目录不共享去重，切勿用换目录的方式处理未知扣费。

可选远程复核需先确认接口权限、留存与费用。在本机安全设置 STUDIO_URL 为兼容 OpenAI 的完整 HTTPS chat/completions 地址，设置 STUDIO_MODEL 与 STUDIO_KEY。仅在主动执行 python3 trial.py pair --remote-review 时使用该通道作为审稿人，发送固定虚构样题与本地初稿。服务应支持 JSON 对象格式。检查 events.jsonl 的 route 和供应商回执。本次未调用真实远程模型。网页不接收密钥。

## 核验入口

2026-12-13 按 [GitHub 短剧分镜查询](https://github.com/search?q=%E7%9F%AD%E5%89%A7+%E5%88%86%E9%95%9C+in%3Aname%2Cdescription%2Creadme+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc) 以及中英文改编、代码、工作流和主题搜索补充，合并去重后评估。本地模型输出格式参考 [Ollama](https://docs.ollama.com/capabilities/structured-outputs)，审批边界参考 [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)。使用时核对地区与平台现行规则。
