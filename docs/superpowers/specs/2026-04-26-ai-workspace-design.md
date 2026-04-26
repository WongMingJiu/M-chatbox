# AI 工作区设计文档

日期：2026-04-26

## 1. 概述

这是一个面向个人用户的、聊天优先的 AI 工作区产品。它是一个云端优先的 Web 应用，帮助用户按项目组织工作、持续进行多线程对话、上传文件作为可复用上下文，并将聊天沉淀为长期可用的笔记与正式内容。

产品的核心闭环是：

`聊天 -> 生成 -> 确认 -> 写入 Notes -> 回流到项目记忆 -> 让下一次对话更好`

这个产品的整体气质应该更接近增强版的 “ChatGPT + Projects”，而不是文档套件或任务管理器。

## 2. 产品定位

### 目标用户

- 核心用户：个人用户
- 产品形态：Web 应用
- 数据模式：云端优先
- 产品模式：聊天优先的 AI 工作区

### 产品意图

它不是一个普通 chatbox，而是一个具备长期上下文能力的 AI 工作区，包含：

- 对话记忆
- 项目记忆
- 文件驱动的上下文
- 基于 Notes 的知识沉淀
- 支持按会话切换模型的 Provider / Key 管理

### 核心价值

用户应该能够回到一个既有工作区，快速续上最近的对话，并依赖系统记住项目里与当前问题相关的历史聊天、文件资料和已确认笔记。

## 3. 产品原则

### 聊天优先

对话是主界面，其他能力都服务于当前聊天，而不是替代聊天。

### 项目边界清晰

每个项目都是共享记忆、文件、笔记和会话的边界。

### 知识必须可确认

AI 可以生成笔记草稿和内容草稿，但只有在用户确认后，才应该进入 Notes 成为长期知识。

### 产出必须可复用

产品目标不是单纯回答问题，而是把持续中的工作转化成可复用的摘要、提纲、草稿和正式内容。

### 模型控制要灵活

用户可以管理多个 provider 和 key、为不同会话指定模型，并在使用过程中随时切换。

## 4. 信息架构

整体对象模型如下：

`Workspace -> Project -> Conversation -> Message`

同时配套两层重要支撑能力：

- Files
- Notes
- Project Memory Layer
- Model Center

### Workspace

Workspace 是个人首页。它更应该像一个“对话收件箱”，而不是传统项目看板。

首页默认层级建议为：

- Recent Conversations
- Recent Projects
- Recent Files

首页的目标是帮助用户快速恢复工作状态，而不是先做项目管理动作。

### Project

Project 是一个主题、目标或工作集合的上下文容器。一个项目包含：

- 多个 Conversations
- 上传文件
- Notes
- 项目描述和项目摘要
- 项目级记忆资产

### Conversation

Conversation 是项目中的独立线程。一个项目可以包含多条会话，用来承载不同任务、不同问题线或不同写作路径。每个 Conversation 可以有自己的默认模型。

### Message

Message 属于某个 Conversation，用于记录：

- role
- content
- attachments
- generation metadata
- 实际使用的 provider / model

### Files

Files 属于某个 Project。上传并处理完成后，它们会变成可复用上下文。首发应将以下类型作为一等公民支持：

- 文档
- 图片
- 音频
- 视频

### Notes

Notes 是项目中的长期内容层，用来统一承载：

- 用户手写笔记
- AI 生成摘要
- AI 生成提纲
- AI 生成草稿
- AI 生成的正式写作内容

由于 Notes 代表用户确认过的知识沉淀，它们在记忆系统中的可信度高于普通历史聊天。

## 5. 核心体验

### Workspace 首页

用户进入产品后，首先进入一个现有工作区。首页应该帮助他：

- 快速恢复最近对话
- 看清每条对话属于哪个项目
- 跳转到最近活跃项目
- 在需要时进入最近文件

### Project 页面

Project 页面应保持聊天主屏结构。

推荐布局：

- 左侧：当前项目内的会话列表
- 中间：主聊天区
- 右侧或上下文面板：Files、Notes 和相关项目上下文

Files 和 Notes 是聊天的辅助层，而不是主屏替代物。

### 核心流程

产品最重要的体验是：

`先聊天，再把对话变成可用成果`

典型流程如下：

1. 用户进入某个 Project，并打开一个 Conversation。
2. 用户与 AI 持续聊天，并引用项目内文件或历史知识。
3. AI 帮助用户做摘要、提纲或草稿。
4. 用户要求把当前聊天整理成摘要、提纲、草稿或正式内容。
5. AI 生成一个 Note draft。
6. 用户审阅并确认。
7. 确认后的内容写入 Notes。
8. 新写入的 Note 成为后续对话的高权重项目记忆。

## 6. 上下文与记忆系统

模型不应该无限读取全部历史，而应该按层组装上下文。

### 第一层：当前会话上下文

包括：

- 当前 Conversation 最近若干轮消息
- 长对话对应的滚动摘要

作用：

- 保持当前对话的连续性

### 第二层：项目共享上下文

从以下来源中按相关性检索：

- Notes
- Files
- 基于文件生成的 MemoryChunks
- 相关历史 Conversations

作用：

- 保持跨会话的项目感知能力

### 第三层：系统与任务指令上下文

包括：

- 产品级 system instruction
- 项目描述 / 项目画像
- 用户偏好
- 当前任务意图

作用：

- 让模型在产品规则和当前任务目标内稳定输出

### Prompt 组装结构

建议的组装顺序为：

`System Instruction`

`+ Project Profile`

`+ Relevant Project Memory`

`+ Current Conversation Recent Turns`

`+ User Current Message`

### 记忆权重

上下文优先级建议为：

1. 用户确认过的 Notes
2. 当前会话中的相关上下文
3. 已处理的文件内容
4. 相关历史对话片段

这样可以降低漂移，提升回答的可信度。

## 7. 核心数据模型

### User

建议字段：

- id
- name
- email
- preferences
- created_at

### Project

建议字段：

- id
- user_id
- name
- description
- summary
- custom_instruction
- cover
- last_active_at
- created_at

### Conversation

建议字段：

- id
- project_id
- title
- status
- rolling_summary
- default_provider_id
- default_model_id 或 model_name
- last_active_at
- created_at
- updated_at

### Message

建议字段：

- id
- conversation_id
- role
- content
- attachments
- provider_id
- model_name
- request_metadata
- response_metadata
- created_at

### File

建议字段：

- id
- project_id
- name
- type
- storage_path
- parse_status
- extracted_text
- preview_metadata
- created_at

### Note

建议字段：

- id
- project_id
- title
- content
- status
- source_type
- source_refs
- created_by
- created_at
- updated_at

### MemoryChunk

建议字段：

- id
- project_id
- source_type
- source_id
- content
- embedding
- ranking_metadata
- created_at

### Provider

建议字段：

- id
- user_id
- name
- type
- status
- created_at

### Credential

建议字段：

- id
- provider_id
- display_name
- encrypted_secret
- status
- last_used_at
- created_at

### ModelCatalog

建议字段：

- id
- provider_id
- model_name
- capabilities
- enabled
- metadata

## 8. 服务边界

后端不应只是一个“聊天接口”，而应该被设计成 `内容平台 + AI 编排层`。

### Auth / User Service

职责：

- 登录
- 账户设置
- 用户偏好

### Project Service

职责：

- 项目生命周期管理
- 项目列表
- 最近活跃
- 项目元数据管理

### Conversation Service

职责：

- 会话生命周期管理
- 消息存储
- 滚动摘要
- 会话恢复

### File Processing Service

职责：

- 上传
- 存储
- 解析
- 切片
- 元数据提取
- 多模态预处理

### Notes Service

职责：

- 笔记创建
- 笔记编辑
- 版本管理
- AI 草稿确认流

### Model Center Service

职责：

- provider 管理
- credential 管理
- model catalog 管理
- 连通性与状态管理
- conversation 模型绑定

### AI Orchestration Service

职责：

- 上下文检索
- prompt 组装
- provider / model 路由
- 模型调用
- 结果回写

重要边界：

AI Orchestration Service 不应该拥有核心业务对象本身，它应该读取 Project、Conversation、File、Note、Model 数据，再把结果写回这些业务域对象。

## 9. 关键数据流

### Flow A：聊天主链路

1. 保存用户消息。
2. 读取当前会话最近若干轮内容和滚动摘要。
3. 从 Notes、Files、MemoryChunks 中检索相关项目记忆。
4. 组装 prompt。
5. 调用当前选中的 provider / model。
6. 保存 assistant message。
7. 更新 conversation 的活跃时间和摘要。

### Flow B：文件进入记忆链路

1. 保存上传文件和基础元数据。
2. 异步处理文件。
3. 提取文本或多模态表示。
4. 对内容做切片和索引。
5. 存储 MemoryChunks。
6. 让文件可被后续对话检索与引用。

### Flow C：聊天沉淀到 Notes 链路

1. 用户要求生成摘要、提纲、草稿或正式内容。
2. AI 基于当前会话和相关项目上下文生成 Note draft。
3. 用户审阅草稿。
4. 用户确认后，正式写入 Note。
5. 新 Note 以更高权重回流到项目记忆。

## 10. Model Center

模型和 key 管理是核心能力，不是附属设置。

### 支持的模型来源

第一版设计应同时支持：

- 官方 provider
- 聚合网关

例如：

- OpenAI
- Anthropic
- Google
- OpenRouter

### Key 存储模式

API Key 采用云端加密存储，保证用户跨设备也能继续使用。

### 控制粒度

产品应采用：

- 账户级全局 provider / key 池
- 会话级默认模型绑定
- 每条消息保留 provider / model 审计信息

### 必备能力

- 新增 provider
- 新增或轮换 key
- 查看连接健康状态
- 为 conversation 选择默认模型
- 在聊天过程中切换 provider / model
- 保留每条消息的真实模型历史

### 为什么选择会话级模型绑定

因为同一项目下往往会有不同类型的 conversations，它们可能适合不同模型策略。这和目标用户的真实使用习惯一致。

## 11. 信任、错误处理与安全边界

### 失败必须显式可见

产品应清晰展示如下状态：

- file uploading
- file processing
- file ready
- file failed
- invalid key
- provider unavailable
- quota / rate issue
- context too long
- note generation failed

产品不应在失败时假装成功。

### AI 产出默认是草稿

对于摘要、草稿或结构化内容：

- 先生成 draft
- 用户确认后才写入 Notes

### 结果必须可追溯

用户应该能看清：

- 一条消息是哪个模型生成的
- 一次回答参考了哪些文件或 Notes
- 哪些 Notes 已经是确认后的正式成果
- 某条 Note 来自哪段对话或哪些文件

## 12. 分阶段路线

### Phase 1：MVP AI Workspace

范围：

- 用户登录
- Workspace 首页
- Project 创建与管理
- Project 下多 Conversations
- Message 历史保存与继续对话
- Files 上传与基础处理
- Notes 创建与编辑
- AI 生成 Note draft 并等待确认
- 当前会话上下文 + 基础项目上下文
- model / provider / key 管理
- 会话级模型选择与切换

目标：

验证主闭环：

`聊天 -> 生成 -> 确认 -> 写入 -> 再利用`

### Phase 2：Project Memory Enhancement

范围：

- 长对话滚动摘要
- 跨会话检索
- 切片与向量检索
- Notes 高权重召回
- 更强的多模态理解
- 项目级摘要与项目画像

目标：

让产品从“有项目容器”升级为“真的记得住项目”。

### Phase 3：Full AI Workspace

范围：

- 更丰富的媒体处理与预览
- 更强的内容模板
- 更完整的 Notes 版本与来源追踪
- 更高级的搜索和筛选
- 更智能的工作区恢复与推荐
- 更深入的个性化和项目指令系统

目标：

把产品完成为一个长期可用的个人 AI 工作区，而不是一个外挂了附件和记忆层的聊天界面。

## 13. 早期版本的非目标

为了保证 MVP 聚焦，第一阶段不应把以下能力作为优先级：

- 团队协作
- 权限 / 角色体系
- 复杂计费体系
- 任务管理套件化
- 自主代理式工作流

这些能力未来可以补，但不应反过来扭曲第一版产品。

## 14. 最终定义

这是一个面向个人用户的、聊天优先的、云端 Web 版 AI 工作区。它按 Project 组织工作，在每个 Project 下保存多个 Conversations，通过 Files 和 Notes 构建项目记忆，支持加密存储的多 provider / key 管理与按会话切换模型，并帮助用户把持续对话沉淀为可复用成果。
