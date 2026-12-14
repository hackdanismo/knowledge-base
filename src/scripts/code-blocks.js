import hljs from 'highlight.js/lib/common';

const terminalLanguages = new Set(['bash', 'shell', 'sh', 'zsh']);

async function copyCode(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return;
        } catch {
            // Fall back when clipboard permissions are unavailable.
        }
    }

    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field);
    field.select();
    try {
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
    } finally {
        field.remove();
        previousFocus?.focus();
    }
}

document.querySelectorAll('pre > code').forEach((code) => {
    const pre = code.parentElement;
    const source = code.textContent;
    const languageClass = [...code.classList].find((name) => name.startsWith('language-'));
    const language = languageClass?.slice(9).toLowerCase() || '';
    const isTerminal = terminalLanguages.has(language);
    const highlightLanguage = isTerminal ? 'bash' : language;

    if (highlightLanguage && hljs.getLanguage(highlightLanguage)) {
        code.innerHTML = hljs.highlight(source, { language: highlightLanguage }).value;
    }
    code.classList.add('hljs');

    const block = document.createElement('div');
    block.className = `code-block${isTerminal ? ' code-block--terminal' : ''}`;
    const toolbar = document.createElement('div');
    toolbar.className = 'code-block__toolbar';

    if (isTerminal) {
        const dots = document.createElement('span');
        dots.className = 'code-block__dots';
        dots.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 3; i++) dots.append(document.createElement('i'));
        toolbar.append(dots);
    }

    const label = document.createElement('span');
    label.className = 'code-block__label';
    label.textContent = isTerminal ? `Terminal — ${language}` : language || 'Code';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'code-block__copy';
    copy.textContent = 'Copy';
    copy.setAttribute('aria-label', 'Copy code');
    const status = document.createElement('span');
    status.className = 'code-block__status';
    status.setAttribute('role', 'status');
    let reset;
    copy.addEventListener('click', async () => {
        clearTimeout(reset);
        try {
            await copyCode(source);
            copy.textContent = 'Copied!';
            status.textContent = 'Code copied to clipboard.';
        } catch {
            copy.textContent = 'Copy failed';
            status.textContent = 'Copy unavailable. Select the code and copy it manually.';
        }
        reset = setTimeout(() => {
            copy.textContent = 'Copy';
            status.textContent = '';
        }, 3000);
    });

    toolbar.append(label, copy);
    pre.before(block);
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', `${language || 'Plain text'} code`);
    block.append(toolbar, pre, status);
});
