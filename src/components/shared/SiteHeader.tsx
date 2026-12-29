import React, {useState, useEffect, useRef} from 'react';

type Props = {homeHref: string; navLabel: string; links: {href: string; label: string}[]; action: React.ReactNode};

export default function SiteHeader({homeHref, navLabel, links, action}: Props) {
    const [open, setOpen] = useState(false);
    const menu = useRef<HTMLButtonElement>(null);
    const halo = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        const coarse = window.matchMedia?.('(pointer: coarse)');
        const move = (e: PointerEvent) => {
            if (reduced?.matches || coarse?.matches) return;
            if (halo.current)
                halo.current.style.transform = 'translate(' + (e.clientX - 95) + 'px,' + (e.clientY - 95) + 'px)';
        };
        document.addEventListener('pointermove', move);
        const panels = document.querySelectorAll<HTMLElement>('.tilt,.project-hero');
        panels.forEach((panel) => {
            panel.onpointermove = (e) => {
                if (reduced?.matches || coarse?.matches) return;
                const rect = panel.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width,
                    y = (e.clientY - rect.top) / rect.height;
                panel.style.setProperty('--depth', 16 * y - 8 + 'px');
                panel.style.setProperty('--rx', 4 - y * 8 + 'deg');
                panel.style.setProperty('--ry', x * 8 - 4 + 'deg');
                panel.style.setProperty('--x', x * 100 + '%');
                panel.style.setProperty('--y', y * 100 + '%');
            };
            panel.onpointerleave = () =>
                ['--depth', '--rx', '--ry', '--x', '--y'].forEach((key) => panel.style.removeProperty(key));
        });
        let observer: IntersectionObserver | undefined;
        if (typeof IntersectionObserver === 'function' && !reduced?.matches) {
            observer = new IntersectionObserver((entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('enter');
                        observer?.unobserve(entry.target);
                    }
                }),
            );
            document
                .querySelectorAll(
                    '.job,.card,.about,.focus,#skills .wrap,footer .wrap,#detail-view section:not(.project-head) .wrap',
                )
                .forEach((el) => {
                    el.classList.add('reveal');
                    observer?.observe(el);
                });
        }
        return () => {
            observer?.disconnect();
            document.removeEventListener('pointermove', move);
            panels.forEach((p) => {
                p.onpointermove = null;
                p.onpointerleave = null;
            });
        };
    }, []);
    return (
        <>
            <div className="grain" aria-hidden="true" />
            <div ref={halo} className="cursor-halo" aria-hidden="true" />
            <header
                className="topbar"
                onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                        setOpen(false);
                        menu.current?.focus();
                    }
                }}
            >
                <a className="brand" href={homeHref} aria-label="Yooj 홈" onClick={() => setOpen(false)}>
                    <span className="topbar__name">Yooj</span>
                    <i>✳</i>
                </a>
                <button
                    ref={menu}
                    className="menu"
                    aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
                    aria-expanded={open}
                    aria-controls="links"
                    onClick={() => setOpen(!open)}
                >
                    {open ? '×' : '☰'}
                </button>
                <nav id="links" aria-label={navLabel} onClick={() => setOpen(false)}>
                    {links.map((l) => (
                        <a key={l.href} className={l.href === '#contact' ? 'pill dark' : undefined} href={l.href}>
                            {l.label}
                        </a>
                    ))}
                    {action}
                </nav>
            </header>
        </>
    );
}
