# 哪些工具能把一句咨询变成可以复核的试单
2026-12-13 · 北京时间 · GitHub 源码和文档快照

输入 U01 来自一段虚构咨询。“首次领奖后断网重试，怕重复发奖。能帮看流程吗？”仅有转述，缺日志和预算承诺。先用本地模型拟六栏草稿，再交远端复核，分别核对已知、待证、样件、需补材料、拒绝保证和下一步。**即使界面提示两次，实际是否到账两次仍需同一领取标识下的流水。** 至少保留原话、模型草稿、反例和退回稿。已发出却没有收到响应的请求先查记录。

## 一、排名总表

这份顺序回答哪一项技术最值得移植。为可追溯的试单流程选型时，业务适配看能否表达受理、缺证、样件和退回。若只看现成的售前表单，AI Solution Copilot 更直接，源码却只有一个远端供应商，且项目状态依赖当前进程。若更看重本地图形界面，优先复看 Agency Orchestrator 与 Eigent。

| 排名 | 仓库 | 适配 /40 | 模型 /30 | 恢复 /20 | 维护 /10 | 总分 | Stars | 取证状态 |
| ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| 1 | [LangGraph](https://github.com/langchain-ai/langgraph) | 35 | 27 | 20 | 10 | 92 | 46260 | 实测受限 |
| 2 | [CrewAI](https://github.com/crewAIInc/crewAI) | 35 | 27 | 19 | 10 | 91 | 61814 | 实测受限 |
| 3 | [Haystack](https://github.com/deepset-ai/haystack) | 34 | 27 | 18 | 10 | 89 | 27215 | 实测受限 |
| 4 | [Agno](https://github.com/agno-agi/agno) | 32 | 26 | 18 | 10 | 86 | 43483 | 源码或文档可见 |
| 5 | [Agency Orchestrator](https://github.com/jnMetaCode/agency-orchestrator) | 33 | 26 | 18 | 9 | 86 | 2557 | 源码或文档可见 |
| 6 | [Google ADK](https://github.com/google/adk-python) | 32 | 25 | 18 | 10 | 85 | 22641 | 源码或文档可见 |
| 7 | [Pydantic AI](https://github.com/pydantic/pydantic-ai) | 32 | 26 | 16 | 10 | 84 | 21672 | 源码或文档可见 |
| 8 | [Mastra](https://github.com/mastra-ai/mastra) | 31 | 26 | 18 | 8 | 83 | 30165 | 源码或文档可见 |
| 9 | [DeerFlow](https://github.com/bytedance/deer-flow) | 31 | 25 | 16 | 10 | 82 | 86405 | 源码或文档可见 |
| 10 | [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | 31 | 24 | 17 | 10 | 82 | 31190 | 源码或文档可见 |
| 11 | [Eigent](https://github.com/eigent-ai/eigent) | 31 | 25 | 15 | 10 | 81 | 16006 | 源码或文档可见 |
| 12 | [n8n](https://github.com/n8n-io/n8n) | 32 | 25 | 16 | 7 | 80 | 214008 | 源码或文档可见 |
| 13 | [AgentScope](https://github.com/agentscope-ai/agentscope) | 30 | 25 | 15 | 10 | 80 | 37497 | 源码或文档可见 |
| 14 | [Dify](https://github.com/langgenius/dify) | 32 | 24 | 15 | 7 | 78 | 162954 | 源码或文档可见 |
| 15 | [Langflow](https://github.com/langflow-ai/langflow) | 30 | 25 | 12 | 10 | 77 | 157246 | 源码或文档可见 |
| 16 | [Cherry Studio](https://github.com/CherryHQ/cherry-studio) | 29 | 26 | 11 | 9 | 75 | 54384 | 源码或文档可见 |
| 17 | [AI Solution Copilot](https://github.com/lalala613lys/ai-solution-copilot) | 39 | 12 | 13 | 3 | 67 | 2 | 源码或文档可见 |
| 18 | [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | 36 | 10 | 10 | 8 | 64 | 43073 | 源码或文档可见 |
| 19 | [需求评估助手](https://github.com/Frog1205/demand-evaluator) | 35 | 11 | 6 | 2 | 54 | 2 | 源码或文档可见 |
| 20 | [Naksha Studio](https://github.com/Adityaraj0421/naksha-studio) | 28 | 10 | 5 | 8 | 51 | 360 | 源码或文档可见 |

**分数是针对 U01 的人工判断。** 四项满分已按权重分配，直接求和。同分按仓库快照的 Stars 从高到低排。分差很小的工具宜视为同一档，不从分数推导转化率、节时或胜率。框架能在代码里清楚表达步骤，也可能需要比现成客户端更多的接线工作。

| 维度 | 高分依据 | 降分依据 |
| --- | --- | --- |
| 业务适配 40 | 36–40 有对应的售前诊断、方案评审或游戏 UX 审核入口。30–35 可编排结构化摘录、追问、样件与反证。 | 低于 30 只能覆盖一个步骤或需另给原型、人工接力。 |
| 本地和远端 30 | 25–30 两种端点和多角色分配均有线索，或能明确进行本机与远端对照。 | 15–24 依赖适配器、插件或额外配置。低于 15 仅核得单一路径、宿主或手工交接。 |
| 追踪与恢复 20 | 18–20 可定位等待点并找回运行状态，能明确处理返工。 | 12–17 依赖外部存储、仅局部续跑或要另接审批。低于 12 多为日志、重审或有限分支。 |
| 维护与许可 10 | 9–10 近期推送、可读示例及明确许可。 | 7–8 权限分层、自定义授权或宿主插件依赖。无明确许可时至多 3，限于阅读和比较。 |

## 二、逐项图解

箭头均为 U01 **机制示意**。仓库 SHA 是检查文档的版本，试跑包版本单列。原图来自固定提交，证明当时的示例界面，不能推断当前安装版本或本轮试跑的截图。项目内没有取得可确认的配图时只保留示意。首三项在固定节点间传递任务，本次未测试自主择模、自由协作或真实人工签字。其余均未在本机完成端到端试跑。

### 1 · LangGraph

**本地摘录 → 保存草稿 → 远端核对 → interrupt 等人 → 确认后导出**

[langchain-ai/langgraph @ 288f4046](https://github.com/langchain-ai/langgraph/tree/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db) · MIT · 实测受限 · 试跑包 1.3.3

- **执行和推理**　本机 Python 图，Studio 可选  /  每个节点接 Ollama 或远端 API，需自行接线
- **交接**　节点指定＋条件分支。StateGraph 用共享状态把原话、草稿和质疑分别交给三个节点。
- **存放和恢复**　原件留在本机。启用 SqliteSaver 后按 thread_id 保存状态，导出另写。用同一线程 Command(resume=…) 继续。中断节点会从头执行，写文件、发送等操作需去重。
- **值得借用**　把“等待同意”单列一个节点，审批前只生成草稿。
- **证据**　[README.md](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md) · [types.py](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/langgraph/langgraph/types.py) · [\_\_init\_\_.py](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/checkpoint-sqlite/langgraph/checkpoint/sqlite/__init__.py) · [multi-agent-collaboration.ipynb](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/examples/multi_agent/multi-agent-collaboration.ipynb) · [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

[Studio 示例 · 左侧图节点与右侧线程 · 官方示例原图](https://raw.githubusercontent.com/langchain-ai/langgraph/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/cli/js-examples/static/studio.png)

### 2 · CrewAI

**受理人 → 起草人 → 复核人 → human_feedback → 修订或交付**

[crewAIInc/crewAI @ a3bed5ba](https://github.com/crewAIInc/crewAI/tree/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150) · MIT · 实测受限 · 试跑包 1.6.1

- **执行和推理**　本机 Python Flow 或 CLI  /  角色可分配 Ollama、LM Studio 或云端模型
- **交接**　角色固定＋流程分派。Crew 分角色，Flow 用 listen、router 和 human_feedback 串联初稿、审查与退回。
- **存放和恢复**　原件由应用管理。Flow 可用 SQLite 持久化，检查点另选 JSON 或 SQLite。从检查点恢复或分支。自动写入若失败可能只记日志，关键步骤需读回。
- **值得借用**　将退回理由和原文一同传回起草者，保留修改前后的说法。
- **证据**　[README.md](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md) · [checkpointing.mdx](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/edge/en/concepts/checkpointing.mdx) · [human-feedback-in-flows.mdx](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/edge/en/learn/human-feedback-in-flows.mdx) · [sqlite.py](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/flow/persistence/sqlite.py)

[Checkpoint TUI · 检查点树 · 官方示例原图](https://raw.githubusercontent.com/crewAIInc/crewAI/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/images/checkpoint-tui-tree.png)

### 3 · Haystack

**读取转述 → 识别缺口 → 保存快照 → 复核组件 → 人工收口**

[deepset-ai/haystack @ ec258fcb](https://github.com/deepset-ai/haystack/tree/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72) · Apache-2.0 · 实测受限 · 试跑包 3.6.0

- **执行和推理**　本机 Python Pipeline  /  OllamaChatGenerator 和云端生成器分别配置
- **交接**　组件固定＋条件路由。组件按端口传值，ConditionalRouter 按条件分支。需要自主委派时另用 AgentTool。
- **存放和恢复**　输入由调用方保存。断点把中间结果放入快照，默认不会写文件，需启用落盘或回调。从 PipelineSnapshot 接续。断点本身不提供审批界面，也不保证外部调用只执行一次。
- **值得借用**　在核对组件前保存输入，失败时只重跑核对。
- **证据**　[README.md](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/README.md) · [pipeline-breakpoints.mdx](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/concepts/pipelines/pipeline-breakpoints.mdx) · [conditionalrouter.mdx](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/pipeline-components/routers/conditionalrouter.mdx) · [ollamachatgenerator.mdx](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/pipeline-components/generators/ollamachatgenerator.mdx) · [tracing.mdx](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/development/tracing.mdx) · [multi-agent-systems.mdx](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/docs/concepts/agents/multi-agent-systems.mdx)

[Tracing · Jaeger 中的组件耗时 · 官方示例原图](https://raw.githubusercontent.com/deepset-ai/haystack/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/static/img/jaeger-trace-timeline.png)

### 4 · Agno

**Team 接件 → 成员提问 → 编写范围 → 工具待确认 → 继续同一运行**

[agno-agi/agno @ e699dd45](https://github.com/agno-agi/agno/tree/e699dd45f12f5f54b4570b9571e353c45611db53) · Apache-2.0 · 源码或文档可见

- **执行和推理**　本机 Python，可部署 AgentOS  /  按 Agent 选 Ollama 或云模型
- **交接**　团队委派＋工作流。Team 可把子任务交给成员。固定顺序用 Workflow，敏感工具单独申请确认。
- **存放和恢复**　样例把会话存入本机 SQLite，AgentOS 也可搭配 PostgreSQL。须另存原始咨询。待确认工具用 continue_run 接回，仍需检查写入是否已成功。
- **值得借用**　让负责人只批准“输出试单范围”，杜绝助手自行承诺实施。
- **证据**　[README.md](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/README.md) · [multi\_agent\_team.py](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/multi_agent_team.py) · [human\_in\_the\_loop.py](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/human_in_the_loop.py) · [README.md](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/90_models/ollama/README.md) · [sequential\_workflow.py](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/cookbook/00_quickstart/sequential_workflow.py)

### 5 · Agency Orchestrator

**原话 → 专家分工 → 逐步存稿 → 验收员 → 指定步骤返工**

[jnMetaCode/agency-orchestrator @ bf2c9f85](https://github.com/jnMetaCode/agency-orchestrator/tree/bf2c9f85f252d60812523443ac368b38f532fb38) · Apache-2.0 · 源码或文档可见

- **执行和推理**　本机 ao 命令或 ao web 的 Studio  /  本地 Ollama、云端 API 或已配置的 CLI，可给审核步骤单配模型
- **交接**　步骤覆盖＋角色编排。YAML 定义输入、依赖和验收条件，执行器将前序输出传给指定角色。
- **存放和恢复**　输入文件留在项目目录，过程与结果写入 ao-output。--resume 接续，--from 选步骤，--feedback 带上旧稿与意见。检查下游是否复用过期内容。
- **值得借用**　把退回精确到一句承诺，限定只返工审查之后的步骤。
- **证据**　[README.md](https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/README.md) · [executor.ts](https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/src/core/executor.ts) · [resume.ts](https://github.com/jnMetaCode/agency-orchestrator/blob/bf2c9f85f252d60812523443ac368b38f532fb38/test/resume.ts)

[Studio · 工作流模板和执行入口 · 官方示例原图](https://raw.githubusercontent.com/jnMetaCode/agency-orchestrator/bf2c9f85f252d60812523443ac368b38f532fb38/docs/screenshots/studio-workflows-zh.png)

### 6 · Google ADK

**输入事件 → 提取范围 → 请求补件 → 恢复原调用 → 核对记录**

[google/adk-python @ ca937f76](https://github.com/google/adk-python/tree/ca937f769cd52d42bbdb5ee87c51d3014f79171b) · Apache-2.0 · 源码或文档可见

- **执行和推理**　本机 Python，adk web 调试  /  Gemini 等云模型，本机端点可经 LiteLLM 接入，需核对工具协议
- **交接**　Workflow 或智能体交接。按 Workflow 顺序或委派子代理，用会话事件传递进度。
- **存放和恢复**　会话服务可选内存或数据库，原始文件和输出另接 ArtifactService。开启 ResumabilityConfig，带原 invocation ID 继续。恢复时工具可能重复调用。
- **值得借用**　用事件记录让人分辨“已执行”和“正在等待材料”。
- **证据**　[README.md](https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/README.md) · [index.md](https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/docs/guides/apps/resumability/index.md) · [lite\_llm.py](https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/src/google/adk/models/lite_llm.py) · [database\_session\_service.py](https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/src/google/adk/sessions/database_session_service.py)

[ADK Web · Events 与左侧执行图 · 官方示例原图](https://raw.githubusercontent.com/google/adk-python/ca937f769cd52d42bbdb5ee87c51d3014f79171b/assets/adk-web-dev-ui-function-call.png)

### 7 · Pydantic AI

**咨询 → 限定字段 → 审稿工具 → 等待批准 → 输出结构化草案**

[pydantic/pydantic-ai @ a7106931](https://github.com/pydantic/pydantic-ai/tree/a710693104df41d7b9ba1459b243667735b9641b) · MIT · 源码或文档可见

- **执行和推理**　本机 Python，耐久执行另接服务  /  本机 Ollama 或云 API，逐个 Agent 设置
- **交接**　显式委派＋校验。定义结构化输出，代理可调另一个代理。DeferredToolRequests 将审批送回调用端。
- **存放和恢复**　消息历史、原件和导出由应用负责。选用 Temporal 后另有工作流历史。工具批准后接回结果。进程重启恢复依赖另配持久层。
- **值得借用**　把预算、日志都设为可空字段。报价缺依据时应校验失败。
- **证据**　[README.md](https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/README.md) · [multi-agent-applications.md](https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/multi-agent-applications.md) · [ollama.md](https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/models/ollama.md) · [temporal.md](https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/durable_execution/temporal.md) · [deferred-tools.md](https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/deferred-tools.md)

[Logfire · 单条评估的调用明细 · 官方示例原图](https://raw.githubusercontent.com/pydantic/pydantic-ai/a710693104df41d7b9ba1459b243667735b9641b/docs/img/logfire-evals-case-trace.png)

### 8 · Mastra

**导入原话 → 核验前提 → suspend → 输入理由 → resume**

[mastra-ai/mastra @ 1c97f4e8](https://github.com/mastra-ai/mastra/tree/1c97f4e823ea0df241ac136142205e035b0cc820) · Apache-2.0，ee 另列 · 源码或文档可见

- **执行和推理**　本机 TypeScript + Studio  /  Ollama 或云端模型按 Agent 配置
- **交接**　步骤条件＋代理调用。工作流按步骤传结构化结果，suspend 暂停，resumeData 送回审批意见。
- **存放和恢复**　保存运行快照前要配置存储。咨询原文及最终文件由调用方保留。按 runId 找回指定步骤，区分等待输入与执行失败。
- **值得借用**　把“没有日志”设计成允许保存的正常分支。
- **证据**　[README.md](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/README.md) · [suspend-and-resume.mdx](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/suspend-and-resume.mdx) · [ollama.mdx](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/models/providers/ollama.mdx) · [human-in-the-loop.mdx](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/human-in-the-loop.mdx) · [LICENSE.md](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/LICENSE.md) · [overview.mdx](https://github.com/mastra-ai/mastra/blob/1c97f4e823ea0df241ac136142205e035b0cc820/docs/src/content/en/docs/workflows/overview.mdx)

[Studio · 单条失败案例与评审理由 · 官方示例原图](https://raw.githubusercontent.com/mastra-ai/mastra/1c97f4e823ea0df241ac136142205e035b0cc820/docs/static/img/guides/build-an-eval-loop/failed-case-judge-reason.png)

### 9 · DeerFlow

**主线程 → 分派两项 → 回收文件 → 查子历史 → 人核对**

[bytedance/deer-flow @ 09a9b755](https://github.com/bytedance/deer-flow/tree/09a9b755e008a8aa48e34288f722bab75ca89d36) · MIT · 源码或文档可见

- **执行和推理**　本机 Docker 或本地前后端  /  config.yaml 可接自托管 vLLM 与远端服务
- **交接**　主代理委派＋显式模型配置。主代理指派子任务，按父线程和子任务标识查看历史。
- **存放和恢复**　工作目录保存文件，普通子代理的可选历史保存在宿主 SQLite。启用 checkpoint_enabled 后可查子历史。该项仅支持 SQLite，留痕不保证跨进程续跑。
- **值得借用**　把样件生成和反证清单分到两个独立子任务。
- **证据**　[README.md](https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/README.md) · [subagents.md](https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/guide/subagents.md) · [configuration.md](https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/guide/configuration.md) · [checkpoint-retention-contract.md](https://github.com/bytedance/deer-flow/blob/09a9b755e008a8aa48e34288f722bab75ca89d36/backend/docs/checkpoint-retention-contract.md)

[Composer · 选择技能与引用材料 · 官方示例原图](https://raw.githubusercontent.com/bytedance/deer-flow/09a9b755e008a8aa48e34288f722bab75ca89d36/docs/images/composer-mentions.png)

### 10 · OpenAI Agents SDK

**主管接件 → 审查工具 → RunState → 人退回 → 主管修订**

[openai/openai-agents-python @ f997fdc4](https://github.com/openai/openai-agents-python/tree/f997fdc44f9a99b6c41d5b75ea59620100144c58) · MIT · 源码或文档可见

- **执行和推理**　本机 Python SDK  /  默认远端。接本机兼容服务要自配 Provider 或 LiteLLM，另查追踪去向。
- **交接**　handoffs 或代理作为工具。handoff 转移当前处理权，as_tool 保留主管。两种方式不要混为一谈。
- **存放和恢复**　会话可选 SQLite。RunState 要专门序列化，原始文档与交付稿由调用方保存。待审批时保存 RunState，approve 或 reject 后重新交给 Runner。
- **值得借用**　让审查者作为工具只给反例，最终文本由同一负责人把关。
- **证据**　[README.md](https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/README.md) · [human\_in\_the\_loop.md](https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/human_in_the_loop.md) · [multi\_agent.md](https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/multi_agent.md) · [advanced\_sqlite\_session.md](https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/sessions/advanced_sqlite_session.md) · [index.md](https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/models/index.md)

### 11 · Eigent

**任务拆分 → 两人分工 → 工具检查点 → 核对文件 → 交付预览**

[eigent-ai/eigent @ ab67a350](https://github.com/eigent-ai/eigent/tree/ab67a3508d9c855f457839e85994cd3b0feafb1b) · Apache-2.0 · 源码或文档可见

- **执行和推理**　本机桌面应用及后端，可选托管  /  可接 Ollama、LM Studio 或云端 API
- **交接**　任务拆分＋多工作者。Workforce 把需求拆为子任务，工作者使用各自工具。工具跨界操作另需授权。
- **存放和恢复**　原件和产物在工作区。嵌入式执行器的工具调用可写 SQLiteRunJournal。检查点围绕工具调用设置。若操作结果不确定，应先查日志再重试。
- **值得借用**　将“写得怎么样”与“是否已经写入”分别核对。
- **证据**　[README.md](https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/README.md) · [tool\_checkpoint.py](https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/run_runtime/tool_checkpoint.py) · [provider\_wait.py](https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/model/provider_wait.py) · [workspace\_paths.py](https://github.com/eigent-ai/eigent/blob/ab67a3508d9c855f457839e85994cd3b0feafb1b/backend/app/utils/workspace_paths.py)

### 12 · n8n

**Manual Trigger → 摘录 → IF 缺件 → Wait → 本地存稿**

[n8n-io/n8n @ 62f9362f](https://github.com/n8n-io/n8n/tree/62f9362faa80d5e1bc160641f6c78eebc75050ef) · Sustainable Use，企业代码另列 · 源码或文档可见

- **执行和推理**　本机容器，浏览器编排  /  Ollama Chat Model 和远端模型节点可分别设定
- **交接**　条件节点＋AI Agent Tool。可让 Agent 调用子 Agent，或用 IF 确定分支。Wait 节点可接收表单回传。
- **存放和恢复**　输入和输出可随执行数据写入实例数据库，留存期限视设置，交付稿需另存。Executions 查看失败运行，支持重试。重跑前检查是否已有写出记录。
- **值得借用**　把所有对外节点放在人工确认之后，先用本机文件替代。
- **证据**　[README.md](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md) · [LmChatOllama.node.ts](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/nodes-langchain/nodes/llms/LMChatOllama/LmChatOllama.node.ts) · [Wait.node.ts](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/nodes-base/nodes/Wait/Wait.node.ts) · [AgentTool.node.ts](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/nodes-langchain/nodes/agents/Agent/AgentTool.node.ts) · [LICENSE.md](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/LICENSE.md) · [retry.ts](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/%40n8n/cli/src/commands/execution/retry.ts)

[Editor · 触发、分支与后续动作 · 官方示例原图](https://raw.githubusercontent.com/n8n-io/n8n/62f9362faa80d5e1bc160641f6c78eebc75050ef/assets/n8n-screenshot-readme.png)

### 13 · AgentScope

**原话 → SOP 拆解 → 审核消息 → 补件事件 → 待人处理**

[agentscope-ai/agentscope @ 64e1ac65](https://github.com/agentscope-ai/agentscope/tree/64e1ac65338a71e6f115461d03938d3eca522dbf) · Apache-2.0 · 源码或文档可见

- **执行和推理**　本机 Python，可参考 Web UI 示例  /  Ollama 或供应商 API，按角色绑定
- **交接**　SOP 依序执行＋多角色消息。SOP 引擎将恢复事件发给停住的步骤，按步管理尝试次数。
- **存放和恢复**　原件由调用方保存。应用层有会话存储模型，单脚本还需明确保存运行状态与产物。有中断和恢复事件，跨进程恢复能力取决于保存方案。
- **值得借用**　限定每一项返工的重试数，超出后只保留争议点。
- **证据**　[README.md](https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/README.md) · [ollama\_multiagent.py](https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/scripts/model_examples/ollama_multiagent.py) · [\_engine.py](https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/src/agentscope/sop/_engine.py) · [\_session.py](https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/src/agentscope/app/storage/_model/_session.py)

### 14 · Dify

**输入 → LLM 摘要 → Human Input → 补件或限范围 → 输出**

[langgenius/dify @ 1d0521d7](https://github.com/langgenius/dify/tree/1d0521d7f83938c9dd56d432c3610b37e6970603) · Dify 定制许可 · 源码或文档可见

- **执行和推理**　本机 Docker Compose，浏览器操作  /  通过模型供应商插件接本机服务或云模型，需核对插件配置
- **交接**　工作流分支＋节点选模。以变量连接 LLM、条件与 Human Input。多个 LLM 节点本身不能证明智能体协作。
- **存放和恢复**　自托管实例保存运行和表单数据，附件随存储后端，远端节点会接收其输入。Human Input 等待回复或转超时分支。表单超时和模型超时需分别处理。
- **值得借用**　将“补日志”和“仅做交互样件”设为明确的表单选择。
- **证据**　[README.md](https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/README.md) · [human\_input.py](https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/models/human_input.py) · [llm\_node.py](https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/core/workflow/llm_node.py) · [workflow\_run.py](https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/api/controllers/console/app/workflow_run.py) · [LICENSE](https://github.com/langgenius/dify/blob/1d0521d7f83938c9dd56d432c3610b37e6970603/LICENSE) · [human-input.mdx](https://github.com/langgenius/dify-docs/blob/2406dc3eeb99db3861091fea50609560959de68f/en/self-host/use-dify/nodes/human-input.mdx)

[Conversation Log › Tracing · Dify 文档库 2406dc3 · 官方示例原图](https://raw.githubusercontent.com/langgenius/dify-docs/2406dc3eeb99db3861091fea50609560959de68f/images/develop-plugin/dev-guide/agent-strategy-tracing-log.png)

### 15 · Langflow

**Chat Input → 主代理 → 审查工具 → 主代理整合 → Chat Output**

[langflow-ai/langflow @ cd11f712](https://github.com/langflow-ai/langflow/tree/cd11f71272941a78ba40f7139026988d90a47eaf) · MIT · 源码或文档可见

- **执行和推理**　本机 Python 或容器，浏览器画布  /  Ollama 组件与云模型可各绑一个 Agent
- **交接**　画布固定＋代理工具。Agent 切到 Tool Mode 后可供另一个 Agent 调用。
- **存放和恢复**　会话按 session_id 存消息到数据库。原件及交付物另存，消息记录不能替代步骤快照。Monitor 查消息与组件执行记录，未确认任意失败点原位恢复。
- **值得借用**　让反证代理收到精简摘录，检查传入字段有无多余信息。
- **证据**　[README.md](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/README.md) · [session-id.mdx](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/Develop/session-id.mdx) · [api-monitor.mdx](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/API-Reference/api-monitor.mdx) · [README.md](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/src/bundles/ollama/README.md) · [agents-tools.mdx](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/Agents/agents-tools.mdx)

[Agent › Tool Mode · 双代理连线 · 官方示例原图](https://raw.githubusercontent.com/langflow-ai/langflow/cd11f71272941a78ba40f7139026988d90a47eaf/docs/static/img/agent-example-agent-as-tool.png)

### 16 · Cherry Studio

**本地摘要 → 人工脱敏 → 远端质疑 → 逐句核对 → 导出**

[CherryHQ/cherry-studio @ 1fa4611d](https://github.com/CherryHQ/cherry-studio/tree/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0) · AGPL-3.0 · 源码或文档可见

- **执行和推理**　macOS、Windows 或 Linux 桌面端  /  模型服务页连接 Ollama、LM Studio 和远端 API
- **交接**　人工对照或指定智能体。手动传递脱敏摘要最直接。每个 Agent 可设模型、工作区和工具权限，未据此推断自动路由。
- **存放和恢复**　本地会话和工作区留痕。发给远端的内容仍进入对应服务。Claude Code 或 Pi Durable 有有效检查点时可 Fork。Local Agents 不支持原生 Fork。
- **值得借用**　用同一份摘录并排比较本机与云端回答，手动标注新增事实。
- **证据**　[README.md](https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/README.md) · [providers.ts](https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/src/main/data/api/handlers/providers.ts) · [providerSettings.ts](https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/src/renderer/utils/providerSettings.ts) · [agent-session-fork.md](https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/docs/dev/references/ai/agent-session-fork.md) · [agent-session-architecture.md](https://github.com/CherryHQ/cherry-studio/blob/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/docs/dev/references/ai/agent-session-architecture.md)

[Settings › Model Provider · 多个模型服务 · 官方示例原图](https://raw.githubusercontent.com/CherryHQ/cherry-studio/1fa4611dbb5ad63a71de45b3086f9963d8ec29a0/.github/images/readme/provider-light-en.webp)

### 17 · AI Solution Copilot

**需求 → 澄清中断 → 方案 → Reviewer → 人决定是否导出**

[lalala613lys/ai-solution-copilot @ 16934a4e](https://github.com/lalala613lys/ai-solution-copilot/tree/16934a4ebf844b12720c97e6f41add46da4415da) · 未识别许可证 · 源码或文档可见

- **执行和推理**　本机 React、FastAPI 或 Docker  /  源码仅实现远端 DeepSeek，未确认本地推理
- **交接**　多角色固定流程。Requirement 提出缺口，Clarification 暂停。设计、成本、Reviewer、人工审批和 Proposal 分工。
- **存放和恢复**　项目存储及检查点在进程内，部分记忆写 JSON，建议书可导出。可在进程中继续，重启丢失检查点。仓库未识别明确许可证，仅作机制参照。
- **值得借用**　只取“识别缺口→追问→人工确认”，删除无依据的自动成本估算。
- **证据**　[README.md](https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/README.md) · [workflow.py](https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/backend/app/graph/workflow.py) · [AGENT\_DESIGN.md](https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/docs/AGENT_DESIGN.md) · [llm\_provider.py](https://github.com/lalala613lys/ai-solution-copilot/blob/16934a4ebf844b12720c97e6f41add46da4415da/backend/app/services/llm_provider.py)

### 18 · Claude Code Game Studios

**咨询 → UX 规格 → /ux-review → 标注无法判断 → 补件**

[Donchitos/Claude-Code-Game-Studios @ abc0de79](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a) · MIT · 源码或文档可见

- **执行和推理**　本地项目内的 Claude Code 技能与钩子  /  由宿主调用模型，默认基于 Claude。未核得本机模型接入。
- **交接**　指定技能与游戏岗位。UX 设计者写规格，/ux-review 根据 UX 文稿、GDD 和可访问性要求给出判定。
- **存放和恢复**　设计文稿在项目目录，钩子记录调用。原文随宿主上下文处理。保留规格及审查结果再重审。缺乏底层技术证据时可判 NOT ASSESSED。
- **值得借用**　把“无法判断”设为合法审查结果，禁止把资料不齐当作通过。
- **证据**　[README.md](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/README.md) · [SKILL.md](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/ux-review/SKILL.md) · [ux-spec.md](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/templates/ux-spec.md) · [ux-designer.md](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/agents/ux-designer.md)

### 19 · 需求评估助手

**填写咨询 → 单模型评估 → 关键追问 → 人工删去推测报价**

[Frog1205/demand-evaluator @ fec8b0f5](https://github.com/Frog1205/demand-evaluator/tree/fec8b0f5701921ac43c27ed9dc07f8532ca2a570) · 未识别许可证 · 源码或文档可见

- **执行和推理**　本机 Node 服务及浏览器表单  /  服务端 .env 固定供应商。支持兼容 API，未核实本地模型。
- **交接**　单模型服务。表单汇总客户描述，服务器一次生成追问、交付建议和风险，未核得角色交接。
- **存放和恢复**　开启 STORE_EVALUATIONS 后写入 data/evaluations.json。默认不依赖这份记录。能保存部分评估结果，未确认断点或审批恢复，复跑需手动核对差异。未识别许可证。
- **值得借用**　把预算、决策权和验收边界放在同一张受理单。
- **证据**　[README.md](https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/README.md) · [server.js](https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/server.js) · [index.html](https://github.com/Frog1205/demand-evaluator/blob/fec8b0f5701921ac43c27ed9dc07f8532ca2a570/public/index.html)

### 20 · Naksha Studio

**简报 → 确认有设计稿 → 核对状态 → 列缺口 → 人工验收**

[Adityaraj0421/naksha-studio @ f5275255](https://github.com/Adityaraj0421/naksha-studio/tree/f5275255d1c5417026508c5e294cf6d27ec8809d) · MIT · 源码或文档可见

- **执行和推理**　本机 Claude Code 插件，审稿可接 Figma  /  由宿主模型处理。Figma 是材料接口，未核得独立本地推理。
- **交接**　命令选审查流程。/ux-audit 先拆 brief 再比对设计文件，未证明存在独立多模型交接。
- **存放和恢复**　原件在授权 Figma 文件或本地，报告随宿主会话，需另存核查版本。可对同一文件重新检查，不保证步骤恢复。没有实际设计文件时只可提问。
- **值得借用**　用稿件检查表判定是否包含等待、成功、未知三态，排除后台正确性判断。
- **证据**　[README.md](https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/README.md) · [ux-audit.md](https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/commands/ux-audit.md) · [design-review.md](https://github.com/Adityaraj0421/naksha-studio/blob/f5275255d1c5417026508c5e294cf6d27ec8809d/commands/design-review.md)

## 三、分支演示

| 发生什么 | 第一步 | 第二步 | 什么时候可以继续 |
| --- | --- | --- | --- |
| 正常 | 保存咨询和初稿摘要 | 复核是否区分了弹窗次数与实际到账 | 人看过材料和范围，另存可交付版本 |
| 模型超时 | 先判断请求是否已经发出 | 未发出时只补跑审查，已发出时按请求标识查结果 | 查到旧结果就复用，结果未知暂停，禁止自动重发 |
| 人工退回 | 记录哪句没有依据 | 从原稿派生修订，标注新增材料 | 再核缺口，只有获同意的版本可交付 |

三条框架试跑覆盖发出前的受控网络超时和脚本模拟的退回。结果未知的保护由独立样例验证，尚未接入这三条工作流。完成一次恢复不保证外部动作永远只发生一次。

## 四、试跑指令

先准备 U01.md 和对应环境。前三条在试跑目录中运行，需按说明安装环境，准备 Ollama 本地模型和可用的远端 CLI。重跑使用新目录名。命令以外的文字可复制给本机编排助手或按界面操作，默认仅使用虚构样本、不发送成稿。所有试跑沿用本文开头的六栏和验收要求。

1. **LangGraph**　`.venv/bin/python run.py langgraph replay`　核对 events.json 的初稿与远端调用均为一次，原稿、复核、退回各有记录。
2. **CrewAI**　`.venv/bin/python run.py crewai replay`　核对 events.json 的初稿与远端调用均为一次，原稿、复核、退回各有记录。
3. **Haystack**　`.venv/bin/python run.py haystack replay`　核对 events.json 的初稿与远端调用均为一次，原稿、复核、退回各有记录。
4. **Agno**　参照 human_in_the_loop.py，读 U01.md，用 Team 拆出提问和审稿两个角色，给保存工具加确认。先拒绝一次，核对写入为零，再批准一次，只接受一份无保证的草稿。
5. **Agency Orchestrator**　`ao compose "U01 仅有咨询：首次领奖后断网重试，怕重复发奖。能帮看流程吗？拆为事实与假设、试单样件、缺失材料和下一步，另设审查人拦截报价、成交断言和不重复发奖保证。仅存草稿。" --run --provider ollama`　检查 ao-output 中的起草与审查是否独立，缺一个即退回。
6. **Google ADK**　在 adk web 载入已启用恢复的 Workflow，输入 U01.md，要求外部确认前等待。返回“暂无日志”后，检查 Events 里同一任务继续且未多写成稿。
7. **Pydantic AI**　用 Agent 读取 U01.md，输出 reported、unknown、sample、next，budget 允许空。构造一个擅填预算的输出，要求校验器拒绝，合法空值应通过。
8. **Mastra**　建两个 step，第一步读 U01.md，第二步缺日志即 suspend。用同一 runId 带“仅给状态样件”恢复，检查未重做提取且结论仍为待证。
9. **DeerFlow**　开启 SQLite 子任务历史，输入 U01.md，分派“列证据”和“提出反例”，禁止外发。要求父线程列两个子任务来源，未见日志的说法不得写成已复现。
10. **OpenAI Agents SDK**　把 U01.md 交给主管，用 as_tool 让审查者找一句无证据保证。给写出工具标记 needs_approval，拒绝后核对写入次数为零，保留 RunState。
11. **Eigent**　本地工作区仅放 U01.md，令两名工作者分别生成待证表和追问稿，禁止外发。检查两个文件、原文未变，并从运行记录核对保存次数。
12. **n8n**　Manual Trigger 填 U01.md，IF 发现缺日志后走 Wait，表单选“退回”。在 Executions 查看分支，必须没有经过交付节点。
13. **AgentScope**　按 SOP 接受 U01.md，给审查步骤设一次补问。返回“暂无日志”，核对审查没有循环追问，输出只含待验证说法和下一步。
14. **Dify**　在 Workflow 输入 U01.md，经 LLM 提取缺口，Human Input 选“仅做交互样件”。查看 Tracing 确认未走已复现路径，保留表单值。
15. **Langflow**　在 Playground 用会话 U01 输入 U01.md，将审稿 Agent 设为 Tool Mode。要求主代理必须调用它，核对 Monitor 中的实际调用和一条反证。
16. **Cherry Studio**　在 Model Provider 接本机和远端模型，先发 U01.md 给本机，仅把摘要交给远端审查。两份答案并排，对每条保证找原文依据，无依据即标红。
17. **AI Solution Copilot**　启动前后端，在需求页粘贴 U01.md。先确认触发澄清，再回填“预算未知、无日志”。如仍自动给出报价，记录为失败并在审批处退回。
18. **Claude Code Game Studios**　将 U01.md 整成只有三项状态的 UX 规格，再运行 /ux-review U01.md。要求列出无判据的项目，若直接判已消除重复发奖则不通过。
19. **需求评估助手**　本地执行 npm run dev 后输入 U01.md，预算留空。检查追问是否涵盖录屏、日志与验收人。模型的建议价格不可成为客户预算，出现混淆记失败。
20. **Naksha Studio**　先给 U01.md，不授权任何设计稿，只准列待补材料。再用自建空白样稿执行 /ux-audit 领奖需含等待、成功、结果未知三态。必须报告缺失，不能说已验证后台。

## 附录 · 检索范围

使用 GitHub Search API 按仓库主题、README 和代码组织检索。每个仓库查询截取 Stars 降序前 20，代码查询截取默认相关性前 8。按 owner/repo 合并重名和同一项目不同分支，补充常用工作台直接核验。仅纳入能承接一个明确业务步骤、有启动或操作入口且有可回查源码或文档的项目。纯资源清单、独立角色描述、归档项目排除。Flowise 与 AutoGen 在检索快照标记为归档。二次筛选兼顾原生售前和游戏项目、可编排框架与桌面应用。候选未全量部署测试，检索结果限于当时可见范围。

本轮仓库搜索去重后 197 个条目。最终二十个中有 13 个直接出现在仓库查询的截取页，其余来自定向查找和代码核验。见[完整查询及快照](./searches.json)。

- [repositories](https://api.github.com/search/repositories?q=topic%3Aai-agents+topic%3Aworkflow+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`topic:ai-agents topic:workflow archived:false fork:false`　命中 2028
- [repositories](https://api.github.com/search/repositories?q=topic%3Amulti-agent+language%3APython+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`topic:multi-agent language:Python archived:false fork:false`　命中 13896
- [repositories](https://api.github.com/search/repositories?q=%22human-in-the-loop%22+%22multi-agent%22+workflow+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"human-in-the-loop" "multi-agent" workflow in:readme archived:false fork:false`　命中 34393
- [repositories](https://api.github.com/search/repositories?q=%22%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%22+%22%E9%9C%80%E6%B1%82%E5%88%86%E6%9E%90%22+%22%E8%AF%84%E5%AE%A1%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"多智能体" "需求分析" "评审" in:readme archived:false fork:false`　命中 192
- [repositories](https://api.github.com/search/repositories?q=%22design+review%22+%22workflow%22+%22agents%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"design review" "workflow" "agents" in:readme archived:false fork:false`　命中 12085
- [repositories](https://api.github.com/search/repositories?q=%22UX+audit%22+%22agent%22+%22report%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"UX audit" "agent" "report" in:readme archived:false fork:false`　命中 1301
- [repositories](https://api.github.com/search/repositories?q=%22%E5%AE%A2%E6%88%B7%E9%9C%80%E6%B1%82%22+%22%E6%8A%A5%E4%BB%B7%22+%22%E5%B7%A5%E4%BD%9C%E6%B5%81%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"客户需求" "报价" "工作流" in:readme archived:false fork:false`　命中 142
- [repositories](https://api.github.com/search/repositories?q=%22proposal%22+%22workflow%22+%22multi-agent%22+%22sales%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"proposal" "workflow" "multi-agent" "sales" in:readme archived:false fork:false`　命中 2902
- [repositories](https://api.github.com/search/repositories?q=%22%E7%94%A8%E6%88%B7%E4%BD%93%E9%AA%8C%22+%22%E8%AF%84%E5%AE%A1%22+%22%E8%87%AA%E5%8A%A8%E5%8C%96%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"用户体验" "评审" "自动化" in:readme archived:false fork:false`　命中 417
- [repositories](https://api.github.com/search/repositories?q=%22customer+discovery%22+%22agent%22+%22workflow%22+in%3Areadme+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`"customer discovery" "agent" "workflow" in:readme archived:false fork:false`　命中 1128
- [repositories](https://api.github.com/search/repositories?q=topic%3Aagent-framework+archived%3Afalse+fork%3Afalse&per_page=20&sort=stars&order=desc)　`topic:agent-framework archived:false fork:false`　命中 3847
- [code](https://api.github.com/search/code?q=human+approval+repo%3Alangchain-ai%2Flanggraph&per_page=8)　`human approval repo:langchain-ai/langgraph`　命中 3
- [code](https://api.github.com/search/code?q=%E6%8A%A5%E4%BB%B7+%E9%9C%80%E6%B1%82%E5%88%86%E6%9E%90+%E5%B7%A5%E4%BD%9C%E6%B5%81+language%3APython&per_page=8)　`报价 需求分析 工作流 language:Python`　命中 14
- [code](https://api.github.com/search/code?q=UX+review+proposal+workflow+language%3APython&per_page=8)　`UX review proposal workflow language:Python`　命中 11888
- [code](https://api.github.com/search/code?q=human_feedback+repo%3AcrewAIInc%2FcrewAI&per_page=8)　`human_feedback repo:crewAIInc/crewAI`　命中 2332
- [code](https://api.github.com/search/code?q=breakpoint+snapshot+repo%3Adeepset-ai%2Fhaystack&per_page=8)　`breakpoint snapshot repo:deepset-ai/haystack`　命中 151

### 主题原榜 · 热度只作发现入口

2026-12-13 18:14:56 北京时间。按 topic:ai-agents 与 topic:workflow 交集检索，排除归档与 fork，命中 2028。以下只说明初筛关联，不代表已逐项试跑。

1. [kestra-io/kestra](https://github.com/kestra-io/kestra) · 30498　可接入定时和失败重试。本题优先观察一次咨询中的人工判断。
2. [activepieces/activepieces](https://github.com/activepieces/activepieces) · 26053　有可视化自动化及工具连接，和入围的 n8n 用途重叠，本轮未深入核验。
3. [jnMetaCode/agency-agents-zh](https://github.com/jnMetaCode/agency-agents-zh) · 22674　角色库可供编排器使用，合并到配套运行项目考察。
4. [KKKKhazix/agent-autoloop](https://github.com/KKKKhazix/agent-autoloop) · 7375　适合后台接续长任务。本题缺少依赖长期值守的动作。
5. [mahseema/awesome-ai-tools](https://github.com/mahseema/awesome-ai-tools) · 6707　工具清单，无独立试跑链路。
6. [FellouAI/eko](https://github.com/FellouAI/eko) · 4964　自然语言工作流候选，未完成背书交付及续跑方式的对照。
7. [HughYau/qiushi-skill](https://github.com/HughYau/qiushi-skill) · 3994　可参考调查思路，未据此认定跨模型编排。
8. [rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow) · 2986　可记录改错经验，主要面向编码会话。
9. [jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator) · 2557　入围。可复用步骤产物并传回具体返工意见。
10. [ChunelFeng/CGraph](https://github.com/ChunelFeng/CGraph) · 2323　可参考有向图调度，需另实现模型、审查和业务界面。
11. [agentjido/jido](https://github.com/agentjido/jido) · 1947　可借鉴分布式代理，当前试单用不到集群管理。
12. [inkeep/agents](https://github.com/inkeep/agents) · 1512　提供图形与代码编排，本轮未充分确定本地推理和恢复条件。
13. [CloudAI-X/claude-workflow-v2](https://github.com/CloudAI-X/claude-workflow-v2) · 1425　适合 Claude Code 内部流程，游戏专项优先看 Game Studios。
14. [dariubs/awesome-workflow-automation](https://github.com/dariubs/awesome-workflow-automation) · 1274　项目导航清单，作为扩展检索入口。
15. [dabingfy-dot/solo-to-team-skills](https://github.com/dabingfy-dot/solo-to-team-skills) · 1216　适合看人工主导的角色分工，未确认可持久执行。
16. [w8123/EnterpriseAgentFramework](https://github.com/w8123/EnterpriseAgentFramework) · 1169　聚焦现有企业系统接入，咨询阶段暂时没有 OA 或 ERP 依赖。
17. [ShaikhWarsi/free-ai-tools](https://github.com/ShaikhWarsi/free-ai-tools) · 1144　免费资源清单，不含完整的任务执行环境。
18. [bubblelabai/BubbleLab](https://github.com/bubblelabai/BubbleLab) · 1096　可自托管引擎，暂未核实本题的审批及恢复方式。
19. [LazyAGI/LazyMind](https://github.com/LazyAGI/LazyMind) · 1081　可借鉴知识工作的控制方式，未验证正式审批场景。
20. [bytechefhq/bytechef](https://github.com/bytechefhq/bytechef) · 1069　可嵌入自动化，业务试点暂时不需要 SaaS 集成。
