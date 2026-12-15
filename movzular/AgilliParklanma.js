window.Movzular["6"] = function (c) {
    const K = Kit, H = [8, 9, 10, 11, 12, 13, 14, 15], Y = 6, QIYMET = 1.5;
    K.h(c, "6. Ağıllı parklanma informasiya sistemi", "Avtomobil dayanacağı üçün rezervasiya prototipi hazırlamaq", "Dayanacaq yerlərini saatlıq rezerv etmək və toqquşmaları aradan qaldırmaq.", "Adınızı yazın və xanaya klik edin. Boş xana rezerv olunur, rezerv olunmuş xanaya yenidən klik etsəniz ləğv edilir. Başqasının rezervini ləğv etmək olmaz. Qiymət: saatı 1.5 AZN.");
    const R = {}, $ = K.ui(c, `<div class="controls"><input id="a" placeholder="Adınız (məs: Rəşad)"></div><div id="o"></div>`); let ms = "";
    R["1-10"] = "Elnur"; R["3-12"] = "Aysel"; R["3-13"] = "Aysel";
    function ciz() {
        const ad = $("#a").value.trim(), m = Object.entries(R).filter(([, v]) => v === ad).length;
        let g = `<div class="gh" style="grid-template-columns:60px repeat(${H.length},1fr)"><span></span>${H.map((h) => `<span class="hd">${h}:00</span>`).join("")}`;
        for (let y = 1; y <= Y; y++) { g += `<span class="hd">Yer ${y}</span>`; H.forEach((h) => { const v = R[y + "-" + h]; g += `<button data-k="${y}-${h}" class="${v ? (v === ad ? "me" : "b2") : "b1"}" title="${v || "Boş"}">${v ? K.esc(v.slice(0, 4)) : "Boş"}</button>`; }); }
        $("#o").innerHTML = K.st([["Rezerv sayı", Object.keys(R).length], ["Doluluq", Math.round(Object.keys(R).length / (Y * H.length) * 100) + "%"], [ad ? ad + " üçün" : "Adınız", m ? m + " saat = " + (m * QIYMET).toFixed(1) + " AZN" : "-"]]) + g + `</div>` + (ms ? `<div class="summary-box">${ms}</div>` : "") + `<p class="qeyd">Yaşıl - boş, qırmızı - dolu, mavi - sizin rezerviniz.</p>`;
    }
    $("#o").addEventListener("click", (e) => {
        const k = e.target.dataset.k, ad = $("#a").value.trim(); if (!k) return; ms = "";
        if (!ad) ms = "Əvvəlcə adınızı daxil edin."; else if (!R[k]) R[k] = ad; else if (R[k] === ad) delete R[k]; else ms = "Bu vaxt artıq " + K.esc(R[k]) + " tərəfindən rezerv olunub.";
        ciz();
    }); $("#a").oninput = ciz; ciz();
};
