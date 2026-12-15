window.CATALOG = [
  {
    "name": "LangGraph",
    "repo": "langchain-ai/langgraph",
    "sha": "288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db",
    "stars": 46260,
    "license": "MIT",
    "score": [
      35,
      27,
      20,
      10
    ],
    "client": "本机 Python 图，Studio 可选",
    "inference": "每个节点接 Ollama 或远端 API，需自行接线",
    "mode": "节点指定＋条件分支",
    "handoff": "StateGraph 用共享状态把原话、草稿和质疑分别交给三个节点。",
    "storage": "原件留在本机。启用 SqliteSaver 后按 thread_id 保存状态，导出另写。",
    "recovery": "用同一线程 Command(resume=…) 继续。中断节点会从头执行，写文件、发送等操作需去重。",
    "borrow": "把“等待同意”单列一个节点，审批前只生成草稿。",
    "steps": [
      "本地摘录",
      "保存草稿",
      "远端核对",
      "interrupt 等人",
      "确认后导出"
    ],
    "proof": [
      "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md",
      "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/langgraph/langgraph/types.py",
      "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/checkpoint-sqlite/langgraph/checkpoint/sqlite/__init__.py",
      "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/examples/multi_agent/multi-agent-collaboration.ipynb",
      "https://docs.langchain.com/oss/python/langgraph/interrupts"
    ],
    "status": "实测受限",
    "command": ".venv/bin/python run.py langgraph replay",
    "screenshot": "https://raw.githubusercontent.com/langchain-ai/langgraph/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/cli/js-examples/static/studio.png",
    "screenshotLabel": "Studio 示例 · 左侧图节点与右侧线程",
    "total": 92,
    "version": "1.3.3",
    "pushed": "2026-12-13T00:37:50Z"
  },
  {
    "name": "CrewAI",
    "repo": "crewAIInc/crewAI",
    "sha": "a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150",
    "stars": 61814,
    "license": "MIT",
    "score": [
      35,
      27,
      19,
      10
    ],
    "client": "本机 Python Flow 或 CLI",
    "inference": "角色可分配 Ollama、LM Studio 或云端模型",
    "mode": "角色固定＋流程分派",
    "handoff": "Crew 分角色，Flow 用 listen、router 和 human_feedback 串联初稿、审查与退回。",
    "storage": "原件由应用管理。Flow 可用 SQLite 持久化，检查点另选 JSON 或 SQLite。",
    "recovery": "从检查点恢复或分支。自动写入若失败可能只记日志，关键步骤需读回。",
    "borrow": "将退回理由和原文一同传回起草者，保留修改前后的说法。",
    "steps": [
      "受理人",
      "起草人",
      "复核人",
      "human_feedback",
      "修订或交付"
    ],
    "proof": [
      "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md",
      "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/edge/en/concepts/checkpointing.mdx",
      "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/edge/en/learn/human-feedback-in-flows.mdx",
      "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/flow/persistence/sqlite.py"
    ],
    "status": "实测受限",
    "command": ".venv/bin/python run.py crewai replay",
    "screenshot": "https://raw.githubusercontent.com/crewAIInc/crewAI/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/images/checkpoint-tui-tree.png",
    "screenshotLabel": "Checkpoint TUI · 检查点树",
    "total": 91,
    "version": "1.6.1",
    "pushed": "2026-12-12T07:39:15Z"
  },
  {
    "name": "Haystack",
    "repo": "deepset-ai/haystack",
    "sha": "ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72",
    "stars": 27215,
    "license": "Apache-2.0",
    "score": [
      34,
      27,
      18,
      10
    ],
    "client": "本机 Python Pipeline",
    "inference": "OllamaChatGenerator 和云端生成器分别配置",
    "mode": "组件固定＋条件路由",
    "handoff": "组件按端口传值，ConditionalRouter 按条件分支。需要自主委派时另用 AgentTool。",
    "storage": "输入由调用方保存。断点把中间结果放入快照，默认不会写文件，需启用落盘或回调。",
    "recovery": "从 PipelineSnapshot 接续。断点本身不提供审批界面，也不保证外部调用只执行一次。",
    "borrow": "在核对组件前保存输入，失败时只重跑核对。",
    "steps": [
      "读取转述",
      "识别缺口",
      "保存快照",
      "复核组件",
      "人工收口"
    ],
    "proof": [
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/README.md",
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/concepts/pipelines/pipeline-breakpoints.mdx",
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/pipeline-components/routers/conditionalrouter.mdx",
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/pipeline-components/generators/ollamachatgenerator.mdx",
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/development/tracing.mdx",
      "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/concepts/agents/multi-agent-systems.mdx"
    ],
    "status": "实测受限",
    "command": ".venv/bin/python run.py haystack replay",
    "screenshot": "https://raw.githubusercontent.com/deepset-ai/haystack/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/static/img/jaeger-trace-timeline.png",
    "screenshotLabel": "Tracing · Jaeger 中的组件耗时",
    "total": 89,
    "version": "3.6.0",
    "pushed": "2026-12-11T18:01:15Z"
  },
  {
    "name": "Agno",
    "repo": "agno-agi/agno",
    "sha": "e699dd45f12f5f54b4570b9571e353c45611db53",
    "stars": 43483,
    "license": "Apache-2.0",
    "score": [
      32,
      26,
      18,
      10
    ],
    "client": "本机 Python，可部署 AgentOS",
    "inference": "按 Agent 选 Ollama 或云模型",
    "mode": "团队委派＋工作流",
    "handoff": "Team 可把子任务交给成员。固定顺序用 Workflow，敏感工具单独申请确认。",
    "storage": "样例把会话存入本机 SQLite，AgentOS 也可搭配 PostgreSQL。须另存原始咨询。",
    "recovery": "待确认工具用 continue_run 接回，仍需检查写入是否已成功。",
    "borrow": "让负责人只批准“输出试单范围”，杜绝助手自行承诺实施。",
    "steps": [
      "Team 接件",
      "成员提问",
      "编写范围",
      "工具待确认",
      "继续同一运行"
    ],
    "proof": [
      "https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/README.md",
      "https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/multi_agent_team.py",
      "https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/human_in_the_loop.py",
      "https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/90_models/ollama/README.md",
      "https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/sequential_workflow.py"
    ],
    "status": "源码或文档可见",
    "command": "参照 human_in_the_loop.py，读 U01.md，用 Team 拆出提问和审稿两个角色，给保存工具加确认。先拒绝一次，核对写入为零，再批准一次，只接受一份无保证的草稿。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 86,
    "version": "",
    "pushed": "2026-12-12T15:43:02Z"
  },
  {
    "name": "Agency Orchestrator",
    "repo": "jnMetaCode/agency-orchestrator",
    "sha": "bf2c9f85f252d60812523443ac368b38f532fb38",
    "stars": 2557,
    "license": "Apache-2.0",
    "score": [
      33,
      26,
      18,
      9
    ],
    "client": "本机 ao 命令或 ao web 的 Studio",
    "inference": "本地 Ollama、云端 API 或已配置的 CLI，可给审核步骤单配模型",
    "mode": "步骤覆盖＋角色编排",
    "handoff": "YAML 定义输入、依赖和验收条件，执行器将前序输出传给指定角色。",
    "storage": "输入文件留在项目目录，过程与结果写入 ao-output。",
    "recovery": "--resume 接续，--from 选步骤，--feedback 带上旧稿与意见。检查下游是否复用过期内容。",
    "borrow": "把退回精确到一句承诺，限定只返工审查之后的步骤。",
    "steps": [
      "原话",
      "专家分工",
      "逐步存稿",
      "验收员",
      "指定步骤返工"
    ],
    "proof": [
      "https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/README.md",
      "https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/src/core/executor.ts",
      "https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/test/resume.ts"
    ],
    "status": "源码或文档可见",
    "command": "ao compose \"U01 仅有咨询：首次领奖后断网重试，怕重复发奖。能帮看流程吗？拆为事实与假设、试单样件、缺失材料和下一步，另设审查人拦截报价、成交断言和不重复发奖保证。仅存草稿。\" --run --provider ollama",
    "screenshot": "https://raw.githubusercontent.com/jnMetaCode/agency-orchestrator/bf2c9f85f252d60812523443ac368b38f532fb38/docs/screenshots/studio-workflows-zh.png",
    "screenshotLabel": "Studio · 工作流模板和执行入口",
    "total": 86,
    "version": "",
    "pushed": "2026-12-03T14:19:59Z"
  },
  {
    "name": "Google ADK",
    "repo": "google/adk-python",
    "sha": "ca937f769cd52d42bbdb5ee87c51d3014f79171b",
    "stars": 22641,
    "license": "Apache-2.0",
    "score": [
      32,
      25,
      18,
      10
    ],
    "client": "本机 Python，adk web 调试",
    "inference": "Gemini 等云模型，本机端点可经 LiteLLM 接入，需核对工具协议",
    "mode": "Workflow 或智能体交接",
    "handoff": "按 Workflow 顺序或委派子代理，用会话事件传递进度。",
    "storage": "会话服务可选内存或数据库，原始文件和输出另接 ArtifactService。",
    "recovery": "开启 ResumabilityConfig，带原 invocation ID 继续。恢复时工具可能重复调用。",
    "borrow": "用事件记录让人分辨“已执行”和“正在等待材料”。",
    "steps": [
      "输入事件",
      "提取范围",
      "请求补件",
      "恢复原调用",
      "核对记录"
    ],
    "proof": [
      "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/README.md",
      "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/docs/guides/apps/resumability/index.md",
      "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/src/google/adk/models/lite_llm.py",
      "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/src/google/adk/sessions/database_session_service.py"
    ],
    "status": "源码或文档可见",
    "command": "在 adk web 载入已启用恢复的 Workflow，输入 U01.md，要求外部确认前等待。返回“暂无日志”后，检查 Events 里同一任务继续且未多写成稿。",
    "screenshot": "https://raw.githubusercontent.com/google/adk-python/ca937f769cd52d42bbdb5ee87c51d3014f79171b/assets/adk-web-dev-ui-function-call.png",
    "screenshotLabel": "ADK Web · Events 与左侧执行图",
    "total": 85,
    "version": "",
    "pushed": "2026-12-13T00:28:00Z"
  },
  {
    "name": "Pydantic AI",
    "repo": "pydantic/pydantic-ai",
    "sha": "a710693104df41d7b9ba1459b243667735b9641b",
    "stars": 21672,
    "license": "MIT",
    "score": [
      32,
      26,
      16,
      10
    ],
    "client": "本机 Python，耐久执行另接服务",
    "inference": "本机 Ollama 或云 API，逐个 Agent 设置",
    "mode": "显式委派＋校验",
    "handoff": "定义结构化输出，代理可调另一个代理。DeferredToolRequests 将审批送回调用端。",
    "storage": "消息历史、原件和导出由应用负责。选用 Temporal 后另有工作流历史。",
    "recovery": "工具批准后接回结果。进程重启恢复依赖另配持久层。",
    "borrow": "把预算、日志都设为可空字段。报价缺依据时应校验失败。",
    "steps": [
      "咨询",
      "限定字段",
      "审稿工具",
      "等待批准",
      "输出结构化草案"
    ],
    "proof": [
      "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/README.md",
      "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/multi-agent-applications.md",
      "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/models/ollama.md",
      "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/durable_execution/temporal.md",
      "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/deferred-tools.md"
    ],
    "status": "源码或文档可见",
    "command": "用 Agent 读取 U01.md，输出 reported、unknown、sample、next，budget 允许空。构造一个擅填预算的输出，要求校验器拒绝，合法空值应通过。",
    "screenshot": "https://raw.githubusercontent.com/pydantic/pydantic-ai/a710693104df41d7b9ba1459b243667735b9641b/docs/img/logfire-evals-case-trace.png",
    "screenshotLabel": "Logfire · 单条评估的调用明细",
    "total": 84,
    "version": "",
    "pushed": "2026-12-13T10:03:14Z"
  },
  {
    "name": "Mastra",
    "repo": "mastra-ai/mastra",
    "sha": "1c97f4e823ea0df241ac136142205e035b0cc820",
    "stars": 30165,
    "license": "Apache-2.0，ee 另列",
    "score": [
      31,
      26,
      18,
      8
    ],
    "client": "本机 TypeScript + Studio",
    "inference": "Ollama 或云端模型按 Agent 配置",
    "mode": "步骤条件＋代理调用",
    "handoff": "工作流按步骤传结构化结果，suspend 暂停，resumeData 送回审批意见。",
    "storage": "保存运行快照前要配置存储。咨询原文及最终文件由调用方保留。",
    "recovery": "按 runId 找回指定步骤，区分等待输入与执行失败。",
    "borrow": "把“没有日志”设计成允许保存的正常分支。",
    "steps": [
      "导入原话",
      "核验前提",
      "suspend",
      "输入理由",
      "resume"
    ],
    "proof": [
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/README.md",
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/suspend-and-resume.mdx",
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/models/providers/ollama.mdx",
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/human-in-the-loop.mdx",
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/LICENSE.md",
      "https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/overview.mdx"
    ],
    "status": "源码或文档可见",
    "command": "建两个 step，第一步读 U01.md，第二步缺日志即 suspend。用同一 runId 带“仅给状态样件”恢复，检查未重做提取且结论仍为待证。",
    "screenshot": "https://raw.githubusercontent.com/mastra-ai/mastra/1c97f4e823ea0df241ac136142205e035b0cc820/docs/static/img/guides/build-an-eval-loop/failed-case-judge-reason.png",
    "screenshotLabel": "Studio · 单条失败案例与评审理由",
    "total": 83,
    "version": "",
    "pushed": "2026-12-13T06:44:37Z"
  },
  {
    "name": "DeerFlow",
    "repo": "bytedance/deer-flow",
    "sha": "09a9b755e008a8aa48e34288f722bab75ca89d36",
    "stars": 86405,
    "license": "MIT",
    "score": [
      31,
      25,
      16,
      10
    ],
    "client": "本机 Docker 或本地前后端",
    "inference": "config.yaml 可接自托管 vLLM 与远端服务",
    "mode": "主代理委派＋显式模型配置",
    "handoff": "主代理指派子任务，按父线程和子任务标识查看历史。",
    "storage": "工作目录保存文件，普通子代理的可选历史保存在宿主 SQLite。",
    "recovery": "启用 checkpoint_enabled 后可查子历史。该项仅支持 SQLite，留痕不保证跨进程续跑。",
    "borrow": "把样件生成和反证清单分到两个独立子任务。",
    "steps": [
      "主线程",
      "分派两项",
      "回收文件",
      "查子历史",
      "人核对"
    ],
    "proof": [
      "https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/README.md",
      "https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/guide/subagents.md",
      "https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/guide/configuration.md",
      "https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/backend/docs/checkpoint-retention-contract.md"
    ],
    "status": "源码或文档可见",
    "command": "开启 SQLite 子任务历史，输入 U01.md，分派“列证据”和“提出反例”，禁止外发。要求父线程列两个子任务来源，未见日志的说法不得写成已复现。",
    "screenshot": "https://raw.githubusercontent.com/bytedance/deer-flow/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/images/composer-mentions.png",
    "screenshotLabel": "Composer · 选择技能与引用材料",
    "total": 82,
    "version": "",
    "pushed": "2026-12-13T09:56:31Z"
  },
  {
    "name": "OpenAI Agents SDK",
    "repo": "openai/openai-agents-python",
    "sha": "f997fdc44f9a99b6c41d5b75ea59620100144c58",
    "stars": 31190,
    "license": "MIT",
    "score": [
      31,
      24,
      17,
      10
    ],
    "client": "本机 Python SDK",
    "inference": "默认远端。接本机兼容服务要自配 Provider 或 LiteLLM，另查追踪去向。",
    "mode": "handoffs 或代理作为工具",
    "handoff": "handoff 转移当前处理权，as_tool 保留主管。两种方式不要混为一谈。",
    "storage": "会话可选 SQLite。RunState 要专门序列化，原始文档与交付稿由调用方保存。",
    "recovery": "待审批时保存 RunState，approve 或 reject 后重新交给 Runner。",
    "borrow": "让审查者作为工具只给反例，最终文本由同一负责人把关。",
    "steps": [
      "主管接件",
      "审查工具",
      "RunState",
      "人退回",
      "主管修订"
    ],
    "proof": [
      "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/README.md",
      "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/human_in_the_loop.md",
      "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/multi_agent.md",
      "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/sessions/advanced_sqlite_session.md",
      "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/models/index.md"
    ],
    "status": "源码或文档可见",
    "command": "把 U01.md 交给主管，用 as_tool 让审查者找一句无证据保证。给写出工具标记 needs_approval，拒绝后核对写入次数为零，保留 RunState。",
    "screenshot": "https://cdn.openai.com/API/docs/images/orchestration.png",
    "screenshotLabel": "README · Tracing 调用关系，外部原图未注明版本",
    "total": 82,
    "version": "",
    "pushed": "2026-12-13T06:21:18Z"
  },
  {
    "name": "Eigent",
    "repo": "eigent-ai/eigent",
    "sha": "ab67a3508d9c855f457839e85994cd3b0feafb1b",
    "stars": 16006,
    "license": "Apache-2.0",
    "score": [
      31,
      25,
      15,
      10
    ],
    "client": "本机桌面应用及后端，可选托管",
    "inference": "可接 Ollama、LM Studio 或云端 API",
    "mode": "任务拆分＋多工作者",
    "handoff": "Workforce 把需求拆为子任务，工作者使用各自工具。工具跨界操作另需授权。",
    "storage": "原件和产物在工作区。嵌入式执行器的工具调用可写 SQLiteRunJournal。",
    "recovery": "检查点围绕工具调用设置。若操作结果不确定，应先查日志再重试。",
    "borrow": "将“写得怎么样”与“是否已经写入”分别核对。",
    "steps": [
      "任务拆分",
      "两人分工",
      "工具检查点",
      "核对文件",
      "交付预览"
    ],
    "proof": [
      "https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/README.md",
      "https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/run_runtime/tool_checkpoint.py",
      "https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/model/provider_wait.py",
      "https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/utils/workspace_paths.py"
    ],
    "status": "源码或文档可见",
    "command": "本地工作区仅放 U01.md，令两名工作者分别生成待证表和追问稿，禁止外发。检查两个文件、原文未变，并从运行记录核对保存次数。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 81,
    "version": "",
    "pushed": "2026-12-10T10:14:35Z"
  },
  {
    "name": "n8n",
    "repo": "n8n-io/n8n",
    "sha": "62f9362faa80d5e1bc160641f6c78eebc75050ef",
    "stars": 214008,
    "license": "Sustainable Use，企业代码另列",
    "score": [
      32,
      25,
      16,
      7
    ],
    "client": "本机容器，浏览器编排",
    "inference": "Ollama Chat Model 和远端模型节点可分别设定",
    "mode": "条件节点＋AI Agent Tool",
    "handoff": "可让 Agent 调用子 Agent，或用 IF 确定分支。Wait 节点可接收表单回传。",
    "storage": "输入和输出可随执行数据写入实例数据库，留存期限视设置，交付稿需另存。",
    "recovery": "Executions 查看失败运行，支持重试。重跑前检查是否已有写出记录。",
    "borrow": "把所有对外节点放在人工确认之后，先用本机文件替代。",
    "steps": [
      "Manual Trigger",
      "摘录",
      "IF 缺件",
      "Wait",
      "本地存稿"
    ],
    "proof": [
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md",
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/nodes-langchain/nodes/llms/LMChatOllama/LmChatOllama.node.ts",
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/nodes-base/nodes/Wait/Wait.node.ts",
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/nodes-langchain/nodes/agents/Agent/AgentTool.node.ts",
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/LICENSE.md",
      "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/cli/src/commands/execution/retry.ts"
    ],
    "status": "源码或文档可见",
    "command": "Manual Trigger 填 U01.md，IF 发现缺日志后走 Wait，表单选“退回”。在 Executions 查看分支，必须没有经过交付节点。",
    "screenshot": "https://raw.githubusercontent.com/n8n-io/n8n/62f9362faa80d5e1bc160641f6c78eebc75050ef/assets/n8n-screenshot-readme.png",
    "screenshotLabel": "Editor · 触发、分支与后续动作",
    "total": 80,
    "version": "",
    "pushed": "2026-12-13T10:01:44Z"
  },
  {
    "name": "AgentScope",
    "repo": "agentscope-ai/agentscope",
    "sha": "64e1ac65338a71e6f115461d03938d3eca522dbf",
    "stars": 37497,
    "license": "Apache-2.0",
    "score": [
      30,
      25,
      15,
      10
    ],
    "client": "本机 Python，可参考 Web UI 示例",
    "inference": "Ollama 或供应商 API，按角色绑定",
    "mode": "SOP 依序执行＋多角色消息",
    "handoff": "SOP 引擎将恢复事件发给停住的步骤，按步管理尝试次数。",
    "storage": "原件由调用方保存。应用层有会话存储模型，单脚本还需明确保存运行状态与产物。",
    "recovery": "有中断和恢复事件，跨进程恢复能力取决于保存方案。",
    "borrow": "限定每一项返工的重试数，超出后只保留争议点。",
    "steps": [
      "原话",
      "SOP 拆解",
      "审核消息",
      "补件事件",
      "待人处理"
    ],
    "proof": [
      "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/README.md",
      "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/scripts/model_examples/ollama_multiagent.py",
      "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/src/agentscope/sop/_engine.py",
      "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/src/agentscope/app/storage/_model/_session.py"
    ],
    "status": "源码或文档可见",
    "command": "按 SOP 接受 U01.md，给审查步骤设一次补问。返回“暂无日志”，核对审查没有循环追问，输出只含待验证说法和下一步。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 80,
    "version": "",
    "pushed": "2026-12-10T10:36:29Z"
  },
  {
    "name": "Dify",
    "repo": "langgenius/dify",
    "sha": "1d0521d7f83938c9dd56d432c3610b37e6970603",
    "stars": 162954,
    "license": "Dify 定制许可",
    "score": [
      32,
      24,
      15,
      7
    ],
    "client": "本机 Docker Compose，浏览器操作",
    "inference": "通过模型供应商插件接本机服务或云模型，需核对插件配置",
    "mode": "工作流分支＋节点选模",
    "handoff": "以变量连接 LLM、条件与 Human Input。多个 LLM 节点本身不能证明智能体协作。",
    "storage": "自托管实例保存运行和表单数据，附件随存储后端，远端节点会接收其输入。",
    "recovery": "Human Input 等待回复或转超时分支。表单超时和模型超时需分别处理。",
    "borrow": "将“补日志”和“仅做交互样件”设为明确的表单选择。",
    "steps": [
      "输入",
      "LLM 摘要",
      "Human Input",
      "补件或限范围",
      "输出"
    ],
    "proof": [
      "https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/README.md",
      "https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/models/human_input.py",
      "https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/core/workflow/llm_node.py",
      "https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/controllers/console/app/workflow_run.py",
      "https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/LICENSE",
      "https://github.com/langgenius/dify-docs/blob/2406dc3eeb99db3861091fea50609560959de68f/en/self-host/use-dify/nodes/human-input.mdx"
    ],
    "status": "源码或文档可见",
    "command": "在 Workflow 输入 U01.md，经 LLM 提取缺口，Human Input 选“仅做交互样件”。查看 Tracing 确认未走已复现路径，保留表单值。",
    "screenshot": "https://raw.githubusercontent.com/langgenius/dify-docs/2406dc3eeb99db3861091fea50609560959de68f/images/develop-plugin/dev-guide/agent-strategy-tracing-log.png",
    "screenshotLabel": "Conversation Log › Tracing · Dify 文档库 2406dc3",
    "total": 78,
    "version": "",
    "pushed": "2026-12-13T10:08:47Z"
  },
  {
    "name": "Langflow",
    "repo": "langflow-ai/langflow",
    "sha": "cd11f71272941a78ba40f7139026988d90a47eaf",
    "stars": 157246,
    "license": "MIT",
    "score": [
      30,
      25,
      12,
      10
    ],
    "client": "本机 Python 或容器，浏览器画布",
    "inference": "Ollama 组件与云模型可各绑一个 Agent",
    "mode": "画布固定＋代理工具",
    "handoff": "Agent 切到 Tool Mode 后可供另一个 Agent 调用。",
    "storage": "会话按 session_id 存消息到数据库。原件及交付物另存，消息记录不能替代步骤快照。",
    "recovery": "Monitor 查消息与组件执行记录，未确认任意失败点原位恢复。",
    "borrow": "让反证代理收到精简摘录，检查传入字段有无多余信息。",
    "steps": [
      "Chat Input",
      "主代理",
      "审查工具",
      "主代理整合",
      "Chat Output"
    ],
    "proof": [
      "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/README.md",
      "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/Develop/session-id.mdx",
      "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/API-Reference/api-monitor.mdx",
      "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/src/bundles/ollama/README.md",
      "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/Agents/agents-tools.mdx"
    ],
    "status": "源码或文档可见",
    "command": "在 Playground 用会话 U01 输入 U01.md，将审稿 Agent 设为 Tool Mode。要求主代理必须调用它，核对 Monitor 中的实际调用和一条反证。",
    "screenshot": "https://raw.githubusercontent.com/langflow-ai/langflow/cd11f71272941a78ba40f7139026988d90a47eaf/docs/static/img/agent-example-agent-as-tool.png",
    "screenshotLabel": "Agent › Tool Mode · 双代理连线",
    "total": 77,
    "version": "",
    "pushed": "2026-12-13T01:59:44Z"
  },
  {
    "name": "Cherry Studio",
    "repo": "CherryHQ/cherry-studio",
    "sha": "1fa4611dbb5ad63a71de45b3086f9963d8ec29a0",
    "stars": 54384,
    "license": "AGPL-3.0",
    "score": [
      29,
      26,
      11,
      9
    ],
    "client": "macOS、Windows 或 Linux 桌面端",
    "inference": "模型服务页连接 Ollama、LM Studio 和远端 API",
    "mode": "人工对照或指定智能体",
    "handoff": "手动传递脱敏摘要最直接。每个 Agent 可设模型、工作区和工具权限，未据此推断自动路由。",
    "storage": "本地会话和工作区留痕。发给远端的内容仍进入对应服务。",
    "recovery": "Claude Code 或 Pi Durable 有有效检查点时可 Fork。Local Agents 不支持原生 Fork。",
    "borrow": "用同一份摘录并排比较本机与云端回答，手动标注新增事实。",
    "steps": [
      "本地摘要",
      "人工脱敏",
      "远端质疑",
      "逐句核对",
      "导出"
    ],
    "proof": [
      "https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/README.md",
      "https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/src/main/data/api/handlers/providers.ts",
      "https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/src/renderer/utils/providerSettings.ts",
      "https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/docs/dev/references/ai/agent-session-fork.md",
      "https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/docs/dev/references/ai/agent-session-architecture.md"
    ],
    "status": "源码或文档可见",
    "command": "在 Model Provider 接本机和远端模型，先发 U01.md 给本机，仅把摘要交给远端审查。两份答案并排，对每条保证找原文依据，无依据即标红。",
    "screenshot": "https://raw.githubusercontent.com/CherryHQ/cherry-studio/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/.github/images/readme/provider-light-en.webp",
    "screenshotLabel": "Settings › Model Provider · 多个模型服务",
    "total": 75,
    "version": "",
    "pushed": "2026-12-13T10:04:04Z"
  },
  {
    "name": "AI Solution Copilot",
    "repo": "lalala613lys/ai-solution-copilot",
    "sha": "16934a4ebf844b12720c97e6f41add46da4415da",
    "stars": 2,
    "license": "未识别许可证",
    "score": [
      39,
      12,
      13,
      3
    ],
    "client": "本机 React、FastAPI 或 Docker",
    "inference": "源码仅实现远端 DeepSeek，未确认本地推理",
    "mode": "多角色固定流程",
    "handoff": "Requirement 提出缺口，Clarification 暂停。设计、成本、Reviewer、人工审批和 Proposal 分工。",
    "storage": "项目存储及检查点在进程内，部分记忆写 JSON，建议书可导出。",
    "recovery": "可在进程中继续，重启丢失检查点。仓库未识别明确许可证，仅作机制参照。",
    "borrow": "只取“识别缺口→追问→人工确认”，删除无依据的自动成本估算。",
    "steps": [
      "需求",
      "澄清中断",
      "方案",
      "Reviewer",
      "人决定是否导出"
    ],
    "proof": [
      "https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/README.md",
      "https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/backend/app/graph/workflow.py",
      "https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/docs/AGENT_DESIGN.md",
      "https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/backend/app/services/llm_provider.py"
    ],
    "status": "源码或文档可见",
    "command": "启动前后端，在需求页粘贴 U01.md。先确认触发澄清，再回填“预算未知、无日志”。如仍自动给出报价，记录为失败并在审批处退回。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 67,
    "version": "",
    "pushed": "2026-09-09T07:21:18Z"
  },
  {
    "name": "Claude Code Game Studios",
    "repo": "Donchitos/Claude-Code-Game-Studios",
    "sha": "abc0de79d6ceb0b5d7aa693945849b3937afbe6a",
    "stars": 43073,
    "license": "MIT",
    "score": [
      36,
      10,
      10,
      8
    ],
    "client": "本地项目内的 Claude Code 技能与钩子",
    "inference": "由宿主调用模型，默认基于 Claude。未核得本机模型接入。",
    "mode": "指定技能与游戏岗位",
    "handoff": "UX 设计者写规格，/ux-review 根据 UX 文稿、GDD 和可访问性要求给出判定。",
    "storage": "设计文稿在项目目录，钩子记录调用。原文随宿主上下文处理。",
    "recovery": "保留规格及审查结果再重审。缺乏底层技术证据时可判 NOT ASSESSED。",
    "borrow": "把“无法判断”设为合法审查结果，禁止把资料不齐当作通过。",
    "steps": [
      "咨询",
      "UX 规格",
      "/ux-review",
      "标注无法判断",
      "补件"
    ],
    "proof": [
      "https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/README.md",
      "https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/ux-review/SKILL.md",
      "https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/templates/ux-spec.md",
      "https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/agents/ux-designer.md"
    ],
    "status": "源码或文档可见",
    "command": "将 U01.md 整成只有三项状态的 UX 规格，再运行 /ux-review U01.md。要求列出无判据的项目，若直接判已消除重复发奖则不通过。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 64,
    "version": "",
    "pushed": "2026-11-09T23:33:14Z"
  },
  {
    "name": "需求评估助手",
    "repo": "Frog1205/demand-evaluator",
    "sha": "fec8b0f5701921ac43c27ed9dc07f8532ca2a570",
    "stars": 2,
    "license": "未识别许可证",
    "score": [
      35,
      11,
      6,
      2
    ],
    "client": "本机 Node 服务及浏览器表单",
    "inference": "服务端 .env 固定供应商。支持兼容 API，未核实本地模型。",
    "mode": "单模型服务",
    "handoff": "表单汇总客户描述，服务器一次生成追问、交付建议和风险，未核得角色交接。",
    "storage": "开启 STORE_EVALUATIONS 后写入 data/evaluations.json。默认不依赖这份记录。",
    "recovery": "能保存部分评估结果，未确认断点或审批恢复，复跑需手动核对差异。未识别许可证。",
    "borrow": "把预算、决策权和验收边界放在同一张受理单。",
    "steps": [
      "填写咨询",
      "单模型评估",
      "关键追问",
      "人工删去推测报价"
    ],
    "proof": [
      "https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/README.md",
      "https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/server.js",
      "https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/public/index.html"
    ],
    "status": "源码或文档可见",
    "command": "本地执行 npm run dev 后输入 U01.md，预算留空。检查追问是否涵盖录屏、日志与验收人。模型的建议价格不可成为客户预算，出现混淆记失败。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 54,
    "version": "",
    "pushed": "2026-08-02T10:41:21Z"
  },
  {
    "name": "Naksha Studio",
    "repo": "Adityaraj0421/naksha-studio",
    "sha": "f5275255d1c5417026508c5e294cf6d27ec8809d",
    "stars": 360,
    "license": "MIT",
    "score": [
      28,
      10,
      5,
      8
    ],
    "client": "本机 Claude Code 插件，审稿可接 Figma",
    "inference": "由宿主模型处理。Figma 是材料接口，未核得独立本地推理。",
    "mode": "命令选审查流程",
    "handoff": "/ux-audit 先拆 brief 再比对设计文件，未证明存在独立多模型交接。",
    "storage": "原件在授权 Figma 文件或本地，报告随宿主会话，需另存核查版本。",
    "recovery": "可对同一文件重新检查，不保证步骤恢复。没有实际设计文件时只可提问。",
    "borrow": "用稿件检查表判定是否包含等待、成功、未知三态，排除后台正确性判断。",
    "steps": [
      "简报",
      "确认有设计稿",
      "核对状态",
      "列缺口",
      "人工验收"
    ],
    "proof": [
      "https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/README.md",
      "https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/commands/ux-audit.md",
      "https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/commands/design-review.md"
    ],
    "status": "源码或文档可见",
    "command": "先给 U01.md，不授权任何设计稿，只准列待补材料。再用自建空白样稿执行 /ux-audit 领奖需含等待、成功、结果未知三态。必须报告缺失，不能说已验证后台。",
    "screenshot": "",
    "screenshotLabel": "",
    "total": 51,
    "version": "",
    "pushed": "2026-10-18T08:51:42Z"
  }
];
