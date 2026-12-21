import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/onepage.css';
import App from './App';
import ProjectDetailPage from './components/project/ProjectDetailPage';
import {findProjectByPath} from './data/projectDetails';
import {loadWebAnalytics} from './analytics';

// 방문 분석(GA4, Clarity). 측정 ID가 없으면 아무것도 불러오지 않습니다.
loadWebAnalytics(window, {ga: process.env.REACT_APP_GA_ID, clarity: process.env.REACT_APP_CLARITY_ID});

// 라우터 없이 주소만 보고 화면을 고릅니다.
// /projects/<slug>/ 는 프로젝트 상세, 그 밖은 원페이지 메인입니다. 상세 HTML은 빌드 때 scripts/build-project-pages.js가 만듭니다.
const project = findProjectByPath(window.location.pathname);
const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
        {project ? <ProjectDetailPage project={project}/> : <App/>}
    </React.StrictMode>
);
