---
title: 'Google Was Hacked Over Christmas: What Was Really Stolen From Gemini?'
description: 'Attackers copied code from two Gemini 4 models. Here is what Google confirmed, what it left out, and why the word "weights" matters.'
pubDate: 2026-12-30
category: tech
tags: ['Gemini', 'Google', 'Hacking', 'AI security', 'Model weights']
image: '/images/blog/2026-12-30-google-gemini-4-code-theft-news.jpg'
imageAlt: 'The Google Gemini logo on a smartphone screen'
imageCredit: 'Photo: excerpted from a Yonhap News Agency article'
sources:
  - title: 'Google - Unauthorized exfiltration from a testing environment'
    url: 'https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/'
  - title: '연합뉴스 - 구글, 성탄절 해킹으로 제미나이 4 코드 유출'
    url: 'https://www.yna.co.kr/view/AKR20261230006600091'
  - title: '매일경제 - 구글 제미나이4 코드 도난'
    url: 'https://www.mk.co.kr/news/it/12245656'
  - title: 'BleepingComputer - Google confirms hackers stole Gemini 4 AI model code'
    url: 'https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/'
  - title: '9to5Google - Gemini Carbon & Hydrogen code stolen'
    url: 'https://9to5google.com/2026/12/29/google-intrusion-gemini-copied/'
---

Someone broke into a Google system over Christmas and walked away with code from two Gemini 4 models. Google confirmed the theft on December 29. What it did not say is whether the most valuable part of the models, their weights, went out the door too.

**TL;DR**

- The intrusion took place on December 24 and 25 in a standalone cloud testing environment.
- Copies of code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon were taken. Google sees no sign that customer, user or training data was accessed.
- The type and amount of code, and whether weights were included, have not been disclosed.

## How the attacker got in

Google says the attacker exploited a vulnerability involving an employee credential. It has not described the flaw. The environment that was breached hosted Gemini models for testing and stood apart from other systems.

Alphabet, the parent company, reported the incident to the US Securities and Exchange Commission. Google says only that it is working with law enforcement. The Financial Times, cited by South Korea's Yonhap News Agency, reported that the FBI is investigating.

## What was hit and what was not

| Item | What Google says |
|---|---|
| Gemini 4 Hydrogen and Carbon code | Copies taken from certain versions |
| Customer, user and training data | No sign of unauthorized access |
| Unreleased next-generation models | No indication of access |
| Model tampering or insider help | No sign |
| Model weights | Not mentioned |

These are not obscure prototypes. According to 9to5Google, Carbon began reaching consumers on November 10 and remains Google's top model. Hydrogen arrived on November 12 and has since been succeeded by a model called Helium.

## Code versus weights

Think of a restaurant. Code is the kitchen equipment and the order of the steps. Weights are the finished skill of the chef, earned through enormous amounts of data and computing. They are the numbers that decide how a model answers.

That is why experts are withholding judgment:

- **If it was inference code**, the software that runs a trained model, the theft is not especially alarming, SentinelOne researcher Juan Andres Guerrero-Saade told Reuters, as quoted by Yonhap.
- **If it was weights**, he said, the level of concern changes completely. A thief could skip much of the cost of training and reproduce part of what Google sells.

Google's statement uses the phrase "copies of code" and stops there. That neither proves nor rules out a weights leak.

## Does this affect people who use Gemini?

Nothing disclosed so far suggests that personal chats or account details were exposed. Google says its products are operating normally, and the statements we read ask nothing of users. The investigation is still open, so that picture could change.

## Why it is such a big story

Yonhap describes it as the first publicly known theft of frontier model code from a major US technology company. The words "publicly known" carry weight. Isaac Evans, founder of the security firm Semgrep, suggested that Google may simply have caught the break-in faster than others would have. In other words, similar thefts elsewhere may have gone unnoticed.

Google says it has seen a number of attempts to access, distill or exfiltrate AI models, its own and those of rivals. Distillation means collecting one model's answers to train another. French AI company Mistral also disclosed a security incident recently.

Alphabet shares were down about 1.5% during trading on the day of the announcement.

## Why South Korea is searching for it

"Gemini hacking" became a trending search in Korea on December 30, as overnight news from the US reached local outlets in the morning. Korean reports have focused on the same unanswered question: whether the stolen files included weights.

## What to watch next

- **The weights question.** Any further statement from Google on this point would change how serious the incident looks.
- **Who did it.** No information has been released on whether this was an individual, a criminal group or a state-backed team.
- **The vulnerability itself.** Details would help other companies judge their own exposure.
- **The role of AI tools.** BleepingComputer notes that Google has not said whether AI-powered hacking tools were used.
