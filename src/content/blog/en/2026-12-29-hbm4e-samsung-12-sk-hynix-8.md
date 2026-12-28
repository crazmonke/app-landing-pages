---
title: 'Samsung Goes 12 Layers, SK hynix Drops to 8: Why HBM4E Split'
description: 'SK hynix is mass-producing its next AI memory with fewer layers, while Samsung prepares a taller stack. Simple arithmetic explains the split.'
pubDate: 2026-12-29
category: tech
tags: ['Samsung Electronics', 'SK hynix', 'HBM4E', 'AI chips']
image: '/images/blog/2026-12-29-hbm4e-samsung-12-sk-hynix-8-news.jpg'
imageAlt: 'Two SK hynix HBM4E chips showing the front and back'
imageCredit: 'Photo: excerpted from an IT Chosun news article'
sources:
  - title: 'SK하이닉스 뉴스룸 - HBM4E 개발 완료하고 양산 개시'
    url: 'https://news.skhynix.co.kr/mass-production-hbm4e/'
  - title: 'IT조선 - HBM4E서 다른 승부수'
    url: 'https://it.chosun.com/news/articleView.html?idxno=3000000004297'
  - title: '뉴스웨이 - 삼성은 12단, 하이닉스는 8단'
    url: 'https://www.newsway.co.kr/news/view?ud=2026122811374566442'
  - title: '뉴스1 - SK하이닉스 조기 양산·삼성 고객사 검증'
    url: 'https://www.news1.kr/industry/general-industry/6399410'
  - title: '동아비즈니스리뷰 - HBM4E 패권전쟁 본격화'
    url: 'https://dbr.donga.com/kfocus/view/article_no/4244'
  - title: '한국경제 - SK하이닉스, 3D 적층 D램 넥스트 HBM으로'
    url: 'https://www.hankyung.com/article/202612285925i'
---

For years the race in AI memory was about stacking higher. On December 27, SK hynix went the other way: it announced mass production of its next-generation HBM4E with 8 layers, not 12. Samsung Electronics is preparing to mass-produce the 12-layer version.

**TL;DR**

- SK hynix is leading with an 8-layer, 32GB chip. Samsung is leading with a 12-layer, 48GB chip.
- The same supply of DRAM yields 1.5 times as many 8-layer stacks, but each holds a third less data.
- Two research firms expect Samsung to take the top market share next year. That is a forecast, not a result.

## The two products side by side

| | SK hynix | Samsung |
|---|---|---|
| First product | 8-layer, 32GB | 12-layer, 48GB |
| Stage | Mass production announced Dec 27 | Says customer testing is complete, preparing production |
| Speed per pin | Over 16Gbps | 14 to 16Gbps |
| Base die | 12nm | In-house 4nm |

High-bandwidth memory, or HBM, stacks DRAM chips vertically so that data can move through a much wider channel. It sits next to the processor in AI accelerators such as Nvidia's. The base die is the control chip at the bottom of the stack.

These figures come from the companies and from press reports. They are not results from a single independent test.

## The arithmetic behind fewer layers

Korean outlet Newsway offered a useful example. Suppose each AI accelerator needs eight HBM stacks, and you have 192 DRAM chips.

- **At 12 layers**, you get 16 stacks. That fills two accelerators, with 384GB each.
- **At 8 layers**, you get 24 stacks. That fills three accelerators, with 256GB each.

The example ignores manufacturing losses, but the trade-off is clear. Taller stacks make each machine more capable. Shorter stacks let customers build more machines from a limited supply of memory.

SK hynix says demand is concentrating on the 8-layer product, which is why it moved production forward. The company had supplied 12-layer samples to customers in June. Shorter stacks are also easier to manufacture and cool. The drawback is that every stack needs its own base die, so more stacks mean higher finishing costs.

## Why Samsung is staying tall

Samsung says its 12-layer HBM4E has already passed customer quality tests. It was also the first to ship 12-layer samples, in May. Leading with the harder product lets it argue that its technology has caught up after several years of trailing SK hynix.

The customer mix matters too. SK hynix is widely described as more dependent on Nvidia. Samsung has been broadening its base through companies such as Broadcom and AMD. Research firm Omdia expects Nvidia's share of total HBM demand to fall from 71% in 2025 to 43% in 2027, as big technology companies order more of their own custom chips.

Neither company is abandoning the other format. Samsung is reported to be testing an 8-layer version, and SK hynix plans to supply both. What differs is the order in which they arrive.

## Will the leader change?

In the third quarter of 2026, SK hynix held 44% of HBM revenue and Samsung 35%, according to Counterpoint Research. A year earlier the gap was 33 percentage points. Now it is nine.

For 2027, Counterpoint projects Samsung at 40% and SK hynix at 37%, measured by shipments. TrendForce projects 40% to 32%, measured by revenue. The two forecasts use different yardsticks, so they should not be compared directly. It is also unclear how far they account for SK hynix's early start on HBM4E.

## The contest after this one

The Korea Economic Daily reports that SK hynix has chosen the name "sHBM" for its 3D-stacked DRAM, seen as a possible successor to HBM. The paper says test equipment is being installed at a plant in Cheongju, south of Seoul. This is an exclusive based on industry sources, and we found no official confirmation.

## What to watch next

- **Samsung's start date.** The plan is mass production in the first half of 2027. Some in the industry talk about March, but Samsung has not confirmed that.
- **Nvidia's choice.** Its Rubin Ultra accelerator is due in the second half of 2027. The mix of 8-layer and 12-layer memory inside it could settle much of this argument.
- **Micron.** The American company disclosed its own HBM4E samples this month, which makes this a three-way race.
