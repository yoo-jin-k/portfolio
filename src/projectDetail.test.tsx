import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import App from './App';
import {expectNoPhoneNumber} from './expectNoPhoneNumber';
import {DetailMedia} from './data/projectDetails/types';
import ProjectDetailPage from './components/project/ProjectDetailPage';
import {findProjectByPath, projectDetails, projectPath} from './data/projectDetails';
import pages from './data/projectDetails/pages.json';
import {mainProjectSlugs} from './data/projects';

test('메인에 보이는 모든 프로젝트가 상세 페이지로 이어진다', () => {
    render(<App />);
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
    const {container} = render(<ProjectDetailPage project={project} />);
    expect(screen.getByRole('heading', {level: 1, name: project.name})).toBeInTheDocument();
    const nav = screen.getByRole('navigation', {name: '프로젝트 상세 이동'});
    within(nav)
        .getAllByRole('link')
        .filter((a) => a.getAttribute('href')?.startsWith('#'))
        .forEach((a) => {
            expect(container.querySelector(a.getAttribute('href') as string)).not.toBeNull();
        });
    expect(within(nav).getByRole('link', {name: '프로젝트 목록'})).toHaveAttribute('href', '/#projects');
});

test('GitBook 문서 링크가 진행 중 프로젝트 상세 페이지에 있다', () => {
    ['movrit', 'rufit', 'formcheck', 'banjang'].forEach((slug) => {
        const project = findProjectByPath(`/projects/${slug}/`)!;
        const {unmount} = render(<ProjectDetailPage project={project} />);
        expect(screen.getByRole('link', {name: 'GitBook 문서'})).toHaveAttribute(
            'href',
            `https://dbwls-0811.gitbook.io/${slug}/`,
        );
        unmount();
    });
});

test('폼체크 상세 페이지에서 백엔드와 프론트 저장소로 연결된다', () => {
    const project = findProjectByPath('/projects/formcheck/')!;
    render(<ProjectDetailPage project={project} />);
    expect(screen.getByRole('link', {name: 'GitHub 백엔드'})).toHaveAttribute(
        'href',
        'https://github.com/yoo-jin-k/formCheck_backend',
    );
    expect(screen.getByRole('link', {name: 'GitHub 프론트'})).toHaveAttribute(
        'href',
        'https://github.com/yoo-jin-k/formCheck',
    );
});

test('폼체크는 대표 이미지 없이 첫 화면을 한 열로 표시한다', () => {
    expect(mainProjectSlugs.slice(0, 4)).toEqual(['banjang', 'formcheck', 'rufit', 'movrit']);
    const project = findProjectByPath('/projects/formcheck/')!;
    const {container} = render(<ProjectDetailPage project={project} />);
    expect(screen.getByRole('heading', {level: 1, name: '폼체크 (FormCheck)'})).toBeInTheDocument();
    const hero = container.querySelector('.pd-hero__grid');
    expect(hero).toHaveClass('pd-hero__grid--text');
    expect(hero).toHaveTextContent('혼자 운동하는 초보자를 위한 스쿼트 자세 코칭 앱');
    expect(hero?.querySelector('img, video')).toBeNull();
    fireEvent.click(screen.getByRole('button', {name: '실시간 깊이 안내'}));
    expect(screen.getByRole('heading', {name: '실시간 깊이 안내'})).toBeInTheDocument();
});

test('움직이는 화면을 멈추고 다시 재생할 수 있다', () => {
    const project = projectDetails.find((p) => p.slug === 'movrit')!;
    render(<ProjectDetailPage project={project} />);
    const stop = screen.getAllByText('영상 멈추기');
    fireEvent.click(stop[0]);
    expect(screen.getAllByText('영상 멈추기')).toHaveLength(stop.length - 1);
    fireEvent.click(screen.getByText('영상 재생하기'));
    expect(screen.getAllByText('영상 멈추기')).toHaveLength(stop.length);
});

test('이전·다음 이동은 메인에 보이는 프로젝트 사이에서만 한다', () => {
    const shown = mainProjectSlugs;
    const pagerHrefs = (slug: string) => {
        const {unmount} = render(<ProjectDetailPage project={projectDetails.find((p) => p.slug === slug)!} />);
        const pager = screen.queryByRole('navigation', {name: '다른 프로젝트'});
        const hrefs = pager
            ? within(pager)
                  .getAllByRole('link')
                  .map((a) => a.getAttribute('href'))
            : [];
        unmount();
        return hrefs;
    };
    projectDetails.forEach((p) => {
        pagerHrefs(p.slug).forEach((href) => expect(shown.map(projectPath)).toContain(href));
    });
    // 메인에서 숨긴 프로젝트 페이지에는 이동 버튼이 없습니다
    projectDetails.filter((p) => !shown.includes(p.slug)).forEach((p) => expect(pagerHrefs(p.slug)).toEqual([]));
});

function checkContent(root: Element, value: unknown, key = '') {
    if (typeof value === 'string') {
        if (key === 'url') {
            expect(Array.from(root.querySelectorAll('a'), (a) => a.getAttribute('href'))).toContain(value);
        } else if (key !== 'kind') {
            expect(root.textContent).toContain(value);
        }
    } else if (value && typeof value === 'object') {
        if ('src' in value && 'alt' in value) {
            const media = value as DetailMedia;
            const img = Array.from(root.querySelectorAll('img')).find((el) => el.alt === media.alt);
            expect(img).toHaveAttribute('src', media.src);
            const figure = img!.closest('figure')!;
            expect(figure).toHaveClass('pd-media--' + (media.shape ?? 'wide'));
            if (media.caption) expect(root.textContent).toContain(media.caption);
            if (media.poster) {
                const toggle = within(figure).getByRole('button');
                fireEvent.click(toggle);
                expect(img).toHaveAttribute('src', media.poster);
                fireEvent.click(toggle);
                expect(img).toHaveAttribute('src', media.src);
            }
            return;
        }
        Object.entries(value).forEach(([field, item]) => checkContent(root, item, field));
    }
}

test.each(projectDetails.map((p) => [p.slug, p] as const))(
    '%s 상세 원문, 미디어, 링크와 결정 분류를 보존한다',
    (slug, project) => {
        const {container} = render(<ProjectDetailPage project={project} />);
        const {slug: address, features, decisions, ...content} = project;
        expect(projectPath(address)).toBe('/projects/' + slug + '/');
        expect(screen.getByRole('link', {name: 'Yooj 홈'})).toHaveTextContent('Yooj');
        expectNoPhoneNumber(container);
        checkContent(container, content);
        features.forEach((feature, i) => {
            const carousel = container.querySelector<HTMLElement>('.carousel')!;
            fireEvent.click(within(carousel).getByRole('button', {name: feature.title}));
            expect(within(carousel).getByRole('heading')).toHaveTextContent(feature.title);
            const active = carousel.querySelector('.slide[aria-hidden="false"]')!;
            expect(active).toBe(carousel.querySelectorAll('.slide')[i]);
            checkContent(active, feature.points);
            if (feature.media) checkContent(carousel, feature.media);
        });
        decisions.forEach((d) => {
            const trouble = d.kind === 'trouble';
            const section = container.querySelector(trouble ? '#trouble' : '#design')!;
            expect(section.querySelector('.label')).toHaveTextContent(trouble ? '트러블슈팅' : '설계 결정');
            checkContent(section, d);
            expect(container.querySelector(trouble ? '#design' : '#trouble')?.textContent ?? '').not.toContain(d.title);
        });
        expect(container.querySelectorAll('.incident-badge')).toHaveLength(
            decisions.filter((d) => d.kind === 'trouble').length,
        );
    },
);

test('확정한 일곱 건만 실제 발생한 문제로 분류한다', () => {
    const titles = projectDetails.flatMap((p) =>
        p.decisions.filter((d) => d.kind === 'trouble').map((d) => d.title),
    );
    expect(titles.sort()).toEqual(
        [
            '앱을 다시 켜면 로그인이 풀리던 문제',
            '입력할 때 화면이 흔들리는 문제',
            '사진 변환 중 오류가 나면 남던 자원',
            '주소만 알면 열리던 비공개 파일',
            '운영자 문의 답변이 저장되지 않던 문제',
            '걷기를 스쿼트로 잘못 센 문제',
            '비밀번호를 바꿔도 남아 있던 로그인',
        ].sort(),
    );
});

test('기능을 방향키로 이동하고 선택한 이미지를 확대한다', () => {
    const project = projectDetails.find((p) => p.slug === 'movrit')!;
    const {container} = render(<ProjectDetailPage project={project} />);
    const carousel = screen.getByRole('region', {name: '주요 기능'});
    fireEvent.keyDown(carousel, {key: 'ArrowRight'});
    expect(within(carousel).getByRole('heading')).toHaveTextContent(project.features[1].title);
    fireEvent.click(within(carousel).getByRole('button', {name: '기능 이미지 확대'}));
    expect(container.querySelector('#lightbox img')).toHaveAttribute('alt', project.features[1].media!.alt);
    fireEvent.click(container.querySelector('#lightbox > button')!);
    expect(container.querySelector('#lightbox')).toBeNull();
    fireEvent.keyDown(carousel, {key: 'ArrowLeft'});
    expect(within(carousel).getByRole('heading')).toHaveTextContent(project.features[0].title);
});

test('움직임 줄이기 설정에서는 포스터로 시작하고 직접 재생할 수 있다', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'matchMedia');
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: (query: string) => ({matches: query.includes('prefers-reduced-motion')}),
    });
    try {
        const project = projectDetails.find((p) => p.slug === 'rufit')!;
        render(<ProjectDetailPage project={project} />);
        const hero = project.hero!;
        const image = screen.getByAltText(hero.alt);
        expect(image).toHaveAttribute('src', hero.poster);
        fireEvent.click(screen.getByRole('button', {name: hero.alt + ' 재생하기'}));
        expect(image).toHaveAttribute('src', hero.src);
    } finally {
        if (original) Object.defineProperty(window, 'matchMedia', original);
        else Reflect.deleteProperty(window, 'matchMedia');
    }
});
