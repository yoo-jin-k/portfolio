import {ProjectDetail} from './types';
import hero from '../../assets/projects/rufit/hero.webp';
import heroPoster from '../../assets/projects/rufit/hero-poster.webp';
import session from '../../assets/projects/rufit/workout-session.webp';
import sessionPoster from '../../assets/projects/rufit/workout-session-poster.webp';
import picker from '../../assets/projects/rufit/exercise-picker.webp';
import pickerPoster from '../../assets/projects/rufit/exercise-picker-poster.webp';
import calendar from '../../assets/projects/rufit/calendar.webp';
import calendarPoster from '../../assets/projects/rufit/calendar-poster.webp';
import analysis from '../../assets/projects/rufit/analysis.webp';
import analysisPoster from '../../assets/projects/rufit/analysis-poster.webp';
import journal from '../../assets/projects/rufit/journal.webp';
import journalPoster from '../../assets/projects/rufit/journal-poster.webp';

const phone = {shape: 'phone' as const, width: 402, height: 874};
const repo = 'https://github.com/yoo-jin-k/rufit-backend/blob/main/src/main/java/com/rufit';

// 근거: rufit-backend README
export const rufit: ProjectDetail = {
    slug: 'rufit',
    name: '루핏 (Rufit)',
    label: '개인 프로젝트 · 진행 중',
    tagline: '헬스장에서 한 손으로 빠르게 남기는 운동 기록 앱',
    lead:
        '운동 중에는 휴대폰을 오래 보기 어렵습니다. 세트를 누르면 휴식 타이머가 자동으로 시작되고, ' +
        '지난번 기록을 옆에 보여 줘서 무게와 횟수를 고민 없이 입력할 수 있게 만들었습니다.',
    facts: [
        {label: '기간', value: '2026.09 – 현재'},
        {label: '형태', value: '개인 프로젝트 (iOS · Android · 웹)'},
        {label: '범위', value: '기획 · 디자인 · 앱 · 백엔드'},
        {label: '배포', value: 'TestFlight · APK · 웹 체험판'},
    ],
    links: [
        {label: '웹에서 체험하기', url: 'https://app.rufit.yjinee.com'},
        {label: '아이폰 설치 (TestFlight)', url: 'https://testflight.apple.com/join/pYtQMuAQ'},
        {label: '안드로이드 설치 (APK)', url: 'https://api.rufit.yjinee.com/android'},
        {label: 'GitHub 백엔드', url: 'https://github.com/yoo-jin-k/rufit-backend'},
        {label: 'GitHub 프론트', url: 'https://github.com/yoo-jin-k/rufit-frontend'},
    ],
    hero: {src: hero, poster: heroPoster, alt: '루핏 앱의 주요 화면을 넘겨 보는 영상', ...phone},
    status: [
        {label: '현재 상태', value: '운동 기록, 종목 검색, 달력, 분석, 오운완 기록이 동작합니다. 정식 출시 전의 공개 테스트 단계입니다.'},
        {label: '만든 방식', value: '요구사항 정의·설계 결정·코드 리뷰·테스트 검증은 직접 했습니다. 초기 설계 문서 정리와 개발 환경 세팅에는 Codex를, 이후 구현과 배포 스크립트 작성에는 Claude Code를 활용했습니다.'},
        {label: '체험 안내', value: '로그인 없이 둘러볼 수 있습니다. 개발 서버에 연결된 테스트 버전이라 데이터가 초기화될 수 있습니다.'},
        {label: '남은 일', value: '루틴 화면, 가입용 메일 발송, 정식 운영 서버와 App Store 출시를 준비하고 있습니다.'},
    ],
    problems: [
        {title: '운동 중에는 입력이 번거롭다', text: '세트마다 무게와 횟수를 떠올려 적고 타이머도 따로 켜야 합니다.'},
        {title: '통신이 끊기면 기록이 걱정된다', text: '저장에 실패하거나 같은 요청이 여러 번 전송될 수 있습니다.'},
        {title: '두 기기에서 고치면 덮어쓴다', text: '늦게 도착한 수정이 먼저 저장한 기록을 지울 수 있습니다.'},
    ],
    approaches: [
        {title: '지난 기록과 자동 타이머', text: '이전 기록을 옆에 보여 주고, 세트를 체크하면 휴식 타이머가 시작됩니다.'},
        {title: '기기에 먼저 저장', text: '입력은 기기에 남기고, 서버는 같은 요청이 다시 와도 한 번만 저장합니다.'},
        {title: '수정 버전 확인', text: '앱이 본 버전과 서버 버전이 다르면 덮어쓰지 않고 알려 줍니다.'},
    ],
    features: [
        {
            title: '세트 입력과 휴식 타이머',
            points: ['종목마다 지난 기록 표시', '세트 체크 시 타이머 자동 시작, 10초 단위 조절', '이전 기록을 한 번에 불러오기'],
            media: {src: session, poster: sessionPoster, alt: '세트를 입력하고 휴식 타이머가 시작되는 화면', ...phone},
        },
        {
            title: '종목 110종 검색',
            points: ['별칭 240개로 다른 이름도 검색', '부위·도구 필터와 여러 종목 한 번에 추가', '종목별 휴식 시간 설정'],
            media: {src: picker, poster: pickerPoster, alt: '운동 종목을 검색해 고르는 화면', ...phone},
        },
        {
            title: '운동 달력',
            points: ['운동한 날과 그날의 기록 확인', '이번 달 달성률 표시', '빠뜨린 날은 과거 기록으로 추가'],
            media: {src: calendar, poster: calendarPoster, alt: '운동한 날이 표시된 달력 화면', ...phone},
        },
        {
            title: '삼대 측정과 체중 분석',
            points: ['벤치프레스·스쿼트·데드리프트 합계 기록', '지난 측정 대비 증감 계산', '추세 그래프 표시'],
            media: {src: analysis, poster: analysisPoster, alt: '삼대 측정 합계와 추세 그래프 화면', ...phone},
        },
        {
            title: '오운완 기록과 응원',
            points: ['사진과 한 줄 메모로 운동 완료 기록', '사진 없이도 저장 가능', '친구의 응원을 알림으로 확인'],
            media: {src: journal, poster: journalPoster, alt: '운동 완료 사진과 메모를 남기는 화면', ...phone},
        },
    ],
    metrics: {
        note: '저장소 README 기준',
        items: [
            {value: '37개', label: '앱 테이블'},
            {value: '257개', label: '백엔드 테스트'},
            {value: '286개', label: '프론트 테스트'},
            {value: '110종', label: '기본 운동 종목'},
        ],
    },
    decisions: [
        {
            title: 'refresh 토큰 회전과 재사용 감지',
            problem: 'refresh 토큰이 유출되면 다른 사람이 로그인 상태를 계속 이어 갈 수 있습니다.',
            solution: '토큰은 한 번만 쓰고 새로 발급합니다. 이미 쓴 토큰이 다시 오면 탈취로 보고 세션 전체를 폐기합니다. 세션 행을 잠가 동시 요청도 한 번만 성공합니다.',
            result: 'DB에는 토큰 원문 대신 해시만 저장합니다.',
            code: {
                label: 'AuthSessions.java',
                url: `${repo}/auth/AuthSessions.java`,
                body: `Grant grant = lock(session);          // 세션 행 잠금
if (used) {                           // 이미 쓴 토큰 = 탈취 의심
  jdbc.update("update auth_sessions set revoked_at=? where id=?",
      now, session);
  return null;                        // 폐기를 커밋한 뒤 401 응답
}
jdbc.update("update auth_refresh_tokens set used_at=? where token_hash=?",
    now, hash);
return issue(/* 새 토큰 발급 */);`,
            },
        },
        {
            title: '오프라인 기록 중복 방지',
            problem: '헬스장에서 통신이 끊기면 앱이 같은 기록을 여러 번 보낼 수 있습니다.',
            solution: '앱이 만든 Idempotency-Key를 운동 ID로 쓰고, 요청 내용의 지문을 함께 저장합니다. 같은 요청의 재시도와, 같은 키로 다른 기록을 보낸 실수를 구분합니다.',
            result: '재시도에는 기존 결과를 돌려주고, 내용이 다르면 충돌로 알립니다.',
            code: {
                label: 'WorkoutService.java',
                url: `${repo}/workout/WorkoutService.java`,
                body: `String fingerprint = OfflineImportFingerprint.of(request);
var existing = repository.findByIdAndOwnerName(key, owner);
if (existing.isPresent()) {
  if (!fingerprint.equals(existing.get().importFingerprint()))
    throw new WorkoutConflict(/* 같은 키, 다른 기록 */);
  return new ImportResult(View.from(existing.get()), 0, true);
}`,
            },
        },
        {
            title: '두 기기에서 동시에 고칠 때',
            problem: '두 기기에서 같은 운동을 고치면 늦게 온 요청이 앞선 수정을 덮어쓸 수 있습니다.',
            solution: '운동 기록에 @Version을 두고, 수정 요청마다 앱이 알고 있던 버전을 함께 보냅니다.',
            result: '버전이 다르면 409로 알려 앱이 최신 기록을 다시 불러옵니다.',
        },
        {
            title: '입력할 때 화면이 흔들리는 문제',
            problem: '키보드가 올라올 때 화면 높이를 줄이는 방식이 iOS의 자동 스크롤과 부딪혀 목록이 흔들렸습니다.',
            solution: '실제 아이폰 녹화를 0.1초 단위로 나눠 원인을 찾았습니다. 입력이 많은 화면은 크기를 유지하고 스크롤 여백만 늘리도록 바꿨습니다.',
        },
    ],
    flow: {
        title: '기록이 저장되는 흐름',
        steps: [
            {title: '앱에서 입력', text: 'React Native 화면에서 기록합니다'},
            {title: '기기 저장', text: 'AsyncStorage에 먼저 남깁니다'},
            {title: 'API 요청', text: '세션 토큰과 버전을 함께 보냅니다'},
            {title: '서버 검증', text: '권한, 중복, 버전을 확인합니다'},
            {title: 'DB 저장', text: 'PostgreSQL에 기록합니다'},
        ],
    },
    stack: [
        {title: '앱', items: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage']},
        {title: '백엔드', items: ['Java 21', 'Spring Boot 4.1', 'Spring Security', 'Spring Data JPA', 'JdbcTemplate']},
        {title: '데이터', items: ['PostgreSQL 17', 'Flyway']},
        {title: '인증', items: ['카카오 로그인', '구글 로그인', 'PKCE']},
        {title: '테스트·디자인', items: ['JUnit', 'Node test', 'Figma']},
    ],
};
