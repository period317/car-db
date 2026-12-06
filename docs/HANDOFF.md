# 인수인계 — 웹 접속이 되는 AI가 이 DB 작업을 이어서 하는 법

이 문서를 **가장 먼저** 읽으세요. 이 폴더는 사용자(허호필)와 Claude가 함께 만든 국내 신차 **월별 혜택 DB**입니다.
회사 PC의 AI는 외부 웹 검색이 막혀 있어 이 저장소의 파일만 읽습니다. 웹 접속이 되는 AI(또는 사람)가 이 문서대로 이어서 수집하면 됩니다.

## 1. 이 DB의 목적 (사용자가 직접 정한 원칙)
1. **목적은 월별 혜택**이다: 할인, 이벤트, 금융 프로모션, 시승 혜택(추첨·경품). 차량 가격은 참고 정보일 뿐 수집 목표가 아니다.
2. **대표값을 고르지 않는다.** 중간값·최저가·최다판매 트림만 넣지 말고 페이지에 있는 정보를 **전부** 넣는다. 데이터가 늘어나도 괜찮다.
3. **어떤 모델이 지금 혜택 중인지**가 핵심이다. 모델별 가격은 내부 DB에 따로 있다고 사용자가 말했다.
4. 혜택 한 건은 **기준년월 / 모델·세부모델 / 이벤트명 / 할인 여부와 조건 / 시승 혜택(뭘 주는지) / 기타 이벤트 / 링크**로 정리한다.
5. **차량 모델명과 이벤트명을 섞지 않는다.** 할인 금액은 **별도 숫자 컬럼**이다.
6. **틀리면 안 된다.** 읽은 원문을 저장하고 자동 대조한다(아래 4). 대조 안 된 값은 "원문 대조 안 됨"으로 표시한다.
7. 다른 AI가 파일만 읽고도 **같은 표를 똑같이 만들 수 있어야** 한다. 그래서 AI용 파일에 표 작성 규칙과 예시를 넣었다.

## 2. 산출물과 전달 경로
- 회사 AI에게는 **링크 하나**만 준다(여러 개 주면 헷갈려 한다).
  `https://gist.githubusercontent.com/period317/aeef56510f90aceae6561d65f9a81335/raw/car_db_for_ai.md`
  (secret gist, 같은 주소 유지. `gh gist edit aeef56510f90aceae6561d65f9a81335 -f car_db_for_ai.md dist/car_db_for_ai.md` 로 갱신. raw 주소는 CDN 캐시로 몇 분 늦게 바뀜)
- 이 링크의 파일 **맨 끝 '부록'에 수집 가이드(COLLECTION_GUIDE, SITE_GUIDE, HANDOFF, LESSONS)가 그대로 들어 있어** 링크 하나로 수집 방법·정책·검증 방식까지 볼 수 있다. 같은 문서가 gist 에 별도 파일(`COLLECTION_GUIDE.md` 등)로도 올라간다. (`scripts/export_bundle.py` 가 부록을 붙이고 `scripts/update_all.ps1` 이 gist 에 올린다. 문서를 고치면 다음 갱신 때 자동 반영)
- 저장소: https://github.com/period317/car-db (공개). 갱신은 `scripts/update_all.ps1` 이 커밋·푸시·gist 갱신까지 한다.
- 자동 갱신: Claude 예약 작업 `car-db-weekly-refresh`(표시명 "신차 DB 주간 갱신"), 매주 **일요일 10시경**. 사용자 PC와 Claude 데스크톱 앱이 켜져 있어야 한다(모바일 앱은 해당 없음).

## 3. 파일 지도
| 경로 | 설명 |
|---|---|
| `dist/car_db_for_ai.md` | 회사 AI가 읽는 단일 파일. 맨 위에 **표 작성 규칙**과 19열 표 |
| `data/unified/benefits.jsonl/.csv/.json` | 월별 혜택 정리본(핵심). 컬럼은 `docs/COLLECTION_GUIDE.md` 참고 |
| `data/offers/<brand>_YYYY-MM-DD.json` | 브랜드별 원본. `events_extra` 배열 = 이벤트 목록 페이지에서 수집한 이벤트 |
| `data/testdrive/index.json` | 시승 정책·시승 이벤트(브랜드당 1건 슬롯) |
| `data/evidence/<brand>/<날짜>_<slug>.txt` | **읽은 공식 페이지 원문**(검증 근거) |
| `data/verify_ack.json`, `data/quality_ack.json` | 이유를 적은 예외 승인 |
| `docs/PROGRESS_SUMMARY.md` | 지금까지의 작업 요약(가장 먼저 읽기) |
| `data/history/` | **누적 이력(append-only, 삭제·덮어쓰기 금지)**: `benefits_history.jsonl`(원본 로그), `.csv`(표, gist에도 올라감), `snapshots/`(날짜별 사본), `index.json`. 조회: `scripts/query_history.py` |
| `docs/REFRESH_PLAYBOOK.md` | 주기 갱신 절차(예약 작업이 따르는 문서) |
| `docs/COLLECTION_GUIDE.md` | 수집 정책, 데이터 규칙, 검증 방식 |
| `docs/SITE_GUIDE.md` | 브랜드별 사이트 주소·이벤트 목록 위치·읽는 방법·확인 현황 |
| `docs/LESSONS.md` | 작업하며 얻은 지식(실수, 도구 함정) |
| `docs/QUALITY_REPORT.md`, `docs/VERIFY_CHECKLIST.md`, `docs/CHANGES.md` | 자동 생성 보고서 |

## 4. 이어서 작업하는 순서 (웹 접속 가능한 AI용)
1. `docs/SITE_GUIDE.md`의 "확인 현황" 표에서 **미확인** 브랜드를 고른다(우선순위는 판매량 순: 기아·현대·제네시스·르노·KGM·쉐보레 / 벤츠·BMW·테슬라·렉서스·아우디·볼보·미니·토요타·폭스바겐·포르쉐).
2. 브랜드마다 **구매혜택 페이지와 이벤트 목록 페이지를 둘 다** 연다(르노에서 이벤트 목록을 안 봐서 시승 이벤트를 놓친 적이 있다).
3. 읽은 본문을 `data/evidence/<brand>/<오늘>_<slug>.txt` 로 저장한다(형식은 `docs/COLLECTION_GUIDE.md` 3절).
4. `data/offers/<brand>_*.json` 에 옮긴다. 이벤트는 `events_extra`, 모델별 혜택은 기존 구조를 따른다. **증거에 있는 내용만** 쓴다.
5. 시승 이벤트면 `data/testdrive/index.json` 의 해당 브랜드(`has_event`, `event_*`)도 고친다.
6. `powershell -ExecutionPolicy Bypass -File scripts\update_all.ps1` 실행. 품질 점검 ERROR가 있으면 게시되지 않으니 `docs/QUALITY_REPORT.md`, `docs/VERIFY_CHECKLIST.md` 를 보고 고친다.
7. 끝나면 `docs/SITE_GUIDE.md` 의 확인 현황과 `docs/LESSONS.md` 를 갱신한다(새로 알게 된 사이트 구조·함정).

Python은 항상 `python -I`(격리 모드)로 실행한다. 한글이 든 PowerShell 스크립트는 UTF-8 BOM으로 저장한다.

## 4.5 사용자 지시 (2026-11-06)
- **대상 월(가장 최근 수집 월, 2026-12-05 기준 12월)과 기간이 겹치지 않는 혜택은 뺀다.** `benefits_excluded.*` 에 보관(BMW 10월 금융 프로모션 15건, 렉서스 가을 시승회 1건이 제외됨).
- **공식 홈페이지에서 직접 읽어 확인되지 않은 혜택은 정리하지 않는다.** 검색 결과 요약으로만 본 것은 넣지 않는다.
- **범위는 '그 달의 신차 구매 혜택(할인·시승·금융)'.** 서비스·멤버십·제휴 이벤트는 정리하지 않는다. 이미 수집한 것은 `data/scope_exclude.json` 규칙으로 제외(25건 규칙 → `benefits_excluded.*` 에 이유와 함께 보관). 범위 밖 항목을 새로 만나면 이 파일에 규칙을 추가한다.

## 5. 남은 일 (2026-11-06 기준)
- **이벤트 목록을 끝까지 확인하지 못한 브랜드**: BMW(BEV 멤버십만 수집. 검색 요약에만 나온 서비스 프로모션은 공식 페이지에서 확인 못 해 넣지 않음), 렉서스(구매혜택 4개 탭 수집, 월별 시승회 페이지는 매달 새로 확인), 아우디(Audi to you만 수집, 이벤트 주소 404), 쉐보레(홈 배너 2건 수집, 별도 목록 없음), 테슬라(시승 이벤트 페이지는 "No upcoming events", 연도가 불명한 캠페인은 넣지 않음), 미니(BEV 멤버십 수집, 이달의 프로모션 페이지는 읽기 어려움), 포르쉐(금융 프로모션은 딜러사 사이트 안내, 이벤트는 딜러사별), 벤츠(캠페인 페이지 2건 수집), 볼보·토요타는 시승 이벤트만 확인. 기아·현대·제네시스·르노·KGM·BYD·폭스바겐은 목록 전수 확인. 자세한 방법은 `docs/SITE_GUIDE.md` "이벤트 목록을 찾는 요령".
- **이벤트 상세 미수집**: 현대 10여 건(파킹프렌즈, 부산엑스더스카이, TUCSON 웹사이트, 마이홈차저, 셀렉션 친구초대·앱리뷰, 현대차증권, 캐롯, 블루링크 현대해상, 현대백화점, KB손해보험, 다이치 등 제휴·런칭 이벤트), 기아 4건(인증중고차·카니발 보증연장[외부 링크], 비즈 무료 체험, 세일 페스타[우산 이벤트])은 목록 수준이고 "상세 미수집"이다. 현대·제네시스·기아의 할인·시승 이벤트는 상세 수집 완료.
- **원문 대조 현황(2026-11-06)**: 월별 혜택 172건 전부 '원문 대조 완료'이고, **모두 항목 링크와 같은 페이지의 원문**으로 확인했다(브랜드 다른 페이지로 대신 확인한 항목 0건). 새 수집분은 반드시 `data/evidence/` 에 원문을 먼저 저장하고, 항목의 `link` 가 그 원문의 `# url:` 과 같아야 한다. 원문 저장 요령은 `docs/LESSONS.md` '원문 저장 요령'.
- **확인이 필요한 값**: 벤츠 26/27년식 구분(카드 순서로 추정), 쉐보레 최대 200만원(이벤트 페이지: 기본 할인 100 + 트레이드인 70 + 재고 할인 30 = 200만원으로 확인. 다만 구매혜택 FAQ 페이지는 재고 할인을 30~40만원으로 표기해 합계가 200~210만원으로 갈림), MINI 이달의 프로모션 페이지(읽기 어려움).
- 상용차(타타대우 등)와 혼다는 수집하지 않았다.

## 캡티브 금융사 · 유형별 표 (2026-11-10 추가)
- 표는 3종으로 분리: `data/unified/benefits_purchase.csv`(구매: 할인·증정·이벤트), `benefits_finance.csv`(금융: 금융사·상품·금리·기간·선수율·월 납입금 예시·차량가), `benefits_testdrive.csv`(시승). 마스터 `benefits.csv` 는 그대로. 한 행이 여러 유형이면 여러 표에 같은 id로 중복. AI 파일(`car_db_for_ai.md`)에는 표 A/B/C 로 실림.
- 금융 행은 offers JSON 의 `events_extra` 에 `category: "finance"` + `finance_company/finance_product/finance_rate/finance_term/finance_down/finance_monthly/vehicle_price_krw` 로 넣는다. 증거는 여러 브랜드가 공유하는 금융사 페이지라 `data/evidence/_finance/` 에 저장(같은 URL로 매칭).
- 수집 완료(11월): 현대캐피탈(현대·기아·제네시스 38행), BMW파이낸셜(BMW 7행; MINI 공용이나 별도 프로모션 미확인), 폭스바겐파이낸셜(골프 TDI·투아렉 11/2~11/30, 조건은 텍스트 없음 → 금리는 상품 범위만).
- 미수집/한계: 아우디파이낸셜(재구매 이벤트만, 11월 구매 혜택 아님), 벤츠 파이낸셜(홈에 프로모션 목록 없음, '혜택/서비스' 메뉴 미확인), 토요타·볼보·우리금융캐피탈·모빌라이즈·JLR 미확인. BMW FS 목록 2페이지(X3 등)는 페이지 이동 불가/서버 오류(idx=2337)로 못 읽음. `data/watch_pages.json` 의 `*_finance` 항목을 주간 점검 대상에 포함.

- (2026-11-10 후속) 모빌라이즈 FS(mobilize-fs.co.kr) 재구매 이벤트 1행 추가. 토요타·렉서스·벤츠·포르쉐·하나캐피탈은 11월 구매 혜택 텍스트 없음. 상세는 docs/CAPTIVE_FINANCE.md.

- (2026-11-10 보강) 주요 브랜드 기준 docs/BRAND_TIERS.md. 테슬라 2행, BMW FS 2페이지(MINI 구매 혜택·Next Drive·재구매) 추가. 상세 docs/CAPTIVE_FINANCE.md.

## 2026-12-05 12월 전환
- 21개 브랜드 + 금융사 3곳 감시 페이지를 다시 읽어 12월 파일(`*_2026-12-05.json`)로 교체, 11월 파일은 `data/archive/` 로 이동.
- 읽지 못함: 쉐보레·캐딜락·지프·테슬라(접근 차단). 11월 파일이 남아 있으나 11월 기간 행은 대상 월 판정으로 12월 표에서 제외된다. 다음 실행에서 우선 확인.
- 대상 월 판정을 파일별 수집 월 → 전체 대상 월(TARGET_YM)로 변경(`build_benefits.py month_of`). 제목의 월 표기는 수집 월(`build_db.py`).

## 2026-12-06 주간 갱신
- 전 감시 페이지 재확인(`scripts/weekly_fetch.mjs` 헤드리스 + 접근 실패분은 내장 브라우저). 12/5에 못 읽은 쉐보레·캐딜락·지프·테슬라 12월분 수집, 포르쉐 타이칸·카이엔·911 추가. 나머지 브랜드는 12/5와 숫자 동일.
