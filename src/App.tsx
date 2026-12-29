import React from 'react';
import TopBar from './components/onepage/TopBar';
import Hero from './components/onepage/Hero';
import ExperienceSection from './components/onepage/ExperienceSection';
import ProjectsSection from './components/onepage/ProjectsSection';
import SkillsSection from './components/onepage/SkillsSection';
import ContactSection from './components/onepage/ContactSection';
import useScrollToHash from './components/shared/useScrollToHash';

// 메인 원페이지. 섹션 순서를 바꾸려면 여기서 순서만 바꾸면 됩니다.
function App() {
    // 상세 페이지의 '프로젝트 목록'(/#projects)으로 돌아왔을 때 해당 섹션으로 이동합니다.
    useScrollToHash();
    const [filter, setFilter] = React.useState('ALL');
    return (
        <>
            <TopBar />
            <main id="portfolio">
                <Hero onFilter={setFilter} />
                <ExperienceSection />
                <ProjectsSection filter={filter} onFilter={setFilter} />
                <SkillsSection />
            </main>
            <ContactSection />
        </>
    );
}

export default App;
