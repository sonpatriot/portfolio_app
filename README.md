# 요구사항 명세

## 1페이지 개인 포트폴리오 웹사이트 기능 명세서 (핵심)

---

## 1) 프로젝트 개요

#### 목표

* 개인 브랜딩 + 프로젝트/경력/역량을 **1페이지(One-page)**에서 빠르게 전달
* **모던 + 전문적** 톤(미니멀, 타이포 중심, 여백, 고급스러운 모션)

#### 대상 사용자

* 채용 담당자/클라이언트/협업 파트너

#### 성공 기준 (Acceptance)

* 3초 내 핵심정보(이름/직무/핵심역량/CTA) 이해 가능
* 모바일/태블릿/데스크톱 **완전 반응형**
* Lighthouse(Performance/Accessibility/SEO) **각 90+** 목표

---

## 2) 정보 구조(IA) & 섹션 구성 (Single Page)

#### 글로벌

* Fixed Header(스크롤 시 축소 가능)
* 섹션 앵커 네비게이션(부드러운 스크롤)
* Footer(저작권/연락처/소셜)

#### 섹션(권장 순서)

* Hero(First View)
* About(소개/가치)
* Skills(기술/도구)
* Experience(경력 타임라인)
* Projects(프로젝트 카드)
* Testimonials/Clients(선택)
* Contact(연락 폼 + 링크)
* FAQ(선택, 3~5문항)

---

## 3) 기능 요구사항(Frontend 중심)

### 3.1 공통 UI/UX

* **Responsive Design**

  * Breakpoints: 360/768/1024/1440 기준 레이아웃 대응
* **Theme**

  * Light 기본 + Dark Mode 토글(선택)
  * 색상/폰트/간격은 Design Token으로 관리
* **Motion**

  * 섹션 진입 시 Fade/Slide(과하지 않게)
  * `prefers-reduced-motion` 지원(애니메이션 최소화)
* **Interaction**

  * 네비 클릭 → 해당 섹션으로 Smooth Scroll
  * 현재 섹션 Active 상태(ScrollSpy)
  * “Back to top” 버튼(스크롤 일정 이상 노출)

### 3.2 Hero(핵심 메시지)

* 콘텐츠: 이름/직무 타이틀/한 줄 소개/핵심 키워드(3~5)/CTA 2개
* CTA:

  * `View Projects` → Projects 섹션 이동
  * `Download Resume(PDF)` 또는 `Contact` 이동
* 배경: 단색/그라데이션/패턴(이미지 의존 최소화)

### 3.3 About

* 프로필 요약(3~5문장) + 강점(3개 Bullet)
* 프로필 이미지(선택): 원형/카드형 + Lazy Load

### 3.4 Skills

* 카테고리: Frontend/Backend/DevOps/Tools 등
* 표현: Badge 또는 Progress Bar(정량 수치 강요 X)
* 필수: 기술 스택 키워드가 검색/SEO 텍스트로 존재해야 함

### 3.5 Experience

* Timeline UI(회사/역할/기간/주요 성과 2~4개)
* 성과는 **수치 중심**(가능하면 %/시간/비용 절감 등)

### 3.6 Projects

* Project Card Grid(6~12개 권장)
* 카드 요소

  * 썸네일(선택)/프로젝트명/설명(2줄)/Tech Stack/Role/기간
  * 링크: Live Demo, GitHub(또는 비공개 표시)
* 기능

  * Filter(기술/유형: Web/App/AI 등)
  * 상세 보기 방식: Modal 또는 Section Expand(1페이지 유지)
  * 카드 Hover/Focus 상태 명확

### 3.7 Testimonials/Clients(선택)

* 3~6개 슬라이드 또는 Grid
* 출처(이름/직책/회사) 표기 옵션

### 3.8 Contact

* 연락 수단 3종 이상: Email, LinkedIn, GitHub, Notion, Blog 등
* Contact Form(선택 구현)

  * 필드: Name, Email, Message
  * 검증: Email 형식, 필수값 체크, 글자수 제한
  * 상태: Loading/Success/Error UI
  * 스팸 방지: Honeypot + Rate Limit(서버 연동 시)
  * 전송 방식: (택1)

    * A) Form 서비스(예: Formspree 등) 연동
    * B) 서버리스(API Route) 연동
* 개인정보 안내 문구(간단)

---

## 4) 기능 요구사항(비기능/품질)

#### Performance

* 이미지 최적화(WebP/AVIF), Lazy Load
* 폰트 최적화(서브셋/Preload)
* 번들 최소화(1페이지 기준)

#### Accessibility (WCAG 기본 준수)

* 키보드 탐색(Tab order, Focus ring)
* 명확한 대비(텍스트/버튼)
* 시맨틱 마크업(header/nav/main/section/footer)
* 폼 오류 메시지 접근성(aria-live)

#### SEO/메타

* `title`, `description`, OpenGraph, Twitter Card
* canonical URL
* 구조화 데이터(선택): Person/CreativeWork(JSON-LD)
* sitemap/robots(배포 환경 따라)

#### Analytics(선택)

* GA4 또는 Plausible
* 이벤트: CTA 클릭, 프로젝트 링크 클릭, 폼 전송 성공

---

## 5) 관리자/콘텐츠 운영 방식(개발자 전달용)

#### 콘텐츠 소스

* (권장) `content.json` 또는 `content.ts`로 섹션 데이터 분리
* 프로젝트/경력/스킬은 배열로 관리(추가/수정 쉬움)

#### 국제화(i18n) (선택)

* KR/EN 토글(텍스트 리소스 분리)

---

## 6) 기술 스택/구현 범위(명시)

#### 구현 방식 옵션(택1)

* A) 정적 HTML/CSS/JS (가장 단순, 빠름)
* B) React/Next.js (SEO/컴포넌트/확장 용이)
* C) Astro (정적+성능 우수)

#### 필수 공통

* CSS: Tailwind 또는 CSS Modules(팀 선호에 맞춤)
* 배포: Vercel/Netlify/GitHub Pages 중 택1
* 폰트: Noto Sans KR + 영문용 서브 폰트(선택)

---

## 7) 페이지 구성 요소(컴포넌트 목록)

* Header/Nav (ScrollSpy, Mobile Drawer)
* Hero (CTA 버튼 2개)
* About (Profile + Strengths)
* Skills (Category List)
* Experience Timeline
* Projects Grid + Filter + Detail Modal
* Testimonials(옵션)
* Contact Links + Form(옵션)
* Footer
* BackToTop
* Theme Toggle(옵션)

---