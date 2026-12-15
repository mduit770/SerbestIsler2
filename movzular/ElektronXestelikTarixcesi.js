window.Movzular["8"] = function (c) {
    const K = Kit, P = [{ ad: "Əli Məmmədov", il: 1998, q: [["2026-01-12", "Qrip", "Parasetamol", "Yataq rejimi"], ["2026-03-04", "Allergiya", "Loratadin", ""]] }, { ad: "Aysel Quliyeva", il: 2001, q: [["2026-02-20", "Angina", "Amoksisillin", "7 gün"]] }];
    K.h(c, "8. Elektron xəstəlik tarixçəsinin idarə edilməsi sistemi", "Elektron tibbi qeydiyyat prototipi hazırlamaq", "Pasiyentlərin müayinə tarixçəsini vahid elektron qeydiyyatda saxlamaq.", "Pasiyent əlavə edin və ya siyahıdan seçin, sonra müayinə qeydi yazın. Qeydlər tarixə görə zaman xəttində göstərilir. Eyni diaqnoz 2 dəfə təkrarlanarsa, \"təkrarlanan\" xəbərdarlığı çıxır.");
    const $ = K.ui(c, `<div class="controls"><input id="pa" placeholder="Yeni pasiyent adı"><input id="pi" type="number" placeholder="Doğum ili" style="max-width:120px"><button id="pb">Pasiyent əlavə et</button></div><div class="cols"><div><input id="ax" placeholder="Pasiyent axtar..." style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px"><div id="sy"></div></div><div id="dt"></div></div>`); let s = 0;
    function ciz() {
        const q = $("#ax").value.toLowerCase();
        $("#sy").innerHTML = P.map((p, i) => [p, i]).filter(([p]) => p.ad.toLowerCase().includes(q)).map(([p, i]) => `<div class="msg ${i === s ? "un" : ""}" data-i="${i}">${K.esc(p.ad)} <small>(${p.il}) | ${p.q.length} qeyd</small></div>`).join("");
        const p = P[s]; if (!p) { $("#dt").innerHTML = ""; return; }
        const say = {}; p.q.forEach((x) => (say[x[1]] = (say[x[1]] || 0) + 1)); const tk = Object.keys(say).filter((k) => say[k] > 1);
        $("#dt").innerHTML = `<h4>${K.esc(p.ad)} <small>${2026 - p.il} yaş</small></h4>${tk.length ? `<div class="alarm">Təkrarlanan diaqnoz: ${tk.join(", ")}</div>` : ""}
            <div class="controls"><input id="d1" placeholder="Diaqnoz"><input id="d2" placeholder="Dərman"><input id="d3" placeholder="Qeyd"><button id="db">Qeyd əlavə et</button></div>
            <div class="tl">${[...p.q].sort((a, b) => b[0].localeCompare(a[0])).map((x) => `<div><small>${x[0]}</small><br><b>${K.esc(x[1])}</b> - ${K.esc(x[2] || "dərman yoxdur")}${x[3] ? `<br><small>${K.esc(x[3])}</small>` : ""}</div>`).join("") || "Qeyd yoxdur"}</div>`;
        $("#db").onclick = () => { if (!$("#d1").value.trim()) return; p.q.push([new Date().toISOString().slice(0, 10), $("#d1").value.trim(), $("#d2").value.trim(), $("#d3").value.trim()]); ciz(); };
    }
    $("#sy").onclick = (e) => { const d = e.target.closest("[data-i]"); if (d) { s = +d.dataset.i; ciz(); } }; $("#ax").oninput = ciz;
    $("#pb").onclick = () => { const a = $("#pa").value.trim(); if (a) { P.push({ ad: a, il: +$("#pi").value || 2000, q: [] }); s = P.length - 1; $("#pa").value = ""; ciz(); } }; ciz();
};
