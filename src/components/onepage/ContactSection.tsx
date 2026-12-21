// 연락처 섹션: 이메일 주소, 주소 복사 버튼, GitHub 링크. 글은 src/data/profile.ts에서 고칩니다.
import React, {useEffect, useRef, useState} from 'react';
import {profile} from '../../data/profile';
import {copyText} from '../shared/clipboard';
import {ExternalLink} from '../shared/ui';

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
        <section className="section section--last" id="contact">
            <div className="container">
                <div className="contact">
                    <div>
                        <h2 className="contact__title">{profile.contactTitle}</h2>
                        <a href={`mailto:${profile.email}`} className="contact__email">{profile.email}</a>
                    </div>
                    <div className="contact__actions">
                        <button type="button" className="btn btn--light" onClick={onCopy}>
                            {buttonLabel[status]}
                        </button>
                        <ExternalLink href={profile.github} className="btn btn--ghost-dark">GitHub</ExternalLink>
                    </div>
                    {/* 화면 낭독기 사용자에게 복사 성공을 알려 줍니다 */}
                    <span className="sr-only" aria-live="polite">
                        {status === 'copied' ? '이메일 주소를 복사했어요' : ''}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
