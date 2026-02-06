# TON Space Station - Idle Web Game MVP

## TL;DR

> **Quick Summary**: TON Staking V2 기반 방치형 웹게임. 스테이킹을 "우주 채굴 기지 운영"으로 시각화하여 기존 스테이커들에게 재미있는 인터페이스 제공.
> 
> **Deliverables**:
> - 우주 정거장 대시보드 (실시간 잔고 표시)
> - 행성 선택 UI (Layer 2 목록)
> - 채굴선 파견/귀환 (스테이킹/언스테이킹)
> - 길드 리더보드 (L2별 TVL 순위)
> 
> **Estimated Effort**: Medium (2-3주)
> **Parallel Execution**: YES - 3 waves
> **Critical Path**: Task 1 → Task 4 → Task 7 → Task 10

---

## Context

### Original Request
TON Staking V2 컨트랙트를 기반으로 방치형 웹게임을 만들고 싶다. 스테이킹 대시보드에 게임적 요소를 입혀 사용자 경험을 개선하고자 함.

### Interview Summary
**Key Discussions**:
- 테마: 우주 정거장 운영 (L2 = 행성, 스테이킹 = 채굴선 파견)
- 타겟: 기존 TON 스테이커 + DeFi 유저 (수익 관심, 게임은 인터페이스)
- 아키텍처: 최소 온체인 (Wolf Game 스타일)
- NFT: MVP에서 제외
- Prestige: MVP 이후 고려
- 소셜: 길드 시스템 (L2 = 길드, TVL 리더보드)
- 개발 범위: MVP 2-4주

**Research Findings**:
- TON Staking V2는 Rebase 토큰 모델 사용 (자동 복리, Claim 불필요)
- 공식 서브그래프 존재: `CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS`
- WTON은 27 decimals (RAY format), TON은 18 decimals
- 출금 딜레이는 블록 단위 (`globalWithdrawalDelay` × 12초)

### Metis Review
**Identified Gaps** (addressed):
- 공식 서브그래프 발견 → 커스텀 인덱서 불필요
- WTON 27 decimals 처리 필요 → UI에서 18로 변환 표시
- 실시간 잔고 갱신 방식 → 5블록마다 invalidation
- 모바일 지원 범위 → Desktop-first로 확정

---

## Work Objectives

### Core Objective
TON Staking V2 컨트랙트의 스테이킹/언스테이킹 기능을 우주 테마의 방치형 게임 UI로 감싸서, 기존 스테이커들에게 더 재미있는 경험을 제공한다.

### Concrete Deliverables
- `/` - 우주 정거장 메인 대시보드
- `/planets` - 행성(L2) 목록 페이지
- `/guild` - 길드 리더보드
- 지갑 연결 + 스테이킹/언스테이킹 트랜잭션

### Definition of Done
- [ ] 지갑 연결 후 스테이킹된 잔고가 "에너지" 형태로 표시됨
- [ ] 행성(L2) 선택 후 스테이킹 트랜잭션 실행 가능
- [ ] 언스테이킹 요청 시 귀환 타이머가 올바르게 표시됨
- [ ] 길드(L2)별 TVL 리더보드가 정렬되어 표시됨
- [ ] 레트로 SF UI 스타일 적용 (NES.css, 네온 컬러)

### Must Have
- 지갑 연결 (MetaMask, WalletConnect)
- 실시간 스테이킹 잔고 표시
- 행성(L2) 목록 및 TVL 표시
- 스테이킹 (채굴선 파견) 기능
- 언스테이킹 (귀환 요청) + 타이머
- 길드 TVL 리더보드
- 레트로 SF 테마 (NES.css)

### Must NOT Have (Guardrails)
- ❌ NFT 마켓플레이스
- ❌ Prestige/환생 시스템
- ❌ 커스텀 서브그래프 (공식 사용)
- ❌ 백엔드 서버/데이터베이스
- ❌ 채팅/메시징 기능
- ❌ 푸시 알림
- ❌ 업적 시스템
- ❌ 커스텀 픽셀 아트 제작
- ❌ 사운드/음악
- ❌ 모바일 전용 레이아웃
- ❌ 길드 관리 기능 (읽기 전용만)
- ❌ 연속 폴링 (WebSocket 제외)

---

## Verification Strategy (MANDATORY)

> **UNIVERSAL RULE: ZERO HUMAN INTERVENTION**
>
> ALL tasks in this plan MUST be verifiable WITHOUT any human action.
> This is NOT conditional — it applies to EVERY task, regardless of test strategy.

### Test Decision
- **Infrastructure exists**: NO (신규 프로젝트)
- **Automated tests**: Tests-after (핵심 유틸리티만)
- **Framework**: vitest

### Agent-Executed QA Scenarios (MANDATORY — ALL tasks)

**Verification Tool by Deliverable Type:**

| Type | Tool | How Agent Verifies |
|------|------|-------------------|
| **UI 컴포넌트** | Playwright | Navigate, interact, assert DOM, screenshot |
| **컨트랙트 연동** | Bash (viem/cast) | Read contract, verify values |
| **서브그래프** | Bash (curl) | GraphQL query, compare with contract |

---

## Technical Architecture

### Contract Addresses (Ethereum Mainnet)

```typescript
const CONTRACTS = {
  TON: '0x2be5e8c109e2197D077D13A82dAead6a9b3433C5',
  WTON: '0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2',
  DepositManager: '0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e',
  SeigManager: '0x0b55a0f463b6defb81c6063973763951712d0e5f',
  Layer2Registry: '0x7846c2248a7b4de77e9c2bae7fbb93bfc286837b',
}
```

### Official Subgraph

> **IMPORTANT**: The Graph Hosted Service는 종료됨. The Graph Network (Arbitrum One)을 사용해야 함.

```
Subgraph ID: CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS
Endpoint: https://gateway-arbitrum.network.thegraph.com/api/{GRAPH_API_KEY}/subgraphs/id/CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS
GitHub: https://github.com/tokamak-network/staking-v1-subgraph
```

**환경 변수 필요**:
```bash
# .env.local
NEXT_PUBLIC_GRAPH_API_KEY=your_api_key_here
```

API 키는 https://thegraph.com/studio/ 에서 무료로 발급 가능 (월 100,000 쿼리 무료).

### Key Queries

```graphql
# 행성(L2) 목록 + TVL
query GetPlanets {
  candidates(orderBy: stakedAmount, orderDirection: desc) {
    id
    candidate
    stakedAmount
    commissionRate
    stakedUserList { id }
  }
}

# 유저 스테이킹 현황
query GetUserStakes($user: ID!) {
  user(id: $user) {
    totalStaked
    pendingWithdrawalAmount
    staked {
      amount
      timestamp
      candidate { candidate }
    }
  }
}
```

### Decimal Handling

| Token | Decimals | Display |
|-------|----------|---------|
| TON | 18 | 그대로 사용 |
| WTON | 27 | ÷ 10^9 후 표시 |

### Balance Refresh Pattern

```typescript
// 5블록마다 (약 60초) 잔고 갱신
const { data: blockNumber } = useBlockNumber({ watch: true })
useEffect(() => {
  if (blockNumber && blockNumber % 5n === 0n) {
    queryClient.invalidateQueries({ queryKey: ['stakeOf'] })
  }
}, [blockNumber])
```

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately):
├── Task 1: 프로젝트 초기 설정
├── Task 2: 서브그래프 연동 훅
└── Task 3: 컨트랙트 ABI + 타입 설정

Wave 2 (After Wave 1):
├── Task 4: 지갑 연결 + 메인 레이아웃
├── Task 5: 행성(L2) 목록 컴포넌트
└── Task 6: 잔고 표시 컴포넌트

Wave 3 (After Wave 2):
├── Task 7: 스테이킹(파견) 기능
├── Task 8: 언스테이킹(귀환) 기능
└── Task 9: 길드 리더보드

Wave 4 (After Wave 3):
└── Task 10: UI 폴리시 + 최종 통합
```

### Dependency Matrix

| Task | Depends On | Blocks | Can Parallelize With |
|------|------------|--------|---------------------|
| 1 | None | 2, 3, 4 | 2, 3 |
| 2 | 1 | 5, 9 | 3 |
| 3 | 1 | 4, 6, 7, 8 | 2 |
| 4 | 1, 3 | 5, 6, 7, 8 | None |
| 5 | 2, 4 | 7 | 6 |
| 6 | 3, 4 | 7, 8 | 5 |
| 7 | 5, 6 | 10 | 8 |
| 8 | 6 | 10 | 7, 9 |
| 9 | 2 | 10 | 7, 8 |
| 10 | 7, 8, 9 | None | None (final) |

---

## TODOs

### - [ ] 1. 프로젝트 초기 설정

**What to do**:
- Next.js 14+ App Router 프로젝트 생성
- 필수 패키지 설치: wagmi v2, viem, @tanstack/react-query
- UI 패키지 설치: NES.css, Press Start 2P 폰트
- TypeScript 설정
- ESLint + Prettier 설정
- 환경 변수 파일 (.env.local) 템플릿:
  - `NEXT_PUBLIC_GRAPH_API_KEY`: The Graph Network API 키 (필수)

**Must NOT do**:
- 백엔드 서버 설정
- 데이터베이스 설정
- Docker 설정

**Recommended Agent Profile**:
- **Category**: `quick`
  - Reason: 표준 프로젝트 설정, 복잡한 로직 없음
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: Next.js + 스타일링 설정

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 1 (with Tasks 2, 3)
- **Blocks**: Tasks 2, 3, 4
- **Blocked By**: None

**References**:
- 외부 문서: https://wagmi.sh/react/getting-started - wagmi v2 설정
- 외부 문서: https://nostalgic-css.github.io/NES.css/ - NES.css 사용법
- 외부 문서: https://fonts.google.com/specimen/Press+Start+2P - 폰트 설정

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 프로젝트 빌드 성공
  Tool: Bash
  Preconditions: None
  Steps:
    1. cd ton-space-station && npm run build
    2. Assert: Exit code 0
    3. Assert: .next 디렉토리 생성됨
  Expected Result: 빌드 성공, 에러 없음
  Evidence: Build output captured

Scenario: 개발 서버 시작
  Tool: Bash
  Preconditions: 빌드 성공
  Steps:
    1. PORT=3099 npm run dev &
    2. Sleep 10 seconds
    3. curl -s http://localhost:3099
    4. Assert: HTTP 200
    5. Kill process
  Expected Result: 개발 서버 정상 동작
  Evidence: HTTP response captured

Scenario: NES.css 스타일 적용 확인
  Tool: Playwright
  Preconditions: 개발 서버 실행 중
  Steps:
    1. Navigate to: http://localhost:3099
    2. Assert: CSS class "nes-" prefix 존재
    3. Assert: Press Start 2P 폰트 적용 (font-family 확인)
  Expected Result: 레트로 스타일 적용됨
  Evidence: .sisyphus/evidence/task-1-nes-style.png
```

**Commit**: YES
- Message: `feat(init): setup Next.js project with wagmi and NES.css`
- Files: `ton-space-station/*`
- Pre-commit: `npm run build`

---

### - [ ] 2. 서브그래프 연동 훅

**What to do**:
- GraphQL 클라이언트 설정 (graphql-request 또는 urql)
- 공식 TON Staking 서브그래프 연동
- 커스텀 훅 구현:
  - `usePlanets()`: L2 목록 + TVL 조회
  - `useUserStakes(address)`: 유저 스테이킹 현황
  - `useGuildLeaderboard()`: L2별 TVL 순위
- 타입 정의 (Planet, UserStake, Guild)

**Must NOT do**:
- 커스텀 서브그래프 개발
- 실시간 WebSocket 연결

**Recommended Agent Profile**:
- **Category**: `quick`
  - Reason: API 연동 + 훅 작성, 표준 패턴
- **Skills**: []
  - 특별한 스킬 불필요

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 1 (with Tasks 1, 3)
- **Blocks**: Tasks 5, 9
- **Blocked By**: Task 1

**References**:
- 서브그래프 엔드포인트: `https://gateway-arbitrum.network.thegraph.com/api/{GRAPH_API_KEY}/subgraphs/id/CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS`
- GitHub: https://github.com/tokamak-network/staking-v1-subgraph - 스키마 참조
- API 키 발급: https://thegraph.com/studio/ (무료 Tier: 월 100,000 쿼리)

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 서브그래프에서 행성 목록 조회
  Tool: Bash (curl)
  Preconditions: GRAPH_API_KEY 환경 변수 설정됨
  Steps:
    1. curl -X POST "https://gateway-arbitrum.network.thegraph.com/api/${GRAPH_API_KEY}/subgraphs/id/CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS" \
       -H "Content-Type: application/json" \
       -d '{"query":"{ candidates(first: 5) { id candidate stakedAmount } }"}'
    2. Assert: HTTP 200
    3. Assert: response.data.candidates is array
    4. Assert: candidates.length > 0
  Expected Result: 행성 데이터 반환됨
  Evidence: Response body captured

Scenario: usePlanets 훅 동작 확인
  Tool: Playwright
  Preconditions: 개발 서버 실행, Task 5 완료 후 테스트 가능
  Steps:
    1. Navigate to: http://localhost:3099/planets
    2. Wait for: [data-testid="planet-list"] visible (timeout: 10s)
    3. Assert: planet-list children count > 0
  Expected Result: 훅이 데이터를 정상 fetch
  Evidence: .sisyphus/evidence/task-2-planets.png
```

**Commit**: YES
- Message: `feat(data): add subgraph hooks for planets and user stakes`
- Files: `src/hooks/useSubgraph.ts`, `src/lib/graphql.ts`, `src/types/index.ts`
- Pre-commit: `npm run build`

---

### - [ ] 3. 컨트랙트 ABI + 타입 설정

**What to do**:
- DepositManager ABI 추출 (deposit, requestWithdrawal, processRequest)
- SeigManager ABI 추출 (stakeOf, coinages)
- WTON ABI 추출 (approve, balanceOf)
- TON ABI 추출 (approve, balanceOf)
- wagmi 훅 설정 (useReadContract, useWriteContract)
- 27 decimals → 18 decimals 변환 유틸리티

**Must NOT do**:
- 전체 ABI 복사 (필요한 함수만)
- 컨트랙트 배포

**Recommended Agent Profile**:
- **Category**: `quick`
  - Reason: ABI 추출 및 타입 설정
- **Skills**: []
  - 특별한 스킬 불필요

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 1 (with Tasks 1, 2)
- **Blocks**: Tasks 4, 6, 7, 8
- **Blocked By**: Task 1

**References**:
- GitHub: https://github.com/tokamak-network/ton-staking-v2/tree/main/contracts/stake/managers - 컨트랙트 소스
- Etherscan: https://etherscan.io/address/0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e#code - DepositManager ABI
- Etherscan: https://etherscan.io/address/0x0b55a0f463b6defb81c6063973763951712d0e5f#code - SeigManager ABI

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: stakeOf 함수 호출 성공
  Tool: Bash (viem/cast)
  Preconditions: None
  Steps:
    1. cast call 0x0b55a0f463b6defb81c6063973763951712d0e5f \
       "stakeOf(address,address)(uint256)" \
       0xDEADBEEF... 0x1234...  # 예시 주소
    2. Assert: 반환값이 uint256 형식
  Expected Result: 컨트랙트 호출 성공
  Evidence: Output captured

Scenario: WTON decimals 변환 유틸리티
  Tool: Bash
  Preconditions: 유틸리티 함수 구현됨
  Steps:
    1. node -e "
       const { wtonToDisplay } = require('./src/lib/decimals');
       const result = wtonToDisplay(1000000000000000000000000000n);
       console.log(result);
       process.exit(result === '1.0' ? 0 : 1);
    "
    2. Assert: Exit code 0
  Expected Result: 27 decimals → 18 decimals 정확히 변환
  Evidence: Output captured
```

**Commit**: YES
- Message: `feat(contracts): add ABIs and decimal utilities`
- Files: `src/contracts/*.ts`, `src/lib/decimals.ts`
- Pre-commit: `npm run build`

---

### - [ ] 4. 지갑 연결 + 메인 레이아웃

**What to do**:
- wagmi provider 설정 (WagmiConfig, QueryClientProvider)
- 지갑 연결 모달 (ConnectKit 또는 RainbowKit)
- 메인 레이아웃 컴포넌트:
  - 헤더: 로고 + 지갑 상태 + 잔고 요약
  - 사이드바/네비게이션: 우주 정거장, 행성, 길드
  - 레트로 SF 배경 (별 패턴)
- 네트워크 체크 (Ethereum Mainnet)

**Must NOT do**:
- 자체 지갑 연결 UI 구현 (라이브러리 사용)
- 모바일 전용 레이아웃

**Recommended Agent Profile**:
- **Category**: `visual-engineering`
  - Reason: UI 레이아웃 + 스타일링 중심 작업
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 레트로 SF 테마 UI 구현

**Parallelization**:
- **Can Run In Parallel**: NO
- **Parallel Group**: Wave 2 (첫 번째)
- **Blocks**: Tasks 5, 6, 7, 8
- **Blocked By**: Tasks 1, 3

**References**:
- 외부 문서: https://www.rainbowkit.com/docs/introduction - RainbowKit 설정
- 외부 문서: https://nostalgic-css.github.io/NES.css/ - NES.css 컴포넌트
- 패턴 참조: NES.css containers, buttons, balloons 컴포넌트

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 지갑 연결 버튼 클릭
  Tool: Playwright
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099
    2. Wait for: [data-testid="connect-wallet-btn"] visible
    3. Click: [data-testid="connect-wallet-btn"]
    4. Wait for: 지갑 연결 모달 visible (timeout: 5s)
    5. Assert: 모달에 MetaMask, WalletConnect 옵션 존재
    6. Screenshot: .sisyphus/evidence/task-4-wallet-modal.png
  Expected Result: 지갑 연결 모달 표시
  Evidence: .sisyphus/evidence/task-4-wallet-modal.png

Scenario: 네트워크 불일치 경고
  Tool: Playwright
  Preconditions: 지갑이 Sepolia 등 다른 네트워크에 연결
  Steps:
    1. Navigate to: http://localhost:3099
    2. 지갑 연결 (mocked or real)
    3. Assert: [data-testid="network-warning"] visible
    4. Assert: 텍스트에 "Ethereum Mainnet" 포함
  Expected Result: 네트워크 전환 안내 표시
  Evidence: .sisyphus/evidence/task-4-network-warning.png

Scenario: 레트로 SF 스타일 확인
  Tool: Playwright
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099
    2. Screenshot full page
    3. Assert: Background에 별 패턴 또는 어두운 우주 테마
    4. Assert: 네온 컬러 사용 (cyan, magenta, green)
  Expected Result: 레트로 SF 분위기
  Evidence: .sisyphus/evidence/task-4-layout.png
```

**Commit**: YES
- Message: `feat(ui): add wallet connection and main layout`
- Files: `src/app/layout.tsx`, `src/components/Header.tsx`, `src/components/WalletButton.tsx`, `src/providers/*.tsx`
- Pre-commit: `npm run build`

---

### - [ ] 5. 행성(L2) 목록 컴포넌트

**What to do**:
- `/planets` 페이지 생성
- 행성 카드 컴포넌트:
  - 행성 이름 (L2 주소 축약 또는 알려진 이름 매핑)
  - TVL (스테이킹 총량)
  - 채굴자 수 (스테이커 수)
  - "파견하기" 버튼
- 행성 선택 상태 관리
- 로딩 스켈레톤 UI

**Must NOT do**:
- 행성 상세 페이지 (카드만)
- 커스텀 행성 일러스트

**Recommended Agent Profile**:
- **Category**: `visual-engineering`
  - Reason: 카드 UI + 리스트 레이아웃
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 행성 카드 디자인

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 2 (with Task 6)
- **Blocks**: Task 7
- **Blocked By**: Tasks 2, 4

**References**:
- Task 2: `usePlanets()` 훅 사용
- 외부 문서: https://nostalgic-css.github.io/NES.css/#containers - 카드 스타일

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 행성 목록 로드 및 표시
  Tool: Playwright
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099/planets
    2. Wait for: [data-testid="planet-card"] visible (timeout: 15s)
    3. Count: planet-card elements
    4. Assert: count > 0
    5. Assert: 첫 번째 카드에 TVL 숫자 표시
  Expected Result: 행성 카드 목록 표시
  Evidence: .sisyphus/evidence/task-5-planet-list.png

Scenario: 행성 카드 정보 정확성
  Tool: Playwright + Bash
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099/planets
    2. 첫 번째 행성 카드의 TVL 값 추출
    3. curl로 서브그래프 직접 조회
    4. Assert: UI TVL ≈ 서브그래프 TVL (오차 1% 이내)
  Expected Result: 데이터 정확성 확인
  Evidence: Comparison output captured
```

**Commit**: YES
- Message: `feat(planets): add L2 planet list with TVL display`
- Files: `src/app/planets/page.tsx`, `src/components/PlanetCard.tsx`
- Pre-commit: `npm run build`

---

### - [ ] 6. 잔고 표시 컴포넌트

**What to do**:
- 실시간 스테이킹 잔고 표시 컴포넌트
- "에너지" 또는 "크리스탈" 형태로 시각화
- 틱틱 카운터 애니메이션 (숫자 증가 효과)
- 5블록마다 자동 갱신 (useBlockNumber 활용)
- TON/WTON 잔고 통합 표시

**Must NOT do**:
- 실시간 WebSocket 연결
- 1초마다 갱신 (과도한 RPC 호출)

**Recommended Agent Profile**:
- **Category**: `visual-engineering`
  - Reason: 애니메이션 + 데이터 표시
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 카운터 애니메이션 구현

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 2 (with Task 5)
- **Blocks**: Tasks 7, 8
- **Blocked By**: Tasks 3, 4

**References**:
- Task 3: 컨트랙트 훅 사용
- 패턴 참조: `SeigManager.stakeOf()` 호출
- 외부 문서: https://wagmi.sh/react/hooks/useBlockNumber - 블록 감시

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 스테이킹 잔고 표시
  Tool: Playwright
  Preconditions: 지갑 연결됨, 스테이킹 잔고 있는 계정
  Steps:
    1. Navigate to: http://localhost:3099
    2. Connect wallet (mock)
    3. Wait for: [data-testid="staked-balance"] visible
    4. Assert: 잔고 숫자가 0보다 큼
    5. Assert: "에너지" 또는 자원 아이콘 표시
  Expected Result: 스테이킹 잔고 시각화
  Evidence: .sisyphus/evidence/task-6-balance.png

Scenario: 잔고와 컨트랙트 값 일치
  Tool: Bash
  Preconditions: 테스트 계정 주소 알려짐
  Steps:
    1. UI에서 잔고 값 추출
    2. cast call SeigManager "stakeOf(address,address)" layer2 user
    3. Compare values (WTON 27 decimals 고려)
    4. Assert: 차이 < 0.01%
  Expected Result: 데이터 정확성 확인
  Evidence: Comparison output captured
```

**Commit**: YES
- Message: `feat(balance): add real-time staking balance display`
- Files: `src/components/BalanceDisplay.tsx`, `src/hooks/useStakeBalance.ts`
- Pre-commit: `npm run build`

---

### - [ ] 7. 스테이킹(파견) 기능

**What to do**:
- 스테이킹 폼 컴포넌트:
  - 금액 입력
  - 행성(L2) 선택 (또는 이미 선택된 상태)
  - WTON approve + deposit 트랜잭션
- 트랜잭션 상태 표시 (pending, success, error)
- "채굴선 파견 중..." 애니메이션
- 성공 시 잔고 자동 갱신

**Must NOT do**:
- TON → WTON 자동 변환 (별도 기능)
- 다중 L2 동시 스테이킹

**Recommended Agent Profile**:
- **Category**: `unspecified-high`
  - Reason: 트랜잭션 처리 + UI + 에러 핸들링
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 트랜잭션 UI/UX

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 3 (with Tasks 8, 9)
- **Blocks**: Task 10
- **Blocked By**: Tasks 5, 6

**References**:
- Task 3: `DepositManager.deposit()` ABI
- 패턴 참조: approve → deposit 2단계 트랜잭션
- 외부 문서: https://wagmi.sh/react/hooks/useWriteContract - 트랜잭션 작성

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 스테이킹 폼 표시
  Tool: Playwright
  Preconditions: 지갑 연결됨, 행성 선택됨
  Steps:
    1. Navigate to: http://localhost:3099/planets
    2. Click: 첫 번째 행성의 [data-testid="deploy-btn"]
    3. Wait for: 스테이킹 모달/폼 visible
    4. Assert: 금액 입력 필드 존재
    5. Assert: "파견하기" 버튼 존재
  Expected Result: 스테이킹 UI 표시
  Evidence: .sisyphus/evidence/task-7-stake-form.png

Scenario: 잔고 부족 시 에러 표시
  Tool: Playwright
  Preconditions: WTON 잔고 < 입력 금액
  Steps:
    1. 스테이킹 폼 열기
    2. 잔고보다 큰 금액 입력
    3. Assert: 에러 메시지 표시 또는 버튼 비활성화
  Expected Result: 적절한 에러 핸들링
  Evidence: .sisyphus/evidence/task-7-insufficient.png

Scenario: 트랜잭션 pending 상태
  Tool: Playwright
  Preconditions: 정상적인 금액 입력
  Steps:
    1. "파견하기" 버튼 클릭
    2. Assert: 로딩/pending 상태 표시
    3. Assert: 버튼 비활성화
  Expected Result: 트랜잭션 진행 중 UI 피드백
  Evidence: .sisyphus/evidence/task-7-pending.png
```

**Commit**: YES
- Message: `feat(stake): add staking (deploy mining ship) functionality`
- Files: `src/components/StakeForm.tsx`, `src/hooks/useStake.ts`
- Pre-commit: `npm run build`

---

### - [ ] 8. 언스테이킹(귀환) 기능

**What to do**:
- 언스테이킹 요청 폼:
  - 금액 입력 (또는 전액)
  - requestWithdrawal 트랜잭션
- 귀환 타이머 표시:
  - withdrawableBlockNumber 조회
  - 남은 블록 × 12초 = 남은 시간
  - "우주선 귀환 중: 6일 23시간" 형식
- 대기 중인 출금 요청 목록
- processRequest (출금 완료) 기능

**Must NOT do**:
- 대기 시간 단축 기능
- 여러 요청 일괄 처리

**Recommended Agent Profile**:
- **Category**: `unspecified-high`
  - Reason: 복잡한 상태 관리 + 타이머 계산
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 타이머 UI

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 3 (with Tasks 7, 9)
- **Blocks**: Task 10
- **Blocked By**: Task 6

**References**:
- Task 3: `DepositManager.requestWithdrawal()`, `processRequest()` ABI
- 패턴 참조: globalWithdrawalDelay 블록 → 시간 변환
- 서브그래프: withdrawalRequest 쿼리

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 귀환 요청 제출
  Tool: Playwright
  Preconditions: 지갑 연결됨, 스테이킹 잔고 있음
  Steps:
    1. Navigate to: http://localhost:3099
    2. 귀환 요청 버튼/폼 열기
    3. 금액 입력
    4. "귀환 요청" 버튼 클릭
    5. Assert: 트랜잭션 진행 표시
  Expected Result: 귀환 요청 트랜잭션 시작
  Evidence: .sisyphus/evidence/task-8-request.png

Scenario: 귀환 타이머 정확성
  Tool: Playwright + Bash
  Preconditions: 대기 중인 출금 요청 존재
  Steps:
    1. UI에서 남은 시간 추출 (예: "6일 23시간")
    2. cast call로 withdrawableBlockNumber 조회
    3. 현재 블록 조회
    4. 계산: (withdrawableBlockNumber - currentBlock) × 12 / 3600
    5. Assert: UI 시간 ≈ 계산된 시간 (오차 1시간 이내)
  Expected Result: 타이머 정확성 확인
  Evidence: Calculation output captured

Scenario: 출금 완료 처리
  Tool: Playwright
  Preconditions: withdrawableBlockNumber < currentBlock인 요청 존재
  Steps:
    1. 대기 중인 요청 목록 표시
    2. "출금" 버튼 클릭
    3. Assert: processRequest 트랜잭션 시작
  Expected Result: 출금 처리 가능
  Evidence: .sisyphus/evidence/task-8-process.png
```

**Commit**: YES
- Message: `feat(unstake): add withdrawal request and timer display`
- Files: `src/components/UnstakeForm.tsx`, `src/components/WithdrawalTimer.tsx`, `src/hooks/useUnstake.ts`
- Pre-commit: `npm run build`

---

### - [ ] 9. 길드 리더보드

**What to do**:
- `/guild` 페이지 생성
- L2별 TVL 순위 테이블:
  - 순위
  - 길드명 (L2 주소 또는 알려진 이름)
  - 총 스테이킹 (TVL)
  - 멤버 수
- 내 길드 하이라이트 (내가 스테이킹한 L2)
- 정렬 옵션 (TVL, 멤버 수)

**Must NOT do**:
- 길드 가입/탈퇴 기능 (자동 결정)
- 길드 채팅
- 길드 관리 기능

**Recommended Agent Profile**:
- **Category**: `visual-engineering`
  - Reason: 테이블 UI + 정렬 + 하이라이트
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 리더보드 디자인

**Parallelization**:
- **Can Run In Parallel**: YES
- **Parallel Group**: Wave 3 (with Tasks 7, 8)
- **Blocks**: Task 10
- **Blocked By**: Task 2

**References**:
- Task 2: `useGuildLeaderboard()` 훅
- 서브그래프: candidates orderBy stakedAmount

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 리더보드 정렬 확인
  Tool: Playwright
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099/guild
    2. Wait for: [data-testid="leaderboard-table"] visible
    3. 첫 번째 행의 TVL 값 추출 (val1)
    4. 두 번째 행의 TVL 값 추출 (val2)
    5. Assert: val1 >= val2 (내림차순)
  Expected Result: TVL 기준 내림차순 정렬
  Evidence: .sisyphus/evidence/task-9-leaderboard.png

Scenario: 내 길드 하이라이트
  Tool: Playwright
  Preconditions: 지갑 연결됨, 특정 L2에 스테이킹됨
  Steps:
    1. Navigate to: http://localhost:3099/guild
    2. Assert: 내가 스테이킹한 L2 행에 하이라이트 스타일 적용
    3. Assert: "내 길드" 또는 유사한 표시
  Expected Result: 내 길드 시각적 구분
  Evidence: .sisyphus/evidence/task-9-my-guild.png
```

**Commit**: YES
- Message: `feat(guild): add guild leaderboard with TVL ranking`
- Files: `src/app/guild/page.tsx`, `src/components/LeaderboardTable.tsx`
- Pre-commit: `npm run build`

---

### - [ ] 10. UI 폴리시 + 최종 통합

**What to do**:
- 전체 UI 일관성 검토 및 수정
- 로딩 상태 스켈레톤 통일
- 에러 상태 UI 통일
- 반응형 미세 조정 (데스크탑 중심)
- 메인 대시보드 완성:
  - 요약 통계 (총 스테이킹, 총 보상 등)
  - 최근 활동 표시
- 404 페이지
- favicon 및 메타 태그

**Must NOT do**:
- 새로운 기능 추가
- 모바일 전용 레이아웃
- 애니메이션 과잉 추가

**Recommended Agent Profile**:
- **Category**: `visual-engineering`
  - Reason: UI 폴리시 + 통합
- **Skills**: [`frontend-ui-ux`]
  - `frontend-ui-ux`: 최종 디자인 검토

**Parallelization**:
- **Can Run In Parallel**: NO
- **Parallel Group**: Wave 4 (단독)
- **Blocks**: None (최종)
- **Blocked By**: Tasks 7, 8, 9

**References**:
- 모든 이전 Task의 컴포넌트
- 외부 문서: https://nextjs.org/docs/app/api-reference/file-conventions/metadata - 메타 태그

**Acceptance Criteria**:

**Agent-Executed QA Scenarios:**

```
Scenario: 전체 플로우 통합 테스트
  Tool: Playwright
  Preconditions: 개발 서버 실행
  Steps:
    1. Navigate to: http://localhost:3099
    2. 지갑 연결
    3. Navigate to: /planets
    4. 행성 카드 확인
    5. Navigate to: /guild
    6. 리더보드 확인
    7. Navigate to: / (메인)
    8. 잔고 표시 확인
    9. Screenshot each page
  Expected Result: 모든 페이지 정상 동작
  Evidence: .sisyphus/evidence/task-10-full-flow/

Scenario: 에러 상태 일관성
  Tool: Playwright
  Preconditions: 네트워크 끊김 시뮬레이션
  Steps:
    1. 네트워크 오프라인 설정
    2. Navigate to: /planets
    3. Assert: 에러 메시지 스타일 일관성
    4. Screenshot
  Expected Result: 통일된 에러 UI
  Evidence: .sisyphus/evidence/task-10-error.png

Scenario: 메타 태그 확인
  Tool: Bash (curl)
  Preconditions: 개발 서버 실행
  Steps:
    1. curl -s http://localhost:3099 | grep -E "<title>|og:title|og:description"
    2. Assert: title 포함 "TON Space Station"
    3. Assert: og:description 존재
  Expected Result: SEO 메타 태그 설정됨
  Evidence: HTML output captured
```

**Commit**: YES
- Message: `feat(ui): polish UI and complete integration`
- Files: `src/**/*.tsx`, `src/app/layout.tsx`, `public/favicon.ico`
- Pre-commit: `npm run build`

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `feat(init): setup Next.js project with wagmi and NES.css` | ton-space-station/* | npm run build |
| 2 | `feat(data): add subgraph hooks for planets and user stakes` | src/hooks/*, src/lib/*, src/types/* | npm run build |
| 3 | `feat(contracts): add ABIs and decimal utilities` | src/contracts/*, src/lib/decimals.ts | npm run build |
| 4 | `feat(ui): add wallet connection and main layout` | src/app/layout.tsx, src/components/*, src/providers/* | npm run build |
| 5 | `feat(planets): add L2 planet list with TVL display` | src/app/planets/*, src/components/PlanetCard.tsx | npm run build |
| 6 | `feat(balance): add real-time staking balance display` | src/components/BalanceDisplay.tsx, src/hooks/useStakeBalance.ts | npm run build |
| 7 | `feat(stake): add staking (deploy mining ship) functionality` | src/components/StakeForm.tsx, src/hooks/useStake.ts | npm run build |
| 8 | `feat(unstake): add withdrawal request and timer display` | src/components/Unstake*.tsx, src/hooks/useUnstake.ts | npm run build |
| 9 | `feat(guild): add guild leaderboard with TVL ranking` | src/app/guild/*, src/components/LeaderboardTable.tsx | npm run build |
| 10 | `feat(ui): polish UI and complete integration` | src/**/*.tsx | npm run build |

---

## Success Criteria

### Verification Commands
```bash
# 빌드 성공
cd ton-space-station && npm run build
# Expected: Exit code 0

# 린트 통과
npm run lint
# Expected: Exit code 0

# 개발 서버 시작
PORT=3099 npm run dev &
sleep 10
curl -s http://localhost:3099
# Expected: HTTP 200
```

### Final Checklist
- [ ] 지갑 연결 동작
- [ ] 행성 목록 표시 (서브그래프 연동)
- [ ] 실시간 잔고 표시 (RPC 연동)
- [ ] 스테이킹 트랜잭션 실행 가능
- [ ] 언스테이킹 요청 + 타이머 표시
- [ ] 길드 리더보드 정렬
- [ ] 레트로 SF UI 스타일 적용
- [ ] 빌드 성공
- [ ] 린트 통과
