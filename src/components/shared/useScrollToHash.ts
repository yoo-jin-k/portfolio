import {useEffect} from 'react';

// 다른 페이지에서 '/#projects' 같은 주소로 들어오면, 브라우저가 위치를 찾을 때 아직 화면이 그려지기 전입니다.
// 첫 화면을 그린 뒤 해당 섹션으로 한 번 옮겨 줍니다.
const useScrollToHash = () => {
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView?.({behavior: 'auto'});
    }, []);
};

export default useScrollToHash;
