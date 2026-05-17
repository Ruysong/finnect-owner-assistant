# FIN:NECT Owner Assistant

소상공인을 위한 AI 금융비서 러프 프로토타입입니다. POS 매출, 자금흐름, 정부지원사업 정보를 연결해 사장님이 놓치기 쉬운 자금 위험과 지원사업을 한 화면에서 보여줍니다.

## Prototype Scope

- 실제 API 호출 없음
- 실제 AI 호출 없음
- 실제 금융/POS 연동 없음
- mock data 기반 정적 웹앱
- 추후 기업마당 API, Supabase, 오픈뱅킹, POS 연동 확장 가능

## Pages

- 홈 대시보드
- 지원금 매칭
- 매출 분석
- 자금 캘린더
- AI 금융비서 mock
- 사업장 프로필

## Run Locally

브라우저에서 `index.html`을 열면 됩니다.

## Deploy

정적 사이트이므로 GitHub에 push한 뒤 Vercel에서 repository를 import하면 바로 배포할 수 있습니다.

## Future Integrations

1. 기업마당 지원사업정보 API
2. Supabase profile/data persistence
3. POS CSV upload
4. AI API response generation
5. Open Banking account/cashflow integration
