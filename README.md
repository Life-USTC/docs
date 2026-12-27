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

提交前运行 `zensical build --clean --strict`，检查导航、站内链接及手机阅读效果。Cloudflare Pages 从 `main` 构建并发布 `site/`。构建目录和本地缓存不提交。
