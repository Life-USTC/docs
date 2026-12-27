---
description: 安装并使用 Life@USTC 命令行。查询课程和校车，登录后读取日程，设置输出格式与命令补全。
---

# 在终端里使用 Life@USTC

`life-ustc` 可以在终端里查询公开校园信息，也可以登录读取账号内的日程和任务。以下示例适用于已发布的 v0.3.0。

## 安装与验证

到 [CLI 发布页](https://github.com/Life-USTC/CLI/releases)下载与你的电脑匹配的压缩包，解压后把 `life-ustc` 或 `life-ustc.exe` 放到终端能找到的目录。文件名中的 `darwin`、`linux`、`windows` 分别对应 macOS、Linux 和 Windows。Intel Mac 和多数 Intel/AMD 电脑选 `amd64`，Apple 芯片 Mac 和 Windows on Arm 等选 `arm64`。

已有 Go 1.26 或更高版本也可以安装稳定版。装完后用同一个终端检查版本。

```sh
go install github.com/Life-USTC/CLI/cmd/life-ustc@latest
life-ustc --version
```

如果通过 Go 安装后找不到命令，运行 `go env GOBIN GOPATH`。将 `GOBIN` 指定的目录加入终端的 `PATH`。若第一行为空，用第二行 `GOPATH` 对应的 `bin` 子目录。重开终端，再运行版本命令。

## 先做一次公开查询

```sh
life-ustc catalog semester current
life-ustc catalog course -s "线性代数" --no-interactive --limit 3
life-ustc catalog bus --all --limit 4
```

第一条显示当前学期和起止日期。第二条搜索课程并显示最多三条结果，`--no-interactive` 让结果直接以表格打印。第三条查看常规校车时刻。要查即将实际发车的班次和临时安排，可看[校车指南](travel.md)，或在 v0.3.0 使用下面的兼容查询。

```sh
life-ustc api catalog/bus --jq '.campuses[] | [.id,.namePrimary]'
life-ustc api -X GET catalog/bus/next -f originCampusId=1 -f destinationCampusId=2 --jq '.nextDeparture'
```

第一条显示校车站点编号。第二条查东区（1）到西区（2）的下一班，可把两个编号换成你查询到的站点。结果中的 `serviceDate` 是实际发车日期，`departureTime` 是上车时刻。

## 登录并读取个人安排

1. 运行 `life-ustc account login`，在打开的网页核对账号并授权。远程终端无法打开浏览器时，使用 `life-ustc account login --device`，在自己的浏览器按终端给出的链接和验证码操作。
2. 回终端运行 `life-ustc account session` 检查当前服务器和登录状态，再运行 `life-ustc account profile` 核对账号。
3. 运行下面的查询，和同一账号的网页核对结果。

```sh
life-ustc workspace todo --pending
life-ustc workspace todo --pending --priority high
life-ustc workspace calendar events
life-ustc workspace exam --include-date-unknown=false
```

第一条看未完成待办，第二条进一步筛选高优先级。日历默认从北京时间当天起查近期安排，可同时传入 `--date-from` 和 `--date-to` 选择日期范围。最后一条只列出日期已公布的考试，包括历史学期，可用相同的两个日期选项缩小范围。

登录后也可以运行 `life-ustc workspace calendar feed` 获取私人订阅地址。请把它粘贴到日历应用的「从网址订阅」入口，操作见[日历订阅指南](calendar.md)。

## 调整输出和偏好

| 设置 | 用法 |
| --- | --- |
| 查看选项和当前版本的示例 | 在命令后加 `--help`，例如 `life-ustc workspace todo --help`。 |
| 用脚本读取完整字段 | 加 `--json` 查看结构化结果。用 `--jq` 只提取所需字段，例如 `life-ustc api catalog/semesters/current --jq '.id'`。 |
| 禁用终端颜色 | 命令后加 `--no-color`。 |
| 启用终端补全 | 运行 `life-ustc completion --help` 选择 Shell。运行 `life-ustc completion zsh` 可生成 Zsh 补全脚本。 |

如果使用 Zsh 且已经启用了补全，可把 `source <(life-ustc completion zsh)` 放在 Zsh 配置文件的 `compinit` 之后。重新打开终端，输入 `life-ustc cat` 后按 Tab 验证。删除加入的这一行并重开终端可取消补全。

## 退出与故障排查

- **连到了其他服务器** → 用 `life-ustc config get-server` 查看配置。日常使用的地址是 `https://life-ustc.tiankaima.dev`。若你曾更改过默认地址，用 `life-ustc config set-server https://life-ustc.tiankaima.dev` 恢复。也可检查当前终端有无设置 `LIFE_USTC_SERVER` 或传入 `--server`。
- **登录已失效或缺少权限** → 重新运行 `life-ustc account login`，在网页核对账号与权限范围。
- **换账号或停止使用** → 运行 `life-ustc account logout` 移除本机凭据，再用 `life-ustc account session` 确认。要从网站撤销访问权限，去[已授权应用](https://life-ustc.tiankaima.dev/account/settings/authorizations)找到对应的 CLI 授权并撤销。

分享终端输出时，请删去授权码、访问令牌、私人日历网址和个人日程。
