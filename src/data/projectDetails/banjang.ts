// 근거: banjang_docs GitBook (README, planning/features, design/architecture, quality/qa, screens/user-flow)
// 이미지는 아직 없습니다. 화면이 생기면 hero와 features의 media를 채웁니다.
import {ProjectDetail} from './types';

export const banjang: ProjectDetail = {
    slug: 'banjang',
    name: '반장 (Banjang)',
    label: '개인 프로젝트 · 진행 중',
    tagline: 'AI 코딩 에이전트에게 맡긴 일을 테스트와 승인으로 관리하는 로컬 엔진',
    lead: 'AI 코딩 에이전트에 작업을 맡기면 결과가 맞는지 계속 지켜봐야 하고, 중간에 멈추면 어디까지 진행됐는지 알기 어렵습니다. 작업 순서를 YAML로 정하고, 테스트와 사람 승인을 통과해야 다음 단계로 넘어가며, 모든 실행을 기록하는 엔진을 만들고 있습니다.',
    facts: [
        {label: '기간', value: '2026.12 – 현재'},
        {label: '형태', value: '개인 프로젝트 (로컬 명령줄 도구)'},
        {label: '범위', value: '설계 · 엔진 구현 · 검증'},
        {label: '단계', value: '가능성 확인(PoC) 5단계 완료'},
    ],
    links: [{label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/banjang/'}],
    status: [
        {label: '현재 상태', value: '가능성 확인(PoC) 5단계를 마쳤습니다. 연습용 저장소에서 Worktree 분리, 에이전트 실행, 테스트 실패 후 재요청, 이벤트 기록까지 확인했습니다.'},
        {label: '만든 방식', value: 'LangGraph나 CrewAI 같은 에이전트 프레임워크 없이 상태 머신과 재시도 규칙을 직접 설계합니다. 설계 결정과 검증 기준은 직접 정했고, 구현에는 AI 코딩 도구를 활용했습니다.'},
        {label: '남은 일', value: '상태 머신 기반 정식 엔진, 중단 후 이어서 실행, 사람 승인 대기와 병합, Electron과 React로 만드는 데스크톱 화면을 개발할 예정입니다.'},
    ],
    problems: [
        {title: '멈추거나 끝없이 재시도해도 알기 어렵다', text: '에이전트가 같은 실패를 반복하거나 응답 없이 멈춰도 사람이 계속 지켜봐야 합니다.'},
        {title: '테스트를 통과하지 못한 변경이 섞인다', text: '에이전트가 고친 코드를 확인하지 않으면 실패한 변경이 그대로 남습니다.'},
        {title: '꺼지면 처음부터 다시 해야 한다', text: '프로그램이 중간에 꺼지면 어디까지 진행됐는지 알기 어렵습니다.'},
    ],
    approaches: [
        {title: '엔진이 재시도와 시간을 감시', text: '재시도는 최대 2회, 실행마다 시간 제한을 두고, 다시 해도 결과가 같은 실패는 재시도하지 않습니다.'},
        {title: '테스트와 승인 관문', text: '테스트 실행과 통과 판정은 엔진이 맡습니다. 사람이 승인한 뒤 병합하는 단계는 개발 예정입니다.'},
        {title: '모든 실행을 이벤트로 기록', text: '각 단계의 시작과 결과를 SQLite에 남겨 마지막 지점부터 이어 갈 수 있게 합니다.'},
    ],
    features: [
        {
            title: '작업 순서표',
            points: [
                '작업 순서를 YAML로 정의하고 실행 전에 형식을 검사하도록 설계',
                '단계별 의존 관계를 적으면 엔진이 실행 순서를 계산하도록 설계',
                '계획, 구현, 테스트, 리뷰, 승인 순서로 진행 (승인과 병합은 개발 예정)',
            ],
        },
        {
            title: '원본 보호',
            points: [
                '작업마다 전용 Git Worktree와 브랜치 생성',
                '에이전트에는 파일 읽기와 편집만 허용하고 셸 명령은 차단',
                '실행 전후 원본 폴더의 HEAD와 변경 목록이 같은지 확인',
            ],
        },
        {
            title: '실패 후 재요청',
            points: [
                '테스트가 실패하면 실패 로그를 붙여 다시 수정 요청',
                '재시도는 최대 2회',
                '사용량 제한, 실행 불가처럼 다시 해도 같은 실패는 재시도하지 않음',
            ],
        },
        {
            title: '실행 기록',
            points: [
                '실행 시작부터 종료까지 각 단계를 SQLite에 이벤트로 저장',
                '응답에서 성공 여부, 턴 수, 소요 시간을 읽어 기록',
                '중단 후 이어서 실행은 개발 예정',
            ],
        },
    ],
    metrics: {
        note: '2026년 12월 20일 가능성 확인(PoC) 기준',
        items: [
            {value: '5단계', label: 'PoC 완료 단계'},
            {value: '16개', label: '자동 테스트 (실제 AI 호출 없음)'},
            {value: '10개', label: '한 번의 실행에서 기록된 이벤트'},
            {value: '2회', label: '최대 재시도'},
        ],
    },
    decisions: [
        {
            title: 'AI 도구를 비대화형 모드로 실행',
            problem: 'AI 도구를 터미널 화면 그대로 띄우면 출력 글자를 보고 진행 상태를 추측해야 합니다.',
            solution: '비대화형 모드를 하위 프로세스로 실행하고 종료 코드와 JSON 결과로 상태를 확정합니다. 실행마다 시간 제한을 두어 응답이 멈춰도 엔진이 계속 기다리지 않습니다.',
            result: 'PoC에서 응답의 성공 여부, 턴 수, 소요 시간을 읽어 다음 단계를 정했습니다.',
        },
        {
            title: '외부 명령 결과를 네 가지로 나누기',
            problem: '작업 실패와 실행 자체의 실패를 구분하지 않으면, 다시 해도 소용없는 환경 문제에 AI 사용량을 낭비합니다.',
            solution: '성공, 명령 실패, 실행 불가, 시간 초과로 나눠 받고 명령 실패만 재시도 대상으로 봅니다. 명령은 셸을 거치지 않고 인자 목록으로 넘겨, AI가 만든 문자열이 다른 명령으로 해석되지 않게 했습니다.',
            result: '네 가지 경우를 각각 실행해 분류가 맞는 것을 확인했습니다.',
        },
        {
            title: '테스트 판정은 엔진이 맡기',
            problem: '원본 보호를 위해 에이전트의 셸 명령을 막아 두면, 에이전트가 스스로 테스트를 실행할 수 없습니다.',
            solution: '테스트 실행과 통과 판정은 엔진이 맡고, 실패하면 실패 로그를 붙여 다시 요청합니다.',
            result: '지시에 없던 요구사항을 테스트에만 넣어 첫 시도를 실패시킨 뒤, 두 번째 시도에서 테스트 4개가 통과했습니다.',
        },
        {
            title: '프레임워크 없이 엔진 핵심을 직접 구현',
            problem: '에이전트 프레임워크를 쓰면 빠르지만, 상태 전이와 재시도 규칙을 직접 설계하고 설명하기 어렵습니다.',
            solution: '상태 머신은 Enum과 전이표로, 실행 순서는 표준 라이브러리 graphlib으로, 저장은 SQLite(WAL)와 SQLAlchemy로 직접 구성합니다.',
            result: '상태 머신 기반 정식 엔진은 PoC 다음 단계에서 구현합니다.',
        },
    ],
    flow: {
        title: '작업 하나가 처리되는 흐름',
        steps: [
            {title: '작업 등록', text: 'YAML 순서표와 요청을 지정합니다'},
            {title: 'Worktree 생성', text: '원본과 분리된 작업 폴더를 만듭니다'},
            {title: '계획과 구현', text: '에이전트가 비대화형 모드로 수정합니다'},
            {title: '테스트', text: '엔진이 실행하고 실패하면 다시 요청합니다'},
            {title: '승인과 병합', text: '사람이 승인하면 병합합니다 (예정)'},
        ],
    },
    stack: [
        {title: '엔진', items: ['Python 3.12', 'uv', 'asyncio', 'Pydantic v2', 'Typer', 'structlog']},
        {title: '실행 관리', items: ['상태 머신 (Enum 전이표)', 'graphlib', 'Git Worktree']},
        {title: '저장', items: ['SQLite (WAL)', 'SQLAlchemy 2.0', 'Alembic']},
        {title: '품질', items: ['pytest', 'ruff', 'pyright']},
        {title: '화면 (예정)', items: ['Electron', 'React', 'TypeScript', 'Tailwind']},
    ],
};
