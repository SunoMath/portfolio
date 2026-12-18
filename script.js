const viewer = document.querySelector('#viewer');
if (viewer?.showModal) {
    const frame = viewer.querySelector('iframe');
    document.querySelectorAll('.report-card').forEach(card => {
        card.setAttribute('aria-haspopup', 'dialog');
        card.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const title = card.querySelector('h3').textContent;
            viewer.querySelector('h2').textContent = title;
            viewer.querySelector('a').href = card.href;
            frame.title = title;
            frame.src = card.href;
            viewer.showModal();
        });
    });
    viewer.addEventListener('close', () => frame.removeAttribute('src'));
}

const toggle = document.querySelector('#toggle');
function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
document.querySelector('nav').addEventListener('click', e => {
    if (e.target.closest('a')) menu(false);
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        menu(false);
        toggle.focus();
    }
});
