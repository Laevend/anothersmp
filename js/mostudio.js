/*!
 * Mostudio — sidebar collapse
 * ------------------------------------------------------------
 * Any element with data-ms-toggle="sidebar" collapses / expands the sidebar.
 * Add data-ms-focus="#selector" to move focus somewhere after expanding
 * (e.g. the newsletter input).
 *
 * The state is stored as a class on <html> (.ms-sidebar-collapsed) and
 * remembered in localStorage. To avoid a flash on page load, also put this
 * one-liner in <head>, before the stylesheets:
 *
 *   <script>try{localStorage.getItem('ms-sidebar-collapsed')==='1'&&document.documentElement.classList.add('ms-sidebar-collapsed')}catch(e){}</script>
 *
 * Programmatic API: window.Mostudio.sidebar.toggle() / .collapse() / .expand()
 */
(() => {
    const KEY = "ms-sidebar-collapsed";
    const CLASS = "ms-sidebar-collapsed";
    const root = document.documentElement;

    const store = (collapsed) => {
        try {
            localStorage.setItem(KEY, collapsed ? "1" : "0");
        } catch (e) {
            /* storage unavailable */
        }
    };

    try {
        if (localStorage.getItem(KEY) === "1") root.classList.add(CLASS);
    } catch (e) {
        /* storage unavailable */
    }

    const isCollapsed = () => root.classList.contains(CLASS);

    const sync = () => {
        const collapsed = isCollapsed();
        document.querySelectorAll('[data-ms-toggle="sidebar"][aria-controls]').forEach((btn) => {
            btn.setAttribute("aria-expanded", String(!collapsed));
            btn.setAttribute("aria-label", collapsed ? "Expand navigation" : "Collapse navigation");
            btn.setAttribute("title", collapsed ? "Expand" : "Collapse");
        });
        document.dispatchEvent(new CustomEvent("ms:sidebar", { detail: { collapsed } }));
    };

    const set = (collapsed) => {
        root.classList.toggle(CLASS, collapsed);
        store(collapsed);
        sync();
    };

    const api = {
        collapse: () => set(true),
        expand: () => set(false),
        toggle: () => set(!isCollapsed()),
        isCollapsed,
    };

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest('[data-ms-toggle="sidebar"]');
        if (!trigger) return;
        event.preventDefault();
        api.toggle();
        const focusTarget = trigger.getAttribute("data-ms-focus");
        if (focusTarget && !isCollapsed()) {
            // wait for the width transition so the field is visible
            setTimeout(() => document.querySelector(focusTarget)?.focus(), 320);
        }
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", sync);
    } else {
        sync();
    }

    window.Mostudio = Object.assign(window.Mostudio || {}, { sidebar: api });
})();
