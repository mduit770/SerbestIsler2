window.Kit = {
    esc: (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])),
    bas(c, ad, tap, izah) {
        c.innerHTML = `<div class="task-header"><h2>${ad}</h2><p><strong>Praktiki tapşırıq:</strong> ${tap}</p></div><details class="haqqinda" open><summary>Mövzu haqqında</summary>${izah}</details>`;
    },
    ikon(k, id, ad) {
        const h = k.querySelector(".task-header"); if (!h) return;
        const t = Object.assign(document.createElement("div"), { className: "ikon", textContent: id });
        const im = new Image(); im.alt = ""; im.onload = () => t.replaceChildren(im); im.src = `img/icons/${ad}.svg`;
        h.prepend(t);
    },
    async sha(s) {
        if (window.crypto && crypto.subtle) {
            const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
            return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
        }
        let h = 5381; for (const ch of s) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
        return h.toString(16).padStart(64, "0");
    },
};
Object.assign(Kit, {
    h(c, ad, tap, mq, pr) { this.bas(c, ad, tap, `<p><b>Məqsəd:</b> ${mq}</p><p><b>İş prinsipi:</b> ${pr}</p>`); },
    ui(c, html) { c.insertAdjacentHTML("beforeend", html); return (s) => c.querySelector(s); },
    st(a) { return `<div class="stats">${a.map(([k, v, cl]) => `<div class="st ${cl || ""}"><small>${k}</small><b>${v}</b></div>`).join("")}</div>`; },
    bars(a, max) {
        max = max || Math.max(...a.map((x) => x[1]), 1);
        return `<div class="brs">${a.map(([l, v, t, cl]) => `<div class="br"><span>${this.esc(l)}</span><div><i class="${cl || ""}" style="width:${Math.max(0, Math.min(100, v / max * 100))}%"></i></div><b>${t ?? v}</b></div>`).join("")}</div>`;
    },
    line(v, mx) {
        mx = mx || Math.max(...v, 1); const n = Math.max(v.length - 1, 1);
        return `<svg class="ln" viewBox="0 0 600 140"><polyline points="${v.map((y, i) => `${i / n * 600},${135 - y / mx * 125}`).join(" ")}"/></svg>`;
    },
    tb(h, r) { return `<table class="jur"><thead><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((y) => `<td>${y}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${h.length}" class="bos">Məlumat yoxdur</td></tr>`}</tbody></table>`; },
    iv(el, f, ms) { const t = setInterval(() => (el.isConnected ? f() : clearInterval(t)), ms); return t; },
});
