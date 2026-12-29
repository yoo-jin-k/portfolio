// 메인 페이지와 프로젝트 상세 페이지가 함께 쓰는 작은 화면 조각들입니다.
// 클래스 이름은 src/styles/onepage.css에 정의되어 있습니다.
import React from 'react';
import {profile} from '../../data/profile';

type Link = {label: string; url: string};

// ---------- 링크 ----------

// 새 탭으로 여는 바깥 링크. 새 탭이 원래 페이지에 접근하지 못하도록 noopener를 붙입니다.
export const ExternalLink = ({
    href,
    children,
    className,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
    </a>
);

// 공개 시연·GitHub처럼 카드 아래에 나란히 놓는 작은 버튼 묶음.
// 같은 이름의 링크가 여러 카드에 있으므로, 화면 낭독기에는 어느 프로젝트 링크인지(owner) 함께 읽어 줍니다.
export const LinkList = ({links, owner}: {links: Link[]; owner: string}) => (
    <div className="card-actions">
        {links.map((link) => (
            <ExternalLink key={link.url} href={link.url} className="btn btn--sm">
                {link.label}
                <span className="sr-only"> ({owner})</span>
            </ExternalLink>
        ))}
    </div>
);

// 이력서 PDF 내려받기 링크. 파일 위치와 저장 이름은 src/data/profile.ts에서 바꿉니다.
export const ResumeLink = ({className, children}: {className: string; children: React.ReactNode}) => (
    <a href={profile.resumePdf} className={className} download={profile.resumeFileName}>
        {children}
    </a>
);

export const TagList = ({items}: {items: string[]}) => (
    <div className="tags">
        {items.map((item) => (
            <span key={item}>{item}</span>
        ))}
    </div>
);
export const BulletList = ({items}: {items: string[]}) => (
    <ul>
        {items.map((item) => (
            <li key={item}>{item}</li>
        ))}
    </ul>
);
