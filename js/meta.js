/*!
 * Another SMP guide — the Meta rotation page: works out the week it is now from js/rotation.js, and draws this week's
 * vault, the season's schedule (with this week highlighted) and the countdown to the next rotation.
 * For checking another moment, add ?at=2027-01-05T12:00Z to the page's address.
 */
(() => {
    const R = window.ASMP_ROTATION;
    if (!R) return;

    const DAY = 86400000;
    const START = Date.parse(R.start);
    const WEEK = (R.weekDays || 7) * DAY;
    const COUNT = R.weeks.length;
    const STATE = {
        U: { label: "Usable", cls: "rot-U", word: "usable" },
        C: { label: "Collect", cls: "rot-C", word: "collect only" },
        B: { label: "Banned", cls: "rot-B", word: "banned" },
        O: { label: "Open", cls: "rot-O", word: "open" },
        X: { label: "Closed", cls: "rot-X", word: "closed" },
    };

    const param = new URLSearchParams(location.search).get("at");
    const fixedNow = param && !isNaN(Date.parse(param)) ? Date.parse(param) : null;
    const now = () => fixedNow ?? Date.now();

    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    };
    const icon = (name) => {
        const i = el("img", "rot-icon");
        i.src = `img/items/${name}.png`;
        i.alt = "";
        i.loading = "lazy";
        return i;
    };
    const weekStart = (i) => START + i * WEEK;

    // -1 before the season, COUNT after it, otherwise the week's index
    const weekAt = (t) => (t < START ? -1 : Math.min(COUNT, Math.floor((t - START) / WEEK)));

    const utc = new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
        hour12: false,
    });
    const local = new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
    const short = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    const zone = (() => {
        try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone;
        } catch {
            return null;
        }
    })();
    const sameZone =
        zone === "UTC" ||
        zone === "Etc/UTC" ||
        (new Date(START).getTimezoneOffset() === 0 && new Date(START + COUNT * WEEK).getTimezoneOffset() === 0);
    const when = (t) => `${utc.format(t)} UTC` + (sameZone ? "" : ` (${local.format(t)} your time)`);

    const until = (ms) => {
        const m = Math.max(0, Math.round(ms / 60000));
        const d = Math.floor(m / 1440),
            h = Math.floor((m % 1440) / 60),
            mi = m % 60;
        const parts = [];
        if (d) parts.push(`${d} day${d === 1 ? "" : "s"}`);
        if (h) parts.push(`${h} hour${h === 1 ? "" : "s"}`);
        if (!d && (mi || !h)) parts.push(`${mi} minute${mi === 1 ? "" : "s"}`);
        return parts.join(" ");
    };

    const allRows = () => R.groups.flatMap((g) => g.rows.map((r) => ({ ...r, group: g.name })));

    // ------------------------------------------------------------------ the week it is now
    function drawNow(root) {
        const t = now();
        const w = weekAt(t);
        root.textContent = "";
        const eyebrow = el("span", "ms-eyebrow");
        const title = el("div", "rot-now-title");
        const line = el("div", "rot-now-line");

        if (w < 0) {
            eyebrow.textContent = "Before the season";
            title.textContent = `Week 1 · ${R.weeks[0]} starts soon`;
            line.textContent = `The season starts ${when(START)}, in ${until(START - t)}.`;
        } else if (w >= COUNT) {
            eyebrow.textContent = "Season over";
            title.textContent = "The season has ended";
            line.textContent = `Week ${COUNT} · ${R.weeks[COUNT - 1]} ended ${when(weekStart(COUNT))}.`;
        } else {
            eyebrow.textContent = "This week";
            title.textContent = `Week ${w + 1} · ${R.weeks[w]}`;
            const end = weekStart(w + 1);
            line.textContent =
                (w + 1 < COUNT ? `Rotates to week ${w + 2} · ${R.weeks[w + 1]}` : "The season ends") +
                ` ${when(end)}, in ${until(end - t)}.`;
        }
        root.append(eyebrow, title, line);
    }

    // ------------------------------------------------------------------ this week's vault
    function drawWeek(root) {
        const w = weekAt(now());
        const shown = Math.min(Math.max(w, 0), COUNT - 1);
        root.textContent = "";

        const columns = [
            { states: "UO", title: "Usable", note: "Collect and use as normal.", cls: "rot-U" },
            { states: "C", title: "Collect only", note: "Pick up, mine and store, but not use.", cls: "rot-C" },
            { states: "BX", title: "Banned", note: "Can't be collected or used.", cls: "rot-B" },
        ];
        const grid = el("div", "rot-week");
        columns.forEach((c) => {
            const col = el("div", "rot-week-col");
            const head = el("div", "rot-week-head");
            head.append(el("span", `rot-swatch ${c.cls}`), el("b", null, c.title));
            col.append(head, el("p", "rot-week-note", c.note));
            const list = el("ul", "chip-list");
            allRows()
                .filter((r) => c.states.includes(r.weeks[shown]))
                .forEach((r) => {
                    const li = el("li", "chip");
                    li.append(
                        icon(r.icon),
                        document.createTextNode(
                            r.group === "Dimensions" ? `${r.name} (${STATE[r.weeks[shown]].word})` : r.name
                        )
                    );
                    if (shown > 0 && r.weeks[shown] !== r.weeks[shown - 1]) {
                        li.classList.add("chip-changed");
                        li.title = `Changed this week: was ${STATE[r.weeks[shown - 1]].word}`;
                    }
                    list.append(li);
                });
            if (c.states.includes("B"))
                R.bannedAllSeason.forEach((b) => {
                    const li = el("li", "chip");
                    li.append(icon(b.icon), document.createTextNode(`${b.name} (all season)`));
                    list.append(li);
                });
            if (!list.children.length) list.append(el("li", "chip chip-empty", "Nothing"));
            col.append(list);
            grid.append(col);
        });
        root.append(grid);

        if (w < 0)
            root.prepend(el("p", "rot-week-note", "The season has not started yet: this is what week 1 will be."));
        if (w >= COUNT) root.prepend(el("p", "rot-week-note", "The season has ended: this was the last week."));

        // What changed from last week
        if (shown > 0) {
            const changes = allRows().filter((r) => r.weeks[shown] !== r.weeks[shown - 1]);
            if (changes.length) {
                const box = el("div", "rot-changes");
                box.append(el("span", "ms-eyebrow", `New in week ${shown + 1}`));
                const ul = el("ul");
                changes.forEach((r) => {
                    const li = el("li");
                    li.append(icon(r.icon));
                    li.append(
                        el("b", null, r.name),
                        document.createTextNode(` ${STATE[r.weeks[shown - 1]].word} → `),
                        el("span", `rot-word ${STATE[r.weeks[shown]].cls}`, STATE[r.weeks[shown]].word)
                    );
                    ul.append(li);
                });
                box.append(ul);
                root.append(box);
            }
        }
    }

    // ------------------------------------------------------------------ the season's schedule
    function drawTable(root) {
        const w = weekAt(now());
        root.textContent = "";
        const table = el("table", "rot-table");
        const thead = el("thead");
        const hr = el("tr");
        hr.append(el("th", "rot-corner"));
        R.weeks.forEach((name, i) => {
            const th = el("th", "rot-head");
            th.scope = "col";
            if (i === w) th.classList.add("is-now");
            if (i === w) th.append(el("span", "rot-now-tag", "Now"));
            th.append(
                el("span", "rot-head-week", `Week ${i + 1}`),
                el("span", "rot-head-name", name),
                el("span", "rot-head-date", `${short.format(weekStart(i))} – ${short.format(weekStart(i + 1))}`)
            );
            hr.append(th);
        });
        thead.append(hr);
        table.append(thead);

        const tbody = el("tbody");
        R.groups.forEach((g) => {
            const gr = el("tr", "rot-group");
            const gh = el("th", null, g.name);
            gh.colSpan = COUNT + 1;
            gr.append(gh);
            tbody.append(gr);
            g.rows.forEach((r) => {
                const tr = el("tr");
                const th = el("th", "rot-item");
                th.scope = "row";
                const name = el("span", "rot-item-in");
                name.append(icon(r.icon), document.createTextNode(r.name));
                th.append(name);
                tr.append(th);
                [...r.weeks].forEach((s, i) => {
                    const td = el("td");
                    if (i === w) td.classList.add("is-now");
                    else if (w >= 0 && w < COUNT) td.classList.add("is-other");
                    const pill = el("span", `rot-pill ${STATE[s].cls}`, STATE[s].label);
                    if (i > 0 && s !== r.weeks[i - 1]) {
                        pill.append(el("i", "rot-dot"));
                        pill.title = `Changed: was ${STATE[r.weeks[i - 1]].word}`;
                    }
                    td.append(pill);
                    tr.append(td);
                });
                tbody.append(tr);
            });
        });
        table.append(tbody);
        const wrap = el("div", "rot-scroll");
        wrap.append(table);
        root.append(wrap);
    }

    function drawAllSeason(root) {
        root.textContent = "";
        root.classList.add("chip-list");
        R.bannedAllSeason.forEach((b) => {
            const li = el("li", "chip");
            li.append(icon(b.icon), document.createTextNode(b.name));
            root.append(li);
        });
    }

    const draw = () => {
        document.querySelectorAll("[data-rotation-now]").forEach(drawNow);
        document.querySelectorAll("[data-rotation-week]").forEach(drawWeek);
        document.querySelectorAll("[data-rotation-table]").forEach(drawTable);
        document.querySelectorAll("[data-rotation-allseason]").forEach(drawAllSeason);
    };
    draw();

    // Keep the countdown (and the week, when it rotates) up to date
    let shownWeek = weekAt(now());
    if (fixedNow == null) {
        setInterval(() => {
            const w = weekAt(now());
            if (w !== shownWeek) {
                shownWeek = w;
                draw();
            } else document.querySelectorAll("[data-rotation-now]").forEach(drawNow);
        }, 30000);
    }
})();
