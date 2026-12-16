import {ProjectDetail} from './types';
import main from '../../assets/projects/basic-blog/main.webp';
import erd from '../../assets/projects/basic-blog/erd.webp';
import login from '../../assets/projects/basic-blog/img1.webp';
import join from '../../assets/projects/basic-blog/img5.webp';
import owner from '../../assets/projects/basic-blog/img7.webp';
import category from '../../assets/projects/basic-blog/img10.webp';
import categoryList from '../../assets/projects/basic-blog/img11.webp';
import post from '../../assets/projects/basic-blog/img9.webp';

// 근거: yoo-jin-k/basicBlog 저장소 코드
export const basicBlog: ProjectDetail = {
    slug: 'basic-blog',
    name: 'Basic Blog',
    label: '개인 프로젝트 · 완료',
    tagline: '회원마다 자기 주소를 갖는 개인 블로그',
    lead:
        '가입하면 회원 ID가 블로그 주소가 되고, 카테고리를 만들어 글을 쓸 수 있습니다. ' +
        '기본 CRUD를 여러 테이블이 연결된 서비스로 넓혀 연습한 프로젝트입니다.',
    facts: [
        {label: '기간', value: '2022.09.02 – 09.09'},
        {label: '형태', value: '개인 프로젝트'},
        {label: '맡은 일', value: '설계 · 백엔드 · 화면 전체'},
        {label: '사용자', value: '블로그 주인 · 방문자'},
    ],
    links: [{label: 'GitHub에서 코드 보기', url: 'https://github.com/yoo-jin-k/basicBlog'}],
    hero: {src: main, alt: 'Basic Blog의 회원 블로그 화면', width: 1118, height: 663},
    status: [
        {label: '만든 범위', value: '테이블 설계와 Spring 백엔드, JSP 화면을 일주일 동안 혼자 만들었습니다.'},
        {label: '현재 상태', value: '학습용으로 완료한 프로젝트입니다. 코드는 GitHub에서 볼 수 있습니다.'},
    ],
    problems: [
        {title: '회원마다 다른 블로그', text: '주소에 적힌 ID에 맞는 블로그와 글, 카테고리를 보여 줘야 합니다.'},
        {title: '주인과 방문자 구분', text: '같은 화면이라도 블로그 주인에게만 관리 메뉴가 필요합니다.'},
    ],
    approaches: [
        {title: 'ID를 주소로 사용', text: '주소의 ID가 있는지 확인한 뒤 그 회원의 블로그를 불러옵니다.'},
        {title: '주인에게만 관리 버튼', text: '로그인한 회원과 블로그 주인을 비교해 관리 버튼을 표시합니다.'},
    ],
    features: [
        {title: '로그인 상태에 맞는 첫 화면', points: ['로그인 전에는 로그인과 회원가입 표시', '로그인 후에는 로그아웃과 내 블로그 표시'], media: {src: login, alt: '로그인 전과 후의 첫 화면 비교', width: 801, height: 263}},
        {title: '회원가입 아이디 확인', points: ['빈 아이디 입력 안내', 'Ajax로 이미 쓰는 아이디인지 확인'], media: {src: join, alt: '사용할 수 있는 아이디와 중복 아이디 안내 화면', width: 804, height: 406}},
        {title: '블로그 주인 확인', points: ['주인에게는 내 블로그 관리 버튼 표시', '방문자에게는 버튼을 숨김'], media: {src: owner, alt: '블로그 주인과 방문자 화면의 관리 버튼 차이', width: 534, height: 338}},
        {title: '카테고리 관리', points: ['카테고리 추가와 삭제', '카테고리별 글 수 확인'], media: {src: category, alt: '카테고리를 추가하고 삭제하는 화면', width: 617, height: 293}},
        {title: '카테고리별 글 목록', points: ['카테고리를 누르면 해당 글만 표시'], media: {src: categoryList, alt: '카테고리를 골라 글 목록을 보는 화면', width: 869, height: 483}},
        {title: '글 보기', points: ['글 제목을 누르면 본문 영역만 변경', '블로그 제목과 로고 이미지 변경'], media: {src: post, alt: '선택한 글이 위쪽 본문 영역에 표시된 화면', width: 869, height: 483}},
    ],
    decisionsTitle: '구현 방식',
    decisions: [
        {
            title: '회원 ID로 블로그 찾기',
            problem: '존재하지 않는 ID로 들어와도 화면이 깨지지 않아야 합니다.',
            solution: '주소의 ID가 있는지 먼저 확인합니다. 있으면 회원 번호로 블로그 정보, 카테고리, 글을 조회하고, 없으면 안내 화면을 보여 줍니다.',
        },
        {
            title: '본문만 바꿔 글 보기',
            problem: '글을 고를 때마다 블로그 전체를 다시 불러올 필요가 없습니다.',
            solution: '글 번호를 Ajax로 보내 제목과 본문을 JSON으로 받고, 본문 영역만 바꿉니다.',
        },
    ],
    diagram: {src: erd, alt: 'Basic Blog ERD. 회원, 블로그, 카테고리, 글, 댓글 테이블의 관계', caption: 'Basic Blog ERD (테이블 5개)', width: 769, height: 305},
    stack: [
        {title: '백엔드', items: ['Java', 'Spring MVC', 'MyBatis']},
        {title: '데이터', items: ['Oracle']},
        {title: '화면', items: ['JSP', 'jQuery', 'Ajax', 'CSS']},
    ],
};
