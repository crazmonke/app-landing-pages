---
title: 'Lotte ON Breach Hits 7.14M Users, Even Door Codes Exposed'
description: 'Korean shopping platform Lotte ON says data on about 7.14 million members leaked, including refund accounts and apartment entry codes. What happened and what users should do.'
pubDate: 2026-12-10
category: tech
tags: ['Lotte ON', 'data breach', 'South Korea', 'cybersecurity', 'e-commerce']
image: '/images/blog/2026-12-10-lotte-on-data-breach-news.jpg'
imageAlt: 'Lotte ON mascot holding a ball printed with the Lotte ON logo'
imageCredit: 'Photo: excerpted from an MBC News article'
sources:
  - title: 'Boan News - Lotte ON leaks data of 7.14 million, including Lotte Members IDs'
    url: 'https://www.boannews.com/news/articleView.html?idxno=147917'
  - title: 'KBS News - Lotte ON: 7.14 million members'' data leaked'
    url: 'https://news.kbs.co.kr/news/pc/view/view.do?ncd=8735370'
  - title: 'MBC News - Lotte ON says unauthorized access leaked data of 7.14 million'
    url: 'https://imnews.imbc.com/news/2026/econo/article/6872412_36932.html'
  - title: 'Economist Korea - Door codes and refund accounts leaked at Lotte ON'
    url: 'https://economist.co.kr/article/view/ecn202612100053'
  - title: 'Jemin Ilbo - Lotte ON privacy breach affects 7.14 million members'
    url: 'http://www.jemin.com/news/articleView.html?idxno=851131'
---

Lotte ON, the online shopping platform run by Korean retail giant Lotte Shopping, says personal data on roughly 7.14 million members has leaked. The exposed data may include more than names and phone numbers. It also lists refund bank accounts, delivery addresses, the entry codes for apartment-building front doors, and customs ID numbers used for overseas shopping.

**TL;DR**
- An illegal login through "abnormal system calls" happened around 10 a.m. on December 5. Lotte ON told the public on December 10.
- Of the 7.14 million affected, 3.36 million lost only a connecting-information (CI) identifier, while 3.78 million lost CI plus other member data.
- Users should change their Lotte ON password, and any reused password elsewhere, and watch for phishing texts.

## Why this matters in Korea

Lotte is one of South Korea's largest conglomerates. It runs department stores, supermarkets, duty-free shops and a group-wide loyalty program called Lotte Members (L.POINT). Lotte ON is its main e-commerce site.

Some of the leaked fields are particular to Korean life. The **CI** is an encrypted identifier derived from a person's resident registration number, and websites use it to confirm identity. Korean media sometimes call it an "online resident number." The **personal customs clearance code** identifies a buyer when goods ordered from abroad clear customs. Many Koreans live in apartment complexes with a locked shared entrance, and they often type the **front-door code** into delivery notes so couriers can get in.

## What may have leaked

According to Lotte ON's notice as reported by KBS, the possibly exposed items are:

- Name, date of birth, gender, phone numbers, user ID, email, nickname and member number
- Delivery details (recipient, address, contact), shared-entrance door codes and order history
- Refund account details (holder name, bank, account number), customs clearance codes, Lotte Members online and offline customer numbers, and CI
- KBS also listed employee and corporate-account details for some business users

Lotte ON says that "technical limitations" prevent it from pinning down exactly which fields leaked for each person. So it is listing everything that might have leaked. Not every user lost every item, but nobody yet knows who lost what.

## Why so many people?

Security outlet Boan News points to the way Lotte ON is wired into the group's shared login and loyalty system. Its database reportedly holds members who sign in with a group-wide L.POINT ID, users carried over from older Lotte shopping sites, and dormant accounts. That is industry analysis, not a cause Lotte ON has confirmed.

Experts quoted by Boan News worry most about the Lotte Members customer number. It works as a key that links the same shopper across Lotte's department stores, marts and duty-free shops, which could make follow-up scams more convincing.

## Timeline and response

| Date | Event |
|---|---|
| Dec 5, ~10 a.m. | Illegal login via abnormal system calls |
| Around Dec 7 | Company first detects signs of a leak (per Economist Korea) |
| Dec 10 | Public notice on website; individual text alerts |

Lotte ON says it blocked the attacking IP addresses and access paths. It reported the incident to the Korea Internet & Security Agency (KISA) and the Personal Information Protection Commission, and asked police to investigate. Choo Dae-sik, CEO of Lotte e-commerce, apologized for failing to protect customers' information. He promised a full security review and real-time monitoring.

## Practical steps for users

- Change your Lotte ON password and any other account that uses the same one. Attackers often try leaked logins on other sites, a tactic called credential stuffing.
- Ignore texts or calls offering "compensation," refunds or order cancellations that ask you to click a link or enter financial details.
- If you shop overseas, you can check use of your customs clearance code on the Korea Customs Service's UNI-PASS system and reissue it if needed.
- If you ever stored a building entry code in delivery notes, consider asking building management to change it.

## What to watch next

Still unknown: how the attackers got in, how much data actually left the system, whether the privacy regulator will impose a fine, and whether Lotte ON will offer compensation. The breach follows a string of hacks at Korean financial and retail firms. That puts pressure on regulators to act quickly.
