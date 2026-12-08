# Claude Code — project context






<!-- cloude-code-toolbox:mcp-skills-awareness-begin -->

### MCP & Skills awareness (Claude Code ToolBox)

_Last synced: 2026-12-08T06:16:43.997Z._

- **Full report:** `.claude/cloude-code-toolbox-mcp-skills-awareness.md` in this workspace (auto-overwritten on each scan). Use it as ground truth for configured servers and skill folders.
- **MCP:** For **live tools** in Claude Code, enable the matching server via `/mcp`. Servers are configured in `~/.claude.json` (user) and `.mcp.json` (project).
- **When the user’s task matches a server** (e.g. Confluence work and a **Confluence** / **Atlassian** MCP is listed), **prefer that server id** and plan on tool use—not only file search.
- **Skills:** Folders below contain `SKILL.md`; attach or cite paths in chat when relevant.

#### Workspace MCP

- `d:\01-个人主页\主页1\.mcp.json` _(workspace: 主页1)_ — _file missing_

_No active workspace servers in mcp.json._

#### User MCP

- `C:\Users\CHPC260705\.claude.json` — _no servers defined_

_No active user-scoped servers in mcp.json._

#### Project skills

_None found (or no workspace open)._

#### User skills

- **bilibili-video-script-gen** — `C:\Users\CHPC260705\.claude\skills\bilibili-video-script-gen` — 为开源项目/技术产品生成 B 站介绍视频的完整制作方案。包括：有网感的口播文案、混合风格分镜脚本、每个镜头的 AI 图片生成提示词、图生视频提示词、制作流程指南。适用于"帮我做一个 B 站介绍视频""写一个视频脚本""生成视频分镜"等场景。

- **html-ppt** — `C:\Users\CHPC260705\.claude\skills\html-ppt` — HTML PPT Studio — create polished, portable HTML presentations with 72 themes, 24 independent palettes, 60 layouts, 24 scenario-specific decks and 15 legacy full decks. Auto-select design based on audience, purpose, medi

- **lark** — `C:\Users\CHPC260705\.claude\skills\lark` — 飞书 / Lark 全家桶统一入口（原 15 个 lark-* skill 合并）：审批（待办/已办/实例/发起）、即时通讯 IM（发消息、群聊、聊天记录、文件、表情、加急、交互卡片、置顶/标签）、云文档 Docx/Wiki、云空间云盘 Drive（上传下载、权限、评论、导入为 docx/sheet/bitable/slides）、多维表格 Base/bitable（建表、字段、记录、视图、表单、仪表盘、BaseApp/AppMode）

- **TS-data-analysis** — `C:\Users\CHPC260705\.claude\skills\TS-data-analysis` — 全站仪综合数据分析、检定评估、性能测试、测量成果复核与异常诊断。适用于普通、机器人、图像全站仪的测角/测距/ATR/PS/补偿/坐标/建站/放样/导线/控制网/监测/可靠性/日志及 GJB 5073-2004 等规范专项分析；支持原始记录、DAT/SUC/IN2、CSV/XLSX、文档和压缩包。以可复现数据计算生成离线专业 HTML 报告，独立数学公式、符号、代入、依据及判定边界；正常数据也适用。

- **bilibili-video-script-gen** — `C:\Users\CHPC260705\.agents\skills\bilibili-video-script-gen` — 为开源项目/技术产品生成 B 站介绍视频的完整制作方案。包括：有网感的口播文案、混合风格分镜脚本、每个镜头的 AI 图片生成提示词、图生视频提示词、制作流程指南。适用于"帮我做一个 B 站介绍视频""写一个视频脚本""生成视频分镜"等场景。

- **lark-approval** — `C:\Users\CHPC260705\.agents\skills\lark-approval` — 飞书审批：查询和处理审批待办/已办/实例，搜索可发起审批定义、查看定义详情并发起原生审批实例。当用户要处理审批任务、查看审批实例、搜索或发起审批时使用。审批待办不是飞书任务；非审批类待办走 lark-task。不负责创建审批定义；三方审批定义不走原生提单。

- **lark-apps** — `C:\Users\CHPC260705\.agents\skills\lark-apps` — 妙搭（Spark/Miaoda）应用开发与托管：应用创建、本地全栈开发、云端生成迭代、创意设计（UI mockup / 可交互原型 / 线框图 / 落地页 / 仪表盘 / 幻灯片 deck / 视觉探索）、AI相关能力和飞书平台能力或者其他外部能力集成、日志/Trace/监控指标/PV/UV 查询、环境变量管理、应用协作者与协作权限设置、应用角色与成员管理、自动化触发器（定时/记录变更/Webhook/飞书审批）。当用户要开发/新建一个

- **lark-attendance** — `C:\Users\CHPC260705\.agents\skills\lark-attendance` — 飞书考勤打卡：查询自己的考勤打卡记录

- **lark-base** — `C:\Users\CHPC260705\.agents\skills\lark-base` — 飞书多维表格（Base）操作：建表、字段、记录、视图、统计、公式/lookup、表单、仪表盘、应用模式（BaseApp/AppMode 页面与组件）、Workspace 目录、workflow、角色权限、模板中心（多维表格模板分类/列表/搜索）；遇到 Base/多维表格/bitable、BaseApp/AppMode、/base/ 或 /app/ 链接时使用。BaseApp 不走 lark-apps；文件导入/导出转 lark-driv

- **lark-calendar** — `C:\Users\CHPC260705\.agents\skills\lark-calendar` — 飞书日历：管理日历日程和会议室。查看/搜索日程、创建/更新日程、管理参会人、查询忙闲和推荐时段、预定会议室。当用户需要查看日程安排、创建/修改会议、查询/预定会议室时使用。不负责：查询过去的视频会议记录（走 lark-meeting）、待办任务（走 lark-task）。

- **lark-contact** — `C:\Users\CHPC260705\.agents\skills\lark-contact` — 飞书 / Lark 通讯录:按姓名 / 邮箱解析成 open_id,或按 open_id 反查姓名 / 部门 / 邮箱 / 联系方式 / 个人状态 / 签名,以及按关键词搜索当前用户可见的机器人 / 智能体(agent)。当用户提到一个名字要下一步发消息 / 排日程,或拿到 open_id 想查具体信息时使用。不负责部门树遍历、按部门列员工、组织架构图,这类需求走原生 OpenAPI。

- **lark-doc** — `C:\Users\CHPC260705\.agents\skills\lark-doc` — 飞书云文档（Docx / Wiki）内容操作：读取、创建、编辑文档，插入或下载图片附件，以及操作思维笔记。用户提供文档 URL/token（包括 doubao.com 的 /docx/、/wiki/）时使用；按 URL 路径/token 而非域名路由；`/page/<token>` 是妙搭应用，非飞书云文档。文档内嵌资源按读取参考中的统一规则分流。独立评论操作走 lark-drive；随正文读取评论使用 docs +fetch。表格或 

- **lark-drive** — `C:\Users\CHPC260705\.agents\skills\lark-drive` — 飞书云空间（云盘/云存储）：管理 Drive 文件和文件夹，包含上传/下载、创建文件夹、复制/移动/删除、查看元数据、查询权限设置、评论/权限/订阅、标题、版本、飞书文档密级标签（secure labels）和本地文件导入。用户需要整理云盘目录、处理云空间资源 URL/token、判断链接类型/真实 token/标题，或导入 Word/Markdown/Excel/CSV/PPTX/.base 为 docx/sheet/bitable/

- **lark-event** — `C:\Users\CHPC260705\.agents\skills\lark-event` — Lark/Feishu real-time event listening / subscribing / consuming: stream events as NDJSON via `lark-cli event consume <EventKey>` (covers IM messages/reactions/chat changes, Approval status changes, Task updates, VC meeti

- **lark-im** — `C:\Users\CHPC260705\.agents\skills\lark-im` — 飞书即时通讯：收发消息和管理群聊。发送和回复消息、搜索聊天记录、管理群聊成员、上传下载图片和文件、管理表情回复、发送应用内/短信/电话加急、发送和处理交互卡片（Interactive Card）、监听卡片按钮回调（card.action.trigger）。当用户需要发消息、查看或搜索聊天记录、下载聊天中的文件、查看群成员、搜索群、创建群聊或话题群、管理标记数据、管理 Feed 置顶（添加/移除/查询置顶会话）、管理标签数据、处理卡片回调

- **lark-mail** — `C:\Users\CHPC260705\.agents\skills\lark-mail` — 飞书邮箱：Use when user mentions 起草邮件、写邮件、草稿、发送/回复/转发邮件、查阅邮件、看邮件、搜索邮件、邮件文件夹、邮件标签、邮件联系人、监听新邮件、邮件收信规则等；use for mail/email intent only. Do not use for docs/sheets/calendar/auth setup/pure contact lookup/IM chat tasks.

- **lark-markdown** — `C:\Users\CHPC260705\.agents\skills\lark-markdown` — 飞书 Markdown：查看、创建、上传、编辑和比较飞书中的原生 Markdown 文件。当用户要操作飞书 Markdown 文件，或比较其远端版本及本地草稿时使用。纯本地 Markdown 文件操作不触发本 skill。不负责将 Markdown 导入为飞书在线文档，也不负责文件搜索、权限、评论、移动、删除等云空间管理操作。

- **lark-meeting** — `C:\Users\CHPC260705\.agents\skills\lark-meeting` — 飞书视频会议：查询会议记录与会议产物(纪要/逐字稿/妙记)、妙记搜索/上传/下载/编辑、机器人参与会议；查询进行中的会议、实时会议内容(发言/聊天/共享文档)问答(会上/会里)、发送会中聊天/表情；基于 meeting_id、meeting_no、event_id、note_id、minute_token、vc-node-id 或妙记 URL 查询相关信息。预约会议、忙闲和会议室管理走 lark-calendar。

- **lark-minutes** — `C:\Users\CHPC260705\.agents\skills\lark-minutes` — 仅当用户或上游配置显式指定 lark-minutes 时使用，相关请求统一交由 lark-meeting 技能处理。

- **lark-note** — `C:\Users\CHPC260705\.agents\skills\lark-note` — 仅当用户或上游配置显式指定 lark-note 时使用，相关请求统一交由 lark-meeting 技能处理。

<!-- cloude-code-toolbox:mcp-skills-awareness-end -->
