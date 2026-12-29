// 근거: formcheck_public_docs (report, architecture, decisions, evidence, schedule)
// 이미지는 아직 없습니다. 추가할 때 hero와 features의 media를 채웁니다.
import {ProjectDetail} from './types';

export const formcheck: ProjectDetail = {
    slug: 'formcheck',
    name: '폼체크 (FormCheck)',
    label: '개인 프로젝트 · 진행 중',
    tagline: '혼자 운동하는 초보자를 위한 스쿼트 자세 코칭 앱',
    lead: '정면 거울로는 옆모습이 보이지 않아 얼마나 깊이 앉았는지 알기 어렵습니다. 휴대폰 한 대를 세워 두면 첫 스쿼트를 기준으로 이후 동작의 깊이 변화를 음성으로 알려 주도록 만들었습니다.',
    facts: [
        {label: '기간', value: '2026.12 – 현재'},
        {label: '형태', value: '개인 프로젝트 (iOS · 웹)'},
        {label: '범위', value: '기획 · 앱 · 카메라 분석 · 백엔드'},
        {label: '배포', value: '출시 전 (TestFlight 베타 준비)'},
    ],
    links: [
        {label: 'GitHub 백엔드', url: 'https://github.com/yoo-jin-k/formCheck_backend'},
        {label: 'GitHub 프론트', url: 'https://github.com/yoo-jin-k/formCheck'},
        {label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/formcheck/'},
    ],
    status: [
        {label: '현재 상태', value: '맨몸 스쿼트와 바벨 백스쿼트의 반복 수와 첫 반복 대비 깊이 변화 안내를 검증하는 단계입니다. 데드리프트와 벤치프레스는 횟수 집계만 시험하고 있습니다.'},
        {label: '만든 방식', value: '기능 범위와 운동 판정 기준은 직접 정하고, iPhone에서 운동 흐름을 직접 확인하며 변경 내용을 검토했습니다. 코드 초안, 테스트 작성과 문서 정리에는 AI 코딩 도구를 활용했습니다.'},
        {label: '데이터 경계', value: '카메라 영상과 관절 좌표는 기기 안에서만 처리하고, 서버에는 계정과 운동 결과 수치만 저장합니다.'},
        {label: '데이터 구조', value: '2026년 12월 21일 기준 테이블 13개, 컬럼 85개, 인덱스와 제약 조건 83건이며 마이그레이션 0006까지 적용했습니다.'},
        {label: '남은 일', value: '여러 촬영 조건과 체형에서의 실기기 검증, 두 기기 간 기록 동기화 확인, 자세 오류별 교정 안내와 TestFlight 베타를 준비하고 있습니다.'},
    ],
    problems: [
        {title: '옆모습이 보이지 않는다', text: '정면 거울로는 얼마나 깊이 앉았는지 매번 확인하기 어렵습니다.'},
        {title: '운동 중에는 화면을 볼 수 없다', text: '세트 도중 휴대폰을 계속 보거나 조작하기 어렵습니다.'},
        {title: '카메라는 걷기도 스쿼트로 센다', text: '자리를 잡으려고 움직이면 화면 속 골반 높이가 바뀌어 횟수가 잘못 올라갑니다.'},
    ],
    approaches: [
        {title: '첫 반복을 기준으로 비교', text: '첫 스쿼트 깊이를 100으로 두고, 이후 동작이 80 미만이나 120 초과로 달라지면 알립니다.'},
        {title: '음성 안내와 자동 진행', text: '서 있는 자세가 0.5초 유지되면 카운트다운 후 시작하고, 변화는 음성으로 알려 줍니다.'},
        {title: '무릎 굽힘과 허벅지 비율 확인', text: '다리를 편 이동은 반복으로 세지 않고, 멈춰 서면 그 위치에서 기준 자세를 다시 잡습니다.'},
    ],
    features: [
        {
            title: '자동 시작과 판단 보류',
            points: [
                '한 사람의 전신과 옆모습을 확인한 뒤 3초 카운트다운',
                '몸이 가려지면 집계를 멈추고 이유를 안내',
                '10초 뒤 위치 재안내, 60초가 지나면 일시정지',
            ],
        },
        {
            title: '실시간 깊이 안내',
            points: [
                '반복 수, 한 줄 안내와 깊이 막대 표시',
                '첫 반복보다 20% 넘게 얕아지면 음성 안내',
                '목표 횟수에 도달하면 세트 종료',
            ],
        },
        {
            title: '세트 영상 다시 보기',
            points: [
                '첫 운동 전에 녹화 여부를 묻고 끝난 뒤 보관 선택',
                '반복 하나를 고르면 앞뒤 0.5초를 더해 재생',
                '앨범에서 고른 영상도 반복 단위로 분석',
            ],
        },
        {
            title: '기록과 종목별 분석',
            points: [
                '달력과 상세 화면에서 운동 확인',
                '4주, 3개월, 전체 기간의 최고 무게, 운동량, 깊이 유지율 비교',
                '측정하지 못한 세트는 횟수 직접 입력',
            ],
        },
        {
            title: '계정과 기록 이관',
            points: [
                '로그인 없이 운동하고 저장할 때 로그인 안내',
                '기기 기록을 계정으로 옮기고 실패하면 다시 전송',
                '비밀번호 변경과 탈퇴 처리',
            ],
        },
    ],
    metrics: {
        note: '2026년 12월 기준',
        items: [
            {value: '199건', label: '판정·웹 테스트'},
            {value: '76건', label: '앱 테스트'},
            {value: '107건', label: '서버 테스트'},
            {value: '33개', label: '관절 좌표 형식 (웹·iOS 공통)'},
        ],
    },
    decisions: [
        {
            kind: 'trouble',
            title: '걷기를 스쿼트로 잘못 센 문제',
            problem: '카메라와의 거리가 바뀌면 다리를 편 채 걸어도 화면 속 골반 높이가 달라져 횟수가 올라가거나, 이동 뒤 실제 스쿼트를 놓쳤습니다.',
            solution: '반복을 확정하기 전에 선 자세 대비 허벅지 비율이 줄었는지와 무릎이 굽었는지를 함께 확인합니다. 다리를 펴고 약 0.5초 서 있으면 그 위치에서 기준을 다시 잡습니다.',
            result: '카메라 높이 4가지 조건을 좌표로 재현해, 수정 전 3개 조건에서 틀리던 횟수가 수정 후 모두 이동 0회, 스쿼트 2회로 맞았습니다.',
        },
        {
            title: '촬영 거리와 키에 흔들리지 않는 깊이',
            problem: '사람마다 키와 촬영 거리가 달라 화면 속 길이를 그대로 비교할 수 없습니다.',
            solution: '엉덩이가 내려간 거리를 어깨에서 발목까지의 길이로 나눠 비교하고, 세트의 첫 반복을 기준으로 삼습니다.',
            result: '기준점이 가려지거나 몸이 화면을 벗어나면 비교하지 않고 판정을 보류합니다.',
        },
        {
            title: '카메라를 한 번만 여는 구조',
            problem: '분석과 녹화를 따로 하면 카메라를 두 번 열어야 하고 발열이 커집니다.',
            solution: 'Swift·AVFoundation 모듈에서 분석 중인 프레임을 녹화에도 쓰고, 초당 약 15회만 분석하며 휴식 중에는 카메라를 끕니다.',
            result: '세트 영상은 HEVC로 기록합니다. 휴식 뒤 카메라 재시작은 실기기에서 추가 검증하고 있습니다.',
        },
        {
            kind: 'trouble',
            title: '비밀번호를 바꿔도 남아 있던 로그인',
            problem: '비밀번호 변경이나 탈퇴 뒤에도 이전 접근 토큰이 만료까지 최대 15분 유효했고, 로그인 실패 횟수는 서버가 재시작되면 사라졌습니다.',
            solution: '계정별 세션 번호를 토큰과 대조해 이전 토큰을 즉시 거부하고, 실패 횟수와 보안 사건을 DB에 기록합니다. 접근 토큰은 15분, 로그인 유지 토큰은 30일이며 이미 사용한 유지 토큰의 재사용도 검사합니다.',
            result: '자동 검사에서 즉시 차단과 재시작 뒤 잠금 유지를 확인했습니다.',
        },
    ],
    flow: {
        title: '운동 결과가 저장되는 흐름',
        steps: [
            {title: '카메라 촬영', text: 'Swift·AVFoundation으로 프레임을 받습니다'},
            {title: '관절 인식', text: '기기 안에서 MediaPipe로 33개 관절을 찾습니다'},
            {title: '자세 판정', text: '웹과 공유하는 JavaScript 규칙으로 반복과 깊이를 계산합니다'},
            {title: '기기 저장', text: 'SQLite에 운동 결과를 먼저 남깁니다'},
            {title: '계정 저장', text: 'FastAPI가 결과 수치만 PostgreSQL에 저장합니다'},
        ],
    },
    stack: [
        {title: '앱', items: ['React Native', 'Expo', 'TypeScript', 'SQLite']},
        {title: '카메라·분석', items: ['Swift', 'AVFoundation', 'MediaPipe']},
        {title: '판정 규칙', items: ['JavaScript', 'Vite (웹 검증)']},
        {title: '백엔드', items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic']},
        {title: '데이터', items: ['PostgreSQL']},
    ],
};
