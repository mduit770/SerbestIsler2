window.Movzular["12"] = function (c) {
    const K = Kit, ST = ["Yeni", "Dispetçerdə", "Qrup yolda", "Həll olundu"], SV = ["", "Aşağı", "Orta", "Yüksək", "Kritik"];
    K.h(c, "12. Fövqəladə hallarda idarə edilməsi informasiya sistemləri", "Hadisələrin qeydiyyatı və xəbərdarlıq modelini hazırlamaq", "Hadisələri qeydə alıb səviyyəsinə görə prioritetləşdirmək və xəbərdarlıq vermək.", "Hadisə növü, yeri və təhlükə səviyyəsi daxil edilir. Siyahı ən təhlükəlidən başlayır. Həll olunmamış \"Kritik\" hadisə olduqda ekranda xəbərdarlıq çıxır. Status düyməsi hadisəni mərhələ-mərhələ irəlilədir və reaksiya vaxtı ölçülür.");
    const $ = K.ui(c, `<div class="controls"><select id="n"><option>Yanğın</option><option>Daşqın</option><option>Yol qəzası</option><option>Elektrik qəzası</option><option>Tibbi hadisə</option></select><input id="y" placeholder="Yer (məs: Mərkəzi bazar)"><select id="v"><option value="1">1 - Aşağı</option><option value="2">2 - Orta</option><option value="3" selected>3 - Yüksək</option><option value="4">4 - Kritik</option></select><button id="b">Hadisəni qeydə al</button></div><div id="o"></div>`);
    const H = [{ n: "Yol qəzası", y: "Əsas küçə", v: 2, s: 3, t: Date.now() - 90000, d: 60000 }]; let no = 2;
    function ciz() {
        const kr = H.filter((h) => h.v === 4 && h.s < 3), ac = H.filter((h) => h.s < 3), rv = H.filter((h) => h.s === 3);
        $("#o").innerHTML = (kr.length ? `<div class="alarm">KRİTİK XƏBƏRDARLIQ: ${kr.map((h) => K.esc(h.n + " - " + h.y)).join("; ")}. Bütün qüvvələr səfərbər edilsin.</div>` : "") +
            K.st([["Açıq hadisə", ac.length], ["Həll olunan", rv.length], ["Orta reaksiya", rv.length ? Math.round(rv.reduce((a, h) => a + h.d, 0) / rv.length / 1000) + " san" : "-"]]) +
            K.tb(["№", "Növ", "Yer", "Səviyyə", "Status", ""], [...H].map((h, i) => [h, i]).sort((a, b) => b[0].v - a[0].v || a[0].s - b[0].s).map(([h, i]) => [i + 1, h.n, K.esc(h.y), `<span class="badge l${h.v}">${SV[h.v]}</span>`, ST[h.s], h.s < 3 ? `<button class="ikinci" data-i="${i}">Növbəti mərhələ</button>` : "Bağlanıb"]));
    }
    $("#b").onclick = () => { if (!$("#y").value.trim()) return; H.push({ n: $("#n").value, y: $("#y").value.trim(), v: +$("#v").value, s: 0, t: Date.now() }); $("#y").value = ""; ciz(); };
    $("#o").addEventListener("click", (e) => { const i = e.target.dataset.i; if (i === undefined) return; const h = H[i]; h.s++; if (h.s === 3) h.d = Date.now() - h.t; ciz(); }); ciz();
};
