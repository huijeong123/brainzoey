# 결제 시스템 구현 가이드

## 역할 분담

### 👤 사용자 (You)

#### 1. 토스페이먼츠 대시보드 설정

**테스트 환경:**
1. [토스페이먼츠 개발자센터](https://developers.tosspayments.com/) 접속
2. 회원가입 / 로그인
3. **테스트 API 키 발급**
   - 클라이언트 키: `test_ck_xxx`
   - 시크릿 키: `test_sk_xxx`
4. 웹훅 URL 등록 (나중에):
   - `https://your-domain.com/api/tarot/payment/webhook/toss`

**체크리스트:**
- [ ] 토스페이먼츠 계정 생성
- [ ] 테스트 API 키 확인
- [ ] `.env.local`에 키 추가 (아래 형식)

```env
# .env.local
TOSS_CLIENT_KEY=test_ck_xxx
TOSS_SECRET_KEY=test_sk_xxx
```

#### 2. 실서비스 전환 시 (나중에)

- [ ] 사업자등록증 제출
- [ ] 정산 계좌 등록
- [ ] 실결제 API 키로 교체
- [ ] 웹훅 URL 실서버로 변경

---

### 🤖 AI (Claude)

#### Phase 1: 토스페이먼츠 연동

1. **Provider 구현**
   - [ ] `TossPaymentProvider` 클래스
   - [ ] 결제 생성 (`createPayment`)
   - [ ] 결제 확인 (`confirmPayment`)
   - [ ] 환불 (`refund`)

2. **API 엔드포인트**
   - [ ] `POST /api/tarot/payment/create` - 결제 생성
   - [ ] `POST /api/tarot/payment/confirm` - 결제 확인 (콜백)
   - [ ] `POST /api/tarot/payment/webhook/toss` - 웹훅 수신

3. **UI 컴포넌트**
   - [ ] Luna 충전 모달 (`LunaChargeModal`)
   - [ ] 패키지 선택 UI
   - [ ] 결제 진행 상태

4. **서비스 로직**
   - [ ] `PaymentService` 구현
   - [ ] Firestore 저장 로직
   - [ ] Luna 지급 연동

---

## QA 체크리스트

### 테스트 결제 흐름

```
1. Luna 충전 버튼 클릭
2. 패키지 선택 (luna-10 등)
3. 토스페이먼츠 결제창 열림
4. 테스트 카드로 결제
5. 결제 완료 → Luna 지급 확인
6. 거래 내역에 표시 확인
```

### 테스트 카드 정보

| 항목 | 값 |
|------|-----|
| 카드번호 | 4330-0000-0000-0000 |
| 유효기간 | 아무 미래 날짜 |
| CVC | 000 |
| 비밀번호 | 00 |

### 테스트 시나리오

- [ ] **정상 결제**: 테스트 카드로 완료
- [ ] **결제 취소**: 결제창에서 취소 버튼
- [ ] **결제 실패**: 잔액 부족 시뮬레이션
- [ ] **중복 방지**: 같은 orderId로 재시도
- [ ] **Luna 지급**: 결제 후 잔액 증가 확인
- [ ] **거래 내역**: `/tarot/my/luna`에 표시

### 환불 테스트 (관리자)

- [ ] 전액 환불
- [ ] 부분 환불
- [ ] Luna 회수 확인

---

## 환경변수 체크리스트

### 로컬 개발 (.env.local)

```env
# 토스페이먼츠 테스트
TOSS_CLIENT_KEY=test_ck_xxx
TOSS_SECRET_KEY=test_sk_xxx

# 이후 추가 (Phase 2)
# POLAR_ACCESS_TOKEN=xxx

# 이후 추가 (Phase 3)
# TOSS_APP_MTLS_CERT=/path/to/cert.pem
# TOSS_APP_MTLS_KEY=/path/to/key.pem
```

### Vercel 배포 시

```
Settings > Environment Variables

TOSS_CLIENT_KEY=live_ck_xxx  (실서비스)
TOSS_SECRET_KEY=live_sk_xxx  (실서비스)
```

---

## 구현 순서

```
Step 1: 환경 설정
├── 토스페이먼츠 가입 (👤)
├── API 키 발급 (👤)
└── .env.local 설정 (👤)

Step 2: 백엔드 구현 (🤖)
├── TossPaymentProvider
├── PaymentService
└── API 엔드포인트

Step 3: 프론트엔드 구현 (🤖)
├── LunaChargeModal
├── 결제 버튼 연결
└── 결제 상태 처리

Step 4: 통합 테스트
├── 테스트 결제 (👤)
├── Luna 지급 확인 (👤)
└── 거래 내역 확인 (👤)

Step 5: 실서비스 전환
├── 사업자 등록 (👤)
├── 실결제 키 발급 (👤)
└── 배포 (🤖 + 👤)
```

---

## 예상 소요 시간

| 단계 | 예상 시간 | 담당 |
|------|----------|------|
| 토스 가입/키발급 | 10분 | 👤 |
| Provider 구현 | - | 🤖 |
| API 구현 | - | 🤖 |
| UI 구현 | - | 🤖 |
| QA 테스트 | 30분 | 👤 |
| 실서비스 전환 | 1-3일 (심사) | 👤 |

---

## 결정 사항 (확정)

### 1. 충전 버튼 위치
- ✅ **A**: `/tarot/my` 페이지에 "Luna 충전" 버튼
- ✅ **C**: Luna 부족 시 자동 모달 표시

### 2. 결제 완료 후 리다이렉트
- ✅ **원래 페이지로 복귀**
- 범용 리다이렉트 유틸 구현 (`useReturnUrl` 훅)

### 3. 실패 시 처리
- ✅ **토스트 메시지** (sonner 사용)
- 의도적으로 닫아야 사라짐 (`duration: Infinity`)

---

## 추가 구현 사항

### Sonner (토스트)

```bash
pnpm add sonner
```

```tsx
// 실패 - 닫아야 사라짐
toast.error('결제에 실패했습니다', {
  duration: Infinity,
  closeButton: true,
})

// 성공 - 자동 사라짐
toast.success('Luna가 충전되었습니다!')
```

### 리다이렉트 유틸

```typescript
// useReturnUrl 훅
// 결제 전 현재 URL 저장 → 결제 후 복귀
const { saveReturnUrl, getReturnUrl, clearReturnUrl } = useReturnUrl()
```

---

## 실서비스 전환

별도 체크리스트 참조:
→ `checklists/production-launch.md`
