import {ProjectDetail} from './types';
import main from '../../assets/projects/petner/main.webp';
import erd from '../../assets/projects/petner/erd.webp';
import guard from '../../assets/projects/petner/admin-guard.webp';
import comments from '../../assets/projects/petner/comments.webp';
import findPet from '../../assets/projects/petner/find-pet.webp';
import map from '../../assets/projects/petner/map.webp';
import chat from '../../assets/projects/petner/chat.webp';
import kakao from '../../assets/projects/petner/kakao-login.webp';

// 근거: kostapetner/petner README와 커밋 기록.
// 맡은 일은 본인 확인 내용(화면 디자인·DB 설계, 관리자·공지·Q&A·게시판 댓글)을 기준으로 적었습니다.
export const petner: ProjectDetail = {
    slug: 'petner',
    name: 'Petner',
    label: '팀 프로젝트 · KOSTA 과정',
    tagline: '이웃과 함께 반려동물을 돌보는 위치 기반 매칭 플랫폼',
    lead:
        'Pet과 Partner를 합친 이름으로, 보호자와 펫시터가 서로 협력해 반려동물을 돌보자는 뜻입니다. ' +
        '사용자 위치를 기준으로 주변의 펫시터와 돌봄이 필요한 반려동물을 찾을 수 있습니다.',
    facts: [
        {label: '기간', value: '2022.10.20 – 12.22'},
        {label: '형태', value: '팀 프로젝트 (5명)'},
        {label: '맡은 일', value: '디자인 · DB 설계 · 관리자 · 게시판'},
        {label: '사용자', value: '보호자 · 펫시터 · 관리자'},
    ],
    links: [{label: 'GitHub에서 코드 보기', url: 'https://github.com/kostapetner/petner'}],
    hero: {src: main, alt: 'Petner 메인 화면', width: 1066, height: 690},
    status: [
        {label: '맡은 일', value: '서비스 전체 화면 디자인과 DB 설계를 맡았습니다. 개발은 관리자 페이지와 공지사항, Q&A, 게시판 댓글을 맡아 목록·검색·페이징, 파일 첨부, 댓글, 회원 관리를 구현했습니다.'},
        {label: '함께한 일', value: '개발 브랜치 병합과 최종 정리, SQL 파일 통합, README 작성에도 참여했습니다.'},
        {label: '팀이 만든 기능', value: '카카오 로그인, 지도 검색, 1:1 채팅 등은 팀원이 개발했습니다. 아래 기능 소개에서 맡은 일과 구분했습니다.'},
    ],
    problems: [
        {title: '늘어나는 돌봄 수요', text: '반려동물 가구가 늘면서 펫시터를 찾는 사람도 많아졌습니다.'},
        {title: '무거운 전문 업체 서비스', text: '짧은 돌봄이 필요할 때 이웃에게 가볍게 부탁할 방법이 필요했습니다.'},
    ],
    approaches: [
        {title: '가까운 이웃과 연결', text: '위치를 기준으로 주변의 펫시터와 반려동물을 보여 줍니다.'},
        {title: '누구나 참여', text: '보호자와 이웃도 직접 펫시팅에 참여하고 채팅으로 이야기할 수 있습니다.'},
    ],
    features: [
        {
            title: '맡은 기능: 관리자 페이지',
            points: ['회원 목록·상세·수정과 블랙 회원 관리', '공지·Q&A·이벤트 글을 관리자 화면에서 통합 관리', '체크한 글을 한 번에 삭제', '관리자 권한이 있는 회원에게만 메뉴 표시'],
            media: {src: guard, alt: '권한이 없는 회원이 관리자 페이지에 접근했을 때의 안내 화면', width: 1168, height: 1021},
        },
        {
            title: '맡은 기능: 게시판 댓글',
            points: ['Ajax로 화면을 새로 고치지 않고 댓글 등록', '작성자와 관리자만 댓글 수정·삭제', '글 아래에서 바로 댓글 목록 확인'],
            media: {src: comments, alt: '이벤트 글 아래에서 댓글을 쓰고 고치는 화면', width: 1301, height: 787},
        },
        {
            title: '팀 기능: 돌봐줄 동물 찾기',
            points: ['조건을 체크하면 새로 고침 없이 결과 변경', 'Ajax GET 방식으로 목록 조회'],
            media: {src: findPet, alt: '조건을 골라 돌봐줄 동물을 찾는 화면', width: 1600, height: 632},
        },
        {
            title: '팀 기능: 내 주변 찾기',
            points: ['Kakao Map API로 주변 결과 표시', '우편번호 앞 3자리로 시·군·구까지 검색'],
            media: {src: map, alt: '지도에 주변 결과가 표시된 화면', width: 1238, height: 1136},
        },
        {
            title: '팀 기능: 1:1 채팅',
            points: ['WebSocket으로 양방향 메시지 전송', '채팅방과 메시지를 DB에 저장'],
            media: {src: chat, alt: '보호자와 펫시터의 1:1 채팅 화면', width: 1400, height: 1135},
        },
        {
            title: '팀 기능: 로그인',
            points: ['Spring Security로 비밀번호 암호화', '카카오 로그인과 쿠키·세션 로그인 유지'],
            media: {src: kakao, alt: '일반 로그인과 카카오 로그인 화면', width: 1400, height: 600},
        },
    ],
    decisionsTitle: '맡은 기능의 구현 방식',
    decisions: [
        {
            title: '댓글을 쓸 때마다 화면이 새로 고쳐지지 않게',
            problem: '댓글 하나를 등록할 때마다 글 전체를 다시 불러오면 읽던 위치를 잃습니다.',
            solution: 'Ajax로 댓글을 저장하고, 성공하면 댓글 목록 부분만 다시 불러와 바꿉니다.',
        },
        {
            title: '공지·Q&A 목록의 공통 흐름',
            problem: '게시판마다 검색어와 페이지 번호를 함께 다뤄야 합니다.',
            solution: '현재 페이지와 검색 조건을 받아 목록을 조회하는 흐름을 두 게시판에 같은 방식으로 적용했습니다.',
        },
        {
            title: '첨부 파일 이름 충돌 방지',
            problem: '서로 다른 회원이 같은 이름의 파일을 올릴 수 있습니다.',
            solution: '팀에서는 서버에 저장할 파일 이름을 10자리 임의 문자열로 만들어 원래 이름과 분리했습니다.',
        },
    ],
    diagram: {src: erd, alt: 'Petner 데이터베이스 ERD. 회원, 반려동물, 돌봄 신청, 채팅, 게시판 테이블의 관계', caption: 'Petner ERD (직접 설계)', width: 2000, height: 1626},
    stack: [
        {title: '백엔드', items: ['Java', 'Spring MVC', 'Spring Security', 'MyBatis', 'WebSocket', 'AOP']},
        {title: '데이터', items: ['Oracle']},
        {title: '화면', items: ['JSP', 'jQuery', 'Ajax', 'HTML/CSS']},
        {title: '외부 서비스', items: ['카카오 로그인', 'Kakao Map API', '우편번호 API', 'Gmail SMTP']},
        {title: '협업', items: ['GitHub', 'Notion', 'Figma']},
    ],
};
