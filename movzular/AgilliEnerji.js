window.Movzular["14"] = function (c) {
    const K = Kit, D = [["Kondisioner", 1400, 6, 1], ["Soyuducu", 150, 24, 1], ["İşıqlandırma", 120, 6, 1], ["Kompüterlər", 300, 8, 1], ["Su qızdırıcı", 1500, 2, 1], ["Printer", 50, 1, 1]];
    K.h(c, "14. Ağıllı enerji idarəetmə informasiya sistemi", "Enerji sərfiyyatının monitorinq modelini qurmaq", "Cihazların elektrik sərfiyyatını və xərcini hesablayıb qənaət yollarını göstərmək.", "Hər cihaz üçün güc (Vt) və gündəlik işləmə saatı verilir. Aylıq sərfiyyat = güc × saat × 30 / 1000 kVt·saat. Limiti aşdıqda xəbərdarlıq çıxır, ən çox sərf edən cihaz üçün tövsiyə verilir.");
    const $ = K.ui(c, `<div class="controls"><label class="sec">Tarif (AZN/kVt·s)<input id="t" type="number" step="0.01" value="0.09" style="width:110px"></label><label class="sec">Aylıq limit (kVt·s)<input id="l" type="number" value="300" style="width:110px"></label></div>
        <table class="jur"><thead><tr><th>Aktiv</th><th>Cihaz</th><th>Güc (Vt)</th><th>Saat/gün</th></tr></thead><tbody>${D.map((d, i) => `<tr><td><input type="checkbox" checked data-i="${i}" data-f="3"></td><td>${d[0]}</td><td><input type="number" value="${d[1]}" data-i="${i}" data-f="1" style="width:80px"></td><td><input type="number" value="${d[2]}" data-i="${i}" data-f="2" style="width:70px" max="24"></td></tr>`).join("")}</tbody></table><div id="o"></div>`);
    const kv = (d) => (d[3] ? d[1] * d[2] * 30 / 1000 : 0);
    function ciz() {
        const T = D.reduce((a, d) => a + kv(d), 0), L = +$("#l").value, mx = D.reduce((a, d) => (kv(d) > kv(a) ? d : a));
        $("#o").innerHTML = (T > L ? `<div class="alarm">Limit ${Math.round(T - L)} kVt·saat aşılıb.</div>` : "") + K.st([["Aylıq sərfiyyat", T.toFixed(0) + " kVt·s"], ["Aylıq xərc", (T * $("#t").value).toFixed(2) + " AZN"], ["Limitin", Math.round(T / L * 100) + "%", T > L ? "l4" : "l1"]]) +
            K.bars(D.map((d) => [d[0], kv(d), kv(d).toFixed(0) + " kVt·s", kv(d) === kv(mx) ? "d" : ""])) + `<div class="summary-box">Ən çox sərf edən: <b>${mx[0]}</b>. Gündəlik işləmə vaxtını 1 saat azaltmaqla ayda <b>${(mx[1] * 30 / 1000).toFixed(1)} kVt·s</b> (${(mx[1] * 30 / 1000 * $("#t").value).toFixed(2)} AZN) qənaət olunar.</div>`;
    }
    c.addEventListener("input", (e) => { const d = e.target.dataset; if (d.i !== undefined) D[d.i][d.f] = e.target.type === "checkbox" ? +e.target.checked : Math.max(0, +e.target.value); ciz(); }); c.addEventListener("change", (e) => e.target.type === "checkbox" && e.target.dispatchEvent(new Event("input", { bubbles: true }))); $("#t").oninput = $("#l").oninput = ciz; ciz();
};
