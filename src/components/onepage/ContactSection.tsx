// 연락처 섹션: 이메일 주소, 주소 복사 버튼, GitHub 링크. 글은 src/data/profile.ts에서 고칩니다.
import React, {useEffect, useRef, useState} from 'react';
import {profile} from '../../data/profile';
import {copyText} from '../shared/clipboard';
import {ExternalLink, ResumeLink} from '../shared/ui';

type CopyStatus = 'idle' | 'copied' | 'failed';

const buttonLabel: Record<CopyStatus, string> = {
    idle: '이메일 주소 복사',
    copied: '복사했어요',
    failed: '복사 실패',
};

// 복사 결과를 버튼 글자로 2초 동안 보여 준 뒤 원래 글자로 돌아갑니다.
const RESET_MS = 2000;

const ContactSection = () => {
    const [status, setStatus] = useState<CopyStatus>('idle');
    const timer = useRef<number>();

    // 화면을 떠날 때 남은 타이머를 정리합니다.
    useEffect(() => () => window.clearTimeout(timer.current), []);

    const onCopy = async () => {
        try {
            await copyText(profile.email);
            setStatus('copied');
        } catch {
            setStatus('failed');
        }
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setStatus('idle'), RESET_MS);
    };

    return (
        <footer id="contact">
            <div className="wrap">
                <h2>{profile.closing}</h2>
                <p>{profile.contactTitle}</p>
                <span className="contact-label">연락처 </span>
                <a href={'mailto:' + profile.email}>{profile.email}</a>
                <button className="btn" onClick={onCopy} aria-live="polite">
                    {buttonLabel[status]}
                </button>
                <div className="chips">
                    <a className="chip" href={'mailto:' + profile.email}>
                        EMAIL
                    </a>
                    <ExternalLink className="chip" href={profile.github}>
                        GITHUB
                    </ExternalLink>
                    <ResumeLink className="chip">RESUME PDF</ResumeLink>
                    <a className="chip" href="#home">
                        TOP ↑
                    </a>
                </div>
                <small>© 2026 {profile.name}</small>
            </div>
        </footer>
    );
};
export default ContactSection;
