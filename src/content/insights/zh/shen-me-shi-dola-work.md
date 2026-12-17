---
title: "什么是 Dola Work？Lark 内置 AI 智能体，交付成果而不只是建议"
seoTitle: "什么是 Dola Work？Lark 内置 AI 智能体"
description: "Dola Work 是内置于 Lark 的 AI 智能体：你设定目标，Dola 规划步骤、从 Lark 获取上下文，交付可直接使用的文档、多维表格或报告。使用方式、真实示例与管理机制一文看懂。"
date: 2026-12-08
key: dola-work
pinned: true
lang: zh
cover: /images/site/news/dola-work.webp
category: Lark AI
author: Spark 团队
---

大多数员工已经在工作中使用 AI，但方式大多相同：问聊天机器人，拿到一段文字，剩下的自己做。**Dola Work** 改变了这种方式。它是内置于 Lark 的 AI 智能体：你设定目标，Dola 完成其余工作，直接交付成果。

本文介绍 Dola Work 是什么、界面有哪些功能、四种日常用法及真实示例、一个完整的零售场景，以及企业如何管理 Dola。

## 什么是 Dola Work？

Dola Work 是集成在 Lark 中的 AI 智能体，工作分三步：

<ol class="steps">
<li><b>设定目标。</b>例如："准备与管理层的第四季度复盘。"</li>
<li><b>Dola 完成其余工作。</b>自动规划步骤，从 Lark 获取上下文，并调用合适的工具完成任务。</li>
<li><b>完成。</b>演示文稿已准备好，并保存到你的云空间。</li>
</ol>

Dola 内置于 Lark，用户使用自己的 Lark 账号登录，Dola 只能看到该用户本来就有权限查看的内容。

## 职场 AI 还缺什么，Dola 如何解决

| 现在 | 使用 Dola Work |
|---|---|
| AI 给建议，你自己动手。调研、做演示、录数据仍然是你的事。 | **交付成果。** 自行规划步骤、调用工具，交付可直接展示的文档、幻灯片和网页报告。 |
| 每次对话都从零开始，要重新粘贴背景、文件和上周的决定。 | **了解你的业务。** 从团队已有的 Messenger、云文档、会议和多维表格中的聊天、文档和数据出发。 |
| AI 使用零散：个人账号、数据在公司之外、不知道谁在用什么。 | **安全可管理。** 企业身份登录，继承权限，在管理后台统一管理。 |

## Dola 界面有哪些功能

- **侧边栏**，四个主要入口，管理进行中的工作、定时任务和资料库。
- **本地电脑或云端**：选择 Dola 在哪里执行任务。
- **选择项目**，把一项工作的上下文集中在一处。
- **需要时询问**：信息不足时 Dola 会停下来询问，而不是自行猜测。
- **企业知识**：开启后 Dola 从公司知识中查找答案并注明来源。
- **技能**，如创意视频、设计、音频转写、电子表格、幻灯片、PDF、Word 文档。
- **连接器**，连接其他工具。
- **选择模型**，并可调整推理程度。

<figure>
<img src="/images/site/news/dola-ui-skills.webp" alt="Dola 对话框，显示技能列表及本地电脑、项目、需要时询问、企业知识等选项" width="1322" height="696" loading="lazy" />
<figcaption>Dola 对话框：选择技能、运行位置、项目、企业知识和模型。</figcaption>
</figure>

### 选择模型和推理程度

Dola 可在对话框中直接选择模型，包括 Dola 2.1 Lite、DeepSeek V4.1 Flash、GLM 5.3 Flash、多款 GPT 模型（5.6、6、6.1）以及 Grok 4.7，部分模型为限时试用。列表下方是**推理程度**，默认为"中等"。

<figure>
<img src="/images/site/news/dola-models.webp" alt="Dola 模型列表：Dola 2.1 Lite、DeepSeek V4.1 Flash、GLM 5.3 Flash、GPT 5.6、GPT 6、GPT 6.1、Grok 4.7 及推理程度设置" width="1100" height="893" loading="lazy" />
<figcaption>为每项任务选择模型和推理程度。</figcaption>
</figure>

选择建议：简单任务如改错别字、翻译短句，用轻量模型（如 Dola 2.1 Lite，低推理）；需要深度思考的任务如分析、多步逻辑、决策，用更强的模型（如 GPT 6.1 Sol，高推理）。

### 技能与连接器

除内置技能外，Dola 还有按类别划分的技能库：工作与团队、新媒体、互联网、电商与营销、旅行与生活方式、编程。连接器让 Dola 能与 Miro、Notion、Linear、Atlassian（Jira、Confluence）等工具协同工作。

<figure>
<img src="/images/site/news/dola-connectors.webp" alt="Dola 技能库，包含 Miro、Notion、Linear、Atlassian 连接器" width="1400" height="407" loading="lazy" />
<figcaption>技能库与连接器，一键安装。</figcaption>
</figure>

## 日常工作中使用 Dola 的四种方式

### 1. 问：业务问题，有来源的答案

像问一位读过公司所有文档的同事一样问 Dola。Dola 从云文档、知识库和会议纪要中作答，并附上原文链接，而不是给你一串链接让你自己找。

> 我们公司目前的费用审批流程是怎样的？简短回答，附上原始文档链接。如果不同文档说法不一致，请指出差异。

在下面的示例中，Dola 找到了流程文档，并提示这只是一份**模板**，无法确认就是当前执行的流程；随后按金额总结了审批步骤，并指出文档不同部分在审批时限上的**不一致之处**。每一点都附有来源链接。

<figure>
<img src="/images/site/news/dola-ask-answer.webp" alt="Dola 回答费用审批流程问题，附来源文档并指出不一致之处" width="1600" height="1133" loading="lazy" />
<figcaption>有来源的答案，并指出文档之间的差异。</figcaption>
</figure>

如果答案没有来源，可以追问："为每一点给出原始文档。"打不开来源的内容不要轻信。

### 2. 做：一个请求，直接可用的文档

不是还要再改的草稿。一个请求即可基于企业真实上下文生成报告、演示文稿、表格、仪表盘或会议纪要。

> 读取"新店开业"群过去 7 天的讨论。写一页纪要：讨论过的问题、已做出的决定、未完成事项及负责人。每一点附上原始消息链接。生成 Lark 云文档。

结果是一份保存在云空间的 Lark 云文档，清晰分为已讨论问题（证照、施工与人员、费用）、已定决策（开业时间、营销与运营）和待办事项。每一点都有"来源"链接指向原始消息。

<figure>
<img src="/images/site/news/dola-create-minutes.webp" alt="Dola 根据新店开业群生成一页纪要云文档，每一点附来源链接" width="1600" height="1303" loading="lazy" />
<figcaption>从群聊到一页云文档纪要，每一点都有来源链接。</figcaption>
</figure>

还可以在同一对话中继续：写一页团队周报，或分析销售文件、提炼 3 条洞察并生成可分享的网页报告。如果文档不符合预期，不必重写提示词，直接说明要改哪里即可，例如"缩短一半"。

### 3. 搭：全团队可用的工具，无需等待 IT

用自然语言描述需求，Dola 即可搭建带数据表、视图和工作流的多维表格，或可分享给团队的网页应用。例如一家在 4 个区域拥有 20 家门店的企业：

- **门店运营**：把开店、闭店和异常检查清单集中到一处，自动分派给对应负责人，逾期时提醒。
- **客户服务**：把来自热线、粉丝页、Zalo OA、邮件和门店的所有请求统一变成工单，SLA 清晰，并找出需要解决的根因类别。

<figure>
<video controls muted playsinline preload="none" poster="/images/site/news/dola-build-base.webp" width="1322" height="630"><source src="/videos/dung-base-cskh.mp4" type="video/mp4" /></video>
<figcaption>演示：Dola 用一个提示词搭建客户服务多维表格。</figcaption>
</figure>

建议：提示词越精简，搭建越快。每多一张表、一个图表、一行示例数据都会增加时间，可以先搭几张核心表，再补充仪表盘。

### 4. 执行：重复性工作，自动运行到完成

每日、每周的工作设定一次即可自动运行。对于无法通过 API 连接的系统，Dola 可以通过浏览器操作。结果直接发给你，无需有人再手动重做。

> 每天早上 8 点，读取门店运营多维表格。找出昨天未提交开店检查清单的门店、已逾期的异常，以及仍未关闭的"高"或"紧急"异常。给我发一条消息，总结今天要做的 3 件事，每件写明门店、原因和应由谁处理。

<figure>
<img src="/images/site/news/dola-run-report.webp" alt="Dola 自动汇总的每周客服报告，列出超出 SLA 的工单" width="1060" height="552" loading="lazy" />
<figcaption>Dola 每周五基于多维表格数据自动生成的客服周报。</figcaption>
</figure>

## 生成图片和视频

Dola 还能为营销生成图片和视频。高效的做法是先用详细的提示词（构图、材质、光线、配色）生成图片，再以这张图片为参考生成约 10 秒的视频，保持产品外形和图片上已有的文字不变。

<div class="duo">
<figure>
<img src="/images/site/news/dola-ai-image.webp" alt="Dola 生成的方形化妆品广告图" width="1200" height="1200" loading="lazy" />
<figcaption>第 1 步：1:1 方形广告图。</figcaption>
</figure>
<figure>
<video controls muted playsinline loop preload="none" poster="/images/site/news/dola-ai-image.webp" width="1200" height="1200"><source src="/videos/video-my-pham.mp4" type="video/mp4" /></video>
<figcaption>第 2 步：以图片为参考生成 10 秒视频。</figcaption>
</figure>
</div>

生成视频需要几分钟，可以先做其他事再回来查看。AI 视频仍可能使文字和细节变形，使用前需要检查。

## 零售场景：管理直播间

每场直播带货背后都有五项工作，而本场的结果决定下一场卖什么。下面的示例中，一个家电品牌用 Dola Work 完成全部五项工作。

<ol class="steps">
<li><b>选品（开播前）。</b>从一个问题"黑五直播应该卖什么？"出发，Dola 搜索 3 个群聊和 2 份会议纪要（146 条消息），读取第三季度销量与库存，查看 2 个平台上的竞品价格，然后写出附理由和来源的选品清单。</li>
<li><b>直播准备（开播前）。</b>Dola 制作 12 页活动幻灯片、主播话术卡和预热文案。</li>
<li><b>巡检直播间（直播中）。</b>Dola 通过浏览器打开各直播间，核对价格、讲解和政策。主播报错价格或退换政策时，Dola 记录问题并把修正建议发给负责人。</li>
<li><b>剪辑切片（直播后）。</b>Dola 找出订单和评论激增的时刻，按剪辑规则（封面、价格钩子、最长时长、字幕）剪成短视频。</li>
<li><b>复盘（直播后）。</b>Dola 撰写全年直播复盘报告，列出需要改进之处，并把每条建议对应到具体步骤。</li>
</ol>

<div class="duo">
<figure>
<img src="/images/site/news/dola-live-picks.webp" alt="Dola 搜索群聊并为直播推荐商品" width="876" height="674" loading="lazy" />
<figcaption>第 1 步：从团队群聊中选品。</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-deck.webp" alt="Dola 生成的 12 页直播活动幻灯片" width="876" height="674" loading="lazy" />
<figcaption>第 2 步：活动幻灯片、主播话术、预热文案。</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-check.webp" alt="Dola 通过浏览器巡检直播间，发现价格和政策错误" width="876" height="674" loading="lazy" />
<figcaption>第 3 步：直播中发现价格、政策错误。</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-clips.webp" alt="Dola 从直播中订单激增的时刻剪辑短视频" width="876" height="674" loading="lazy" />
<figcaption>第 4 步：从最畅销的时刻剪出切片。</figcaption>
</figure>
</div>

<figure>
<img src="/images/site/news/dola-live-review.webp" alt="Dola 撰写的直播复盘报告，含月度 GMV 图表和改进建议" width="876" height="674" loading="lazy" />
<figcaption>第 5 步：复盘报告，包含核心指标和下一场需要改进之处。</figcaption>
</figure>

同样的方法也适用于门店巡检表、POS 收入与账务对账，或每周自动刷新的门店仪表盘。

## 安全与管理

员工已经在用 AI，问题在于他们用的是否是公司能够管理的工具。影子 AI 通常带来三个问题：个人 AI 账号脱离公司管控、客户和业务数据被粘贴进去、没有人知道谁在用什么。

Dola Work 的做法不同：

- **企业身份**：员工使用公司的 Lark 账号登录。
- **继承权限**：Dola 只能看到用户在 Lark 中本来就有权限查看的内容。
- **集中管理**：管理员在管理后台统一管控使用情况。

## 与 Spark 一起开始使用 Dola

当云文档、知识库和多维表格中的数据组织清晰时，Dola 的效果最好。作为 Lark 白金合作伙伴，Spark 帮助企业准备数据与权限，选择优先落地的场景，并培训各部门在实际工作中使用 Dola。
