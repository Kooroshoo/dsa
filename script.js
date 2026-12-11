document.addEventListener('DOMContentLoaded', () => {
    const DOM = {
        main: document.getElementById('main-container'),
        modalOverlay: document.getElementById('template-modal'),
        modalTitle: document.getElementById('modal-title'),
        modalBody: document.getElementById('modal-body')
    };

    const toId = text => text.toLowerCase().replace(/[^\w]+/g, '-').replace(/(^-|-$)/g, '');
    
    // Core Data Dictionaries
    let templates = {}, templateTitles = {};

    // --- INITIALIZATION ---
    Promise.all([
        fetch('cheatsheet.md').then(r => r.text()),
        fetch('templates.md').then(r => r.ok ? r.text() : null)
    ]).then(([cheatText, templatesText]) => {
        parseTemplates(templatesText);
        renderCheatSheet(cheatText);
        setupEventListeners();
        renderMath();
    }).catch(console.error);

    // --- PARSERS & RENDERERS ---
    function parseTemplates(text) {
        if (!text) return;
        // "**Time:** $..$ · **Space:** $..$ (note)" becomes a row of complexity badges
        const complexityRe = /^\*\*Time:\*\* (\$[^$]+\$) · \*\*Space:\*\* (\$[^$]+\$)(?: \((.+)\))?[ \t]*\r?$/gm;
        const badges = (_, time, space, note) =>
            `<div class="complexity"><span class="cx"><span class="cx-label">Time</span>${time}</span>` +
            `<span class="cx"><span class="cx-label">Space</span>${space}</span>` +
            (note ? `<span class="cx-note">${note}</span>` : '') + `</div>`;
        text.split(/^##\s+/m).filter(b => b.trim()).forEach(block => {
            const lines = block.split('\n');
            // "## DP :: Dynamic Programming": short key used everywhere, full name shown as the popup title
            const [key, title] = lines[0].split('::').map(s => s.trim());
            if (title) templateTitles[key] = title;
            templates[key] = marked.parse(lines.slice(1).join('\n').trim().replace(complexityRe, badges));
        });
    }

    function renderCheatSheet(mdText) {
        const match = mdText.match(/^---[\r\n]+([\s\S]*?)[\r\n]+---/);
        let content = mdText;
        if (match) {
            const yaml = match[1];
            document.getElementById('page-title').innerText = (yaml.match(/title:\s*(.*)/) || [])[1]?.trim() || 'Cheat Sheet';
            document.getElementById('page-intro').innerHTML = marked.parseInline((yaml.match(/intro:\s*\|\r?\n\s*(.*)/) || [])[1]?.trim() || '');
            const bgStr = (yaml.match(/background:\s*(.*)/) || [])[1]?.trim();
            if (bgStr) document.documentElement.style.setProperty('--theme-color', bgStr.replace(/^bg-\[?|\]?$/g, ''));
            content = mdText.replace(match[0], '').trim();
        }

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = marked.parse(content);
        let grid = null, cardBody = null;

        Array.from(tempDiv.children).forEach(node => {
            if (node.tagName === 'H2') {
                const cleanText = node.textContent.replace(/\{.*?\}/g, '').trim();
                DOM.main.append(
                    Object.assign(document.createElement('h2'), { className: 'section-title', innerHTML: cleanText, id: toId(cleanText) }),
                    grid = Object.assign(document.createElement('div'), { className: 'grid-container' })
                );
                cardBody = null;
            } else if (node.tagName === 'H3') {
                if (!grid) DOM.main.appendChild(grid = Object.assign(document.createElement('div'), { className: 'grid-container' }));
                const cleanText = node.textContent.replace(/\{.*?\}/g, '').trim();
                const card = Object.assign(document.createElement('div'), { className: 'cheat-card' });
                card.innerHTML = `<div class="cheat-card-header">${cleanText}</div>`;
                card.appendChild(cardBody = Object.assign(document.createElement('div'), { className: 'cheat-card-body' }));
                grid.appendChild(card);
            } else if (cardBody) {
                if (node.tagName === 'TABLE') {
                    const wrap = Object.assign(document.createElement('div'), { className: 'table-wrapper' });
                    // Empty header cells extend the previous header across their column (e.g. "Patterns")
                    node.querySelectorAll('thead th').forEach(th => {
                        const prev = th.previousElementSibling;
                        if (prev && !th.textContent.trim()) { prev.colSpan += 1; th.remove(); }
                    });
                    node.querySelectorAll('tbody tr').forEach(row => {
                        const cell = row.querySelector('td:first-child');
                        const targetEl = cell.querySelector('strong') || cell;
                        targetEl.classList.add('table-algo-link');
                        targetEl.setAttribute('data-algo', targetEl.textContent.trim());
                    });
                    wrap.appendChild(node);
                    cardBody.appendChild(wrap);
                } else {
                    cardBody.appendChild(node);
                }
            }
        });
        if (typeof Prism !== 'undefined') Prism.highlightAll();
    }

    // --- EVENT LISTENERS & RENDERERS ---
    function setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('table-algo-link') || e.target.classList.contains('pattern-link')) {
                const algo = e.target.getAttribute('data-algo');
                DOM.modalTitle.innerText = templateTitles[algo] || algo;
                DOM.modalBody.innerHTML = templates[algo] || `<p><em>No template found for "${algo}". Add it to templates.md!</em></p>`;
                DOM.modalOverlay.classList.remove('hidden');
                if (typeof Prism !== 'undefined') Prism.highlightAllUnder(DOM.modalBody);
                renderMath(DOM.modalBody);
            }
        });

        document.getElementById('close-modal').addEventListener('click', () => DOM.modalOverlay.classList.add('hidden'));
        DOM.modalOverlay.addEventListener('click', e => { if (e.target === DOM.modalOverlay) DOM.modalOverlay.classList.add('hidden'); });
    }

    function renderMath(el = document.body) {
        if (typeof renderMathInElement !== 'undefined') {
            renderMathInElement(el, { delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false });
        }
    }
});