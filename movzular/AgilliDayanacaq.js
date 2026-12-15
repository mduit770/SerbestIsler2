window.Movzular["1"] = function (c) {
    const K = Kit, $ = (s) => c.querySelector(s), N = 24, TARIF = 0.30, SUR = 6;
    K.bas(c, "1. Ağıllı dayanacaq informasiya sistemi", "Dayanacaq və nəqliyyat məlumatlarının izlənməsi modelini hazırlamaq",
        "<p><b>Məqsəd:</b> Dayanacaq yerlərinin doluluğunu canlı izləmək və ödənişi avtomatik hesablamaq.</p><p><b>İş prinsipi:</b> Boş yerə klik edin - avtomobil daxil olur. Dolu yerə klik edin - avtomobil çıxır və ödəniş hesablanır. Simulyasiyada 1 saniyə = 6 dəqiqədir, tarif hər 15 dəqiqə üçün 0.30 AZN.</p>");
    c.insertAdjacentHTML("beforeend", `<div class="controls"><input id="dn" placeholder="Nömrə nişanı (boş qalsa avtomatik)" maxlength="12"><button id="dg">Giriş</button><button id="dd" class="ikinci">5 avtomobil əlavə et</button></div>
        <div class="stats" id="ds"></div><div class="park" id="dp"></div><h4 class="alt">Çıxış jurnalı</h4>
        <table class="jur"><thead><tr><th>Nömrə</th><th>Yer</th><th>Müddət</th><th>Ödəniş</th></tr></thead><tbody id="dj"></tbody></table>`);
    const yer = Array(N).fill(null), jur = []; let gelir = 0;
    const L = () => "ABCDEFGHKLMNPRSTUVXYZ"[Math.random() * 21 | 0];
    const nom = () => `${10 + Math.random() * 80 | 0}-${L()}${L()}-${100 + Math.random() * 900 | 0}`;
    const dq = (y) => (Date.now() - y.t) / 1000 * SUR;
    const park = (i, n) => { yer[i] = { n: (n || nom()).toUpperCase(), t: Date.now() }; };
    const cix = (i) => {
        const m = dq(yer[i]), o = Math.max(1, Math.ceil(m / 15)) * TARIF;
        gelir += o; jur.unshift({ n: yer[i].n, i: i + 1, m: Math.round(m), o }); yer[i] = null;
    };
    const dp = $("#dp");
    function ciz() {
        const dolu = yer.filter(Boolean), orta = dolu.length ? Math.round(dolu.reduce((t, y) => t + dq(y), 0) / dolu.length) : 0;
        $("#ds").innerHTML = [["Doluluq", Math.round(dolu.length / N * 100) + "%"], ["Boş yer", N - dolu.length], ["Orta qalma", orta + " dəq"], ["Gəlir", gelir.toFixed(2) + " AZN"]]
            .map(([a, b]) => `<div class="st"><small>${a}</small><b>${b}</b></div>`).join("");
        dp.innerHTML = yer.map((y, i) => `<button class="slot ${y ? "busy" : ""}" data-i="${i}"><small>${i + 1}</small><b>${y ? K.esc(y.n) : "Boş"}</b><span>${y ? Math.round(dq(y)) + " dəq" : "&nbsp;"}</span></button>`).join("");
        $("#dj").innerHTML = jur.slice(0, 8).map((j) => `<tr><td>${K.esc(j.n)}</td><td>${j.i}</td><td>${j.m} dəq</td><td>${j.o.toFixed(2)} AZN</td></tr>`).join("") || `<tr><td colspan="4" class="bos">Hələ çıxış olmayıb</td></tr>`;
    }
    dp.addEventListener("click", (e) => {
        const b = e.target.closest(".slot"); if (!b) return;
        const i = +b.dataset.i;
        if (yer[i]) cix(i); else { park(i, $("#dn").value.trim()); $("#dn").value = ""; }
        ciz();
    });
    $("#dg").onclick = () => { const i = yer.indexOf(null); if (i >= 0) { park(i, $("#dn").value.trim()); $("#dn").value = ""; ciz(); } };
    $("#dd").onclick = () => { for (let k = 0; k < 5; k++) { const i = yer.indexOf(null); if (i >= 0) park(i); } ciz(); };
    const iv = setInterval(() => (dp.isConnected ? ciz() : clearInterval(iv)), 1000);
    [3, 7, 8, 14, 19].forEach((i) => park(i)); ciz();
};
