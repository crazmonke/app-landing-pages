---
title: 'ChatGPT Water Use: A Sesame Seed per Query, or 500x More?'
description: 'OpenAI published its most detailed numbers yet on ChatGPT''s water and power use. The typical query is tiny, but heavy users push the average far higher.'
pubDate: 2026-12-10
category: tech
tags: ['ChatGPT', 'OpenAI', 'AI water use', 'data centers', 'energy']
image: '/images/blog/2026-12-10-chatgpt-water-energy-report-news.jpg'
imageAlt: 'Photo illustration of OpenAI CEO Sam Altman drinking water inside a water drop over a data center'
imageCredit: 'Photo: excerpted from a WIRED news article'
sources:
  - title: 'WIRED - OpenAI Power Users Are Driving Up Water and Energy Use'
    url: 'https://www.wired.com/story/openai-power-users-water-and-energy-use/'
  - title: 'Interesting Engineering - OpenAI reveals ChatGPT uses 0.002 mL of water'
    url: 'https://interestingengineering.com/ai-robotics/openai-chatgpt-energy-data-center-water-consumption'
  - title: 'The Times - How much water does ChatGPT really use?'
    url: 'https://www.thetimes.com/us/news-today/article/chatgpt-openai-water-energy-report-consumption-8g22f05g3'
---

A typical ChatGPT question uses about 0.002 milliliters of water at the data center, according to OpenAI. The company compares that to a drop the size of a sesame seed. But the same report shows that "power users" running heavy tasks use around 500 times that per query, and they pull the average up sharply.

**TL;DR**
- OpenAI sampled 0.1% of ChatGPT and Codex queries from July 2026 and published water, energy and emissions estimates.
- The median query used 0.33 Wh of electricity. The average used 2.9 Wh, almost nine times more.
- The report leaves out OpenAI's total footprint, API traffic and model training, so critics call it only a partial picture.

## Why this report, and why now

Water has become one of the loudest arguments against new data centers in the United States. Data centers use water on site to cool servers, and power plants use water off site to generate the electricity they draw. Public estimates of how much water AI uses have varied widely, partly because companies shared little data.

OpenAI's earlier disclosures were thin. CEO Sam Altman once wrote, almost in passing in a blog post, that an average query used about "one fifteenth of a teaspoon" of water. WIRED describes the new paper as OpenAI's attempt to set the record straight with an updated method.

## The numbers

Based on reporting by WIRED and Interesting Engineering:

| Query type | Electricity | On-site water | Off-site water (power generation) |
|---|---|---|---|
| Median ("typical") | 0.33 Wh | 0.002 mL | under 1 mL |
| 90th percentile ("power user") | 2.7 Wh | about 1 mL | about 11 mL |
| Average | 2.9 Wh | slightly under 1 mL | about 11 mL |

OpenAI says 0.33 Wh is about what a TV uses in 15 seconds. WIRED reports that emissions for average and 90th-percentile queries are about ten times the median, roughly like driving a gasoline car 20 feet.

OpenAI says it is the first AI company to break out the water used to generate the electricity behind its queries. That off-site share is larger than the on-site share, especially where grids lean on hydropower.

## Why the average is so much higher than the median

Not all prompts are equal. Someone using ChatGPT as a slightly smarter search engine processes few tokens. Someone asking it to write large amounts of code or review piles of technical documents processes many more. Those few heavy jobs drag the average far above the median, so the median alone makes AI look almost free.

Scale matters too. WIRED notes that OpenAI said in July of last year that users send about 2.5 billion prompts a day. As a rough illustration of our own, multiplying that by the near-1 mL average on-site figure gives millions of liters a day. That is our estimate, not OpenAI's, and the prompt count is not current.

## What is missing

WIRED highlights several gaps:

- No company-wide totals for water, energy or carbon.
- No figures for API traffic or for training models.
- OpenAI doesn't run its own data centers yet, so it relied on numbers from the cloud providers that host it.

OpenAI says it won't regularly update per-query water data. It does plan to publish water metrics for the data centers it is building.

## What experts say

- **Efficiency is improving:** OpenAI says average electricity per query fell more than 25% between March and July, even as queries got more complex. UC Riverside engineering professor Shaolei Ren, whose earlier estimates are widely cited, called this in line with the industry but still "remarkable." He told WIRED the new figures roughly match his 2023 calculations.
- **But totals may still rise:** Ren pointed to Jevons paradox, where making something more efficient leads people to use more of it.
- **Heavy use may become normal:** Boris Gamazaychikov of the Sustainable AI Group noted that the industry is pushing AI agents and more complex tasks. In his view, the data center build-out is aimed at a world where the high end of this distribution is the norm.

## What to watch next

Watch for when and how OpenAI publishes water data for its own data centers. Also watch whether Google, Microsoft and other AI providers release comparable per-query breakdowns. Local fights over data center water permits are likely to keep these numbers in the headlines.
