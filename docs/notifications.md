---
description: 查看 Life@USTC 消息，设置站内和 QQ 通知，订阅关键词或创建周期提醒。
---

# 消息中心与提醒

点顶部铃铛打开[消息中心](https://life-ustc.tiankaima.dev/workspace/notifications)。用 **全部** 或 **未读** 筛选，点击标题查看详情。点 **标为已读** 后，消息仍在 **全部** 中。

![消息中心的全部、未读、周期提醒和关键词订阅入口](assets/screens/notifications-inbox.webp){ width="737" height="282" loading="lazy" }

## 选择接收渠道

点消息中心的齿轮，打开[通知渠道](https://life-ustc.tiankaima.dev/account/settings/preferences#notifications)。在对应类别与渠道交叉处切换开关，自动保存。

![通知渠道表格按类别分别设置站内、QQ 和 iOS](assets/screens/notifications-channels.webp){ width="737" height="461" loading="lazy" }

- **课前提醒** 在开课前 30 分钟内发送。**考试、作业、待办** 在开始或截止前 24 小时内提醒。活动、教务变更随收藏内容更新。
- **站内** 关闭后会隐藏该类消息，再开启可见仍有效的记录。
- **QQ** 需[私聊登录并授权](bot.md)，教务变更只推送开启后的新变化。
- **iOS** 仅保存偏好，推送尚未开通。天气另见[每日天气与降雨提醒](weather.md)。

## 创建周期提醒

打开[周期提醒](https://life-ustc.tiankaima.dev/workspace/reminders) → **新建周期提醒**。填写内容，选择 **每天**、**每周** 或 **Cron**，确认时间和时区。默认采用 `Asia/Shanghai`，截止日期留空会持续提醒，填了则包含当天。

![周期提醒表单中的频率、时间或 Cron、时区及截止日期](assets/screens/notifications-recurring.webp){ width="737" height="422" loading="lazy" }

Cron 五段依次是「分、时、日、月、星期」。`30 8 * * 1-5` 为工作日 08:30，`0 9 1 * *` 为每月 1 日 09:00。

**保存**后核对 **下次提醒**，确认所需的接收渠道已开启。可 **编辑**、**暂停** 或 **恢复**。**删除**会同时清除该提醒及其消息。

## 订阅校园通知关键词

打开[关键词订阅](https://life-ustc.tiankaima.dev/workspace/notice-keywords)，点建议词，或输入自定义词后点 **订阅**。每词 2–40 字符，最多 20 个。

![关键词订阅中的输入框、常用关键词和订阅列表](assets/screens/notifications-keywords.webp){ width="737" height="484" loading="lazy" }

匹配的新通知保留在站内消息中心 30 天。点 **取消订阅** 可停止接收。想先看覆盖范围，可从 **查看往期通知** 查阅历史。
