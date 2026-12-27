---
description: 用 MCP 连接 Life@USTC 与 ChatGPT、Claude、Codex 或 Claude Code，测试查询并管理访问权限。
---

# 在 AI 客户端中连接 Life@USTC

MCP 连接让 ChatGPT、Claude 等客户端在对话里查询校园资料，或在授权后查看个人日程和待办。各客户端的连接都使用同一个远程地址。

```text
https://life-ustc.tiankaima.dev/api/mcp
```

需要选择传输方式时，选 **Streamable HTTP**。认证方式使用 **OAuth**，客户端会打开浏览器让你核对 Life@USTC 账号和权限。访问令牌与 API Key 都不需要手动粘贴。

## ChatGPT 网页

1. 打开 [ChatGPT Plugins](https://chatgpt.com/plugins)，点「+」→「Add custom MCP server」。
2. 名称填 `Life@USTC`，服务器 URL 填上方完整地址，认证选 OAuth。查看权限提示后创建并安装插件。
3. 在对话输入框键入 `@` 并选择 Life@USTC，按提示完成登录或授权。
4. 发送下方的公开查询测试连接。

「+」入口受账号和工作区权限影响。使用团队工作区时，可请管理员检查自定义 MCP 插件权限。可以在插件的详情里启用或关闭个别工具，也能从这里刷新工具列表。界面截图可见 [Life@USTC 的 ChatGPT 连接页](https://life-ustc.tiankaima.dev/usage/mcp?client=chatgpt)，选项说明可见 [ChatGPT 自定义 MCP 说明](https://developers.openai.com/api/docs/guides/custom-mcp-server)。

## Claude 网页

1. 打开 Claude 的「Customize → Connectors」，选择「+ Add → Add custom connector」。
2. 粘贴完整服务器地址，名称用 `Life@USTC`。核对登录方式为 OAuth，采用连接器提供的注册选项。
3. 添加连接器后点击「Connect」，在浏览器中核对 Life@USTC 账号并完成授权。
4. 回到对话，在输入框旁「+ → Connectors」启用 Life@USTC，再发送下方的公开查询。

团队工作区可能需要由有权限的成员先添加连接器。可在[Claude 连接器说明](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)查看可用入口和工作区要求。界面截图见 [Life@USTC 的 Claude 连接页](https://life-ustc.tiankaima.dev/usage/mcp?client=claude)。

## Codex 和 Claude Code

在 Codex CLI 中添加连接并打开浏览器授权。

```sh
codex mcp add life-ustc --url https://life-ustc.tiankaima.dev/api/mcp
codex mcp login life-ustc
codex mcp list
```

在 Claude Code 中运行下面的命令。这里用的是用户范围，因此同一台电脑上的多个项目可以使用这项连接。

```sh
claude mcp add --scope user --transport http life-ustc https://life-ustc.tiankaima.dev/api/mcp
```

进入 Claude Code 后，输入 `/mcp`，选择 `life-ustc` 并按提示进行 OAuth 授权。完成后可用 `claude mcp list` 检查状态。配置细节见 [Codex 的 MCP 说明](https://developers.openai.com/codex/mcp)和 [Claude Code 的 MCP 说明](https://code.claude.com/docs/en/mcp)。

## 用公开查询验证连接

把下面的请求发给已启用 Life@USTC 的对话。

> 请用 Life@USTC 的 catalog_section_search 搜索「计算机视觉」，最多返回 3 条。列出课程名、班号、学期和教学班编号。

展开工具结果，确认确实调用了 Life@USTC，再对照回答中的班号和学期。然后可试问「请用 Life@USTC 查询我明天的课表」，与[站内日历](schedule.md)核对。如果客户端能发起修改，比如标记待办完成，在确认窗口核对目标和动作。结果不明确时先到网页检查状态，再决定是否重复操作。

## 暂停使用或撤销权限

- **只在本次对话停用** → 在客户端的对话设置里关闭 Life@USTC，或在新对话里不选用它。
- **从客户端移除** → 到 ChatGPT 插件管理或 Claude Connectors 找到 Life@USTC，断开连接或移除。CLI 对应使用 `codex mcp remove life-ustc` 或 `claude mcp remove life-ustc --scope user`。
- **让现有授权失效** → 到 Life@USTC 的「设置 → [已授权应用](https://life-ustc.tiankaima.dev/account/settings/authorizations)」找到对应客户端，选择「撤销授权」。日后重新使用时需重新连接并授权。

## 连接或查询失败时

| 看到什么 | 先检查哪里 |
| --- | --- |
| 添加失败或提示协议版本 | 检查地址是否包含 `/api/mcp`，确认客户端支持 Streamable HTTP，必要时更新客户端。 |
| 提示未登录、授权过期 | 从客户端的连接设置重新授权，核对浏览器登录的 Life@USTC 账号。 |
| 连接成功但看不到工具 | 确认当前对话启用了连接，刷新工具列表，再发公开查询。团队工作区还需检查工具权限。 |
| 公开查询成功，私人日程为空 | 核对当前授权账号，以及网页上同一天的日程是否有结果。 |
| 工具已运行，回答中途停止 | 先展开工具结果。读操作可以重试，修改操作要先查网页上的实际状态。 |
| 提示 Cloudflare 验证 | 在浏览器完成页面提示，再尝试一次公开查询。 |

反馈问题时可以提供客户端名称、操作时间、出错步骤和脱敏后的提示。
