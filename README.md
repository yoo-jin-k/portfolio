
* * *
# Hello! 😍
Portfolio in pursuit of perfection.

![Social-Preview](https://user-images.githubusercontent.com/69137860/230157686-d8447cc4-351b-4959-85eb-e2cb1b4cf156.png)

### about
* 이곳은 개인 포트폴리오 저장소 입니다.
* 저의 소개와 작업물들을 볼수있습니다.
* 해당 페이지는 반응형 페이지로 제작되었습니다.

### contact
* <dbwls.g4o8@gmail.com>


### 실행 · 배포 방법
* Node.js 24로 실행합니다. (`node-sass`가 이 컴퓨터에서는 Node 24에서만 동작합니다)
* 개발 서버: `npm start` → http://localhost:3002 (포트는 `.env.local`의 `PORT`)
* 글 수정: 화면 코드는 그대로 두고 `src/data/*.ts`의 내용만 고치면 됩니다.
* 프로젝트 상세 페이지: `/projects/<slug>/` 주소로 열립니다. 모든 페이지가 `src/components/project/ProjectDetailPage.tsx` 템플릿 하나를 같이 씁니다.
  * 글 수정: `src/data/projectDetails/`의 프로젝트별 파일을 고칩니다. 이미지는 `src/assets/projects/<slug>/`에 있습니다.
  * 프로젝트 추가: 데이터 파일을 만들어 `index.ts`와 `pages.json`에 등록하고, `src/data/projects.ts`의 카드에 같은 `slug`를 적습니다.
  * `npm run build`가 끝나면 `scripts/build-project-pages.js`가 프로젝트별 HTML을 자동으로 만듭니다.
* 이력서 PDF: `public/resume.pdf`를 새 파일로 바꾸면 됩니다. (`npm run resume:pdf`는 `resume/resume.html` 기준으로 이 파일을 덮어씁니다.)
  공개용이므로 주소·나이·사진·연봉·전화번호는 넣지 않습니다.
* 배포: `npm run deploy` → 빌드 결과를 `gh-pages` 브랜치에 올려 https://portfolio.yjinee.com 에 반영합니다.
