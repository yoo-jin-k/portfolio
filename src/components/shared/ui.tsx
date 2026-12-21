// 메인 페이지와 프로젝트 상세 페이지가 함께 쓰는 작은 화면 조각들입니다.
// 클래스 이름은 src/styles/onepage.css에 정의되어 있습니다.
import React from 'react';
import {profile} from '../../data/profile';

type Link = {label: string; url: string};

// ---------- 링크 ----------

// 새 탭으로 여는 바깥 링크. 새 탭이 원래 페이지에 접근하지 못하도록 noopener를 붙입니다.
export const ExternalLink = ({href, children, className}: {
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
                {link.label}<span className="sr-only"> ({owner})</span>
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

// ---------- 목록 ----------

// 대괄호로 시작하는 값(아직 채우지 않은 자리)은 점선 태그로 표시해 눈에 띄게 합니다.
const isPlaceholder = (text: string) => text.trim().startsWith('[');

export const Tag = ({children}: {children: string}) => (
    <li className={`tag${isPlaceholder(children) ? ' tag--todo' : ''}`}>{children}</li>
);

export const TagList = ({items}: {items: string[]}) => (
    <ul className="tag-list">
        {items.map((item) => <Tag key={item}>{item}</Tag>)}
    </ul>
);

// 점 목록. children은 목록 끝에 덧붙일 항목(예: 강조 줄)입니다.
export const BulletList = ({items, small = false, children}: {
    items: string[];
    small?: boolean;
    children?: React.ReactNode;
}) => (
    <ul className={`bullets${small ? ' bullets--sm' : ''}`}>
        {items.map((item) => <li key={item}>{item}</li>)}
        {children}
    </ul>
);

// ---------- 섹션 ----------

export const SectionHeader = ({label, title}: {label: string; title: string}) => (
    <header className="section-header">
        <p className="mono-label">{label}</p>
        <h2 className="section-title">{title}</h2>
    </header>
);

// 제목이 있는 기본 섹션 틀. id는 상단 메뉴의 #앵커 이동 위치로 쓰입니다.
export const Section = ({id, label, title, children}: {
    id: string;
    label: string;
    title: string;
    children: React.ReactNode;
}) => (
    <section className="section" id={id}>
        <div className="container">
            <SectionHeader label={label} title={title}/>
            {children}
        </div>
    </section>
);

// 회색 묶음('이전 경력', '완료' 등)의 머리 줄. bare면 상자 테두리 없이 글자만 보여 줍니다.
export const ArchiveHead = ({badge, note, bare = false}: {badge: string; note?: string; bare?: boolean}) => (
    <p className={`archive__head${bare ? ' archive__head--bare' : ''}`}>
        <span className="archive__badge">{badge}</span>
        {note}
    </p>
);

// 왼쪽 좁은 칸에 기간과 보조 정보(근무 기간·프로젝트 성격)를 두 줄로 보여 줍니다. card--split 안에서 씁니다.
export const DateAside = ({date, sub}: {date: string; sub: string}) => (
    <div className="card__aside">
        <p className="mono-date">{date}</p>
        <p className="mono-date mono-date--sub">{sub}</p>
    </div>
);
