import {ProjectDetail} from './types';
import main from '../../assets/projects/moongkle/main.webp';
import layout from '../../assets/projects/moongkle/layout.webp';
import detail from '../../assets/projects/moongkle/detail.webp';
import menu from '../../assets/projects/moongkle/menu.webp';
import banner from '../../assets/projects/moongkle/banner.webp';

export const moongkle: ProjectDetail = {
    slug: 'moongkle',
    name: 'MOONGKLE 리뉴얼',
    label: '개인 작업 · 퍼블리싱',
    tagline: '심플한 인상을 살려 깔끔하게 정리한 쇼핑몰',
    lead:
        '화장품 쇼핑몰의 심플한 이미지를 살려 메뉴와 화면 구성을 다시 정리한 리뉴얼 연습 작업입니다. ' +
        'SCSS로 스타일을 나누고 화면 크기에 맞춰 배치가 바뀌도록 구현했습니다.',
    facts: [
        {label: '기간', value: '5일'},
        {label: '형태', value: '개인 리뉴얼 작업'},
        {label: '맡은 일', value: '디자인 · 퍼블리싱'},
        {label: '화면', value: '메인 · 목록 · 상세 · 로그인'},
    ],
    links: [{label: 'GitHub에서 코드 보기', url: 'https://github.com/yoo-jin-k/moongkle.github.io'}],
    hero: {src: main, alt: '노트북에 표시된 MOONGKLE 리뉴얼 PC 화면', width: 1600, height: 754},
    status: [
        {label: '만든 범위', value: '메인, 상품 목록, 상품 상세, 로그인 화면을 디자인하고 퍼블리싱했습니다.'},
        {label: '안내', value: '학습용으로 만든 비공식 리뉴얼이며 해당 브랜드와 관련이 없습니다.'},
    ],
    problems: [
        {title: '흩어진 메뉴', text: '메뉴가 많고 복잡해 원하는 곳을 찾기 어려웠습니다.'},
        {title: '화면마다 다른 배너 비율', text: 'PC용 배너를 줄이기만 하면 모바일에서 글자를 읽기 어렵습니다.'},
    ],
    approaches: [
        {title: '상단 메뉴로 정리', text: '메뉴를 네 묶음으로 정리해 상단에 배치했습니다.'},
        {title: '화면별 배너 제작', text: 'PC와 모바일 크기의 배너를 따로 만들었습니다.'},
    ],
    features: [
        {title: '규칙적인 상품 배치', points: ['넓은 여백과 일정한 그리드', '상품 이미지가 먼저 보이는 구성'], media: {src: layout, alt: '상품이 일정한 간격으로 배치된 메인 화면', width: 900, height: 1360}},
        {title: '상품 상세 화면', points: ['제품 특징과 사용 방법을 순서대로 배치', '긴 설명을 이미지와 짧은 글로 구분'], media: {src: detail, alt: '제품 특징과 사용법을 정리한 상세 화면', width: 900, height: 1062}},
        {title: '정리한 상단 메뉴', points: ['마이페이지, 쇼핑, 공지, Q&A로 구분'], media: {src: menu, alt: 'MY PAGE, SHOPPING, NOTICE, Q&A로 정리한 메뉴', width: 337, height: 61}},
        {title: '화면 크기에 맞춘 배너', points: ['PC와 모바일용 이미지를 따로 제작', 'Bootstrap Carousel로 배너 전환'], media: {src: banner, alt: 'PC용과 모바일용으로 나눈 배너', width: 1259, height: 751}},
    ],
    decisionsTitle: '디자인과 퍼블리싱 기준',
    decisions: [
        {title: 'SCSS로 화면별 스타일 분리', problem: 'CSS가 길어질수록 고칠 곳을 찾기 어렵습니다.', solution: '메인, 목록, 상세, 로그인 화면의 SCSS 파일을 나눠 수정할 곳을 찾기 쉽게 했습니다.'},
        {title: '세 가지 색으로 통일', problem: '색이 많아지면 제품보다 화면 장식이 먼저 보입니다.', solution: '#333333, #BABABA, #FFFFFF를 기본으로 사용해 제품 이미지에 시선이 가도록 했습니다.'},
    ],
    stack: [
        {title: '퍼블리싱', items: ['HTML5', 'SCSS', 'JavaScript', 'jQuery']},
        {title: '라이브러리', items: ['Bootstrap']},
    ],
};
