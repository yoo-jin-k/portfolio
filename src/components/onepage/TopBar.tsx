// 메인 페이지 상단 바: 섹션 이동 메뉴와 이력서 PDF 버튼. 메뉴 항목은 src/data/profile.ts의 navItems에서 고칩니다.
import React from 'react';
import {navItems} from '../../data/profile';
import SiteHeader from '../shared/SiteHeader';
import {ResumeLink} from '../shared/ui';

const links = navItems.map((item) => ({href: `#${item.id}`, label: item.label}));

const TopBar = () => (
    <SiteHeader
        homeHref="#top"
        navLabel="섹션 이동"
        links={links}
        action={<ResumeLink className="btn btn--primary btn--sm">이력서 PDF</ResumeLink>}
    />
);

export default TopBar;
