---
title: 'Did AI Really Solve the Riemann Hypothesis? Why Math Is Quiet'
description: 'An Anthropic mathematician says he found a Riemann Hypothesis proof with Claude, and it passed computer checking. Here is why mathematicians are still cautious.'
pubDate: 2026-12-06
category: tech
tags: ['Riemann Hypothesis', 'Mathematics', 'AI', 'Claude', 'Millennium Problems']
image: '/images/blog/2026-12-06-riemann-ai-proof-news.jpg'
imageAlt: 'Photo from news coverage: Did AI Really Solve the Riemann Hypothesis? Why Math Is Quiet'
imageCredit: 'Photo: excerpted from a 사이언스타임즈 news article'
sources:
  - title: '사이언스타임즈 - 167년 묵은 수학계 최대 난제 ‘리만 가설’, 정말 클로드가 풀었나'
    url: 'https://www.sciencetimes.co.kr/nscvrg/view/menu/248?searchCategory=220&nscvrgSn=262741'
---

"Claude solved the Riemann Hypothesis" is only half true. A computer has checked the proof, but no human has yet confirmed they understand all of it.

## TL;DR

- Levent Alpöge, a mathematician at Anthropic, said on November 20 that he found a proof of the Riemann Hypothesis while working with Claude.
- The proof is written in the formal language Lean, and the Lean and Mathlib communities reportedly issued a joint statement that it is correct.
- Human review has barely begun, and the Clay Institute's $1 million prize has not been awarded.

## What happened

According to Korea's ScienceTimes, Alpöge posted a four-page summary plus a huge body of code. He reportedly set the overall strategy himself, then worked about six weeks with an internal Claude model. He is quoted as saying Claude was far ahead of him near the finish. So the claim is human–AI collaboration, not AI alone.

## What the hypothesis says

Prime numbers look randomly scattered. In 1859 Bernhard Riemann linked their distribution to the zeros of a function, and conjectured that all the "non-trivial" zeros lie on one vertical line in the complex plane. Computers have checked more than 12 trillion zeros, but no amount of checking is a proof. It is one of the Clay Institute's seven Millennium Problems.

## Why "computer-verified" matters

In Lean, every logical step is written as code and checked mechanically, so hidden gaps are far less likely than in a normal paper. ScienceTimes reports that the Lean FRO and Mathlib Initiative issued a joint statement on November 21, that dozens of researchers re-ran the roughly 17-million-line code, and that MIT's Andrew Sutherland verified a version cut to about 76,000 lines.

## Why mathematicians are still cautious

- **Understanding gap:** translated into plain language, the proof reportedly runs past 250,000 pages. Reports agree that no one has yet read and understood all of it.
- **Skeptical voices:** Terence Tao reportedly said it appears to weave together major tools from modern number theory and geometry, but digesting it will take time. Andrew Granville told Nature the summary was too unclear, according to ScienceTimes.
- **Prize rules:** the Clay Institute requires publication in a peer-reviewed venue plus two years of scrutiny.

## Will encryption break?

No, according to ScienceTimes. Even if the hypothesis is true, it only tightens error bounds on how primes are distributed. It does not give a fast way to factor large numbers, which is what would threaten RSA.

## What to watch next

- A human-readable condensed paper
- Journal review and the Clay Institute's response
- Scope: ScienceTimes says it covers both the original and the generalized hypothesis, but outlets differ, so the originals should be checked.
