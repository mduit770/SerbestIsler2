window.Movzular["17"] = function (c) {
    const K = Kit, $ = (s) => c.querySelector(s), LIM = 500;
    K.bas(c, "17. İnformasiya sistemlərində maşın öyrənməsi", "Sadə proqnozlaşdırma modeli hazırlamaq",
        "<p><b>Məqsəd:</b> Server yükünə (istifadəçi sayı) görə cavab vaxtını proqnozlaşdıran xətti reqressiya qurmaq.</p><p><b>İş prinsipi:</b> Model ən kiçik kvadratlar üsulu ilə y = m·x + b düsturunu öyrənir. Nöqtə əlavə etdikcə xətt yenilənir, R² isə modelin dəqiqliyini göstərir. Nöqtəni silmək üçün üzərinə klik edin.</p>");
    c.insertAdjacentHTML("beforeend", `<div class="controls"><input id="mx" type="number" placeholder="İstifadəçi (yüz)" step="0.1"><input id="my" type="number" placeholder="Cavab vaxtı (ms)"><button id="ma">Nöqtə əlavə et</button></div>
        <div id="mo" class="summary-box"></div><div class="cizgi" id="mc"></div>
        <div class="controls"><input id="mp" type="number" placeholder="Proqnoz üçün istifadəçi sayı (yüz)" step="0.1"><span id="mr" class="qeyd"></span></div>`);
    let P = [[1, 120], [2, 150], [3, 210], [4, 230], [5, 300], [6, 320], [7, 400], [8, 410]];
    function fit() {
        const n = P.length; if (n < 2) return null;
        const mx = P.reduce((t, p) => t + p[0], 0) / n, my = P.reduce((t, p) => t + p[1], 0) / n;
        let sxy = 0, sxx = 0, syy = 0; P.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
        if (!sxx) return null; const m = sxy / sxx; return { m, b: my - m * mx, r2: syy ? sxy * sxy / (sxx * syy) : 1 };
    }
    function ciz() {
        const f = fit(), W = 640, H = 330, p = 46, X = Math.max(10, ...P.map((q) => q[0] + 1)), Y = Math.max(600, ...P.map((q) => q[1] * 1.1));
        const sx = (x) => p + x / X * (W - 2 * p), sy = (y) => H - p - y / Y * (H - 2 * p);
        const pv = parseFloat($("#mp").value), pr = f && !isNaN(pv) ? f.m * pv + f.b : null;
        let s = `<svg viewBox="0 0 ${W} ${H}"><line class="ox" x1="${p}" y1="${H - p}" x2="${W - p}" y2="${H - p}"/><line class="ox" x1="${p}" y1="${p}" x2="${p}" y2="${H - p}"/>`;
        for (let i = 0; i <= 5; i++) s += `<text class="tk" x="${sx(X * i / 5)}" y="${H - p + 18}" text-anchor="middle">${(X * i / 5).toFixed(0)}</text><text class="tk" x="${p - 8}" y="${sy(Y * i / 5) + 4}" text-anchor="end">${(Y * i / 5).toFixed(0)}</text>`;
        s += `<line class="lim" x1="${p}" y1="${sy(LIM)}" x2="${W - p}" y2="${sy(LIM)}"/><text class="tk" x="${W - p}" y="${sy(LIM) - 5}" text-anchor="end">Limit ${LIM} ms</text>`;
        if (f) s += `<line class="reg" x1="${sx(0)}" y1="${sy(f.b)}" x2="${sx(X)}" y2="${sy(f.m * X + f.b)}"/>`;
        P.forEach(([x, y], k) => (s += `<circle class="pt" data-k="${k}" cx="${sx(x)}" cy="${sy(y)}" r="6"><title>${x} yüz, ${y} ms (silmək üçün klik)</title></circle>`));
        if (pr !== null) s += `<circle class="pr" cx="${sx(pv)}" cy="${sy(pr)}" r="8"/>`;
        $("#mc").innerHTML = s + `</svg>`;
        $("#mo").innerHTML = f ? `Model: <strong>y = ${f.m.toFixed(1)}·x ${f.b < 0 ? "-" : "+"} ${Math.abs(f.b).toFixed(1)}</strong> | R² = <strong>${f.r2.toFixed(3)}</strong> | Nöqtə sayı: ${P.length}${f.m > 0 ? ` | Limit aşılır: <strong>~${((LIM - f.b) / f.m).toFixed(1)} yüz istifadəçi</strong>` : ""}` : "Ən azı 2 fərqli nöqtə lazımdır.";
        $("#mr").textContent = pr !== null ? `Proqnoz: ${pr.toFixed(0)} ms ${pr > LIM ? "(limitdən yüksək)" : "(normal)"}` : "";
    }
    $("#ma").onclick = () => { const x = parseFloat($("#mx").value), y = parseFloat($("#my").value); if (isNaN(x) || isNaN(y)) return; P.push([x, y]); $("#mx").value = $("#my").value = ""; ciz(); };
    $("#mc").addEventListener("click", (e) => { const k = e.target.dataset.k; if (k !== undefined) { P.splice(+k, 1); ciz(); } });
    $("#mp").addEventListener("input", ciz); ciz();
};
