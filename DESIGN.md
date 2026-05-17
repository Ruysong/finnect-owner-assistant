# FIN:NECT 2026 Prototype Design

## 1. Product Positioning

### Working Name
**사장님 금융비서**

### One-Line Pitch
POS 매출, 사업자 자금흐름, 정부지원사업 정보를 연결해 소상공인이 놓치기 쉬운 지원금과 자금 위험을 AI가 먼저 알려주는 웹 서비스.

### Competition Fit
- **금융 불편함**: 소상공인은 매출, 정산, 사업자 계좌, 정책자금 정보를 여러 채널에서 따로 확인한다.
- **AI 활용**: 업종, 지역, 매출, 창업연차, 현금흐름 데이터를 기반으로 지원사업과 경영 액션을 추천한다.
- **소셜 임팩트**: 정보 접근성이 낮은 소상공인의 금융 소외를 줄이고 정책지원금 도달률을 높인다.
- **실현 가능성**: 초기 MVP는 실데이터 연동 없이 샘플 POS/거래 데이터와 공공 지원사업 데이터 구조로 구현 가능하다.

## 2. Target Users

### Primary Persona
**1~5인 외식업 사장님**
- POS와 카드/배달 정산 데이터를 사용하지만, 데이터를 경영 판단으로 연결하지 못한다.
- 지자체/정부 지원사업을 직접 찾아볼 시간이 부족하다.
- 월세, 인건비, 재료비, 대출상환 등 고정비 때문에 현금흐름 관리가 중요하다.

### Secondary Personas
- 도소매업 소상공인: 재고와 매출 변동 관리 니즈가 크다.
- 서비스업 소상공인: 예약/고객/매출 변동 분석 니즈가 있다.
- 초기 창업자: 창업연차와 지역 기반 지원사업 탐색 니즈가 크다.

## 3. Core Problem

소상공인은 영업 데이터와 금융 데이터를 이미 일부 보유하고 있지만, 이 데이터는 POS, 카드사, 배달앱, 은행, 정부지원사업 사이트에 분산되어 있다. 이 때문에 사장님은 다음 질문에 빠르게 답하기 어렵다.

- 이번 달 현금이 부족해질 위험이 있는가?
- 지금 신청 가능한 지원금은 무엇인가?
- 매출 하락 원인은 무엇인가?
- 수수료, 정산 지연, 고정비 중 어디에서 자금 압박이 발생하는가?
- 지원사업 신청을 위해 어떤 서류와 조건을 준비해야 하는가?

## 4. MVP Scope

### MVP Goal
심사위원이 3분 안에 서비스 가치를 이해할 수 있는 클릭 가능한 웹 프로토타입을 만든다.

### Included in MVP
1. **대시보드**
   - 이번 달 매출
   - 예상 현금 잔고
   - 7일 내 자금 위험 알림
   - 신청 추천 지원사업
   - AI 요약 카드

2. **지원사업 추천**
   - 업종, 지역, 창업연차, 매출 규모 기반 추천
   - 추천 사유 표시
   - 마감일, 지원금액, 필요서류, 신청 난이도 표시

3. **POS 매출 분석**
   - 일별 매출 추이
   - 메뉴/상품별 매출
   - 피크타임
   - 전주 대비 증감 요약

4. **자금흐름 캘린더**
   - 카드 정산 예정일
   - 배달앱 정산 예정일
   - 월세, 인건비, 대출상환, 공과금
   - 부족 예상일 알림

5. **AI 금융비서**
   - 자연어 질의 예시
   - "이번 주 위험한 지출 알려줘"
   - "내가 신청할 수 있는 지원금 요약해줘"
   - "매출이 줄어든 이유를 알려줘"

### Excluded from MVP
- 실제 오픈뱅킹 운영 연동
- 실제 POS사 API 연동
- 지원사업 자동 신청
- 세무 신고 자동화
- 실사용자 인증/권한 관리

## 5. Product Structure

### Navigation
1. **홈 대시보드**
2. **지원금 매칭**
3. **매출 분석**
4. **자금 캘린더**
5. **AI 금융비서**
6. **사업장 프로필**

### First Screen
첫 화면은 랜딩페이지가 아니라 실제 서비스 대시보드로 구성한다.

Key message:
> "오늘 사장님이 놓치면 안 되는 돈"

Top cards:
- 이번 달 매출: 12,480,000원
- 다음 7일 예상 잔고: 1,920,000원
- 자금 위험: 5월 24일 재료비 결제 후 잔고 부족 가능
- 추천 지원사업: 서울시 소상공인 디지털 전환 지원

## 6. User Flow

### Flow A: First-Time Setup
1. 사용자가 사업장 프로필을 입력한다.
2. 지역, 업종, 창업일, 직원 수, 월평균 매출, 주요 판매 채널을 선택한다.
3. 샘플 POS 데이터를 불러오거나 CSV를 업로드한다.
4. 고정비와 정산 주기를 입력한다.
5. 대시보드에서 추천 지원사업과 자금 위험을 확인한다.

### Flow B: Daily Use
1. 대시보드 접속
2. AI 요약 확인
3. 위험 알림 클릭
4. 상세 원인 확인
5. 지원사업 또는 비용 조정 액션 실행

### Flow C: Support Grant Matching
1. 지원금 매칭 페이지 진입
2. 추천 목록 확인
3. 추천 사유 확인
4. 필요서류 체크리스트 확인
5. 신청 링크 또는 준비 태스크 저장

## 7. Data Model

### BusinessProfile
```ts
type BusinessProfile = {
  id: string;
  businessName: string;
  ownerName: string;
  region: string;
  district: string;
  industry: "food" | "retail" | "service";
  openedAt: string;
  employeeCount: number;
  monthlyRevenueRange: string;
  channels: Array<"offline" | "delivery" | "online" | "reservation">;
};
```

### SalesRecord
```ts
type SalesRecord = {
  id: string;
  date: string;
  hour: number;
  channel: "pos" | "delivery" | "card" | "cash";
  itemName: string;
  category: string;
  amount: number;
  quantity: number;
  fee?: number;
};
```

### CashflowEvent
```ts
type CashflowEvent = {
  id: string;
  date: string;
  title: string;
  type: "income" | "expense";
  category: "settlement" | "rent" | "payroll" | "material" | "loan" | "tax" | "utility";
  amount: number;
  isRecurring: boolean;
  riskLevel?: "low" | "medium" | "high";
};
```

### GrantProgram
```ts
type GrantProgram = {
  id: string;
  title: string;
  provider: string;
  region: string;
  industries: string[];
  maxAmount: number;
  deadline: string;
  eligibilitySummary: string;
  requiredDocuments: string[];
  applicationUrl: string;
  tags: string[];
};
```

### GrantRecommendation
```ts
type GrantRecommendation = {
  grantId: string;
  matchScore: number;
  reasons: string[];
  missingRequirements: string[];
  urgency: "low" | "medium" | "high";
};
```

## 8. Recommendation Logic

### Initial MVP Logic
Rule-based scoring:
- 지역 일치: +30
- 업종 일치: +25
- 창업연차 조건 일치: +15
- 매출 규모 조건 일치: +15
- 마감일 14일 이내: +10
- 사용자가 관심 태그 선택: +5

### Later AI Logic
- 지원사업 공고 문서를 임베딩하여 사업장 프로필과 semantic matching
- 신청 가능성, 누락 조건, 필요서류를 LLM으로 요약
- POS/현금흐름 기반으로 "왜 이 지원사업이 필요한지"까지 설명

## 9. AI Assistant Design

### Assistant Role
AI는 회계사나 세무사를 대체하지 않고, 사장님이 놓치기 쉬운 금융/정책/운영 신호를 요약하는 의사결정 보조 도구다.

### Answer Format
- 핵심 요약
- 근거 데이터
- 추천 액션
- 주의사항

### Example
사용자:
> 이번 달 위험한 지출 있어?

AI:
> 5월 24일 재료비 180만원, 5월 25일 월세 120만원이 연속으로 예정되어 있습니다. 현재 카드 정산 예정액을 반영해도 5월 25일 예상 잔고가 42만원까지 낮아질 수 있습니다. 이번 주 배달앱 정산일을 확인하고, 서울시 소상공인 경영안정 지원사업 신청 가능 여부를 먼저 확인하는 것을 추천합니다.

## 10. Technical Architecture

### Prototype Stack
- Frontend: Next.js + React + TypeScript
- Styling: Tailwind CSS
- Charts: Recharts
- Icons: lucide-react
- Data: Local mock data first
- AI: Mock response first, later API route integration

### App Structure
```txt
app/
  page.tsx
  grants/page.tsx
  sales/page.tsx
  cashflow/page.tsx
  assistant/page.tsx
  profile/page.tsx
components/
  app-sidebar.tsx
  metric-card.tsx
  grant-card.tsx
  cashflow-timeline.tsx
  sales-chart.tsx
  ai-summary-card.tsx
lib/
  mock-data.ts
  recommendation.ts
  cashflow.ts
  format.ts
types/
  business.ts
```

### Future Integration
- 기업마당 지원사업정보 API
- 소상공인24/소상공인시장진흥공단 공고 크롤링 또는 API
- 지자체 지원사업 공고 수집
- POS CSV 업로드
- POS사 API 제휴
- 금융결제원 오픈뱅킹 API

## 11. Demo Scenario

### Demo Business
상호: 연남동 덮밥집  
지역: 서울 마포구  
업종: 외식업  
직원: 3명  
월매출: 약 1,200만원  
채널: 매장 POS, 배달앱, 카드결제

### Demo Story
1. 사장님이 대시보드에 접속한다.
2. AI가 "5월 24~25일 자금 부족 가능성"을 경고한다.
3. 원인을 보니 재료비와 월세가 연속 지출되고 카드 정산은 2일 뒤 들어온다.
4. 지원금 매칭에서 "서울시 소상공인 디지털 전환 지원"과 "경영안정자금"이 추천된다.
5. 추천 사유는 지역, 업종, 매출 규모, 디지털 전환 니즈와 일치하기 때문이다.
6. 사장님은 필요서류 체크리스트를 확인하고 신청 준비 태스크를 저장한다.

## 12. Roadmap

### Phase 1: Clickable Prototype
- 대시보드
- 샘플 데이터
- 지원사업 추천
- 매출 차트
- 자금 캘린더
- AI 답변 mock

### Phase 2: Data Input
- 사업장 프로필 입력
- POS CSV 업로드
- 고정비/정산일 입력
- 추천 점수 실시간 갱신

### Phase 3: Real Data
- 기업마당 API 연동
- 지원사업 공고 정규화
- 지원사업 검색/필터
- 알림 기능

### Phase 4: Financial Integration
- 오픈뱅킹 기반 계좌 조회 검토
- 사업자 계좌 입출금 분석
- 현금흐름 예측 고도화

### Phase 5: Business Expansion
- 업종별 템플릿
- 세무사/노무사/금융기관 제휴
- 지자체 소상공인 정책 전달 채널
- B2B SaaS 또는 금융기관 제휴 모델

## 13. Judging Strategy

### 참여 의지/문제인식
현장 인터뷰와 분산된 금융 데이터 문제를 강조한다.

### 아이디어 독창성
POS 매출관리와 정부지원금 추천, 자금흐름 예측을 연결하는 점을 강조한다.

### 실현 가능성
초기 MVP는 mock data와 rule-based recommendation으로 구현하고, 이후 API 연동으로 확장한다고 설명한다.

### 영향력/확장성
외식업에서 도소매/서비스업으로 확장 가능하며, 금융기관과 지자체의 소상공인 지원 전달 채널이 될 수 있음을 강조한다.

### 성실성
신청서에는 과장된 자동화보다 단계별 검증 계획, 데이터 출처, 규제 고려사항을 명확히 적는다.

## 14. Implementation Decisions

### Free-First Principle
초기 구현은 비용이 발생하는 외부 서비스를 사용하지 않는다.

- AI API 호출 없음
- 오픈뱅킹 연동 없음
- POS사 API 연동 없음
- 문자/알림톡 발송 없음
- 유료 DB 없음

초기에는 로컬 mock data와 rule-based logic만 사용한다.

### API Integration Priority
1. **기업마당 지원사업정보 API**
   - 무료 공공 API 성격
   - 사용신청 및 인증키 발급 필요
   - MVP 이후 가장 먼저 실제 연동할 데이터
2. **공공데이터포털 상권/업종 데이터**
   - 사업장 지역/업종 분석 보강용
3. **Supabase**
   - 사용자 프로필, 저장된 추천 결과, 입력 데이터 저장용
   - 초기에는 사용하지 않거나 optional로 둔다.
4. **AI API**
   - 실제 요약/문서 분석은 고도화 단계에서만 사용
   - 초기에는 사전 작성된 응답 템플릿 사용
5. **오픈뱅킹/POS**
   - 본선 이후 또는 사업화 검증 단계에서 검토

## 15. Screen-Level Design

### Home Dashboard
Purpose:
사장님이 오늘 확인해야 할 매출, 자금 위험, 지원사업을 한 화면에서 본다.

Sections:
- Header: 사업장명, 업종, 지역, 마지막 업데이트 시각
- Metric Cards:
  - 이번 달 매출
  - 전주 대비 증감률
  - 7일 뒤 예상 잔고
  - 추천 지원사업 수
- Alert Strip:
  - 가장 중요한 자금 위험 1개
- AI Summary:
  - 사전 작성된 요약 문장
- Recommended Grants:
  - 상위 3개 지원사업
- Sales Snapshot:
  - 최근 7일 매출 그래프
- Cashflow Preview:
  - 다가오는 입출금 5개

### Grants Page
Purpose:
사업장 조건과 지원사업 조건이 어떻게 매칭되는지 보여준다.

Sections:
- Filter:
  - 업종
  - 지역
  - 지원 유형
  - 마감 임박
- Recommended Grant List
- Grant Detail Panel:
  - 추천 점수
  - 추천 사유
  - 필요서류
  - 신청 조건
  - 신청 준비 체크리스트

### Sales Page
Purpose:
POS 데이터가 단순 매출 기록이 아니라 경영 판단으로 바뀌는 모습을 보여준다.

Sections:
- Revenue Trend
- Channel Split: 매장/POS, 배달, 카드, 현금
- Top Items
- Peak Time Heatmap
- Insight Cards:
  - 잘 팔리는 상품
  - 매출 하락 요일
  - 수수료 부담 채널

### Cashflow Page
Purpose:
매출은 있어도 정산일과 지출일 차이 때문에 생기는 현금 부족 문제를 보여준다.

Sections:
- Monthly Cash Balance Line
- Upcoming Events
- Risk Days
- Recurring Expenses
- Settlement Schedule

### Assistant Page
Purpose:
실제 AI 호출 없이, 사장님이 질문하면 분석형 답변이 나오는 경험을 보여준다.

Sections:
- Suggested Questions
- Mock Chat Thread
- Answer Cards:
  - 핵심 요약
  - 근거 데이터
  - 추천 액션
  - 주의사항

### Profile Page
Purpose:
지원사업 추천과 자금 분석에 필요한 사업장 조건을 보여준다.

Sections:
- Basic Info
- Business Conditions
- Sales Channels
- Fixed Expenses
- Settlement Rules

## 16. Mock Data Plan

### Business Profiles
최소 5개 업종 샘플을 만든다.

1. 외식업: 연남 덮밥집
2. 카페: 성수 로스터리 카페
3. 편의점/소매점: 동네 생활마트
4. 미용/서비스업: 1인 헤어샵
5. 온라인 병행 판매점: 수제 디저트 스마트스토어

### Grant Programs
지원사업은 실제 공공사업처럼 보이되, 초기에는 mock으로 작성한다.

Categories:
- 디지털 전환
- 스마트상점
- 경영안정자금
- 시설개선
- 청년창업
- 고용/인건비
- 재기지원
- 지역 골목상권

### AI Mock Responses
질문별 고정 응답을 만든다.

- 이번 주 위험한 지출 알려줘
- 지금 신청 가능한 지원금 알려줘
- 매출이 줄어든 이유 알려줘
- 수수료가 많이 나가는 채널 알려줘
- 다음 달 준비해야 할 돈 알려줘

## 17. Component Design

### Layout Components
- `AppShell`: sidebar and top header
- `SidebarNav`: primary navigation
- `PageHeader`: title, subtitle, actions

### Dashboard Components
- `MetricCard`
- `RiskAlert`
- `AiSummaryCard`
- `GrantRecommendationCard`
- `SalesTrendChart`
- `CashflowPreview`

### Domain Components
- `GrantCard`
- `GrantDetail`
- `RecommendationReasonList`
- `SalesByChannelChart`
- `TopItemList`
- `CashflowTimeline`
- `AssistantMockChat`
- `BusinessProfileSwitcher`

## 18. Recommendation Rules

### Grant Matching
각 지원사업은 다음 조건으로 점수를 계산한다.

- 지역 일치: 30점
- 업종 일치: 25점
- 사업장 규모 일치: 15점
- 창업연차 조건 일치: 15점
- 마감 임박: 10점
- 현재 자금/매출 위험과 연관: 5점

### Risk Detection
현금흐름 위험은 다음 기준으로 표시한다.

- 7일 내 예상 잔고 50만원 미만: high
- 7일 내 예상 잔고 150만원 미만: medium
- 큰 지출과 정산 지연이 2일 이내 겹침: medium
- 매출 하락률 15% 이상: medium

## 19. Demo Script

### Opening
"소상공인 사장님은 매출 데이터가 있어도, 지원사업과 자금흐름 판단까지 연결하기 어렵습니다."

### Step 1
대시보드에서 7일 내 자금 위험을 보여준다.

### Step 2
자금 위험의 원인이 월세, 재료비, 정산 지연이라는 것을 보여준다.

### Step 3
지원금 매칭 페이지에서 현재 사업장 조건에 맞는 지원사업을 추천한다.

### Step 4
매출 분석 페이지에서 POS 데이터 기반으로 매출 하락 요일과 인기 메뉴를 보여준다.

### Step 5
AI 금융비서 페이지에서 사전 작성된 답변으로 "분석형 경험"을 보여준다.

### Closing
"초기에는 mock data와 공공 지원사업 API를 기반으로 검증하고, 이후 POS와 오픈뱅킹 연동으로 실제 자금 관리 플랫폼으로 확장합니다."
