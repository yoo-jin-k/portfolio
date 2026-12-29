import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import App from './App';
import {expectNoPhoneNumber} from './expectNoPhoneNumber';
import {profile, focusCards, focusIntro, navItems} from './data/profile';
import {careerIntro, experiences, pastCareers} from './data/experience';
import {education} from './data/education';
import {skillGroups} from './data/skills';
import {ongoingProjects, featuredProjects, ongoingNote, pastNote} from './data/projects';
import {projectPath} from './data/projectDetails';

test('원페이지 섹션과 앵커 메뉴가 렌더링된다', () => {
    render(<App />);
    expect(screen.getByRole('heading', {level: 1, name: '김유진 백엔드 개발자 포트폴리오'})).toBeInTheDocument();
    expect(document.querySelector('.topbar__name')?.textContent).toBe('Yooj');
    expect(screen.getByRole('link', {name: 'Yooj 홈'})).toHaveAttribute('href', '#home');
    ['experience', 'projects', 'skills', 'contact'].forEach((id) => {
        expect(document.getElementById(id)).not.toBeNull();
        expect(document.querySelector('.topbar a[href="#' + id + '"]')).not.toBeNull();
    });
    expect(document.getElementById('ongoing')).not.toBeNull();
});

test('생년월일과 옛 메일 주소, 전화번호가 화면에 없다', () => {
    const {container} = render(<App />);
    expect(container.textContent).not.toMatch(/940811/);
    expect(container.innerHTML).not.toContain('dbwls_0811');
    expectNoPhoneNumber(container);
    expect(screen.getByRole('link', {name: 'dbwls.g4o8@gmail.com'})).toHaveAttribute('href', 'mailto:dbwls.g4o8@gmail.com');
});

function checkFields(root: Element, data: unknown, key = '') {
    if (typeof data === 'string') {
        switch (key) {
            case 'url':
            case 'github':
            case 'resumePdf':
                expect(Array.from(root.querySelectorAll('a'), (a) => a.getAttribute('href'))).toContain(data);
                break;
            case 'slug':
                expect(root.querySelector('.detail-link')).toHaveAttribute('href', projectPath(data));
                break;
            case 'image':
                expect(root.querySelector('img')).toHaveAttribute('src', data);
                break;
            case 'imageAlt':
                expect(root.querySelector('img')).toHaveAttribute('alt', data);
                break;
            case 'resumeFileName':
                expect(root.querySelector('a[download]')).toHaveAttribute('download', data);
                break;
            case 'subtitle':
                expect(root.textContent).not.toContain(data);
                break;
            default:
                expect(root.textContent).toContain(data);
        }
    } else if (data && typeof data === 'object') {
        Object.entries(data).forEach(([field, value]) => checkFields(root, value, field));
    }
}
test('소개, 경력, 교육, 기술과 프로젝트 카드별 원문 및 링크를 보존한다', () => {
    const {container} = render(<App />);
    const {artPlaceholder, ...visibleProfile} = profile;
    checkFields(container, visibleProfile);
    const about = container.querySelector('#about')!;
    expect(about.querySelector('h2')).toHaveTextContent('BACKEND DEV.');
    expect(about.querySelector('h2 + h3')).toBeNull();
    expect(about).not.toHaveTextContent(artPlaceholder);
    expect(about).not.toHaveTextContent('SKILLS');
    expect(about.querySelector('.tiles')).toBeNull();
    const experience = container.querySelector('#experience')!;
    checkFields(experience, [experiences, pastCareers, careerIntro]);
    expect(experience).not.toHaveTextContent('이전 경력 — 웹 퍼블리싱과 프론트엔드 개발로 시작했습니다');
    checkFields(container.querySelector('#skills')!, [education, skillGroups]);
    checkFields(container.querySelector('#projects')!, [ongoingNote, pastNote]);
    checkFields(container.querySelector('#collection')!, [
        focusIntro,
        ...focusCards.map(({title, text, icon}) => [title, text, icon]),
    ]);
    checkFields(
        container.querySelector('nav')!,
        navItems.map((n) => n.label),
    );
    const cards = container.querySelectorAll('#projects article');
    const data = [...ongoingProjects, ...featuredProjects];
    expect(cards).toHaveLength(data.length);
    data.forEach((p, i) => checkFields(cards[i], p));
});
test('완료 필터에서도 배지를 누르면 진행 중 카드로 이동할 수 있다', () => {
    const {container} = render(<App />);
    fireEvent.click(screen.getByRole('button', {name: '완료'}));
    expect(container.querySelectorAll('.detail-link')).toHaveLength(featuredProjects.length);
    fireEvent.click(screen.getByRole('link', {name: profile.nowBadge}));
    expect(container.querySelectorAll('.detail-link')).toHaveLength(ongoingProjects.length);
});

test('API 응답 예시는 시안과 같은 JSON으로 다시 재생된다', () => {
    const {container} = render(<App />);
    const response = container.querySelector('.api-response code')!;
    const expected = {
        role: 'Backend Developer',
        experience: '4년 5개월',
        stack: ['Java', 'Spring Boot', 'Spring Data JPA'],
        domain: ['원가', '결재', '자금', '연차'],
        now: '사내 EMS 기능 확장',
    };
    expect(JSON.parse(response.textContent!)).toEqual(expected);
    fireEvent.click(screen.getByRole('button', {name: '개발자 정보 API 요청 다시 보내기'}));
    expect(container.querySelector('.api-panel')).toHaveClass('playing');
    expect(JSON.parse(response.textContent!)).toEqual(expected);
});
