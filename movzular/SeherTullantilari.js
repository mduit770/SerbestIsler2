window.Movzular["3"] = function (c) {
    const K = Kit, T = ["Mərkəz-1", "Mərkəz-2", "Bazar", "Park", "Stadion", "Vağzal", "Universitet", "Xəstəxana"].map((a) => ({ a, f: 15 + Math.random() * 55, r: 0.6 + Math.random() * 2.2 }));
    K.h(c, "3. Şəhər tullantılarının idarə edilməsi informasiya sistemi", "Tullantıların toplanması və izlənməsi modelini hazırlamaq", "Konteynerlərin doluluğunu izləyib toplama marşrutunu optimallaşdırmaq.", "Hər konteynerdəki sensor doluluğu hər saniyə yeniləyir. 70%-i keçən konteynerlər marşruta düşür, ən dolu olan birinci toplanır. \"Marşrutu icra et\" həmin konteynerləri boşaldır.");
    const $ = K.ui(c, `<div class="controls"><button id="m">Marşrut yarat</button><button id="i" class="ikinci">Marşrutu icra et</button></div><div id="o"></div>`); let yol = [], top = 0;
    const cls = (f) => (f >= 90 ? "d" : f >= 70 ? "w" : "g");
    function ciz() {
        const kr = T.filter((x) => x.f >= 90).length;
        $("#o").innerHTML = K.st([["Orta doluluq", Math.round(T.reduce((a, x) => a + x.f, 0) / T.length) + "%"], ["Kritik (90%+)", kr, kr ? "l4" : ""], ["Marşrutda", yol.length], ["Toplanan", top.toFixed(1) + " m³"]]) +
            K.bars(T.map((x) => [x.a, x.f, Math.round(x.f) + "%", cls(x.f)]), 100) + (yol.length ? `<div class="summary-box"><b>Marşrut:</b> Anbar → ${yol.map((x) => x.a).join(" → ")} → Poliqon</div>` : "");
    }
    K.iv($("#o"), () => { T.forEach((x) => (x.f = Math.min(100, x.f + x.r))); ciz(); }, 1000);
    $("#m").onclick = () => { yol = T.filter((x) => x.f >= 70).sort((a, b) => b.f - a.f); ciz(); };
    $("#i").onclick = () => { yol.forEach((x) => { top += x.f * 0.011; x.f = 0; }); yol = []; ciz(); }; ciz();
};
