import React, {useState} from 'react';
import {DetailMedia} from '../../data/projectDetails/types';

const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches);

// 프로젝트 이미지 한 장. poster가 있으면 움직이는 이미지로 보고 재생·멈춤 버튼을 붙입니다.
// 기기에서 '움직임 줄이기'를 켰다면 멈춘 상태로 시작합니다.
const ProjectMedia = ({
    media,
    eager = false,
    inactive = false,
    hideCaption = false,
}: {
    media: DetailMedia;
    eager?: boolean;
    inactive?: boolean;
    hideCaption?: boolean;
}) => {
    const [playing, setPlaying] = useState(() => Boolean(media.poster) && !prefersReducedMotion());
    const src = media.poster && (!playing || inactive) ? media.poster : media.src;

    return (
        <figure className={`pd-media pd-media--${media.shape ?? 'wide'}`}>
            <picture className={media.shape ?? 'wide'}>
                <img
                    src={src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading={eager ? 'eager' : 'lazy'}
                />
            </picture>
            {!hideCaption && media.caption && <figcaption>{media.caption}</figcaption>}
            {media.poster && (
                <button
                    type="button"
                    tabIndex={inactive ? -1 : 0}
                    className="pd-media__toggle"
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={`${media.alt} ${playing ? '멈추기' : '재생하기'}`}
                >
                    {playing ? '영상 멈추기' : '영상 재생하기'}
                </button>
            )}
        </figure>
    );
};

export default ProjectMedia;
