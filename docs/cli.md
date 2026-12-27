---
description: 安装 Life@USTC 命令行，查询课程，在终端登录并读取个人安排。
---

# 在终端里使用 Life@USTC

## 安装

从 [CLI 发布页](https://github.com/Life-USTC/CLI/releases)选择对应系统和芯片的包。解压后把可执行文件放到 `PATH` 中。用 Go 1.26 或更新版本也可以安装。

```sh
go install github.com/Life-USTC/CLI/cmd/life-ustc@latest
life-ustc --version
```

找不到命令时，用 `go env GOBIN GOPATH` 查看 Go 安装目录。若 `GOBIN` 为空，把 `GOPATH` 下的 `bin` 加入 `PATH`。

## 查课程、校车和当前学期

```sh
life-ustc catalog course -s "线性代数" --no-interactive --limit 3
life-ustc catalog bus --all --limit 4
life-ustc catalog semester current
```

![Life@USTC 命令行的公开课程查询结果，显示三条线性代数相关课程](assets/screens/cli-course-example.webp){ width="595" height="271" loading="lazy" }

## 登录并查个人安排

运行 `life-ustc account login`，在浏览器核对账号并授权。远程终端用 `life-ustc account login --device`。用 `life-ustc account profile` 核对账号。

```sh
life-ustc workspace todo --pending --priority high
life-ustc workspace calendar events
life-ustc workspace exam --include-date-unknown=false
```

日历和考试可加 `--date-from`、`--date-to` 选日期。用 `life-ustc workspace calendar feed` 获取[私人日历链接](calendar.md)。

## 输出和账号设置

- **查选项** · 在命令后加 `--help`。输出可用 `--json`，也可用 `--jq` 选择字段。
- **命令补全** · 用 `life-ustc completion --help` 查看 Shell 补全。
- **退出** · `life-ustc account logout` 移除本机凭据。若要使授权失效，去网页的[已授权应用](https://life-ustc.tiankaima.dev/account/settings/authorizations)撤销。
