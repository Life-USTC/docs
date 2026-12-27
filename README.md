# Life@USTC 使用指南

[打开教程站](https://docs.life-ustc.tiankaima.dev/) · [打开 Life@USTC](https://life-ustc.tiankaima.dev/)

本站使用 Zensical 生成静态页面。教程写在 `docs/`，目录顺序由 `zensical.toml` 中的 `nav` 决定。

## 本地预览

使用 Python 3.13，在仓库根目录运行以下命令。

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
zensical serve
```

## 更新教程

按用户要完成的任务组织步骤，使用线上页面的按钮名称。站内链接指向相对路径下的 Markdown 文件。示例中不要包含个人信息、私人日历链接或访问令牌。

发布用户可见的新功能时，同步更新对应教程和 `docs/changelog.md`。用北京时间的上线日期分组，说明用户能做什么，附上操作指南链接。保留已有页面地址，便于读者从旧收藏返回。

正文和标题使用 Zensical Classic 主题的默认排版。字体在 `zensical.toml` 中配置，额外样式只处理配色与首页布局。

提交前运行 `zensical build --clean --strict`，检查导航、站内链接及手机阅读效果。Cloudflare Pages 从 `main` 构建并发布 `site/`。构建目录和本地缓存不提交。
