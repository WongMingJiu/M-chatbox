# Tasks

## 当前
- [ ] 真实走通 Supabase Magic Link 登录，并确认登录后能稳定进入 `/workspace`
- [ ] 手工联调创建 Project，确认 Project 与默认 Conversation 真正写入数据库
- [ ] 手工联调 Model Center，确认 Provider 与 Credential 真正写入数据库
- [ ] 手工联调文件上传，确认文件真正进入 `project-files` bucket 且数据库 File 记录落库
- [ ] 手工联调 Note draft 创建与确认，确认 Note 状态能从 `draft` 变为 `published`
- [ ] 根据联调结果修复 Workspace / Project 页的真实数据刷新与错误提示

## Backlog
- [ ] 接入真实聊天模型调用链路，替换当前 chat stub
- [ ] 把 Project 页面里的聊天发送真正写入 Message 表
- [ ] 处理 Prisma `DIRECT_URL` 直连不可达问题
- [ ] 设计并实现项目级记忆增强（摘要、召回、向量检索）
- [ ] 设计并实现更完整的多模态文件处理流程
- [ ] 补更完整的 Playwright 真实登录后端到端用例
