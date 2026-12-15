window.Movzular["20"] = function (c) {
    const K = Kit, srv = {}, dv = { A: { ad: "Telefon", on: true, n: {}, base: {}, dirty: new Set() }, B: { ad: "Noutbuk", on: true, n: {}, base: {}, dirty: new Set() } }, L = []; let id = 1;
    K.h(c, "20. İnformasiya sistemlərində məlumatların sinxronlaşdırılması", "İki cihaz və ya sistem arasında məlumat sinxronlaşdırılmasını nümayiş etdirmək", "Oflayn dəyişikliklərin mərkəzi server vasitəsilə iki cihaz arasında birləşdirilməsi.", "Hər cihaz qeydi redaktə edə bilər. Cihaz onlayndırsa dəyişiklik dərhal serverə gedir, oflayndırsa növbədə gözləyir. Eyni qeyd iki cihazda ayrı dəyişdirilərsə konflikt yaranır və \"son yazan qalib gəlir\" qaydası ilə həll olunur.");
    const $ = K.ui(c, `<div class="cols" id="o"></div><h4 class="alt">Sinxronizasiya jurnalı</h4><div id="j"></div>`), log = (m) => { L.unshift(new Date().toLocaleTimeString("az") + " - " + m); };
    function sync(k) {
        const d = dv[k]; if (!d.on) return;
        d.dirty.forEach((i) => {
            const s = srv[i];
            if (s && s.ts !== (d.base[i] || 0)) {
                const ben = d.n[i].ts >= s.ts;
                log(`KONFLİKT: qeyd #${i}, "${s.t}" ilə "${d.n[i].t}" toqquşdu. Daha son yazan qalib gəldi: ${ben ? d.ad : "server (digər cihaz)"}.`);
                if (!ben) return;
            }
            srv[i] = { ...d.n[i] }; d.base[i] = srv[i].ts; log(`${d.ad} → server: qeyd #${i}`);
        });
        d.dirty.clear();
        Object.keys(srv).forEach((i) => { if (!d.n[i] || d.n[i].ts < srv[i].ts) { d.n[i] = { ...srv[i] }; d.base[i] = srv[i].ts; log(`server → ${d.ad}: qeyd #${i}`); } });
    }
    function ciz() {
        $("#o").innerHTML = Object.entries(dv).map(([k, d]) => `<div class="kart" style="cursor:default"><b>${d.ad}</b> <span class="badge ${d.on ? "yes" : "no"}">${d.on ? "Onlayn" : "Oflayn"}</span> <button class="ikinci" data-t="${k}">${d.on ? "Oflayn et" : "Onlayn et"}</button>
            <div class="controls" style="margin:8px 0"><input data-a="${k}" placeholder="Yeni qeyd"><button data-ad="${k}">Əlavə et</button></div>
            ${Object.entries(d.n).map(([i, n]) => `<div class="msg"><small>#${i} ${d.dirty.has(i) ? "(gözləyir)" : ""}</small><input data-e="${k}|${i}" value="${K.esc(n.t)}" style="width:100%;padding:6px;border:1px solid #e2e8f0;border-radius:6px"></div>`).join("") || "<small>Qeyd yoxdur</small>"}</div>`).join("");
        $("#j").innerHTML = `<div class="summary-box">${L.slice(0, 8).join("<br>") || "Hələ hadisə yoxdur. Bir cihazı oflayn edin, hər iki cihazda eyni qeydi dəyişin və sonra onlayn edin."}</div>`;
    }
    c.addEventListener("click", (e) => {
        const t = e.target.dataset.t, ad = e.target.dataset.ad;
        if (t) { dv[t].on = !dv[t].on; if (dv[t].on) { sync(t); sync(t === "A" ? "B" : "A"); } }
        else if (ad) { const v = c.querySelector(`[data-a="${ad}"]`).value.trim(); if (!v) return; const i = id++; dv[ad].n[i] = { t: v, ts: Date.now() }; dv[ad].dirty.add(String(i)); sync(ad); sync(ad === "A" ? "B" : "A"); } else return; ciz();
    });
    c.addEventListener("change", (e) => { const v = e.target.dataset.e; if (!v) return; const [k, i] = v.split("|"); dv[k].n[i] = { t: e.target.value, ts: Date.now() }; dv[k].dirty.add(i); sync(k); sync(k === "A" ? "B" : "A"); ciz(); }); const t0 = Date.now() - 60000; srv[1] = { t: "Dərs konspekti", ts: t0 }; srv[2] = { t: "Layihə tapşırığı", ts: t0 }; ["A", "B"].forEach((k) => { dv[k].n[1] = { ...srv[1] }; dv[k].n[2] = { ...srv[2] }; dv[k].base[1] = dv[k].base[2] = t0; }); id = 3; ciz();
};
