// 프로젝트 상세 페이지 목록과 주소 관련 함수입니다.
// 프로젝트를 추가하면 pages.json에도 같은 slug를 넣어야 배포용 HTML(build/projects/<slug>/index.html)이 만들어집니다.
import {mainProjectSlugs} from '../projects';
import {banjang} from './banjang';
import {basicBlog} from './basicBlog';
import {beanShop} from './beanShop';
import {formcheck} from './formcheck';
import {moongkle} from './moongkle';
import {movrit} from './movrit';
import {nerdy} from './nerdy';
import {petner} from './petner';
import {rufit} from './rufit';
import {ProjectDetail} from './types';

// 메인 페이지에 보이는 순서와 같게 둡니다.
export const projectDetails: ProjectDetail[] = [banjang, formcheck, rufit, movrit, beanShop, petner, basicBlog, nerdy, moongkle];

export const projectPath = (slug: string) => `${process.env.PUBLIC_URL}/projects/${slug}/`;

// 주소가 /projects/<slug>/ 이면 해당 프로젝트를, 아니면 undefined를 돌려줍니다.
export const findProjectByPath = (pathname: string) => {
    const match = pathname.match(/\/projects\/([^/]+)\/?$/);
    return match ? projectDetails.find((p) => p.slug === match[1]) : undefined;
};

// 상세 페이지 아래 '이전·다음 프로젝트' 버튼에 쓸 프로젝트를 찾습니다.
// 메인에 보이는 프로젝트 사이에서만 오가고, 메인에서 숨긴 프로젝트 페이지에서는 둘 다 undefined입니다.
export const findAdjacentProjects = (slug: string) => {
    const listed = projectDetails.filter((p) => mainProjectSlugs.includes(p.slug));
    const index = listed.findIndex((p) => p.slug === slug);
    if (index < 0) return {prev: undefined, next: undefined};
    return {prev: listed[index - 1], next: listed[index + 1]};
};
