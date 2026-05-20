const businesses = [
  {
    id: "yeonnam-bowl",
    name: "연남 덮밥집",
    owner: "김민준",
    region: "서울",
    district: "마포구",
    industry: "외식업",
    openedYears: 2,
    employees: 3,
    monthlyRevenue: 12480000,
    currentBalance: 2840000,
    channels: ["매장 POS", "배달앱", "카드결제"],
    fixedExpenses: [
      ["월세", 1200000, "매월 25일"],
      ["인건비", 3200000, "매월 10일"],
      ["재료비", 1800000, "매주 금요일"],
    ],
  },
  {
    id: "seongsu-cafe",
    name: "성수 로스터리 카페",
    owner: "이서연",
    region: "서울",
    district: "성동구",
    industry: "카페",
    openedYears: 1,
    employees: 2,
    monthlyRevenue: 9350000,
    currentBalance: 1980000,
    channels: ["매장 POS", "예약", "스마트스토어"],
    fixedExpenses: [
      ["월세", 1600000, "매월 28일"],
      ["원두 매입", 980000, "격주 월요일"],
      ["장비 렌탈", 260000, "매월 15일"],
    ],
  },
  {
    id: "local-mart",
    name: "동네 생활마트",
    owner: "박지훈",
    region: "경기",
    district: "수원시",
    industry: "편의점/소매점",
    openedYears: 5,
    employees: 4,
    monthlyRevenue: 21800000,
    currentBalance: 4120000,
    channels: ["매장 POS", "카드결제", "지역배달"],
    fixedExpenses: [
      ["임대료", 2200000, "매월 30일"],
      ["상품 매입", 5800000, "매주 목요일"],
      ["아르바이트 급여", 3600000, "매월 10일"],
    ],
  },
  {
    id: "hair-shop",
    name: "1인 헤어샵",
    owner: "최하린",
    region: "부산",
    district: "해운대구",
    industry: "미용/서비스업",
    openedYears: 3,
    employees: 1,
    monthlyRevenue: 6800000,
    currentBalance: 1260000,
    channels: ["예약", "카드결제", "현금"],
    fixedExpenses: [
      ["월세", 900000, "매월 25일"],
      ["미용 재료", 420000, "매월 18일"],
      ["플랫폼 수수료", 180000, "매월 말일"],
    ],
  },
  {
    id: "dessert-store",
    name: "수제 디저트 스토어",
    owner: "정유나",
    region: "인천",
    district: "연수구",
    industry: "온라인 병행 판매점",
    openedYears: 1,
    employees: 2,
    monthlyRevenue: 11300000,
    currentBalance: 2340000,
    channels: ["스마트스토어", "매장 POS", "택배"],
    fixedExpenses: [
      ["공방 임대료", 850000, "매월 27일"],
      ["원재료", 1350000, "매주 수요일"],
      ["포장재", 520000, "매월 20일"],
    ],
  },
];

const sales = {
  "yeonnam-bowl": [138, 156, 171, 142, 189, 231, 212],
  "seongsu-cafe": [92, 101, 88, 117, 142, 166, 151],
  "local-mart": [262, 245, 271, 288, 310, 342, 325],
  "hair-shop": [54, 61, 48, 72, 89, 105, 93],
  "dessert-store": [112, 98, 126, 119, 144, 173, 160],
};

const topItems = {
  "yeonnam-bowl": [["연어덮밥", 2840000], ["규동", 2180000], ["치킨가라아게", 1640000]],
  "seongsu-cafe": [["아메리카노", 1730000], ["라떼", 1510000], ["드립백 세트", 1260000]],
  "local-mart": [["즉석식품", 4820000], ["음료", 3760000], ["생활용품", 2890000]],
  "hair-shop": [["컷", 2460000], ["염색", 1840000], ["클리닉", 1320000]],
  "dessert-store": [["휘낭시에 박스", 2380000], ["쿠키 세트", 1960000], ["케이크 예약", 1520000]],
};

const cashflowEvents = [
  { date: "5/21", title: "배달앱 정산 입금", type: "income", amount: 1520000, risk: "low" },
  { date: "5/22", title: "카드 매출 정산", type: "income", amount: 3180000, risk: "low" },
  { date: "5/24", title: "재료비 결제", type: "expense", amount: 1800000, risk: "medium" },
  { date: "5/25", title: "월세 납부", type: "expense", amount: 1200000, risk: "high" },
  { date: "5/27", title: "카드 매출 정산", type: "income", amount: 2210000, risk: "low" },
];

const grants = [
  {
    title: "서울 소상공인 디지털 전환 지원사업",
    provider: "서울시",
    regions: ["서울"],
    industries: ["외식업", "카페", "편의점/소매점", "미용/서비스업"],
    amount: 3000000,
    deadline: "D-9",
    tags: ["디지털 전환", "POS", "스마트상점"],
    docs: ["사업자등록증", "매출 증빙", "견적서", "개인정보 동의서"],
  },
  {
    title: "소상공인 경영안정자금",
    provider: "소상공인시장진흥공단",
    regions: ["서울", "경기", "부산", "인천"],
    industries: ["외식업", "카페", "편의점/소매점", "미용/서비스업", "온라인 병행 판매점"],
    amount: 7000000,
    deadline: "상시",
    tags: ["경영안정", "자금", "운전자금"],
    docs: ["사업자등록증", "부가세 과세표준증명", "임대차계약서"],
  },
  {
    title: "스마트상점 기술보급 지원사업",
    provider: "중소벤처기업부",
    regions: ["서울", "경기", "부산", "인천"],
    industries: ["외식업", "카페", "편의점/소매점"],
    amount: 5000000,
    deadline: "D-18",
    tags: ["키오스크", "POS", "예약/주문"],
    docs: ["사업계획서", "사업자등록증", "소상공인 확인서"],
  },
  {
    title: "골목상권 시설개선 지원",
    provider: "지자체",
    regions: ["서울", "경기", "부산", "인천"],
    industries: ["외식업", "카페", "미용/서비스업"],
    amount: 2000000,
    deadline: "D-14",
    tags: ["시설개선", "위생", "간판"],
    docs: ["현장 사진", "견적서", "사업자등록증"],
  },
  {
    title: "온라인 판로 확대 바우처",
    provider: "중소기업유통센터",
    regions: ["서울", "경기", "부산", "인천"],
    industries: ["온라인 병행 판매점", "편의점/소매점", "카페"],
    amount: 4000000,
    deadline: "D-22",
    tags: ["온라인 판매", "상세페이지", "마케팅"],
    docs: ["통신판매업 신고증", "사업자등록증", "판매 페이지"],
  },
];

const assistantResponses = {
  "이번 주 위험한 지출 알려줘": {
    summary: "5월 24일 재료비와 5월 25일 월세가 연속으로 예정되어 있어요.",
    evidence: "카드 정산 입금 전 잔고가 42만원까지 낮아질 수 있습니다.",
    action: "배달앱 정산일을 확인하고 경영안정자금 추천 공고를 먼저 검토하세요.",
    caution: "실제 계좌 연동 전에는 입력한 정산일 기준의 추정치입니다.",
  },
  "지금 신청 가능한 지원금 알려줘": {
    summary: "현재 사업장 조건과 가장 잘 맞는 지원사업은 디지털 전환 지원사업입니다.",
    evidence: "지역, 업종, POS 개선 니즈가 일치하고 마감이 D-9로 임박했습니다.",
    action: "사업자등록증, 매출 증빙, 견적서를 먼저 준비하세요.",
    caution: "실제 공고 조건은 기업마당 API 연동 후 자동 확인하도록 확장합니다.",
  },
  "매출이 줄어든 이유 알려줘": {
    summary: "평일 점심 매출은 유지됐지만 저녁 배달 매출이 전주 대비 낮습니다.",
    evidence: "최근 7일 중 화요일과 목요일 매출이 평균보다 14% 낮았습니다.",
    action: "저녁 시간대 인기 메뉴 쿠폰이나 세트 메뉴 테스트를 추천합니다.",
    caution: "현재 분석은 샘플 POS 데이터를 기준으로 한 시연용 인사이트입니다.",
  },
  "수수료가 많이 나가는 채널 알려줘": {
    summary: "배달앱 채널의 매출 비중 대비 수수료 부담이 가장 큽니다.",
    evidence: "배달 매출은 전체의 34%지만 추정 수수료는 전체 수수료의 61%입니다.",
    action: "매장 픽업 할인과 자체 단골 쿠폰으로 일부 주문을 전환해보세요.",
    caution: "정확한 수수료는 배달앱 정산 자료 연동 후 계산할 수 있습니다.",
  },
};

let state = {
  view: "dashboard",
  businessId: "yeonnam-bowl",
  question: "이번 주 위험한 지출 알려줘",
  chatMessages: [
    {
      role: "assistant",
      question: "시작 안내",
      response: {
        summary: "안녕하세요. 저는 사장님 금융비서 mock입니다.",
        evidence: "현재는 실제 AI/API 호출 없이 준비된 질문과 답변으로 시연합니다.",
        action: "아래 예상 질문을 눌러 자금, 지원금, 매출, 수수료 상담 흐름을 확인해보세요.",
        caution: "질문을 누를 때마다 대화가 이어지는 것처럼 메시지가 누적됩니다.",
      },
    },
  ],
};

const formatWon = (value) => `${Math.round(value / 10000).toLocaleString("ko-KR")}만원`;

function currentBusiness() {
  return businesses.find((business) => business.id === state.businessId);
}

function scoreGrant(grant, business) {
  let score = 20;
  const reasons = [];
  if (grant.regions.includes(business.region)) {
    score += 30;
    reasons.push(`${business.region} ${business.district} 사업장과 지역 조건 일치`);
  }
  if (grant.industries.includes(business.industry)) {
    score += 25;
    reasons.push(`${business.industry} 대상 지원사업`);
  }
  if (business.employees <= 5) {
    score += 10;
    reasons.push("1~5인 소규모 사업장 조건에 적합");
  }
  if (grant.deadline.startsWith("D-")) {
    score += 10;
    reasons.push(`${grant.deadline} 마감으로 우선 확인 필요`);
  }
  if (grant.tags.some((tag) => ["POS", "자금", "디지털 전환"].includes(tag))) {
    score += 5;
    reasons.push("POS/자금 관리 문제와 직접 연관");
  }
  return { ...grant, score: Math.min(score, 98), reasons };
}

function getRecommendations() {
  const business = currentBusiness();
  return grants
    .map((grant) => scoreGrant(grant, business))
    .sort((a, b) => b.score - a.score);
}

function metricCard(label, value, sub, trendClass = "") {
  return `
    <article class="card metric">
      <div class="label">${label}</div>
      <div class="value">${value}</div>
      <div class="${trendClass}">${sub}</div>
    </article>
  `;
}

function renderBars(values) {
  const labels = ["월", "화", "수", "목", "금", "토", "일"];
  const max = Math.max(...values);
  return `
    <div class="chart">
      ${values
        .map(
          (value, index) => `
        <div class="bar-wrap">
          <div class="bar" style="height:${(value / max) * 190}px"></div>
          <div class="bar-label">${labels[index]}</div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderGrantCard(grant) {
  return `
    <article class="grant-card">
      <header>
        <div>
          <span class="badge">${grant.provider}</span>
          <h3>${grant.title}</h3>
        </div>
        <div class="score">${grant.score}% 일치</div>
      </header>
      <p class="muted">최대 ${formatWon(grant.amount)} · ${grant.deadline} · ${grant.tags.join(", ")}</p>
      <ul class="reason-list">
        ${grant.reasons.map((reason) => `<li>${reason}</li>`).join("")}
      </ul>
      <p class="muted">필요서류: ${grant.docs.join(", ")}</p>
    </article>
  `;
}

function renderEvents(limit = 5) {
  return `
    <div class="timeline">
      ${cashflowEvents
        .slice(0, limit)
        .map(
          (event) => `
        <div class="event ${event.type} ${event.risk === "high" ? "high" : ""}">
          <div>
            <strong>${event.date} · ${event.title}</strong>
            <div class="muted">${event.type === "income" ? "입금 예정" : "지출 예정"}</div>
          </div>
          <div class="amount ${event.type === "expense" ? "danger" : "trend-up"}">
            ${event.type === "expense" ? "-" : "+"}${formatWon(event.amount)}
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderDashboard() {
  const business = currentBusiness();
  const recommendations = getRecommendations().slice(0, 3);
  const values = sales[business.id];
  return `
    <section class="grid cols-4">
      ${metricCard("이번 달 매출", formatWon(business.monthlyRevenue), "전주 대비 +8.4%", "trend-up")}
      ${metricCard("7일 뒤 예상 잔고", "42만원", "월세 납부 후 위험", "trend-down")}
      ${metricCard("추천 지원사업", `${recommendations.length}개`, "최고 94% 일치", "trend-up")}
      ${metricCard("수수료 부담 채널", "배달앱", "전체 수수료의 61%", "trend-down")}
    </section>

    <section class="card alert">
      <strong>자금 위험 알림</strong>
      <p>5월 24일 재료비와 5월 25일 월세가 연속 지출됩니다. 카드 정산 전 예상 잔고가 42만원까지 낮아질 수 있습니다.</p>
    </section>

    <section class="grid cols-2">
      <article class="card">
        <div class="section-title">
          <h2>AI 요약 mock</h2>
          <span class="badge warning">실제 AI 호출 없음</span>
        </div>
        <p>이번 주는 지출이 먼저 나가고 정산 입금이 늦게 들어오는 구조입니다. 경영안정자금과 디지털 전환 지원사업을 우선 확인하세요.</p>
      </article>
      <article class="card">
        <div class="section-title">
          <h2>다가오는 입출금</h2>
          <span class="badge danger">5/25 위험</span>
        </div>
        ${renderEvents(3)}
      </article>
    </section>

    <section class="grid cols-2">
      <article class="card">
        <div class="section-title">
          <h2>최근 7일 매출</h2>
          <span class="muted">단위: 만원</span>
        </div>
        ${renderBars(values)}
      </article>
      <article class="card">
        <div class="section-title">
          <h2>추천 지원사업 TOP 3</h2>
          <span class="badge">Rule-based</span>
        </div>
        <div class="grid">
          ${recommendations.map(renderGrantCard).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderGrants() {
  return `
    <section class="card">
      <div class="section-title">
        <h2>지원사업 매칭</h2>
        <span class="badge">기업마당 API 연동 예정</span>
      </div>
      <p class="muted">현재는 mock 공고 데이터로 지역, 업종, 규모, 마감일을 점수화합니다.</p>
    </section>
    <section class="grid cols-2">
      ${getRecommendations().map(renderGrantCard).join("")}
    </section>
  `;
}

function renderSales() {
  const business = currentBusiness();
  const items = topItems[business.id];
  return `
    <section class="grid cols-3">
      ${metricCard("최근 7일 매출", formatWon(sales[business.id].reduce((a, b) => a + b, 0) * 10000), "토요일 최고 매출", "trend-up")}
      ${metricCard("주요 채널", business.channels[0], "POS 데이터 기준", "")}
      ${metricCard("주의 요일", "화요일", "평균 대비 -14%", "trend-down")}
    </section>
    <section class="grid cols-2">
      <article class="card">
        <div class="section-title"><h2>일별 매출 추이</h2><span class="muted">단위: 만원</span></div>
        ${renderBars(sales[business.id])}
      </article>
      <article class="card">
        <div class="section-title"><h2>인기 상품/메뉴</h2><span class="badge">POS mock</span></div>
        <div class="timeline">
          ${items
            .map(
              ([name, amount], index) => `
            <div class="event">
              <strong>${index + 1}. ${name}</strong>
              <span class="amount">${formatWon(amount)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </article>
    </section>
    <section class="grid cols-3">
      <div class="insight"><strong>피크타임</strong><p class="muted">12:00~13:30, 18:00~19:30 매출 집중</p></div>
      <div class="insight"><strong>채널 인사이트</strong><p class="muted">배달 매출은 높지만 수수료 부담이 큽니다.</p></div>
      <div class="insight"><strong>실행 제안</strong><p class="muted">평일 저녁 세트 메뉴 테스트를 추천합니다.</p></div>
    </section>
  `;
}

function renderCashflow() {
  return `
    <section class="grid cols-3">
      ${metricCard("현재 잔고", formatWon(currentBusiness().currentBalance), "입력값 기준", "")}
      ${metricCard("최저 예상 잔고", "42만원", "5월 25일", "trend-down")}
      ${metricCard("위험 이벤트", "2건", "재료비 + 월세", "trend-down")}
    </section>
    <section class="grid cols-2">
      <article class="card">
        <div class="section-title"><h2>자금흐름 타임라인</h2><span class="badge danger">위험일 표시</span></div>
        ${renderEvents()}
      </article>
      <article class="card">
        <div class="section-title"><h2>반복 지출</h2><span class="badge">사업장 입력</span></div>
        <div class="profile-list">
          ${currentBusiness().fixedExpenses
            .map(
              ([title, amount, cycle]) => `
            <div class="profile-row">
              <div><strong>${title}</strong><div class="muted">${cycle}</div></div>
              <span class="amount">${formatWon(amount)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderAssistant() {
  const questions = Object.keys(assistantResponses);
  return `
    <section class="card">
      <div class="section-title">
        <h2>AI 금융비서 mock 챗봇</h2>
        <span class="badge warning">실제 AI 호출 없음</span>
      </div>
      <p class="muted">예상 질문 버튼을 누르면 사장님 질문과 금융비서 답변이 채팅처럼 계속 쌓입니다.</p>
      <div class="question-list">
        ${questions
          .map(
            (question) => `
          <button class="question ${question === state.question ? "active" : ""}" data-question="${question}">
            ${question}
          </button>
        `
          )
          .join("")}
      </div>
      <button class="clear-chat" type="button">대화 초기화</button>
    </section>
    <section class="chat-window" aria-label="AI 금융비서 대화">
      ${state.chatMessages.map(renderChatMessage).join("")}
    </section>
  `;
}

function renderChatMessage(message) {
  if (message.role === "user") {
    return `
      <article class="chat-row user">
        <div class="chat-avatar">나</div>
        <div class="chat-message user-message">
          <strong>사장님</strong>
          <p>${message.text}</p>
        </div>
      </article>
    `;
  }

  return `
    <article class="chat-row assistant">
      <div class="chat-avatar assistant-avatar">AI</div>
      <div class="chat-message assistant-message">
        <strong>금융비서</strong>
        ${message.question !== "시작 안내" ? `<p class="muted">질문: ${message.question}</p>` : ""}
        <div class="answer-grid">
          <div class="answer-card"><strong>핵심 요약</strong>${message.response.summary}</div>
          <div class="answer-card"><strong>근거 데이터</strong>${message.response.evidence}</div>
          <div class="answer-card"><strong>추천 액션</strong>${message.response.action}</div>
          <div class="answer-card"><strong>주의사항</strong>${message.response.caution}</div>
        </div>
      </div>
    </article>
  `;
}

function addMockChatTurn(question) {
  state.question = question;
  state.chatMessages = [
    ...state.chatMessages,
    {
      role: "user",
      text: question,
    },
    {
      role: "assistant",
      question,
      response: assistantResponses[question],
    },
  ];
}

function resetChat() {
  state.question = "이번 주 위험한 지출 알려줘";
  state.chatMessages = [
    {
      role: "assistant",
      question: "시작 안내",
      response: {
        summary: "대화를 초기화했습니다.",
        evidence: "현재 사업장 정보와 mock 데이터를 기준으로 다시 상담을 시작할 수 있습니다.",
        action: "궁금한 예상 질문을 눌러 시연 흐름을 이어가세요.",
        caution: "실제 AI 연결 전까지 답변은 사전 작성된 템플릿입니다.",
      },
    },
  ];
}

function renderProfile() {
  const business = currentBusiness();
  return `
    <section class="grid cols-2">
      <article class="card">
        <div class="section-title"><h2>사업장 기본 정보</h2><span class="badge">${business.industry}</span></div>
        <div class="profile-list">
          <div class="profile-row"><span>상호명</span><strong>${business.name}</strong></div>
          <div class="profile-row"><span>대표자</span><strong>${business.owner}</strong></div>
          <div class="profile-row"><span>지역</span><strong>${business.region} ${business.district}</strong></div>
          <div class="profile-row"><span>창업연차</span><strong>${business.openedYears}년</strong></div>
          <div class="profile-row"><span>직원 수</span><strong>${business.employees}명</strong></div>
        </div>
      </article>
      <article class="card">
        <div class="section-title"><h2>추천/분석에 쓰는 조건</h2><span class="badge">Mock profile</span></div>
        <ul class="clean-list">
          <li>지역과 업종으로 지원사업 후보를 1차 필터링합니다.</li>
          <li>월매출과 직원 수로 사업장 규모 적합성을 판단합니다.</li>
          <li>고정비와 정산일로 7일 내 자금 위험을 계산합니다.</li>
          <li>POS 데이터로 인기 상품과 매출 하락 요일을 찾습니다.</li>
        </ul>
      </article>
    </section>
  `;
}

const titles = {
  dashboard: "오늘 사장님이 놓치면 안 되는 돈",
  grants: "내 사업장 조건에 맞는 지원금",
  sales: "POS 매출을 경영 인사이트로",
  cashflow: "정산일과 지출일 사이의 자금 위험",
  assistant: "사장님 질문에 답하는 금융비서",
  profile: "추천과 분석에 쓰이는 사업장 정보",
};

function render() {
  document.getElementById("page-title").textContent = titles[state.view];
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.view);
  });

  const view = document.getElementById("view");
  const renderers = {
    dashboard: renderDashboard,
    grants: renderGrants,
    sales: renderSales,
    cashflow: renderCashflow,
    assistant: renderAssistant,
    profile: renderProfile,
  };
  view.innerHTML = renderers[state.view]();
  bindDynamicEvents();
}

function bindDynamicEvents() {
  document.querySelectorAll(".question").forEach((button) => {
    button.addEventListener("click", () => {
      addMockChatTurn(button.dataset.question);
      render();
    });
  });
  const clearChat = document.querySelector(".clear-chat");
  if (clearChat) {
    clearChat.addEventListener("click", () => {
      resetChat();
      render();
    });
  }
}

function boot() {
  const select = document.getElementById("business-select");
  select.innerHTML = businesses
    .map((business) => `<option value="${business.id}">${business.name} · ${business.industry}</option>`)
    .join("");
  select.value = state.businessId;
  select.addEventListener("change", (event) => {
    state.businessId = event.target.value;
    render();
  });

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      render();
    });
  });

  render();
}

boot();
