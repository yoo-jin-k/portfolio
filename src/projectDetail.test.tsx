import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import App from './App';
import ProjectDetailPage from './components/project/ProjectDetailPage';
import {findProjectByPath, projectDetails, projectPath} from './data/projectDetails';
import pages from './data/projectDetails/pages.json';
import {mainProjectSlugs} from './data/projects';

test('메인에 보이는 모든 프로젝트가 상세 페이지로 이어진다', () => {
    render(<App/>);
    const hrefs = Array.from(document.querySelectorAll('#projects .detail-link')).map((a) => a.getAttribute('href'));
    // '그 외 작업' 목록은 메인에서 숨겨 두었으므로 진행 중·완료 카드만 확인합니다.
    expect(hrefs).toEqual(mainProjectSlugs.map(projectPath));
    mainProjectSlugs.forEach((slug) => expect(projectDetails.some((d) => d.slug === slug)).toBe(true));
});

test('배포용 HTML 목록과 상세 데이터의 slug가 같다', () => {
    expect(pages.map((p) => p.slug)).toEqual(projectDetails.map((p) => p.slug));
});

test('주소로 프로젝트를 찾고, 없는 주소는 찾지 않는다', () => {
    expect(findProjectByPath('/projects/movrit/')?.slug).toBe('movrit');
    expect(findProjectByPath('/projects/movrit')?.slug).toBe('movrit');
    expect(findProjectByPath('/projects/unknown/')).toBeUndefined();
    expect(findProjectByPath('/')).toBeUndefined();
});

test.each(projectDetails.map((p) => [p.slug, p] as const))('%s 상세 페이지의 메뉴와 섹션이 연결된다', (_, project) => {
    const {container} = render(<ProjectDetailPage project={project}/>);
    expect(screen.getByRole('heading', {level: 1, name: project.name})).toBeInTheDocument();
    const nav = screen.getByRole('navigation', {name: '프로젝트 상세 이동'});
    within(nav).getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('#')).forEach((a) => {
        expect(container.querySelector(a.getAttribute('href') as string)).not.toBeNull();
    });
    expect(within(nav).getByRole('link', {name: '프로젝트 목록'})).toHaveAttribute('href', '/#projects');
});

test('GitBook 문서 링크가 진행 중 프로젝트 상세 페이지에 있다', () => {
    ['movrit', 'rufit', 'formcheck', 'banjang'].forEach((slug) => {
        const project = findProjectByPath(`/projects/${slug}/`)!;
        const {unmount} = render(<ProjectDetailPage project={project}/>);
        expect(screen.getByRole('link', {name: 'GitBook 문서'}))
            .toHaveAttribute('href', `https://dbwls-0811.gitbook.io/${slug}/`);
        unmount();
    });
});

test('폼체크 상세 페이지에서 백엔드와 프론트 저장소로 연결된다', () => {
    const project = findProjectByPath('/projects/formcheck/')!;
    render(<ProjectDetailPage project={project}/>);
    expect(screen.getByRole('link', {name: 'GitHub 백엔드'}))
        .toHaveAttribute('href', 'https://github.com/yoo-jin-k/formCheck_backend');
    expect(screen.getByRole('link', {name: 'GitHub 프론트'}))
        .toHaveAttribute('href', 'https://github.com/yoo-jin-k/formCheck');
});

test('폼체크는 대표 이미지 없이 첫 화면을 한 열로 표시한다', () => {
    expect(mainProjectSlugs.slice(0, 4)).toEqual(['banjang', 'formcheck', 'rufit', 'movrit']);
    const project = findProjectByPath('/projects/formcheck/')!;
    const {container} = render(<ProjectDetailPage project={project}/>);
    expect(screen.getByRole('heading', {level: 1, name: '폼체크 (FormCheck)'})).toBeInTheDocument();
    const hero = container.querySelector('.pd-hero__grid');
    expect(hero).toHaveClass('pd-hero__grid--text');
    expect(hero).toHaveTextContent('혼자 운동하는 초보자를 위한 스쿼트 자세 코칭 앱');
    expect(hero?.querySelector('img, video')).toBeNull();
    expect(screen.getByRole('heading', {name: '실시간 깊이 안내'})).toBeInTheDocument();
});

test('움직이는 화면을 멈추고 다시 재생할 수 있다', () => {
    const project = projectDetails.find((p) => p.slug === 'movrit')!;
    render(<ProjectDetailPage project={project}/>);
    const stop = screen.getAllByText('영상 멈추기');
    fireEvent.click(stop[0]);
    expect(screen.getAllByText('영상 멈추기')).toHaveLength(stop.length - 1);
    fireEvent.click(screen.getByText('영상 재생하기'));
    expect(screen.getAllByText('영상 멈추기')).toHaveLength(stop.length);
});

test('이전·다음 이동은 메인에 보이는 프로젝트 사이에서만 한다', () => {
    const shown = mainProjectSlugs;
    const pagerHrefs = (slug: string) => {
        const {unmount} = render(<ProjectDetailPage project={projectDetails.find((p) => p.slug === slug)!}/>);
        const pager = screen.queryByRole('navigation', {name: '다른 프로젝트'});
        const hrefs = pager ? within(pager).getAllByRole('link').map((a) => a.getAttribute('href')) : [];
        unmount();
        return hrefs;
    };
    projectDetails.forEach((p) => {
        pagerHrefs(p.slug).forEach((href) => expect(shown.map(projectPath)).toContain(href));
    });
    // 메인에서 숨긴 프로젝트 페이지에는 이동 버튼이 없습니다
    projectDetails.filter((p) => !shown.includes(p.slug)).forEach((p) => expect(pagerHrefs(p.slug)).toEqual([]));
});
