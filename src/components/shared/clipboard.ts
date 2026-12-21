// 글자를 클립보드에 복사합니다. 실패하면 오류를 던집니다.
// navigator.clipboard는 https와 localhost에서만 쓸 수 있어서, 그 밖의 환경에서는 예전 방식(execCommand)으로 복사합니다.
export const copyText = async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    if (!ok) throw new Error('copy failed');
};
