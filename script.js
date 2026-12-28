// ---- project screenshots: show the panel of the button that was clicked ----
// Every project has its own group of buttons and panels.
document.querySelectorAll('.screenshots').forEach(function (group) {
    const tabs = group.querySelectorAll('.tabs button');
    const panels = group.querySelectorAll('.panel');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (other) {
                other.setAttribute('aria-pressed', other === tab);
            });
            panels.forEach(function (panel) {
                panel.hidden = panel.id !== tab.dataset.panel;
            });
        });
    });
});

// ---- copy email button ----
const copyButton = document.getElementById('copy-email');

copyButton.addEventListener('click', async function () {
    const email = document.getElementById('email').textContent;
    try {
        await navigator.clipboard.writeText(email);
        copyButton.textContent = 'Copied';
    } catch (error) {
        copyButton.textContent = 'Could not copy';
    }
    setTimeout(function () {
        copyButton.textContent = 'Copy email';
    }, 1800);
});

// ---- wake up the chat app ----
// It is on free hosting and falls asleep, so we call it once per visit.
// We do not read the answer, we only want the server to start.
if (!sessionStorage.getItem('demoWoken')) {
    sessionStorage.setItem('demoWoken', '1');
    fetch('https://webchat-aku.onrender.com/', { mode: 'no-cors' }).catch(function () {});
}
