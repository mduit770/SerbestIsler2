window.Movzular["13"] = function (c) {
    const K = Kit, DB = [{ id: 1, ad: "Əli", bal: 90 }, { id: 2, ad: "Aysel", bal: 85 }]; let nid = 3;
    K.h(c, "13. İnformasiya sistemlərində API texnologiyaları", "Sadə API vasitəsilə məlumat mübadiləsi yaratmaq", "REST API-nin sorğu-cavab mexanizmini nümayiş etdirmək.", "Brauzerdə kiçik REST server modelləşdirilib (/students). Metod, ünvan və JSON gövdəsi seçib göndərin: server status kodu (200, 201, 400, 404), cavab vaxtı və JSON cavab qaytarır. Bütün sorğular jurnalda saxlanılır.");
    const $ = K.ui(c, `<div class="controls"><select id="m"><option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option></select><input id="u" value="/students" style="min-width:200px"><button id="g">Göndər</button></div><div class="tabs"><button data-p="GET|/students|">Hamısını al</button><button data-p="GET|/students/1|">Birini al</button><button data-p="POST|/students|{&quot;ad&quot;:&quot;Rəşad&quot;,&quot;bal&quot;:77}">Yeni əlavə et</button><button data-p="PUT|/students/2|{&quot;bal&quot;:95}">Yenilə</button><button data-p="DELETE|/students/1|">Sil</button><button data-p="GET|/teachers|">Xətalı ünvan</button></div>
        <textarea id="b" placeholder='JSON gövdə, məs: {"ad":"Rəşad","bal":77}'></textarea><div id="o"></div><h4 class="alt">Sorğu jurnalı</h4><div id="j"></div>`); const J = [];
    function api(m, u, b) {
        const mt = u.match(/^\/students(?:\/(\d+))?$/); if (!mt) return [404, { xəta: "Ünvan tapılmadı" }];
        const id = mt[1] && +mt[1], x = DB.find((d) => d.id === id); let j; try { j = b ? JSON.parse(b) : {}; } catch { return [400, { xəta: "JSON düzgün deyil" }]; }
        if (m === "GET") return id ? (x ? [200, x] : [404, { xəta: "Tələbə yoxdur" }]) : [200, DB];
        if (m === "POST") { if (id || !j.ad) return [400, { xəta: "ad sahəsi vacibdir" }]; const y = { id: nid++, ad: j.ad, bal: j.bal ?? 0 }; DB.push(y); return [201, y]; }
        if (!x) return [404, { xəta: "Tələbə yoxdur" }];
        if (m === "PUT") return [200, Object.assign(x, j, { id })];
        DB.splice(DB.indexOf(x), 1); return [200, { silindi: id }];
    }
    $("#g").onclick = () => {
        const m = $("#m").value, u = $("#u").value.trim(), b = $("#b").value.trim(), t0 = performance.now(); $("#o").innerHTML = `<pre class="js">Sorğu göndərilir...</pre>`;
        setTimeout(() => { const [k, r] = api(m, u, b), ms = Math.round(performance.now() - t0); J.unshift([m, u, k, ms]);
            $("#o").innerHTML = `<span class="badge ${k < 300 ? "yes" : "no"}">${k}</span> <small>${ms} ms</small><pre class="js">${K.esc(JSON.stringify(r, null, 2))}</pre>`;
            $("#j").innerHTML = K.tb(["Metod", "Ünvan", "Status", "Vaxt"], J.slice(0, 6).map((x) => [x[0], x[1], x[2], x[3] + " ms"])); }, 120 + Math.random() * 250);
    };
    c.addEventListener("click", (e) => { const p = e.target.dataset.p; if (!p) return; const [m, u, b] = p.split("|"); $("#m").value = m; $("#u").value = u; $("#b").value = b; });
};
