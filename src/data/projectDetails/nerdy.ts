import {ProjectDetail} from './types';
import main from '../../assets/projects/nerdy/main.webp';
import header from '../../assets/projects/nerdy/header-grid.webp';
import mobile from '../../assets/projects/nerdy/mobile.webp';

// 저장소 이름의 githun은 실제 저장소 이름입니다. 저장소 이름을 바꾸면 아래 주소도 함께 바꿉니다.
export const nerdy: ProjectDetail = {
    slug: 'nerdy',
    name: 'NERDY 리뉴얼',
    label: '개인 작업 · 퍼블리싱',
    tagline: '모바일을 먼저 생각해 다시 설계한 쇼핑몰',
    lead:
        '기존 쇼핑몰의 복잡한 구성을 규칙적인 그리드로 정리한 리뉴얼 연습 작업입니다. ' +
        '젊은 사용자층이 많이 쓰는 모바일을 기준으로 디자인하고 반응형으로 구현했습니다.',
    facts: [
        {label: '기간', value: '디자인 4일 · 퍼블리싱 5일'},
        {label: '형태', value: '개인 리뉴얼 작업'},
        {label: '맡은 일', value: '디자인 · 퍼블리싱'},
        {label: '기준 화면', value: '모바일 375 · PC 1920'},
    ],
    links: [{label: 'GitHub에서 코드 보기', url: 'https://github.com/yoo-jin-k/NERDY.githun.io'}],
    hero: {src: main, alt: '노트북에 표시된 NERDY 리뉴얼 PC 화면', width: 1481, height: 698},
    status: [
        {label: '만든 범위', value: 'XD로 화면을 디자인하고 메인과 상품 상세 화면을 퍼블리싱했습니다.'},
        {label: '안내', value: '학습용으로 만든 비공식 리뉴얼이며 해당 브랜드와 관련이 없습니다.'},
    ],
    problems: [
        {title: '복잡한 화면 구성', text: '메뉴와 상품 정보가 많아 한눈에 파악하기 어려웠습니다.'},
        {title: '작은 화면에서의 사용', text: '모바일에서도 상품과 메뉴를 쉽게 찾을 수 있어야 합니다.'},
    ],
    approaches: [
        {title: '규칙적인 그리드', text: '메뉴와 상품을 같은 간격의 칸으로 정리했습니다.'},
        {title: '모바일 우선 설계', text: '작은 화면을 먼저 디자인하고 큰 화면으로 넓혔습니다.'},
    ],
    features: [
        {title: '그리드로 정리한 헤더', points: ['메뉴를 같은 크기의 칸으로 배치', '로고와 주요 메뉴를 구분선으로 정리'], media: {src: header, alt: '같은 크기의 칸으로 나눈 헤더 메뉴', width: 1600, height: 220}},
        {title: '모바일 화면', points: ['큰 이미지와 넓은 터치 영역', '전체 메뉴와 매장 정보를 한 화면에 정리', '모바일에서는 스크롤 이벤트 제거'], media: {src: mobile, alt: '모바일 메인과 전체 메뉴 화면', width: 1200, height: 1029}},
    ],
    decisionsTitle: '디자인과 퍼블리싱 기준',
    decisions: [
        {title: '이미지 대신 실제 텍스트', problem: '글자를 이미지로 넣으면 검색과 화면 낭독이 어렵습니다.', solution: '글자는 텍스트로 마크업해 웹 접근성과 표준을 지키려 했습니다.'},
        {title: '포인트 색은 중요한 곳에만', problem: '색이 많으면 중요한 정보가 잘 보이지 않습니다.', solution: '검정과 흰색을 기본으로 두고, 보라색(#9201FF)은 중요한 글자에 사용했습니다.'},
    ],
    stack: [
        {title: '퍼블리싱', items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery']},
        {title: '라이브러리', items: ['Swiper', 'dotdotdot']},
        {title: '디자인', items: ['Adobe XD']},
    ],
};
