---
title: 'Doosan’s Nvidia-Powered Robot Decides How to Sand a Car Door Itself'
description: 'Doosan Robotics will debut an AI sanding robot at CES 2027. What the 84% speed claim really measures, and what the company has not said.'
pubDate: 2026-12-28
category: tech
tags: ['Doosan Robotics', 'Nvidia', 'CES 2027', 'Robotics', 'Physical AI']
image: '/images/blog/2026-12-28-doosan-robotics-nvidia-ces-sanding-news.jpg'
imageAlt: 'A Doosan collaborative robot in a promotional image for its Agentic Sanding solution'
imageCredit: 'Photo: excerpted from a Green Economy News (greened.kr) article'
sources:
  - title: '연합뉴스 - 두산로보틱스, CES서 AI 연마 로봇 첫 공개'
    url: 'https://www.yna.co.kr/view/AKR20261228040400003'
  - title: '녹색경제신문 - 두산로보틱스, CES서 엔비디아 협업 성과 공개'
    url: 'https://www.greened.kr/news/articleView.html?idxno=358732'
  - title: 'NVIDIA Newsroom - Jetson Thor Now Available'
    url: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-powered-jetson-thor-now-available-accelerating-the-age-of-general-robotics'
  - title: 'NVIDIA Technical Blog - Announcing Newton'
    url: 'https://developer.nvidia.com/blog/announcing-newton-an-open-source-physics-engine-for-robotics-simulation/'
  - title: '시선뉴스 - 크림봇, CES 2027서 NEXA 공개'
    url: 'https://www.sisunnews.co.kr/news/articleView.html?idxno=252374'
---

A pressure calculation that used to take about an hour now takes a few milliseconds. That is the headline claim from South Korea's Doosan Robotics, which will show a sanding robot built on Nvidia technology during CES 2027 in Las Vegas.

**TL;DR**

- The system, called Agentic Sanding, inspects a surface, picks its own sanding settings, does the job and checks the result.
- Doosan says simulating 53 different work conditions became about 84% faster.
- Coverage of the announcement gives no price, launch date or customer, and the performance figures come from the company.

## Why sanding is hard for robots

Sanding smooths the surfaces of cars, aircraft and ships. It sounds simple. But press too hard and you gouge the metal; press too lightly and the scratch stays. On a curved panel the right force keeps changing.

That is why robots have needed so much help. Each time the part changed, a skilled engineer had to set the path, contact force and speed by hand. The robot supplied the arm, and a person supplied the judgment.

## What is new

Doosan describes a loop with four steps:

1. **See.** 3D vision maps the shape and finds defects.
2. **Decide.** Simulations search for settings that meet the user's targets for time and surface quality.
3. **Do.** The robot sands.
4. **Check.** It inspects the result and reworks the spot if needed.

Steps two and four are the interesting ones, because they hand over the setup and inspection that people used to do. At the show, a collaborative robot called the M0617 will find marked areas on a car door panel and sand them. Collaborative robots, or cobots, are arms designed to work near people.

## What Nvidia brings

| Technology | Job |
|---|---|
| Jetson Thor | On-board computer that runs everything locally |
| Warp and Newton | Fast simulation of many work conditions |
| PhysicsNeMo | Predicting pressure under the sanding pad |

Nvidia says Jetson Thor offers up to 7.5 times the AI computing power of its predecessor. Newton is an open-source physics engine that Nvidia developed with Google DeepMind and Disney Research.

The system works without a cloud connection. That could matter in factories where networks are unreliable or where data is not supposed to leave the building.

## How to read the numbers

**The 84% is not sanding time.** It is the time needed to simulate all 53 conditions before work begins. A calculation that took 100 minutes would take 16. It does not mean a door gets finished 84% faster.

**The hour-to-milliseconds claim is narrow too.** It covers predicting the pressure distribution at a single point on the robot's path. The older method, finite element analysis, splits an object into tiny pieces and calculates each one. The new one uses a trained AI model to estimate the answer. That is a huge gain in speed, but accuracy is the obvious follow-up question, and the reports do not include an error rate.

## The bigger picture

"Physical AI" is the industry's label for AI that handles objects in the real world rather than answering questions on a screen. It looks set to be a major theme at this CES. Another Korean firm, Creambot, plans to show a platform that manages robots and kiosks from different makers in one place. It says the show's organizer is running a dedicated physical AI tour.

Doosan Robotics chief executive Kwon Young-min said the ultimate goal is for robots to judge and complete complex industrial jobs on their own. The company also wants to expand into industrial humanoids.

## What to watch next

- **The demo, January 6 to 9.** A prepared door panel with marked spots is a friendly test. The harder question is how the robot copes with a part it has never seen.
- **Developer tools.** Doosan plans to release software linking Nvidia's robot computers to its arms, plus virtual robot models for simulation. It has not given a date.
- **A real factory.** A trade show booth is not a production line. A named customer and results from the field would say far more than any keynote.

This article explains the technology and is not investment advice.
