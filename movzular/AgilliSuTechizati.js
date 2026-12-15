window.Movzular["21"] = function (c) {
    const K = Kit, Z = [["Mərkəz", 42], ["Şimal rayon", 28], ["Cənub rayon", 31], ["Sənaye zonası", 55], ["Yeni qəsəbə", 19]].map((z) => ({ a: z[0], b: z[1], h: [], s: 0, leak: 0 })); let sec = 0;
    K.h(c, "21. Ağıllı su təchizatı informasiya sistemi", "Su sərfiyyatının monitorinq modelini qurmaq", "Rayonlar üzrə su axınını izləyib sızmaları avtomatik aşkar etmək.", "Hər saniyə sensorlar hər zonanın axınını (L/san) ölçür. Axın normanın 130%-ni keçdikdə sistem sızma xəbərdarlığı verir. \"Sızma yarat\" düyməsi test üçün boru qırılmasını simulyasiya edir, \"Təmir et\" isə onu aradan qaldırır.");
    const $ = K.ui(c, `<div id="o"></div><div id="g"></div>`);
    function ciz() {
        const al = Z.filter((z) => z.h.length && z.h[z.h.length - 1] > z.b * 1.3), top = Z.reduce((a, z) => a + (z.h[z.h.length - 1] || 0), 0), it = Z.reduce((a, z) => a + (z.leak ? z.b * 0.6 : 0), 0);
        $("#o").innerHTML = (al.length ? `<div class="alarm">Sızma ehtimalı: ${al.map((z) => z.a).join(", ")}</div>` : "") + K.st([["Ümumi axın", top.toFixed(0) + " L/san"], ["Təxmini itki", it.toFixed(0) + " L/san", it ? "l4" : "l1"], ["Xəbərdarlıq", al.length]]) +
            K.tb(["Zona", "Cari axın", "Norma", "Vəziyyət", ""], Z.map((z, i) => { const v = z.h[z.h.length - 1] || 0, a = v > z.b * 1.3; return [`<a href="#" data-s="${i}">${z.a}</a>`, v.toFixed(1) + " L/san", z.b, `<span class="badge ${a ? "no" : "yes"}">${a ? "Sızma" : "Normal"}</span>`, `<button class="ikinci" data-l="${i}">${z.leak ? "Təmir et" : "Sızma yarat"}</button>`]; }));
        $("#g").innerHTML = `<h4 class="alt">${Z[sec].a} - son 40 ölçmə</h4>` + K.line(Z[sec].h, Math.max(...Z[sec].h, Z[sec].b * 2));
    }
    K.iv($("#o"), () => { Z.forEach((z) => { z.h.push(z.b * (0.9 + Math.random() * 0.2) + (z.leak ? z.b * 0.6 : 0)); if (z.h.length > 40) z.h.shift(); }); ciz(); }, 1000);
    c.addEventListener("click", (e) => { const l = e.target.dataset.l, s = e.target.dataset.s; if (l !== undefined) Z[l].leak ^= 1; else if (s !== undefined) { e.preventDefault(); sec = +s; } else return; ciz(); });
    Z.forEach((z) => { for (let i = 0; i < 30; i++) z.h.push(z.b * (0.9 + Math.random() * 0.2)); }); ciz();
};
