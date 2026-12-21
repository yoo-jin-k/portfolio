// 화면 맨 위에 고정되는 상단 바. 메인과 프로젝트 상세 페이지가 같은 모양을 씁니다.
// 페이지마다 다른 것은 메뉴 항목(links)과 오른쪽 버튼(action)뿐입니다.
import React from 'react';
import {profile} from '../../data/profile';

type Props = {
    // 이름을 눌렀을 때 이동할 곳
    homeHref: string;
    // 화면 낭독기가 읽는 메뉴 이름
    navLabel: string;
    links: {href: string; label: string}[];
    action: React.ReactNode;
};

const SiteHeader = ({homeHref, navLabel, links, action}: Props) => (
    <header className="topbar">
        <div className="container topbar__inner">
            <a href={homeHref} className="topbar__name">{profile.name}</a>
            <nav className="topbar__nav" aria-label={navLabel}>
                <ul>
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>
                {action}
            </nav>
        </div>
    </header>
);

export default SiteHeader;
