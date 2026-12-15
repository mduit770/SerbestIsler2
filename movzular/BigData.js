window.Movzular["2"] = function (c) {
    const K = Kit;
    K.h(c, "2. İnformasiya sistemlərində Big Data texnologiyaları", "Böyük həcmli məlumatların təhlilini aparmaq", "Böyük məlumat axınını canlı toplayıb təhlil etmək.", "Axın başladıqda dörd mənbədən hər saniyə yeni hadisələr gəlir. Axın sürəti (hadisə/san), mənbələrin payı və zirvə yük canlı hesablanır. \"Yük sıçrayışı\" ani partlayış yaradır.");
    const $ = K.ui(c, `<div class="controls"><button id="s">Axını dayandır</button><button id="p" class="ikinci">Yük sıçrayışı</button><button id="r" class="ikinci">Sıfırla</button></div><div id="o"></div>`);
    const M = { "IoT sensorlar": 0, "Veb loglar": 0, "Mobil telemetriya": 0, "Ödəniş axını": 0 }, R = []; let on = true, sp = 1; Object.keys(M).forEach((k) => (M[k] = Math.round(900 + Math.random() * 900))); for (let i = 0; i < 25; i++) R.push(Math.round(130 + Math.random() * 90));
    function ciz() {
        const t = Object.values(M).reduce((a, b) => a + b, 0), mx = Math.max(...R, 0);
        $("#o").innerHTML = K.st([["Ümumi hadisə", t.toLocaleString("az")], ["Cari sürət", (R[R.length - 1] || 0) + " /san"], ["Zirvə", mx + " /san"], ["Həcm (təxmini)", (t * 0.4 / 1000).toFixed(1) + " MB"]]) + K.line(R, Math.max(mx, 100)) + K.bars(Object.entries(M).map(([k, v]) => [k, v, (t ? v / t * 100 : 0).toFixed(1) + "%"]), t || 1);
    }
    K.iv($("#o"), () => {
        if (!on) return; let t = 0;
        Object.keys(M).forEach((k, i) => { const n = Math.round((20 + Math.random() * 60) * (i ? 1 : 2) * sp); M[k] += n; t += n; });
        sp = Math.max(1, sp * 0.6); R.push(t); if (R.length > 40) R.shift(); ciz();
    }, 700);
    $("#s").onclick = (e) => { on = !on; e.target.textContent = on ? "Axını dayandır" : "Axını başlat"; };
    $("#p").onclick = () => (sp = 5); $("#r").onclick = () => { Object.keys(M).forEach((k) => (M[k] = 0)); R.length = 0; ciz(); }; ciz();
};
