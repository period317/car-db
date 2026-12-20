# 사이트 가이드 — 브랜드별 주소, 이벤트 목록 위치, 읽는 방법, 확인 현황

기준일 2026-11-06. 주소는 이 날 실제로 열어 본 것이다. 사이트가 바뀌면 이 표부터 고친다.
"이벤트 목록 확인"이 ✅ 이면 그 목록의 진행 중 이벤트를 모두 DB와 대조했다는 뜻이다.

## 우선 브랜드 (판매량 순으로 처리. 10월 집계는 못 찾아 4월 국산차 집계와 수입차 일반 순위를 참고)
| 브랜드 | 구매혜택 페이지 | 이벤트 목록 | 확인 | 읽는 방법 / 메모 |
|---|---|---|---|---|
| 기아 | /kr/buy/special-offers | https://www.kia.com/kr/event/list | ✅ 9건 | 목록 항목은 링크가 없고 클릭하면 `/kr/event/detail?eventId=N`. 상세 본문은 **이미지**(innerText에는 제목·기간만) → 스크롤 스크린샷으로 읽음. 상세는 스토어 방문(571), 전용카드(575), 서울시 PV5 WAV(525), RE100 EV +2%(544), 더드림 아이나비 용품 할인(399) 5건을 읽음. 「The new Carnival」 보증연장·인증중고차 항목은 **외부 링크(↗)**라 클릭해도 목록에 머문다(미수집). 비즈 무료 체험(544 근처)은 마케팅 문구뿐이라 목록 수준, 세일 페스타는 모델별 구매혜택의 우산 이벤트 |
| 현대 | /kr/ko/e/vehicles/monthly-benefit | https://www.hyundai.com/kr/ko/event | ✅ 34건 | 진행중 34건이 **3페이지**(12/12/10). 페이지 번호 버튼을 JS로 클릭해 읽음. 상세 URL은 `/kr/ko/event/event-<slug>`(목록 항목의 가장 가까운 `a` 태그 href, 쿼리 제거). **상세 본문은 텍스트**라 innerText로 읽힘(첫 기간 `YYYY-MM-DD ~` 앞뒤를 자르면 편함). 할인·시승 관련 18건은 상세까지 수집(K-세일 페스타, 아반떼 퍼스트 무브, 트레이드인, 싼타페·팰리세이드 무이자, N-FINANCE 할부·렌트/리스, EV 부담 DOWN, EV 렌트/리스, 전용카드, 트럭/버스, 직트럭 트레이드인, 쓱데이, 어드밴티지, 운전결심, N Moment, 아반떼 입고 기념, 시승 이벤트 2건). 나머지 10여 건(제휴·런칭·앱 이벤트 등: 파킹프렌즈, 부산엑스더스카이, TUCSON 웹사이트, 마이홈차저, 셀렉션 친구초대·앱리뷰, 현대차증권, 캐롯, 블루링크 현대해상, 현대백화점, KB손해보험, 다이치)은 목록만 |
| 제네시스 | /kr/ko/shopping/monthly-offer.html | https://www.genesis.com/kr/ko/support/genesis-events.html | ✅ 7건 전부 상세 | 텍스트. 목록 항목 링크는 `detail.html?…` 형태(쿼리에 id, 도구가 출력 차단)라 **항목을 클릭해야** `/support/genesis-events/detail/<4자리 id>.html`(예: 0580 트레이드인, 0615 E-pit, 0618 타이어, 0620 현대카드, 0614 대한항공, 0590 해비치)로 이동한다 |
| 르노코리아 | /ko/buy/tm_purchasing.jsp | https://www.renault.co.kr/ko/inside/salesfesta_list.jsp | ✅ 4건 | 카드 목록(세일 페스타 금융·구매·시승, 티켓 이벤트). 카드를 클릭하면 `/ko/inside/event_view.jsp?t_seq=N`, 본문은 **이미지**. 모델 이벤트는 `/ko/model/<model>_event.jsp`(텍스트). 구매혜택은 '열기' 아코디언 |
| KGM | /od/promotion/monthly-benefits | **https://www.kg-mobility.com/br/news/event** (2026-11-22 발견, 진행·종료 섞임) + 홈 배너 → `/br/news/event/<id>`, `/cm/pre-order/<id>` | ✅ 3건 | 목록 항목 클릭은 `window.open` 팝업이라 `window.open=(u)=>{location.href=String(u)}` 로 바꾼 뒤 클릭. 상세는 텍스트(기간이 목록에만 있는 경우 있음). 가을 드라이브 페스타(시승), K-세일페스타(11/15 종료), 택시 구매 프로모션(11/5~12/4) 수집 |
| 쉐보레 | /purchase/offers-faq.gm (텍스트), /events/… (이미지) | **https://www.chevrolet.co.kr/events** (진행중 탭, 2026-11-22 발견), 지난 이벤트 /past-events, 홈 배너 | ✅ | 목록 항목은 `/campaign/<이름>.gm` 으로 이동(본문 이미지 → 스크롤 스크린샷, 약관은 innerText). 11/22 메리 트랙스마스 페스티벌 시승 이벤트(11/19~12/31) 수집. 홈 차종 카드의 유류비지원할부 금리(11/22: 3.3%/3.5%)가 주중에도 바뀜. `/offers` 는 404 |
| 벤츠 | /passengercars/buy/new-car/promotion.html | /passengercars/campaigns/*.html (캠페인 페이지) | △ | 뉴스·이벤트 페이지(`/brand/news-events.html`)는 2025년까지만 올라와 있음 → **캠페인 페이지로 확인**: `cla-pre-order-campaign.html`(CLA 전시 팝업 10/23~11/17, 사전예약), `mercedes-benz-circle.html`(멤버십 가입 경품). 금액 비공개, 쿠키 배너 처리 필요. 신한카드·AMG 구매상담·개별소비세 이벤트도 수집 |
| BMW | /ko/finance/special-offer/financial-promotion.html | 목록 주소 못 찾음. 검색으로 개별 페이지 확인 | ✅ (11/15 재확인) | 금융 프로모션(모델 7페이지), 시승 `/ko/fastlane/tda-experience.html`. **BEV 멤버십**(`/ko/discover/bmw-bev-membership.html`, 상시 7일 시승, 시승 라인업 i5/i4 그란쿠페/iX/iX2 4종 확인) 수집. 네이버 특별 프로모션(bmwexperience.bmw.co.kr)은 "운영기간이 아닙니다", M FEST는 4월 종료. 서비스 프로모션은 공식 페이지에서 확인하지 못해 미수집. **홈 메뉴 '구매하기'**에 BMW 트레이드인/재구매(`/ko/used-car/tradein.html`, 금액 없이 영업사원 상담 안내), 리스·할부, 금융 프로모션. 금융 프로모션 모델별 7페이지 중 **X3를 제외한 6개는 11/15에 2026-11-01~11-30으로 갱신 확인**(숫자는 10월과 동일). X3만 여전히 2026-10-01~10-31로 멈춰 있어 bmw.co.kr 경로로는 제외하되, **BMW파이낸셜서비스(bmwfs.co.kr/kr/promotion/list)에 X3가 별도로 11월 프로모션(idx=2007, 여신금융협회 11/11 신규 승인)으로 올라와 있어 그 경로로 포함**. bmwfs.co.kr 목록 2페이지(MINI·Next Drive·재구매·Motorrad)는 11/15에 정상 접근됨(예전 서버오류 idx=2337은 해소된 듯) |
| 테슬라 | /ko_kr/modely/design 등 | https://www.tesla.com/events/tesla-special-test-drive-event 등 | △ | 가격은 스크린샷. 시승 `/ko_kr/drive`, 트레이드인 `/ko_kr/tradein`. 시승 이벤트 페이지는 "No upcoming events nearby". `/ko_kr/campaign/zero-drive`(다짐 공유 추첨, 11/21~25, 연도 미표기)는 미수집 |
| 렉서스 | /purchase-benefit/ (탭: 이달의 구매혜택·하이브리드 혜택·밸류플러스·어메이징 스위치) | 별도 목록 없음. 시승회는 월별 페이지 `/2026-oct-test-drive/`(예전엔 `/contents/2025-oct-test-drive/`) | △ (11/8 재확인) | 글자 단위로 쪼개져 있어 공백 결합 필요(리스트형 페이지는 `get_page_text`가 마지막 카드만 줄 수 있어 `javascript_tool` innerText를 쓴다). **`/event/` 등 아무 주소나 200을 돌려주므로(SPA) 상태코드로 존재 여부를 판단하지 말 것**(없는 페이지는 본문에 "요청하신 페이지를 찾을 수 없습니다"). 2026 가을 시승회는 응모 10/6~10/31로 종료(시승 ~11/3, 발표 11/10)해 만료 행으로 기록. 11월 시승회 `/2026-nov-test-drive/` 는 11/8 재확인해도 여전히 없음(SPA 404). 매달 `/YYYY-<mon>-test-drive/` 패턴을 확인할 것. 이달의 구매혜택(NX·UX·RX·LS 7모델)은 11/5와 동일. 어메이징 스위치(ES BEV 잔존가치 보장 할부) 페이지의 "월 납입금 예시"는 그 달 금융조건으로 매번 갱신되므로(11월: 금리 5.80%, 월 425,000원) 매달 다시 읽는다 |
| 아우디 | 모델 페이지(월 납입금 롤링 숫자) | `/ko/event/`, `/ko/event/taste-drive/` 는 지금 404 | △ (11/15 재확인) | 상시 `Audi to you 찾아가는 시승 서비스`(`/ko/aboutaudi/Auditoyou/`) 수집. 검색 기준 최근 시승 이벤트는 2025-11, 여름 투어(7/6~8/31)는 종료. 현재 진행 이벤트 목록은 못 찾음. 홈 링크 추출 시 도구가 쿼리스트링 출력을 막음(LESSONS 참고). **밸류⁺ 금융프로그램 수치는 주 단위로 바뀐다**: 11/15 재확인 시 A6 Sedan 트림(45 TFSI quattro/40 TFSI Advanced → 40 TDI S-line)과 리스·할부 수치, Q5 리스 월 납입금(40만원대→60만원대)이 11/6 대비 변경됨. Q3·A6 e-tron·A5는 변동 없음. 매주 모델 페이지를 다시 읽는다 |
| 볼보 | volvocar.co.kr 의 family_repurchase, ex90-test-drive-campaign-nov | – | △ | volvocars.com/kr 아님. 재구매·시승 캠페인 수집 |
| 미니 | /ko_KR/home/offers/… | 못 찾음 | ❌ | 이달의 프로모션 페이지가 읽기 어려움. 상시 `MINI BEV MEMBERSHIP`(`/ko_KR/home/BEV_Membership.html`, 7일 시승) 수집. **홈 메뉴 '구매'에서 찾은 주소**: 이 달의 프로모션 `/ko_KR/home/offers/special-offers/this-month-special-offer.html`(JCW PACK 등 마케팅 이미지 위주, 금액 없음), 금융 프로모션 `/ko_KR/home/offers/special-offers/this-month-sf-special-offer.html`(본문이 이미지라 스크롤 스크린샷으로 읽음: 26년식 내연기관 월 리스료 최대 3개월 지원, 전기차 풀케어 1년). `/ko_KR/home/offers.html` 은 오류 페이지. 검색에 나온 특별 혜택 페이지들은 2024년식·날짜 불명이라 미수집. 2026-11 진행 중인 시승 이벤트는 없음 |
| 토요타 | /benefit/monthly/ | /seasonal-event/, /test-drive/event/ | ✅ 시승 이벤트 | 텍스트 |
| 폭스바겐 | 모델 페이지 | /app/local/testdrive/event | ✅ | Golf R Roadshow 특별 전시 **10/24~11/26**(이전에 '2월 시작'으로 적었던 것은 오류), 9개 전시장 네이버 예약. 혜택 내용은 페이지에 없음 |
| BYD | /purchase/… | https://www.bydauto.kr/brand/events | ✅ 2건 | 목록의 기간(10/25~)은 **게시 기간**이고 제목 괄호의 `(11.6-11.22)`가 **행사 기간**. 행사 기간을 쓴다. 쿠키 배너 거부 |
| 포르쉐 | `dealer.porsche.com/kr/seongsu/ko-KR/Porsche-Financial-Service`(911·타이칸 금융 프로모션, 조건은 센터 문의) | 딜러사 사이트 `dealer.porsche.com/kr/<딜러>/ko-KR/News-and-Events` | △ | /sitemap.xml 에 이벤트 주소 없음. 이벤트는 딜러사별이라 딜러 전부는 못 봄. **`/korea/ko/taycanpromotion/` 은 2024년 2~6월 기간의 오래된 페이지라 넣지 않음.** Porsche Vibe Seoul(10월)은 종료. 금액 비공개 성격 |

## 그 외
- 캐딜락 `/campaign/…`, 랜드로버 `landroverkorea.co.kr/offers/`(월 납입금 롤링 숫자는 마지막 합산값만), 지프 `jeep.co.kr`, 폴스타 `polestar.com/kr/offers/…`, BYD `/brand/events`, 푸조(프로모션 404, 네이버 스토어 확인 필요), 포드·링컨(`flak.co.kr`, 현재 프로모션 없음) 등은 `data/offers/*.json` 의 `meta` 에 주소와 방법이 있다.
- 시승 신청 주소와 정책은 `data/testdrive/index.json`.

## 이벤트 목록을 찾는 요령 (홈페이지 링크가 안 나오는 사이트)
1. 홈페이지 `a` 태그에서 이벤트·프로모션·혜택·시승 단어를 찾는다(기아·현대·KGM·르노는 이걸로 충분).
2. 안 나오면 메뉴가 JS로 열리는 것이다. 스크린샷으로 메뉴를 눌러 들어간다(**주소 추측으로 `fetch`하면 SPA는 전부 200이라 속는다**).
3. `/sitemap.xml` 에 이벤트 주소가 있는지 본다(포르쉐는 없었다).
4. **웹 검색을 도메인 한정으로** 한다(예: `allowed_domains: bmw.co.kr`, 질의 "이벤트 진행중 시승"). 개별 이벤트 페이지 주소가 나오면 그 페이지를 직접 열어 확인한다(BMW BEV 멤버십, 쉐보레 지난 이벤트가 이렇게 나왔다). 검색 요약문의 날짜·금액은 근거로 쓰지 말고 반드시 페이지를 열어 읽는다.
5. 홈페이지 본문 텍스트에도 배너 형태로 진행 중 이벤트가 있는 경우가 있다(쉐보레 홈).
6. 그래도 못 찾으면 "확인 못 함"으로 `status` 에 남기고 넘어간다. "이벤트 없음"이라고 쓰지 않는다.

## 캡티브 금융사 · 유형별 표 (2026-11-10 추가)
- 표는 3종으로 분리: `data/unified/benefits_purchase.csv`(구매: 할인·증정·이벤트), `benefits_finance.csv`(금융: 금융사·상품·금리·기간·선수율·월 납입금 예시·차량가), `benefits_testdrive.csv`(시승). 마스터 `benefits.csv` 는 그대로. 한 행이 여러 유형이면 여러 표에 같은 id로 중복. AI 파일(`car_db_for_ai.md`)에는 표 A/B/C 로 실림.
- 금융 행은 offers JSON 의 `events_extra` 에 `category: "finance"` + `finance_company/finance_product/finance_rate/finance_term/finance_down/finance_monthly/vehicle_price_krw` 로 넣는다. 증거는 여러 브랜드가 공유하는 금융사 페이지라 `data/evidence/_finance/` 에 저장(같은 URL로 매칭).
- 수집 완료(11월): 현대캐피탈(현대·기아·제네시스 38행), BMW파이낸셜(BMW 7행; MINI 공용이나 별도 프로모션 미확인), 폭스바겐파이낸셜(골프 TDI·투아렉 11/2~11/30, 조건은 텍스트 없음 → 금리는 상품 범위만).
- 미수집/한계: 아우디파이낸셜(재구매 이벤트만, 11월 구매 혜택 아님), 벤츠 파이낸셜(홈에 프로모션 목록 없음, '혜택/서비스' 메뉴 미확인), 토요타·볼보·우리금융캐피탈·모빌라이즈·JLR 미확인. BMW FS 목록 2페이지(X3 등)는 페이지 이동 불가/서버 오류(idx=2337)로 못 읽음. `data/watch_pages.json` 의 `*_finance` 항목을 주간 점검 대상에 포함.

- (2026-11-10 후속) 모빌라이즈 FS(mobilize-fs.co.kr) 재구매 이벤트 1행 추가. 토요타·렉서스·벤츠·포르쉐·하나캐피탈은 11월 구매 혜택 텍스트 없음. 상세는 docs/CAPTIVE_FINANCE.md.

- (2026-11-10 보강) 주요 브랜드 기준 docs/BRAND_TIERS.md. 테슬라 2행, BMW FS 2페이지(MINI 구매 혜택·Next Drive·재구매) 추가. 상세 docs/CAPTIVE_FINANCE.md.


## 2026-11-22 주간 갱신 메모
- 현대캐피탈 신차할부(CPNCPP0101.hc)는 현대/기아 탭 구조라 **기아 탭이 숨김** — `innerText` 로는 안 보이고 `document.body.textContent` 로 읽힌다(기아 11월 특별 프로모션·차종별 월 납입금 21종). 이벤트 목록은 CPMSEV0401.hc, 상세는 이벤트와 관계없이 모두 CPMSEV0402.hc 주소.
- BMW FS 목록은 같은 모델이라도 새 idx 로 따로 올라온다(11/16 'THE NEW BMW 7' idx=2365, 기존 7시리즈 idx=1789 와 공존).
- VW FS 상세(/ep/evtProIngView?vo.evtPmtSeq=N)는 제목·기간만 텍스트이고 조건은 1080x1350 이미지 → 스크린샷.
- 랜드로버 RANGE ROVER 오퍼 주소(landroverkorea.co.kr/offers/the-new-range-rover/)는 rangerover.com/ko-kr/offers/... 로 이동한다(같은 JLR 공식).
- 볼보 일반 시승 신청 페이지(/buy/purchase/test-drive/)에 '시승 완료자 리워드'(커피 쿠폰)가 상시 표기.
- 메르세데스 구매혜택 페이지의 AMG 이벤트 상세·모델 카드는 캐러셀이라 innerText 에 없고 textContent 에 있다.

## 2026-12-05 월 전환 메모
- **르노코리아 사이트 개편**: 이벤트 목록 https://kor.renault.co.kr/discover-renault/event/list.jsp (winter-list.jsp 로 이동), https://kor.renault.co.kr/discover-renault/event/event-list.jsp. 상세 `event.jsp?t_seq=N` 은 이미지. 혜택은 https://www.renault.co.kr/purchase-benefits.html → 모델별 `kor.renault.co.kr/hybrid-cars/<grand-koleos|filante|arkana>/services-and-finance.jsp`.
- **폭스바겐 시승 이벤트** 주소가 `/app/local/testdrive/vw_event` 로 바뀜(옛 `/event` 는 홈으로 이동).
- **토요타 시즌 이벤트**: 12월은 `/seasonal-event/2026-dec-testdrive/`. 시승 이벤트 목록 카드는 href 가 없어 카드 이미지를 클릭해 상세로.
- **폴스타**: 모델별 하위 페이지에 숫자 — `polestar-3-2027-total-offer/`, `polestar-3-2027-owner-benefit/`.
- **포르쉐 FS**: 모델별 `porsche-fs.co.kr/promotion/<macan|cayenne-electric|panamera|taycan|911|cayenne>`(기간 미표기).
- **KGM**: 렉스턴 PHEV 사전등록 `kg-mobility.com/pr/pre-launch/rexton-phev`.
- **볼보**: 12월 캠페인 페이지(`-dec`)는 404, 홈은 여전히 `ex90-test-drive-campaign-nov`(신청 ~12/11).
- **접근 차단(2026-12-05)**: 쉐보레·캐딜락·지프·테슬라는 헤드리스 403, 내장 브라우저도 권한 분류기 거부로 읽지 못함 → 11월 파일 유지, 11월 기간 행은 12월 표에서 자동 제외. 다음 실행에서 다시 확인.
- **2026-12-06 재확인**: 쉐보레·캐딜락·지프·테슬라는 헤드리스는 여전히 403이지만 **내장 브라우저로는 열렸다**(12월분 수집). 아우디도 헤드리스 403, 내장 브라우저 정상. 현대캐피탈은 헤드리스 시간 초과, 내장 브라우저로 읽음(신차할부 카드는 페이지 이동 후 DOM textContent, fetch+DOMParser 로는 비어 있음).
- **쉐보레 이벤트 상세 이미지**: `/events/trax-trailblazer-promotion` 의 `event-pc.png`(12월판 1480x3079)를 이미지 주소로 직접 열고 클릭해 원래 크기로 키운 뒤 스크롤 스크린샷으로 읽으면 작은 유의사항까지 읽힌다. 혜택 표기가 페이지마다 다를 수 있음(12월: 5.4% 할부 기간이 차종별 구매혜택 '최대 36개월', 홈 '최대 60개월').
- **캐딜락 혜택**: `/purchase/current-offers.gm`(텍스트, '광고기간' 표기). 시승 신청 페이지는 폼뿐(이벤트 없음).
- **포르쉐 FS**: 헤드리스로 6개 모델을 연속으로 열면 3개쯤 연결 거부/시간 초과. 실패분은 내장 브라우저로 한 번만 연다.
- **푸조(2026-12-06 발견)**: 이 달의 프로모션이 `base.epeugeot.co.kr/Sales/promotion` 으로 옮겨 있었다(홈 'TEST DRIVE & BUY'). 카드마다 트림 select 를 바꿔 가며 innerText 를 읽는다. DOM 에 숨겨진 옛 카드(e-208, 2008, 508 등)가 남아 있으니 화면에 보이는 카드만 옮긴다. 5008 카드는 '9월 출고 혜택' 표기가 남아 있어 제외.
- **소규모 브랜드 점검**: others/ford_lincoln/jaguar/peugeot/tesla 가격 파일은 30일이 지나면 품질 점검 ERROR(stale-30d)가 되므로 **월 1회 이상** 홈을 다시 확인해 captured 를 갱신한다(12/6 headless 일괄 확인: 벤틀리·테슬라 403, 페라리 202 봇 화면, 시트로엥 도메인 없음).

## 2026-12-15 주간 점검 메모
- **BYD**: 이벤트 목록에 금융 프로모션도 올라온다 — `/brand/events-view/211` 'BYD DOLPHIN 무이자 프로그램'(12/01~12/31, 하나캐피탈). 상세 본문은 이미지(1500x7662) → 스크롤 스크린샷. 하단 상담 신청 폼은 건드리지 않는다.
- **제네시스**: 이벤트 상세 `/support/genesis-events/detail/0625.html` '12월 제네시스 G80 리미티드 오퍼'(텍스트). 목록 항목 클릭으로 진입.
- **KGM**: 헤드리스 지문이 같아도 모델 탭(9개)을 매주 클릭해 스페셜 혜택을 본다(12/15 액티언 트리플 오일 패스 삭제를 이렇게 찾음).
- **벤츠**: '이달의 구매 혜택' 블록 구성이 월 중간에 바뀐다(추천 차종 캐러셀 삭제, 빠른 출고 기프트 추가). innerText + textContent 둘 다 본다.
- **쉐보레 이벤트 이미지**: `<picture>` 폭별 소스(1200px 이상 event-pc.png, 그 아래 event-mobile.png). `currentSrc` 확인.
- **BMW파이낸셜**: 목록 3페이지 중 3페이지째는 재구매 프로모션, Motorrad(2페이지)는 범위 밖.
- **렉서스**: `/2026-dec-test-drive/` 는 12/15에도 SPA 404(시승회 없음).
- **MINI**: 프로모션 iframe 캠페인 id 가 12/5와 같으면 이미지 내용도 같다고 보고 넘어갔다(금융 0cb79e1d…, 이 달의 프로모션 b41783cf…).

## 2026-12-20 주간 점검 메모
- **전 브랜드 확인**: 감시 페이지 73개 헤드리스 일괄 읽기(`weekly_raw/2026-12-20`) + 403·시간 초과분(아우디 6, 쉐보레 4, 캐딜락 2, 지프, 테슬라, 포르쉐 마칸·타이칸, 현대캐피탈 3)은 내장 브라우저로 1회씩 확인. 바뀐 곳: 현대(더 뉴 싼타페 2모델 추가, Early Pass 조기 종료), 제네시스(G80 하이브리드 계약 이벤트, 2028 G80 스페셜 오퍼 제외 문구), 르노(윈터페스타 시승 이벤트 2건), 폴스타(12월 홀리데이 구매 혜택), BMW BEV 멤버십(시승 라인업에 iX3·iX1 추가, 혜택 문구 동일).
- **르노 이벤트 상세 본문은 iframe**: `event.jsp?t_seq=N` 안의 `/event/content/index.jsp?cid=OP2612xx` 를 직접 열면 이미지(2000px pc / 1080px mobile)만 있다. alt 에는 제목·기간뿐이라 `document.body.style.zoom=0.5` 후 스크롤 스크린샷 3장이면 전부 읽힌다. 필랑트 9530→OP261204, 그랑 콜레오스 9529→OP261203.
- **제네시스 이벤트 목록 링크는 `detail.html?seq=0626`** 형태이고 클릭하면 `detail/0626.html` 로 바뀐다. 증거·항목 url 은 바뀐 뒤 주소로 적는다.
- **현대 이벤트가 표기 종료일 전에 목록에서 빠지면 상세를 다시 연다**: 더 뉴 싼타페 Early Pass 는 목록에서 사라졌고, 상세 기간이 2026-12-31 → 2026-12-17 로 정정되며 '이벤트 종료' 표시가 붙어 있었다(상세 페이지는 계속 열림).
- **폴스타 홀리데이 혜택은 Polestar 4 coupé 프로모션 페이지에만** 섹션으로 있다(대상은 Polestar 3·4 신규 계약). Polestar 3 페이지는 변동 없음.
- 볼보 `/ex90-test-drive-campaign-dec/`, 렉서스 `/2026-dec-test-drive/` 는 12/20에도 없음.
