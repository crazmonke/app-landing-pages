---
title: 'ChatGPT 질문 1번에 물 참깨 한 알? 평균은 500배인 이유'
description: 'OpenAI가 ChatGPT 질문당 물·전력 사용량을 처음 자세히 공개했습니다. 중간값은 아주 작지만 평균은 훨씬 큰 이유와 한계를 정리했습니다.'
pubDate: 2026-12-10
category: tech
tags: ['ChatGPT', 'OpenAI', 'AI 물 사용량', '데이터센터', '전력']
image: '/images/blog/2026-12-10-chatgpt-water-energy-report-news.jpg'
imageAlt: '물방울 모양 안에서 물을 마시는 샘 올트먼 OpenAI CEO와 데이터센터를 합성한 이미지'
imageCredit: '사진: WIRED 기사에서 발췌'
sources:
  - title: 'WIRED - OpenAI Power Users Are Driving Up Water and Energy Use'
    url: 'https://www.wired.com/story/openai-power-users-water-and-energy-use/'
  - title: 'Interesting Engineering - OpenAI reveals ChatGPT uses 0.002 mL of water'
    url: 'https://interestingengineering.com/ai-robotics/openai-chatgpt-energy-data-center-water-consumption'
  - title: 'The Times - How much water does ChatGPT really use?'
    url: 'https://www.thetimes.com/us/news-today/article/chatgpt-openai-water-energy-report-consumption-8g22f05g3'
---

ChatGPT에 평범한 질문 하나를 던질 때 데이터센터에서 쓰이는 물은 참깨 한 알 크기, 약 0.002mL라고 OpenAI가 밝혔습니다. 그런데 무거운 작업을 돌리는 '파워 유저'의 질문은 그 500배인 1mL를 쓰고, 이들 때문에 전체 평균이 크게 올라간다는 점이 함께 드러났습니다.

**TL;DR**
- OpenAI가 올해 7월 ChatGPT·Codex 질문의 0.1%를 표본으로 물·전력·탄소 배출량 보고서를 냈습니다.
- 중간값 질문은 전력 0.33Wh, 현장 물 0.002mL지만 평균 질문은 전력 2.9Wh로 약 9배입니다.
- 회사 전체 물·전력 총량과 모델 학습 비용은 빠져 있어 "반쪽 공개"라는 지적도 나옵니다.

## 숫자로 보는 보고서

WIRED와 Interesting Engineering 보도를 바탕으로 정리하면 이렇습니다.

| 구분 | 전력 | 데이터센터 현장 물 | 발전 과정 물(간접) |
|---|---|---|---|
| 중간값(일반 질문) | 0.33Wh | 0.002mL | 1mL 미만 |
| 상위 10%(파워 유저) | 2.7Wh | 약 1mL | 약 11mL |
| 평균 | 2.9Wh | 1mL보다 약간 적음 | 약 11mL |

OpenAI는 0.33Wh를 "TV를 15초 켜는 정도"라고 비유했습니다. 평균·상위 10% 질문의 탄소 배출은 중간값의 약 10배로, 휘발유차로 약 6m(20피트)를 달리는 수준이라고 WIRED는 전했습니다.

## 왜 평균이 중간값보다 훨씬 클까

핵심은 '질문의 무게'가 다르다는 점입니다. 검색 대신 간단히 묻는 사용자는 처리하는 토큰이 적지만, 복잡한 코딩이나 방대한 문서 분석을 시키는 사용자는 자원을 훨씬 많이 씁니다. 소수의 무거운 작업이 평균을 끌어올리기 때문에, 중간값만 보면 AI가 거의 자원을 안 쓰는 것처럼 보일 수 있습니다.

비교를 위해 단순 계산을 해 보면, OpenAI가 지난해 밝힌 하루 25억 건 질문에 평균값을 곱할 경우 하루 수백만 리터 규모가 됩니다. 이는 본지 추산일 뿐이며, 질문 수도 최신 수치가 아니라는 점은 감안해야 합니다.

## 무엇이 빠졌나

WIRED는 이번 보고서의 한계를 짚었습니다.

- 회사 전체의 물·전력·탄소 총량은 공개하지 않았습니다.
- API로 들어오는 트래픽과 모델 학습에 쓰인 자원은 빠졌습니다.
- OpenAI는 자체 데이터센터가 없어, 입주한 클라우드 업체 자료를 받아 계산했습니다.

OpenAI는 질문당 데이터를 정기적으로 내지는 않겠지만, 직접 짓는 데이터센터의 물 사용 지표는 공개하겠다고 밝혔습니다.

## 전문가들의 엇갈린 시선

- **효율은 좋아졌다**: OpenAI는 3~7월 질문당 평균 전력이 25% 넘게 줄었다고 밝혔습니다. UC리버사이드 샤올레이 런 교수는 업계 흐름과 비슷하지만 "주목할 만하다"고 평가했습니다.
- **총량은 늘 수 있다**: 런 교수는 효율이 좋아질수록 사용이 늘어나는 '제번스의 역설' 때문에 전체 사용량은 오히려 커질 수 있다고 했습니다.
- **무거운 사용이 대세가 될 것**: 지속가능 AI 그룹의 보리스 가마자이치코프는 AI 업계가 에이전트처럼 무거운 사용을 늘리는 방향이라, 분포의 '상위 꼬리'가 표준이 될 수 있다고 지적했습니다.

## 앞으로 볼 것

데이터센터의 물 사용은 미국에서 지역 반대 운동의 핵심 쟁점입니다. OpenAI가 약속한 자체 데이터센터 물 지표가 언제, 어떤 형태로 나올지, 그리고 구글·마이크로소프트 등 경쟁사가 비슷한 수준의 공개에 나설지가 관전 포인트입니다.
