// 빌드가 끝나면(postbuild) 프로젝트마다 build/projects/<slug>/index.html을 만듭니다.
// GitHub Pages는 서버 설정이 없어 주소마다 실제 파일이 있어야 하고,
// 링크를 공유했을 때 프로젝트 이름과 설명이 보이도록 제목·설명도 바꿉니다.
const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const pages = require('../src/data/projectDetails/pages.json');
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 바꿀 곳을 찾지 못하면 잘못된 페이지를 배포하지 않도록 빌드를 멈춥니다.
const replaceOnce = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html에서 ${pattern}을 찾지 못했습니다.`);
    return html.replace(pattern, (_, before, after) => before + value + after);
};

pages.forEach(({slug, title, description}) => {
    const fullTitle = escapeHtml(`${title} | 김유진 포트폴리오`);
    const desc = escapeHtml(description);
    let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, fullTitle);
    html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, desc);
    html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, fullTitle);
    html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, desc);
    const dir = path.join(buildDir, 'projects', slug);
    fs.mkdirSync(dir, {recursive: true});
    fs.writeFileSync(path.join(dir, 'index.html'), html);
});

console.log(`프로젝트 상세 페이지 ${pages.length}개를 만들었습니다.`);
