---
title: "What is Dola Work? The AI agent in Lark that delivers finished work, not just advice"
seoTitle: "What is Dola Work? Lark's AI agent explained"
description: "Dola Work is an AI agent built into Lark: you set the goal, Dola plans the steps, pulls context from Lark and returns documents, Bases or reports you can use. How it works, real examples and how it is governed."
date: 2026-12-08
key: dola-work
pinned: true
lang: en
cover: /images/site/news/dola-work.webp
category: Lark AI
author: Spark team
---

Most employees already use AI at work, usually the same way: ask a chatbot, get a paragraph back, then do the rest yourself. **Dola Work** changes that. It is an AI agent built into Lark: you set the goal, Dola does the rest and hands back finished work.

This article covers what Dola Work is, what the interface offers, four everyday uses with real examples, a full retail scenario, and how companies govern Dola.

## What is Dola Work?

Dola Work is an AI agent integrated into Lark. It works in three steps:

<ol class="steps">
<li><b>Set the goal.</b> For example: "Prepare the Q4 review with leadership."</li>
<li><b>Dola does the rest.</b> It plans the steps, pulls context from Lark and uses the right tools to do the work.</li>
<li><b>Done.</b> The presentation is ready and saved to your Drive.</li>
</ol>

Dola is available inside Lark, people sign in with their own Lark account, and Dola only sees what that person already has permission to see.

## What AI at work is missing, and how Dola answers

| Today | With Dola Work |
|---|---|
| AI gives advice, you do the work. Research, decks and data entry are still on you. | **Delivers finished work.** Plans the steps, uses tools and delivers documents, slides and web reports ready to present. |
| Every chat starts from zero. You paste the context, files and last week's decisions again. | **Knows your business.** Starts from the chats, docs, meetings and data your team already has in Messenger, Docs, Meetings and Base. |
| Scattered AI use: personal accounts, data outside the company, no idea who uses what. | **Secure and governed.** Company sign-in, inherited permissions, managed in the Admin console. |

## What the Dola interface offers

- **Sidebar** with four main sections to manage active work, scheduled work and the library.
- **Local computer or cloud**: choose where Dola runs a task.
- **Project picker** to keep the context of one piece of work in one place.
- **Ask when needed**: Dola stops to ask when information is missing instead of guessing.
- **Enterprise knowledge**: turn it on so Dola answers from company knowledge and cites sources.
- **Skills** such as creative video, design, audio transcription, spreadsheets, slides, PDF and Word documents.
- **Connectors** to other tools.
- **Model picker** for each task, plus a reasoning level setting.

<figure>
<img src="/images/site/news/dola-ui-skills.webp" alt="Dola chat box with the skills list and options for local computer, project, ask when needed and enterprise knowledge" width="1322" height="696" loading="lazy" />
<figcaption>The Dola chat box: pick skills, where it runs, the project, enterprise knowledge and the model.</figcaption>
</figure>

### Choosing a model and reasoning level

Dola lets you pick the model right in the chat box. The list includes Dola 2.1 Lite, DeepSeek V4.1 Flash, GLM 5.3 Flash, several GPT models (5.6, 6, 6.1) and Grok 4.7; some are offered as limited-time trials. Below the list is **Reasoning level**, set to Medium by default.

<figure>
<img src="/images/site/news/dola-models.webp" alt="Model list in Dola: Dola 2.1 Lite, DeepSeek V4.1 Flash, GLM 5.3 Flash, GPT 5.6, GPT 6, GPT 6.1, Grok 4.7 and the reasoning level setting" width="1100" height="893" loading="lazy" />
<figcaption>Choose the model and reasoning level for each task.</figcaption>
</figure>

Tip: for simple jobs like fixing spelling or translating a short sentence, use a light model (for example Dola 2.1 Lite, low reasoning). For deep thinking like analysis, multi-step logic and decisions, use a stronger one (for example GPT 6.1 Sol, high reasoning).

### Skills and connectors

Beyond the built-in skills, Dola has a skill library grouped by area: Work and teams, New media, Internet, E-commerce and marketing, Travel and lifestyle, and Coding. Connectors let Dola work with other tools such as Miro, Notion, Linear and Atlassian (Jira, Confluence).

<figure>
<img src="/images/site/news/dola-connectors.webp" alt="Dola skill library with Miro, Notion, Linear and Atlassian connectors" width="1400" height="407" loading="lazy" />
<figcaption>The skill library and connectors, installed with one click.</figcaption>
</figure>

## Four ways to use Dola every day

### 1. Ask: business questions, answers with sources

Ask Dola the way you would ask a colleague who has read every company document. Dola answers from Docs, Wiki and meeting notes with links to the source, not a list of links to dig through.

> How does our expense approval process work today? Keep it short and link the source documents. If the documents disagree, point out where.

In the example below, Dola finds the process document, notes that it is only a **template** so it cannot confirm it is the process in force today, summarizes the approval steps by amount, then points out a **mismatch** in approval deadlines between parts of the document. Every point links to its source.

<figure>
<img src="/images/site/news/dola-ask-answer.webp" alt="Dola answers a question about the expense approval process with source documents and a noted mismatch" width="1600" height="1133" loading="lazy" />
<figcaption>An answer with sources that also flags where the documents disagree.</figcaption>
</figure>

If an answer has no source, ask again: "Show the source document for each point." Do not trust a claim whose source you cannot open.

### 2. Create: one request, a document ready to use

Not a draft to rework. One request produces a report, deck, sheet, dashboard or set of minutes from your company's real context.

> Read the last 7 days of the "New store opening" group. Write one-page minutes: issues discussed, decisions made, open items and who owns them. Link each point to the original message. Create it as a Lark Doc.

The result is a Lark Doc saved to Drive, clearly split into issues discussed (permits, fit-out and staffing, costs), decisions made (opening schedule, marketing and operations) and open items. Every point has a "Source" link back to the original message.

<figure>
<img src="/images/site/news/dola-create-minutes.webp" alt="Dola creates one-page minutes from the New store opening group as a Lark Doc, each point linked to its source" width="1600" height="1303" loading="lazy" />
<figcaption>From a group chat to one-page minutes in Lark Docs, with a source link for every point.</figcaption>
</figure>

You can keep going in the same chat: write a one-page weekly report for the team, or analyze a sales file, pull out 3 insights and turn them into a shareable web report. If the document is not right, you do not need to rewrite the prompt. Just say what to change, for example "Cut it in half."

### 3. Build: tools for the whole team, no waiting for IT

Describe the need in plain words and Dola builds a Lark Base with tables, views and workflows, or a web app the team can share. For example, for a business with 20 branches across 4 regions:

- **Branch operations**: bring opening, closing and incident checklists into one place, assign tasks to the right person and alert when something is overdue.
- **Customer care**: turn every request from the hotline, fan page, Zalo OA, email and branches into tickets in one place, with clear SLAs and the root-cause groups to fix.

<figure>
<video controls muted playsinline preload="none" poster="/images/site/news/dola-build-base.webp" width="1322" height="630"><source src="/videos/dung-base-cskh.mp4" type="video/mp4" /></video>
<figcaption>Demo: Dola builds a Customer care Base from a single prompt.</figcaption>
</figure>

Tip: the leaner the prompt, the faster the build. Every table, chart and sample row adds time, so start with a few core tables and add dashboards later.

### 4. Run: recurring work that runs until it is done

Daily and weekly work is scheduled once and then runs on its own. For systems without an API, Dola can work through the browser. Results come back to you, and nobody redoes the work by hand.

> Every morning at 8:00, read the Branch operations Base. Find branches that did not submit yesterday's opening checklist, overdue incidents, and open High or Urgent incidents. Send me a message with the 3 things to do today, each with the branch, the reason and who should handle it.

<figure>
<img src="/images/site/news/dola-run-report.webp" alt="Weekly customer care report compiled by Dola, listing tickets that breached SLA" width="1060" height="552" loading="lazy" />
<figcaption>A weekly customer care report Dola runs every Friday from Base data.</figcaption>
</figure>

## Images and video

Dola also creates images and video for marketing. A good approach is to create the image first with a detailed prompt (layout, materials, lighting, palette), then use that image as the reference for a video of about 10 seconds that keeps the product shape and any text on the image.

<div class="duo">
<figure>
<img src="/images/site/news/dola-ai-image.webp" alt="Square cosmetics ad image created by Dola" width="1200" height="1200" loading="lazy" />
<figcaption>Step 1: a square 1:1 ad image.</figcaption>
</figure>
<figure>
<video controls muted playsinline loop preload="none" poster="/images/site/news/dola-ai-image.webp" width="1200" height="1200"><source src="/videos/video-my-pham.mp4" type="video/mp4" /></video>
<figcaption>Step 2: a 10-second video using the image as reference.</figcaption>
</figure>
</div>

Video generation takes a few minutes, so you can do something else and come back. AI video can still distort text and details, so check it before use.

## Retail scenario: running livestream rooms

Behind every live sales show are five jobs, and the result of one show shapes the products for the next. In the example below, a home appliance brand uses Dola Work for all five.

<ol class="steps">
<li><b>Pick products (before the show).</b> From one question, "What should we sell in the Black Friday live?", Dola searches 3 group chats and 2 meeting notes (146 messages), reads Q3 sales and stock, checks competitor prices on 2 marketplaces, then writes a product list with reasons and cited sources.</li>
<li><b>Prepare the show (before the show).</b> Dola builds a 12-slide campaign deck, talk-track cards for the host and teaser posts.</li>
<li><b>Check the live rooms (during the show).</b> Dola opens the live rooms in the browser and checks prices, pitch and policies. When a host states the wrong price or return policy, Dola logs the issue and sends the fix to the person in charge.</li>
<li><b>Cut clips to repost (after the show).</b> Dola finds the moments when orders and comments spiked and cuts them into short clips by editing rules (cover, price hook, maximum length, captions).</li>
<li><b>Review (after the show).</b> Dola writes a report on the year's live shows, lists what to change and ties each recommendation to the step where it applies.</li>
</ol>

<div class="duo">
<figure>
<img src="/images/site/news/dola-live-picks.webp" alt="Dola searches group chats and recommends products for the live show" width="876" height="674" loading="lazy" />
<figcaption>Step 1: picking products from team chats.</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-deck.webp" alt="12-slide livestream campaign deck created by Dola" width="876" height="674" loading="lazy" />
<figcaption>Step 2: campaign deck, host talk track, teasers.</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-check.webp" alt="Dola checks a live room in the browser and catches a wrong price and wrong policy" width="876" height="674" loading="lazy" />
<figcaption>Step 3: catching wrong prices and policies during the show.</figcaption>
</figure>
<figure>
<img src="/images/site/news/dola-live-clips.webp" alt="Dola cuts clips from the moments when orders spiked during the show" width="876" height="674" loading="lazy" />
<figcaption>Step 4: clips from the best-selling moments.</figcaption>
</figure>
</div>

<figure>
<img src="/images/site/news/dola-live-review.webp" alt="Livestream review report written by Dola with monthly GMV chart and recommended changes" width="876" height="674" loading="lazy" />
<figcaption>Step 5: a review report with key metrics and what to change next time.</figcaption>
</figure>

The same approach works for store inspection forms, reconciling POS revenue with the books, or a store dashboard that refreshes every week.

## Security and governance

Employees already use AI. The question is whether they use something the company can manage. Shadow AI usually brings three problems: personal AI accounts outside company control, customer and business data pasted into them, and no one knowing who uses what.

Dola Work takes a different approach:

- **Company identity**: employees sign in with their company Lark account.
- **Inherited permissions**: Dola only sees what the user can already see in Lark.
- **Central management**: admins control usage in the Admin console.

## Get started with Dola with Spark

Dola works best when data in Docs, Wiki and Base is well organized. As a Lark Platinum Partner, Spark helps companies prepare data and permissions, choose the first use cases to roll out, and train each department to use Dola in real work.
