document.addEventListener('DOMContentLoaded', () => {
    const DOM = {
        main: document.getElementById('main-container'),
        modalOverlay: document.getElementById('template-modal'),
        modalTitle: document.getElementById('modal-title'),
        modalBody: document.getElementById('modal-body')
    };

    const toId = text => text.toLowerCase().replace(/[^\w]+/g, '-').replace(/(^-|-$)/g, '');
    
    // Core Data Dictionaries
    let templates = {}, templateTitles = {}, algoPatterns = {};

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
        let grid = null, cardBody = null, currentCardTitle = '', solver = null;

        Array.from(tempDiv.children).forEach(node => {
            if (node.tagName === 'H2') {
                const cleanText = node.textContent.replace(/\{.*?\}/g, '').trim();
                // "{.solver}" is drawn as the interactive solver
                const isSolver = /\{\.solver\}/.test(node.textContent);
                DOM.main.append(
                    Object.assign(document.createElement('h2'), { className: 'section-title', innerHTML: cleanText, id: toId(cleanText) }),
                    grid = Object.assign(document.createElement('div'), { className: isSolver ? 'solver' : 'grid-container' })
                );
                solver = isSolver ? { root: grid, step: 0, mode: null } : null;
                cardBody = null;
            } else if (solver) {
                addToSolver(solver, node);
            } else if (node.tagName === 'H3') {
                if (!grid) DOM.main.appendChild(grid = Object.assign(document.createElement('div'), { className: 'grid-container' }));
                const cleanText = node.textContent.replace(/\{.*?\}/g, '').trim();
                currentCardTitle = cleanText;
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
                    const rows = Array.from(node.querySelectorAll('tbody tr'));
                    const isAlgorithmsTable = currentCardTitle === 'Algorithms';
                    rows.forEach(row => {
                        const cell = row.querySelector('td:first-child');
                        const targetEl = cell.querySelector('strong') || cell;
                        let algoName = targetEl.textContent.trim();
                        targetEl.classList.add('table-algo-link');
                        targetEl.setAttribute('data-algo', algoName);
                        if (isAlgorithmsTable) {
                            algoPatterns[algoName] = Array.from(row.querySelectorAll('.pattern-link'))
                                .map(p => ({ key: p.getAttribute('data-algo'), label: p.textContent.trim() }));
                        }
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

    // --- "HOW TO APPROACH" (3-step tick guide) ---
    // Markdown: "### Name :: question" steps; inside, each "**Label**" + "- option | hint | patterns" list is a row of pick-one chips.
    // Each step shows ONE tip. The plan comes from planFor(): if-then rules keyed by the chip labels.
    // "### Examples" + "#### Title" + list makes expandable worked examples.
    let solverGroupId = 0;
    function addToSolver(s, node) {
        if (!s.plan) {
            s.plan = Object.assign(document.createElement('div'), { className: 'solver-plan' });
            s.root.appendChild(s.plan);
        }
        if (node.tagName === 'P' && !s.step) {
            s.root.insertBefore(Object.assign(document.createElement('div'), { className: 'solver-idea', innerHTML: node.innerHTML }), s.plan);
        } else if (node.tagName === 'P' && s.mode !== 'examples') {
            s.label = node.textContent.trim();
        } else if (node.tagName === 'H3') {
            const [name, prompt] = node.textContent.split('::').map(t => t.trim());
            s.label = '';
            if (name.toLowerCase() === 'examples') {
                s.mode = 'examples';
                s.examples = Object.assign(document.createElement('details'), { className: 'solver-examples', innerHTML: '<summary class="solver-examples-title">Examples</summary>' });
                s.root.appendChild(s.examples);
                return;
            }
            s.step++;
            s.mode = 'one';
            s.row = Object.assign(document.createElement('div'), { className: `solver-row solver-row-${s.step}` });
            s.row.innerHTML = `<div class="solver-label"><span>Step ${s.step}</span>${name}</div>
                <div class="solver-body"><div class="solver-prompt">${prompt || ''}</div><div class="solver-groups"></div><div class="solver-result"></div></div>`;
            s.row.addEventListener('change', e => { s.row.last = e.target; updateSolver(s); });
            s.root.insertBefore(s.row, s.plan);
        } else if (node.tagName === 'H4' && s.mode === 'examples') {
            const ex = Object.assign(document.createElement('details'), { className: 'solver-example' });
            ex.innerHTML = `<summary>${node.innerHTML}</summary>`;
            s.examples.appendChild(ex);
            s.example = ex;
        } else if (node.tagName === 'UL') {
            if (s.mode === 'examples') return s.example?.appendChild(node);
            const group = Object.assign(document.createElement('div'), { className: 'solver-group' });
            group.options = Array.from(node.children).map(li => {
                const [label, hint = '', pills = '', fix = ''] = li.innerHTML.split(/\s*\|\s*/);
                return { label, hint, pills, fix };
            });
            // Each group is pick-one; clicking a ticked chip again un-ticks it
            const name = 'solver-' + (++solverGroupId);
            group.innerHTML = (s.label ? `<span class="solver-group-label">${s.label}</span>` : '') + '<div class="solver-chips">' +
                group.options.map((o, i) => `<label class="solver-chip"><input type="radio" name="${name}" value="${i}">${chipLabel(o.label)}</label>`).join('') + '</div>';
            group.querySelectorAll('input').forEach(r => r.addEventListener('click', () => {
                if (r.dataset.was === '1') { r.checked = false; r.dispatchEvent(new Event('change', { bubbles: true })); }
                group.querySelectorAll('input').forEach(x => x.dataset.was = x.checked ? '1' : '');
            }));
            s.row.querySelector('.solver-groups').appendChild(group);
            updateSolver(s);
        }
    }

    // "Small (n ≤ 20)" -> "Small" plus a quieter "n ≤ 20" note (needs a space before the bracket, so "O(1)" stays whole)
    const chipLabel = label => label.replace(/\s+\(((?:[^()]|\([^()]*\))*)\)\s*$/, ' <span class="chip-note">$1</span>');

    // The plan follows the interview script: what you are given → how fast it must be → the obvious slow
    // solution → the tool that removes its slow part. Each rule is one decision you would say out loud.
    const SLOW = {            // what each brute force costs (1 = n, 1.5 = n log n, 2 = n², 3 = 2ⁿ), and how to say it
        'Each item': [1, 'one loop'], 'Pairs': [2, 'every pair (n²)'], 'Subarrays': [2, 'every range (n²)'], 'Best sum': [2, 'every range (n²)'],
        'Subsets': [3, 'every combination (2ⁿ)'], 'Ways / best': [3, 'every choice (2ⁿ)'], 'Top k': [1.5, 'sorting everything (n log n)'],
        'Matching': [2, 'scanning for each partner (n²)'], 'Every route': [3, 'every route (exponential)'] };
    const SIZE = { Small: [3, 'n ≤ 20'], Medium: [2, 'n ≤ 10³'], Large: [1.5, 'n > 10³'] };   // the costliest brute force each size allows
    const BY_GIVEN = {        // when one loop is enough, the input decides the tool
        Number: ['Binary Search', ['Binary Search on Answer'], 'guess the answer, check it', 'O(log n)', 'O(1)'],
        'Array / string': ['Hash Map', null, 'one pass with a hash map', 'O(n)', 'O(n)'],
        'Sorted array': ['Binary Search', null, 'sorted → halve the range each step', 'O(log n)', 'O(1)'],
        'Linked list': ['Two Pointers', ['Linked List Reversal', 'Fast & Slow Pointers'], 'walk the pointers', 'O(n)', 'O(1)'],
        Tree: ['DFS', ['Tree DFS'], 'recurse left and right', 'O(n)', 'O(h)'],
        Graph: ['DFS', ['Grid DFS', 'Graph DFS'], 'visit neighbours, mark visited', 'O(V + E)', 'O(V)'],
        'Stack / queue': ['Stack', null, 'push and pop', 'O(1) per step', 'O(n)'] };

    function planFor({ given, memory, slow }) {
        const p = (algo, patterns, reason, time, space) => ({ algo, patterns, reason, time, space });
        const inPlace = memory === 'Constant';
        switch (slow) {
            case 'Each item': return p(...BY_GIVEN[given]);
            case 'Pairs':
                if (given === 'Tree') return p('DFS', ['Tree DFS'], 'compare the trees node by node', 'O(n · m)', 'O(h)');
                if (given === 'Linked list') return p('Two Pointers', ['Fast & Slow Pointers'], 'walk two pointers along the lists', 'O(n)', 'O(1)');
                if (given === 'Sorted array' || inPlace)
                    return p('Two Pointers', ['Opposite Ends', 'Same Direction'], (given === 'Sorted array' ? 'sorted' : 'no extra memory') + ' → walk two pointers', 'O(n)', 'O(1)');
                return p('Hash Map', ['Seen', 'Frequency', 'Complement'], 'not sorted, extra memory OK → store what you have seen', 'O(n)', 'O(n)');
            case 'Subarrays': return p('Two Pointers', ['Sliding Window'], 'slide one window instead', 'O(n)', 'O(k)');
            case 'Best sum': return p('DP', ['1D DP'], 'extend the sum or restart at each item', 'O(n)', 'O(1)');
            case 'Subsets': return p('DFS', ['Backtracking'], 'you must list them all → choose, explore, undo', 'O(2ⁿ)', 'O(n)');
            case 'Ways / best':
                return p('DP', given === 'Graph' ? ['2D DP'] : ['1D DP', '2D DP'],
                    'the same sub-answers repeat → remember them', given === 'Graph' ? 'O(m · n)' : 'O(n) to O(n²)', 'O(n)');
            case 'Top k':
                if (given === 'Tree') return p('DFS', ['Tree DFS'], 'a BST is already sorted → walk it in order', 'O(h + k)', 'O(h)');
                return p('Heap', ['Top K'], 'keep only the best k in a heap', 'O(n log k)', 'O(k)');
            case 'Matching': return p('Stack', ['Matching Brackets', 'Monotonic Stack'], 'keep waiting items on a stack', 'O(n)', 'O(n)');
            case 'Every route':
                if (given === 'Tree') return p('BFS', ['Tree BFS'], 'a queue visits one level at a time', 'O(n)', 'O(w)');
                return p('BFS', ['Graph BFS', 'Grid BFS'], 'a queue explores the nearest first', 'O(V + E)', 'O(V)');
        }
    }

    function updateSolver(s) {
        const pick = {};       // row label (lower case) -> ticked chip, without its bracket note
        s.root.querySelectorAll('.solver-row').forEach(row => {
            const picked = [];
            row.querySelectorAll('.solver-group').forEach(g => g.querySelectorAll('input').forEach(input => {
                input.closest('.solver-chip').classList.toggle('on', input.checked);
                if (!input.checked) return;
                const o = g.options[input.value];
                picked.push({ ...o, input });
                pick[g.querySelector('.solver-group-label')?.textContent.trim().toLowerCase()] = o.label.replace(/\s+\(.*\)\s*$/, '').trim();
            }));
            // Each step shows one short tip: the most recently ticked choice
            // (a placeholder keeps the line, so the card does not jump in height)
            const lead = picked.find(o => o.input === row.last) || picked[picked.length - 1];
            row.querySelector('.solver-result').innerHTML = lead?.hint
                ? `<span class="solver-arrow">\u2192</span><span class="solver-hint">${lead.hint}</span>`
                : `<span class="solver-arrow">\u2192</span><span class="solver-hint-empty">Choose items</span>`;
        });

        // Plan: shown once every row has a pick
        const groups = Array.from(s.root.querySelectorAll('.solver-group'));
        const left = groups.filter(g => !g.querySelector('input:checked')).length;
        if (left) {
            s.plan.innerHTML = `<span class="solver-plan-label">Your plan</span><span class="solver-plan-empty">Pick one in each row to see your plan${left < groups.length ? ` (${left} left)` : ''}.</span>`;
            return;
        }
        const slow = pick['slow way'], r = planFor({ given: pick.given, memory: pick.memory, slow });
        const keys = r.patterns || (algoPatterns[r.algo] || []).map(x => x.key);
        const label = key => (algoPatterns[r.algo] || []).find(x => x.key === key)?.label || key;
        const patterns = keys.map(k => `<span class="pattern-link" data-algo="${k}">${label(k)}</span>`).join('');
        const [cost, slowSays] = SLOW[slow], [limit, sizeSays] = SIZE[pick.size];
        const verdict = slow === 'Each item' ? 'one loop is fast enough.' : cost <= limit ? `${slowSays} would still pass.` : `${slowSays} is too slow.`;
        s.plan.innerHTML = `<span class="solver-plan-label">Your plan</span>
            <span class="solver-suggest best"><span class="pattern-link" data-algo="${r.algo}">${r.algo}</span>${patterns ? `<span class="solver-sep">\u203a</span><span class="solver-patterns">${patterns}</span>` : ''}</span>
            <div class="solver-next"><span class="solver-next-label">Why</span>${sizeSays}, so ${verdict} ${r.reason[0].toUpperCase() + r.reason.slice(1)}.</div>
            <div class="solver-next"><span class="solver-next-label">Target</span>${r.time} time · ${r.space} memory</div>`;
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