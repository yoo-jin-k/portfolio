export function expectNoPhoneNumber(container: HTMLElement) {
    // 카러셀의 각 번호가 하나의 숫자로 이어지지 않도록 텍스트 노드를 구분합니다.
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const parts: string[] = [];
    while (walker.nextNode()) parts.push(walker.currentNode.textContent ?? '');

    expect(container.textContent).not.toContain('tel:');
    for (const value of [parts.join(' '), container.innerHTML]) {
        expect(value).not.toContain('tel:');
        expect(value).not.toMatch(/(^|\D)010[-.\s]?\d{3,4}[-.\s]?\d{4}(?!\d)/);
    }
}
