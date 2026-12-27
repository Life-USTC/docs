---
description: 将 ChatGPT、Claude、Codex 或 Claude Code 连接到 Life@USTC，查询并管理授权。
---

# 在 AI 客户端中连接 Life@USTC

用同一地址查询课程和校园信息，授权后也可查看个人日程。传输方式选 **Streamable HTTP**，认证选 **OAuth**。在浏览器确认账号和权限即可。

```text
https://life-ustc.tiankaima.dev/api/mcp
```

## ChatGPT

打开 [Plugins](https://chatgpt.com/plugins) →「+ → Add custom MCP server」。名称填 `Life@USTC`，填服务器 URL 并选 OAuth。创建并安装后，在对话输入 `@` 选择 Life@USTC，按提示授权。

![ChatGPT 新插件表单填写 Life@USTC 服务器 URL 并选中 OAuth](assets/screens/mcp-chatgpt-oauth.webp){ width="448" height="171" loading="lazy" }

缺少添加入口时，检查账号或工作区权限。[ChatGPT 连接说明](https://developers.openai.com/api/docs/guides/custom-mcp-server)

## Claude 网页

到「Customize → Connectors → Add custom connector」填名称和 URL，选择 OAuth，点「Connect」授权。在对话的「+ → Connectors」启用 Life@USTC。[Claude 连接说明](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

![Claude 自定义连接器示例，填入名称和服务器地址，OAuth 客户端字段保持空白](assets/screens/mcp-claude-connector.webp){ width="536" height="395" loading="lazy" }

## Codex 与 Claude Code

```sh
codex mcp add life-ustc --url https://life-ustc.tiankaima.dev/api/mcp
codex mcp login life-ustc
```

```sh
claude mcp add --scope user --transport http life-ustc https://life-ustc.tiankaima.dev/api/mcp
```

在 Claude Code 输入 `/mcp`，选 `life-ustc` 并继续授权。

## 验证与撤销

> 用 Life@USTC 的 catalog_section_search 搜索「计算机视觉」，最多 3 条，列出班号、学期和教学班编号。

展开工具结果核对班号和学期，再试查个人日程。失败时核对完整地址、授权账号和当前对话的工具开关。

暂停使用时在对话中关闭 Life@USTC。要使授权失效，到[已授权应用](https://life-ustc.tiankaima.dev/account/settings/authorizations)撤销。命令行也可用 `codex mcp remove life-ustc` 或 `claude mcp remove life-ustc --scope user` 移除本地配置。
