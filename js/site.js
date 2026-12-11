/*!
 * Another SMP guide — fills the pages in from values.js and clips.js,
 * builds "On this page", and runs the cooldown simulator.
 */
(() => {
    const VALUES = window.ASMP_VALUES || {};
    const CLIPS = window.ASMP_CLIPS || {};
    const SINGULAR = {
        seconds: "second",
        minutes: "minute",
        blocks: "block",
        players: "player",
        beds: "bed",
        anchors: "anchor",
        points: "point",
    };

    const entry = (key) => {
        const e = VALUES[key];
        if (!e) console.warn("[asmp] values.js has no entry for", key);
        return e || { value: null, label: key };
    };
    const isSet = (e) => e.value !== null && e.value !== undefined;
    const num = (n) => (typeof n === "number" ? n.toLocaleString("en-GB", { maximumFractionDigits: 2 }) : String(n));
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    };

    const pretty = (id) =>
        String(id)
            .replace(/^minecraft:/i, "")
            .replace(/[_:]/g, " ")
            .toLowerCase()
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .replace(/ (Of|The|And|On|In) /g, (m) => m.toLowerCase());
    const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function format(e) {
        const v = e.value;
        if (e.format === "chunks") {
            const chunks = Math.max(1, Math.floor(v / 256));
            return v < 0 ? "no limit" : `${num(chunks)} chunk${chunks === 1 ? "" : "s"}`;
        }
        if (e.format === "hearts") {
            const h = v / 2;
            return `${num(h)} heart${h === 1 ? "" : "s"}`;
        }
        if (e.format === "percent") return `${num(v * 100)}%`;
        if (e.format === "secs") {
            if (v % 3600 === 0) {
                const h = v / 3600;
                return `${num(h)} hour${h === 1 ? "" : "s"}`;
            }
            if (v % 60 === 0) {
                const m = v / 60;
                return `${num(m)} minute${m === 1 ? "" : "s"}`;
            }
            return `${num(v)} second${v === 1 ? "" : "s"}`;
        }
        if (typeof v === "number" && e.unit) {
            if (e.unit === "×") return `${num(v)}×`;
            return `${num(v)} ${v === 1 && SINGULAR[e.unit] ? SINGULAR[e.unit] : e.unit}`;
        }
        return String(v);
    }

    function placeholder(key, e) {
        const s = el("span", "v-ph", e.label || key);
        s.title =
            `Not filled in yet: "${key}" in js/values.js` +
            (e.default !== undefined ? ` (the code's default is ${JSON.stringify(e.default)})` : "");
        return s;
    }

    // Single values
    document.querySelectorAll("[data-v]").forEach((node) => {
        const key = node.dataset.v;
        const e = entry(key);
        node.textContent = "";
        if (isSet(e)) {
            node.classList.add("v");
            node.textContent = format(e);
        } else node.appendChild(placeholder(key, e));
    });

    // Text that depends on an on/off setting
    document.querySelectorAll("[data-if], [data-unless]").forEach((node) => {
        // "key" tests an on/off setting; "key=value" tests a setting for one value
        const [key, match] = (node.dataset.if || node.dataset.unless).split("=");
        const wantOn = !!node.dataset.if;
        const e = entry(key);
        node.classList.add("cond");
        if (isSet(e)) node.hidden = (match === undefined ? !!e.value : String(e.value) === match) !== wantOn;
        else {
            node.classList.add("cond-unset");
            node.dataset.condLabel =
                match === undefined
                    ? `Server setting: ${e.label || key} — ${wantOn ? "on" : "off"}`
                    : `Server setting: ${e.label || key} ${wantOn ? "is" : "is not"} ${match}`;
            node.title = `Shown both ways until "${key}" is set in js/values.js`;
        }
    });

    // Lists of items or enchantments
    const itemChip = (id, enchant) => {
        const li = el("li", "chip");
        let name = String(id),
            level = "";
        const m = name.match(/^(.*?)[\s:=]+(\d+)$/);
        if (m && enchant) {
            name = m[1];
            level = ` ${ROMAN[+m[2]] || m[2]}`;
        }
        const img = el("img");
        img.alt = "";
        img.src = enchant
            ? "img/items/enchanted_book.png"
            : `img/items/${name.replace(/^minecraft:/i, "").toLowerCase()}.png`;
        img.onerror = () => {
            img.src = "img/items/barrier.png";
            img.onerror = null;
        };
        li.append(img, document.createTextNode(pretty(name) + level));
        return li;
    };
    document.querySelectorAll("[data-list]").forEach((node) => {
        const key = node.dataset.list;
        const e = entry(key);
        node.classList.add("chip-list");
        node.textContent = "";
        if (!isSet(e)) {
            const li = el("li", "chip chip-empty");
            li.appendChild(placeholder(key, e));
            node.appendChild(li);
            return;
        }
        if (!e.value.length) {
            node.appendChild(el("li", "chip chip-empty", node.dataset.empty || "None"));
            return;
        }
        e.value.forEach((id) => node.appendChild(itemChip(id, e.type === "enchants")));
    });

    // Block break speed examples
    document.querySelectorAll("[data-bbs]").forEach((tbody) => {
        const key = tbody.dataset.bbs;
        const e = entry(key);
        tbody.textContent = "";
        const rows = isSet(e) ? e.value : null;
        if (!rows || !rows.length) {
            const tr = el("tr");
            const td = el("td");
            td.colSpan = 3;
            td.appendChild(rows ? document.createTextNode("No examples listed.") : placeholder(key, e));
            tr.appendChild(td);
            tbody.appendChild(tr);
            return;
        }
        rows.forEach((r) => {
            const tr = el("tr");
            [r.block, r.tool || "Any", r.time].forEach((v, i) => {
                const td = el("td");
                if (i < 2 && v && v !== "Any") {
                    const img = el("img", "mc-inline");
                    img.alt = "";
                    img.src = `img/items/${String(v).replace(/^minecraft:/, "")}.png`;
                    img.onerror = () => img.remove();
                    td.appendChild(img);
                }
                td.appendChild(document.createTextNode(i < 2 ? pretty(v || "Any") : v));
                if (i === 2) td.className = "text-white";
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
    });

    // Clips: a video file, a YouTube link or an image
    const lazyVideos = [];
    document.querySelectorAll("figure[data-clip]").forEach((fig) => {
        const id = fig.dataset.clip;
        const src = CLIPS[id];
        const frame = fig.querySelector(".asmp-clip-frame");
        if (!src || !frame) return;
        frame.textContent = "";
        const yt = String(src).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
        if (yt) {
            const f = el("iframe");
            f.src = `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
            f.title = fig.querySelector("figcaption")?.textContent || id;
            f.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            f.allowFullscreen = true;
            f.loading = "lazy";
            frame.appendChild(f);
        } else if (/\.(gif|png|jpe?g|webp|avif)(\?|$)/i.test(src)) {
            const img = el("img");
            img.src = src;
            img.alt = fig.querySelector("figcaption")?.textContent || "";
            img.loading = "lazy";
            frame.appendChild(img);
        } else {
            // A video: its preview image (the same name, .jpg) shows at once and is the frame's shape; the video itself
            // only loads once the clip comes near the screen (see below)
            const poster = String(src).replace(/\.(mp4|webm|mov)(\?.*)?$/i, ".jpg");
            const img = el("img", "asmp-clip-poster");
            Object.assign(img, { src: poster, alt: "", loading: "lazy", decoding: "async" });
            img.addEventListener("load", () => {
                if (img.naturalWidth) frame.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
            });
            img.addEventListener("error", () => img.remove());
            const v = el("video");
            Object.assign(v, {
                controls: true,
                muted: true,
                defaultMuted: true,
                loop: true,
                playsInline: true,
                preload: "none",
            });
            v.setAttribute("aria-label", fig.querySelector("figcaption")?.textContent || id);
            v.dataset.src = src;
            v.dataset.poster = poster;
            v.addEventListener("loadedmetadata", () => {
                if (v.videoWidth) frame.style.aspectRatio = `${v.videoWidth} / ${v.videoHeight}`;
            });
            v.addEventListener("playing", () => {
                frame.classList.remove("is-loading");
                frame.classList.add("is-playing");
            });
            frame.classList.add("has-video");
            frame.append(v, img);
            lazyVideos.push(v);
        }
    });

    // Videos load when they come within a screen or so of being seen, play (muted, looped) while on screen and pause
    // when scrolled away. With reduced motion asked for, they load but wait for a press of play
    if (lazyVideos.length) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const load = (v) => {
            if (!v.dataset.src) return;
            const frame = v.parentElement;
            v.poster = v.dataset.poster;
            v.preload = still ? "metadata" : "auto";
            v.src = v.dataset.src;
            delete v.dataset.src;
            if (still) frame.classList.add("is-playing");
            else frame.classList.add("is-loading");
        };
        if ("IntersectionObserver" in window) {
            const near = new IntersectionObserver(
                (entries) =>
                    entries.forEach((e) => {
                        if (e.isIntersecting) {
                            load(e.target);
                            near.unobserve(e.target);
                        }
                    }),
                { rootMargin: "600px 0px" }
            );
            const seen = new IntersectionObserver(
                (entries) =>
                    entries.forEach((e) => {
                        const v = e.target;
                        if (e.isIntersecting) {
                            if (!still) {
                                load(v);
                                v.play().catch(() => {});
                            }
                        } else if (!v.paused) v.pause();
                    }),
                { threshold: 0.4 }
            );
            lazyVideos.forEach((v) => {
                near.observe(v);
                seen.observe(v);
            });
        } else {
            lazyVideos.forEach(load);
        }
    }

    // A note at the end of a page while anything on it is unfilled
    const prose = document.querySelector(".asmp-prose");
    if (prose && document.querySelector("main .v-ph, main .cond-unset")) {
        const n = el("div", "asmp-unset-note");
        n.innerHTML =
            '<i class="bi bi-pencil-square" aria-hidden="true"></i><span>Values in dashed gold boxes are server settings that have not been filled in yet. Where a dashed frame says <em>on</em> or <em>off</em>, only one of the two will show once the setting is known.</span>';
        prose.appendChild(n);
    }

    // On this page
    const toc = document.querySelector(".toc ol");
    if (toc && prose) {
        const links = [];
        prose.querySelectorAll(":scope > section[id] > h2").forEach((h) => {
            const li = el("li");
            const a = el("a", null, h.textContent);
            a.href = "#" + h.parentElement.id;
            li.appendChild(a);
            toc.appendChild(li);
            links.push([h.parentElement, a]);
        });
        if (!links.length) toc.closest(".toc").remove();
        else {
            // The current section: the last one whose top has passed a third of the way down the screen
            const spy = () => {
                const line = window.innerHeight * 0.33;
                let cur = links[0];
                links.forEach((l) => {
                    if (l[0].getBoundingClientRect().top <= line) cur = l;
                });
                if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
                    cur = links[links.length - 1];
                links.forEach(([, a]) => a.classList.toggle("active", a === cur[1]));
            };
            window.addEventListener("scroll", spy, { passive: true });
            window.addEventListener("resize", spy);
            spy();
        }
    }

    // Cooldown simulator (mirrors ExpoCool's CooldownInstance)
    document.querySelectorAll("[data-sim]").forEach((root) => {
        const KEYS = {
            pearl: {
                mult: "cooldown.enderpearl.multiplier",
                base: "cooldown.enderpearl.base",
                min: "cooldown.enderpearl.min_cooldown",
                max: "cooldown.enderpearl.max_cooldown",
                delay: "cooldown.enderpearl.cooldown_deduct_delay",
                amount: "cooldown.enderpearl.cooldown_deduct_amount",
                verb: "Throw a pearl",
            },
            trident: {
                mult: "cooldown.trident.base_multiplier",
                base: "cooldown.trident.base_cooldown",
                min: "cooldown.trident.min_cooldown",
                max: "cooldown.trident.max_cooldown",
                delay: "cooldown.trident.cooldown_deduct_delay",
                amount: "cooldown.trident.cooldown_deduct_amount",
                verb: "Riptide",
            },
        };
        const bars = root.querySelector(".sim-bars");
        const now = root.querySelector(".sim-now-value");
        const log = root.querySelector(".sim-log");
        const axisMax = root.querySelector(".sim-axis-max");
        const note = root.querySelector(".sim-note");
        const useBtn = root.querySelector("[data-sim-use]");
        const waitBtn = root.querySelector("[data-sim-wait]");
        let cfg, s, usingDefaults;

        const load = (kind) => {
            const k = KEYS[kind];
            usingDefaults = false;
            cfg = {};
            Object.entries(k).forEach(([name, key]) => {
                if (name === "verb") return;
                const e = entry(key);
                if (isSet(e)) cfg[name] = +e.value;
                else {
                    cfg[name] = +e.default;
                    usingDefaults = true;
                }
            });
            cfg.verb = k.verb;
            s = { next: cfg.min, coolOff: false, last: 0, uses: 0 };
            bars.textContent = "";
            now.textContent = "0.0s";
            axisMax.textContent = `${num(cfg.max)}s max`;
            useBtn.textContent = cfg.verb;
            waitBtn.textContent = `Wait ${num(cfg.delay)}s`;
            log.textContent = `Each ${kind === "pearl" ? "throw" : "riptide"} multiplies the cooldown by ${num(cfg.mult)}. Try a few in a row, then wait.`;
            note.hidden = !usingDefaults;
        };
        const clamp = (lo, hi, v) => Math.min(hi, Math.max(lo, v));
        const bar = (cls, h, label) => {
            const b = el("div", "sim-bar " + cls);
            b.style.height = h;
            b.dataset.label = label;
            bars.appendChild(b);
            bars.scrollLeft = bars.scrollWidth;
        };

        useBtn.addEventListener("click", () => {
            const cd = clamp(cfg.min, cfg.max, s.coolOff ? s.next : s.next * cfg.mult);
            s.coolOff = false;
            s.last = cd;
            s.next = cd;
            s.uses++;
            now.textContent = cd.toFixed(1) + "s";
            bar(cd >= cfg.max ? "capped" : "", (cd / cfg.max) * 100 + "%", `${cd.toFixed(2)}s`);
            log.textContent =
                cd >= cfg.max
                    ? `At the maximum: ${num(cfg.max)}s between uses. Only waiting brings it down.`
                    : `Cooldown: ${cd.toFixed(2)}s before you can use it again.`;
        });
        waitBtn.addEventListener("click", () => {
            s.next = clamp(0, cfg.max, s.next - cfg.amount);
            s.coolOff = true;
            if (s.next === 0) s.next = cfg.base;
            bar("wait", "100%", `waited ${num(cfg.delay)}s`);
            now.textContent = Math.max(0, s.next).toFixed(1) + "s";
            log.textContent = `You held off for ${num(cfg.delay)}s: the cooldown drops by ${num(cfg.amount)}s to ${s.next.toFixed(2)}s, and your next use is not multiplied.`;
        });
        root.querySelectorAll("[data-sim-kind]").forEach((b) =>
            b.addEventListener("click", () => {
                root.querySelectorAll("[data-sim-kind]").forEach((o) => {
                    o.classList.toggle("btn-primary", o === b);
                    o.classList.toggle("btn-outline-secondary", o !== b);
                    o.setAttribute("aria-pressed", String(o === b));
                });
                load(b.dataset.simKind);
            })
        );
        root.querySelector("[data-sim-reset]").addEventListener("click", () =>
            load(root.querySelector('[data-sim-kind][aria-pressed="true"]').dataset.simKind)
        );
        load("pearl");
    });
})();
