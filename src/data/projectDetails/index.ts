import {basicBlog} from './basicBlog';
import {beanShop} from './beanShop';
import {moongkle} from './moongkle';
import {movrit} from './movrit';
import {nerdy} from './nerdy';
import {petner} from './petner';
import {rufit} from './rufit';
import {ProjectDetail} from './types';

// 메인 페이지에 보이는 순서와 같습니다. 이전·다음 프로젝트 이동에도 이 순서를 씁니다.
// 프로젝트를 추가하면 pages.json에도 같은 slug를 넣어야 배포용 HTML이 만들어집니다.
export const projectDetails: ProjectDetail[] = [movrit, rufit, petner, beanShop, basicBlog, nerdy, moongkle];

export const projectPath = (slug: string) => `${process.env.PUBLIC_URL}/projects/${slug}/`;

// 주소가 /projects/<slug>/ 이면 해당 프로젝트를, 아니면 undefined를 돌려줍니다.
export const findProjectByPath = (pathname: string) => {
    const match = pathname.match(/\/projects\/([^/]+)\/?$/);
    return match ? projectDetails.find((p) => p.slug === match[1]) : undefined;
};
