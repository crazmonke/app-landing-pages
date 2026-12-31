---
title: 'Did Grok Learn From Claude? The SpaceX Report and Musk''s Reply'
description: 'The New York Times says SpaceX trained Grok on Claude''s answers. Here is what was reported, what Musk disputes, and why the two rivals still need each other.'
pubDate: 2027-01-01
category: tech
tags: ['SpaceX', 'Anthropic', 'Grok', 'Claude', 'AI distillation']
image: '/images/blog/2027-01-01-spacex-grok-claude-distillation-news.jpg'
imageAlt: 'Elon Musk on a large screen beneath the SpaceX logo at a Nasdaq event'
imageCredit: 'Photo: excerpted from a Semafor news article'
sources:
  - title: 'Semafor - SpaceX accused of training AI model on Claude'
    url: 'https://www.semafor.com/article/12/30/2026/spacex-accused-training-ai-model-on-anthropics-claude'
  - title: 'Gizmodo - SpaceX secretly used Claude to train Grok: report'
    url: 'https://gizmodo.com/elon-musks-spacex-secretly-used-claude-to-train-grok-report-2000859014'
  - title: 'IBTimes - SpaceX, Claude and Grok'
    url: 'https://www.ibtimes.com/spacex-used-anthropic-claude-train-grok-3811442'
  - title: 'IBTimes Australia - Musk disputes report'
    url: 'https://www.ibtimes.com.au/musk-disputes-spacex-anthropic-claude-grok-training-report-1882527'
  - title: '조선일보 - 머스크도 AI 무단 증류 논란'
    url: 'https://www.chosun.com/economy/tech_it/2026/12/31/IZZMGVXQS5AEHKOPJXCLFYVPCE/'
  - title: '이데일리 마켓인 - 스페이스X 등 미국 주가 동향'
    url: 'https://marketin.edaily.co.kr/News/ReadE?newsId=01823686645684096'
  - title: 'YTN 사이언스 - 스페이스X, 앤트로픽 AI 도용 보도'
    url: 'https://science.ytn.co.kr/program/view.php?mcd=0082&key=202612311101405958'
---

Engineers at Elon Musk's SpaceX secretly used Claude, a rival AI made by Anthropic, to help train their own Grok for more than a year, The New York Times reported on December 30. Musk called the amount involved "microscopic." SpaceX shares closed 2.27% lower that day.

**TL;DR**

- The report centers on "distillation," or teaching one AI with another AI's answers. Anthropic's terms forbid it without permission.
- Musk says the effect on Grok was irrelevant and that he, not Anthropic, cut off access.
- Anthropic is also SpaceX's biggest customer, which helps explain why this has not become a public war.

## What distillation means

Think of a student who studies from the top student's worked solutions. In AI, a developer collects a strong model's answers and trains another model on them. It is cheaper and faster than starting from zero.

The method is common and often harmless. Companies use their own large models to build smaller ones. Trouble starts when the solutions belong to a competitor.

## What the Times reported

These points come from other outlets' accounts of the Times story, which drew on internal records and interviews with current and former employees.

1. **January:** Anthropic cut off company-level access for SpaceX.
2. **Afterward:** Some staff switched to personal accounts. When those were closed, they turned to outside services that offer Claude.
3. **The big project:** A team set out to collect 1 million examples of Claude solving coding tasks. It stopped at about 100,000.
4. **November:** Anthropic's leaders complained, and projects involving hundreds of workers were shut down.
5. **Since then:** Tesla staff and some SpaceX engineers got access back. Those who train Grok were permanently blocked.

According to IBTimes Australia, the newspaper did not establish how much of Grok's ability came from Claude.

## What Musk says

Musk answered on X with three main arguments:

- Grok trains on roughly 130 trillion tokens, the small chunks of text AI models process. Next to that, he said, a few Anthropic coding examples do not matter.
- "They did not cut us off, I cut them off," he wrote, citing a dispute over who owns data that an AI tool has touched.
- The disagreement was settled within days, and Tesla signed a long-term deal with Anthropic last week.

South Korea's Chosun Ilbo noted that he did not deny the underlying claim that Claude's output was used. Anthropic declined to comment to the Times.

One piece of context: the Times sued SpaceX earlier in December, alleging its copyrighted work was used to train AI. That does not settle whether the report is right, but readers should know the two are in court.

## How the shares moved

| Company | December 30 close |
|---|---|
| SpaceX | -2.27% |
| Tesla | +0.86% |
| Anthropic | +2.02% |

These figures are from the Korean financial outlet Edaily. A single day of trading cannot prove cause. Nothing here is investment advice.

In South Korea, the story surfaced under the plain search term *juga*, or "stock price," one of the day's trending queries on Google.

## Rivals who pay each other

- **Anthropic pays SpaceX** for computing power in its data centers. Chosun Ilbo, citing Bloomberg, put Anthropic's share of SpaceX's third-quarter revenue at 34.5%. The agreements could be worth up to $120.5 billion through 2029.
- **SpaceX pays Anthropic** when its Grok Bot assistant hands certain tasks to Claude.

With that much money moving both ways, each side has a reason to settle quietly.

The case also changes the usual storyline. Until now, American labs mostly aimed distillation complaints at Chinese companies. In February, Anthropic said three of them, including DeepSeek, had used 24,000 fake accounts to hold more than 16 million exchanges with Claude. This time the company named is one of America's best known.

## What to watch next

- **A statement from Anthropic:** None had been made public in the reports reviewed here.
- **The audit:** Anthropic reportedly won the right to check how SpaceX uses Claude. Whether any findings emerge is unknown.
- **Who owns AI-touched data:** Musk argues that using an AI tool cannot hand its maker rights over your work. Any business that relies on these tools has a stake in the answer.
