---
title: "What is Dola Work? The AI agent in Lark that delivers finished work, not just advice"
description: "Dola Work is an AI agent built into Lark: you set the goal, Dola plans the steps, pulls context from Lark and returns documents, Bases or reports you can use. How it works, real examples and how it is governed."
date: 2026-12-08
lang: en
cover: /images/site/news/dola-work.webp
category: Lark AI
author: Spark team
---

Most employees already use AI at work, usually the same way: ask a chatbot, get a block of text back, then do the rest yourself. **Dola Work** changes that. It is an AI agent built into Lark: you set the goal, Dola does the rest and hands back finished work.

This article covers what Dola Work is, what is in the interface, four common ways to use it with real examples, and how a company governs it.

## What is Dola Work?

Dola Work is an AI agent built into Lark. It works in three steps:

<ol class="steps">
<li><b>Set the goal.</b> For example: "Prepare the Q4 review with the leadership team."</li>
<li><b>Dola does the rest.</b> It plans the steps, pulls context from Lark and uses the right tools.</li>
<li><b>Done.</b> The presentation is ready and saved to your Drive.</li>
</ol>

Dola is available inside Lark, people sign in with their own Lark account, and Dola only sees what that person already has permission to see.

## What AI at work is missing, and how Dola answers it

| Today | With Dola Work |
|---|---|
| AI gives advice, you do the work. Research, decks and data entry are still on you. | **Finished work.** It plans the steps, uses tools and delivers documents, slides and web reports you can present. |
| Every chat starts from zero: you paste the context, files and last week's decisions again. | **Knows your business.** It starts from the chats, docs, meetings and data your team already has in Messenger, Docs, Meetings and Base. |
| Scattered AI use: personal accounts, data outside the company, no one knows who uses what. | **Safe and governed.** Company identity, inherited permissions, managed in the Admin console. |

## What is in the Dola interface

- **Sidebar** with four main areas for current work, scheduled tasks and the library.
- **Local computer or cloud**: choose where Dola runs a task.
- **Projects** to keep the context of one piece of work in one place.
- **Ask when needed**: Dola stops to ask when information is missing instead of guessing.
- **Enterprise knowledge**: turn it on so Dola searches company knowledge and cites sources.
- **Skills** such as creative video, design, audio transcription, spreadsheets, slides, PDF and Word documents.
- **Connectors** to other systems.
- **Model choice** per task, with an adjustable reasoning level.

<figure>
<img src="/images/site/news/dola-ui-skills.webp" alt="Dola chat box with the skills list and options for local computer, project, ask when needed and enterprise knowledge" width="744" height="386" loading="lazy" />
<figcaption>The Dola chat box: pick a skill, where it runs, a project, enterprise knowledge and the model. Image: Dola Hands-on workshop.</figcaption>
</figure>

Model tip: for very simple work such as fixing spelling or translating a short sentence, use a light model (for example Dola 2.1 Lite with low reasoning); for work that needs deep thinking, such as analysis, multi-step logic or decisions, use a stronger model (for example GPT 6.1 Sol with high reasoning).

## Four ways to use Dola every day

### 1. Ask: business questions, answers with sources

Ask Dola the way you would ask a colleague who has read every company document. Dola answers from Docs, Wiki and meeting notes with links to the source, not a list of links to dig through.

> Summarize the decisions made in my meetings this week. For each decision, note who made it, the deadline if any, and a link to the meeting notes or source document.

When looking up an internal process, ask for a short answer with links to the source documents, and ask Dola to point out where documents disagree. If an answer has no source, ask again: "Show the source for each point".

### 2. Create: one request, a document ready to use

Not a draft to keep editing. One request produces a report, deck, sheet, dashboard or meeting summary from the real context of the business.

> Read the last 7 days of the "New store opening" group. Write a one-page summary: issues discussed, decisions made, open items and who owns them. Link each point to the original message. Create it as a Lark Doc.

You can continue in the same chat: turn what you just asked into a one-page weekly report for the team, or analyze a sales file, pull out 3 key insights and publish a shareable web report. If the result is not right, do not rewrite the prompt, just say exactly what to change.

### 3. Build: tools for the whole team, without waiting for IT

Describe the need in plain words and Dola builds a Lark Base with tables, views and workflows, or a web app the team can share. For a company with 20 branches in 4 regions, for example:

- **Branch operations**: collect opening and closing checklists and incidents in one place, assign work to the right person and alert when something is overdue.
- **Customer care**: turn every request from the hotline, fanpage, Zalo OA, email and branches into tickets in one place, with clear SLAs and the root-cause groups that need fixing.

<figure>
<img src="/images/site/news/dola-build-base.webp" alt="Customer care Lark Base built by Dola, with Branch, Handling team, SLA settings, Customer and Ticket tables" width="1322" height="630" loading="lazy" />
<figcaption>A customer care Base that Dola built from one prompt. Image: Dola Hands-on workshop.</figcaption>
</figure>

### 4. Run: repeating work that runs until it is done

Daily and weekly work is scheduled once and then runs on its own. For systems without an API, Dola can work through the browser. Results come back to you, and no one has to redo it by hand.

> Every morning at 8:00, read the Branch operations Base. Find branches that did not submit yesterday's opening checklist, overdue incidents and open High or Urgent incidents. Send me a message with the 3 things to handle today, each with the branch, the reason and who should handle it.

<figure>
<img src="/images/site/news/dola-run-report.webp" alt="Weekly customer care report compiled by Dola, listing tickets that breached SLA" width="1060" height="552" loading="lazy" />
<figcaption>A weekly customer care report that Dola runs every Friday from Base data. Image: Dola Hands-on workshop.</figcaption>
</figure>

## Images and video

Dola can also create images and video for marketing. A good approach is to create the image first, then use it as the reference for a short video of about 10 seconds that keeps the product shape and any text on the image. AI video can still distort text and details, so check it before use.

<figure>
<img src="/images/site/news/dola-ai-image.webp" alt="Square cosmetics ad image created by Dola" width="650" height="606" loading="lazy" />
<figcaption>A 1:1 cosmetics ad image created by Dola from one detailed prompt. Image: Dola Hands-on workshop.</figcaption>
</figure>

## Retail example: running a livestream room

Behind every live selling session there are five jobs: choosing products, preparing the live (slides, host script, teaser), checking the room while live, cutting clips to repost, and the wrap-up. What sold decides the products for the next session.

At the product step, from a single request, "What should we sell in the Black Friday live?", Dola:

- Searches 3 related chat groups and 2 meeting notes.
- Reads Q3 sales and inventory.
- Checks competitor prices on 2 marketplaces.
- Writes this season's product list with reasons and sources.

The same approach works for store inspection forms, reconciling POS revenue with the accounting books, or a store dashboard that refreshes every week.

## Security and governance

Your employees already use AI. The question is whether they use something the company can manage. Shadow AI usually brings three problems: personal AI accounts outside company control, customer and business data pasted into them, and no one knowing who uses what.

Dola Work handles this differently:

- **Company identity**: employees sign in with their company Lark account.
- **Inherited permissions**: Dola only sees what the user can already see in Lark.
- **Central management**: admins control usage in the Admin console.

## Get started with Dola with Spark

Dola works best when data in Docs, Wiki and Base is well organized. As a Lark Platinum Partner, Spark helps companies prepare data and permissions, pick the first use cases, and train each team to use Dola in real work.
