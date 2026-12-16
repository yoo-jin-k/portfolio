/**
 * 포트폴리오 사이트 방문 분석(Google Analytics 4, Microsoft Clarity)을 켭니다.
 * 측정 ID는 빌드할 때 REACT_APP_GA_ID, REACT_APP_CLARITY_ID(.env.production)로 넣습니다.
 * ID가 비어 있거나 형식이 맞지 않으면 아무 스크립트도 불러오지 않으므로, ID를 넣지 않은 로컬 개발에는 영향이 없습니다.
 */

export type WebAnalyticsIds = { ga?: string; clarity?: string };

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

// 주소에 그대로 들어가는 값이라 정해진 형식만 받습니다.
const GA_ID = /^G-[A-Z0-9]{4,20}$/;
const CLARITY_ID = /^[a-z0-9]{6,20}$/;
const MARK = 'data-portfolio-analytics';

function addScript(doc: Document, src: string, name: string) {
  if (doc.querySelector(`script[${MARK}="${name}"]`)) return false;
  const script = doc.createElement('script');
  script.async = true;
  script.src = src;
  script.setAttribute(MARK, name);
  doc.head.appendChild(script);
  return true;
}

/** 형식이 맞는 ID의 분석 스크립트만 한 번씩 붙이고, 실제로 붙인 이름을 돌려줍니다. */
export function loadWebAnalytics(win: Window, ids: WebAnalyticsIds): string[] {
  const w = win as AnalyticsWindow;
  const doc = w.document;
  const loaded: string[] = [];
  const ga = ids.ga?.trim();
  const clarity = ids.clarity?.trim();

  if (
    ga &&
    GA_ID.test(ga) &&
    addScript(doc, `https://www.googletagmanager.com/gtag/js?id=${ga}`, 'ga')
  ) {
    w.dataLayer = w.dataLayer ?? [];
    // gtag는 배열이 아니라 arguments 객체를 그대로 받아야 동작합니다.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer?.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', ga);
    loaded.push('ga');
  }

  if (
    clarity &&
    CLARITY_ID.test(clarity) &&
    addScript(doc, `https://www.clarity.ms/tag/${clarity}`, 'clarity')
  ) {
    if (!w.clarity) {
      const queue = function clarityQueue() {
        // eslint-disable-next-line prefer-rest-params
        (queue.q = queue.q ?? []).push(arguments);
      } as NonNullable<AnalyticsWindow['clarity']>;
      w.clarity = queue;
    }
    loaded.push('clarity');
  }

  return loaded;
}
