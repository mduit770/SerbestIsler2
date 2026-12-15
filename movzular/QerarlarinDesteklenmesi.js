window.Movzular["9"] = function (c) {
    const K = Kit, A = ["Bulud server", "Lokal server", "Hibrid həll"], M = [["Qiymət", 8, [8, 5, 6]], ["Təhlükəsizlik", 9, [6, 9, 8]], ["Genişlənmə", 7, [9, 4, 7]], ["Dəstək", 5, [7, 5, 6]]];
    K.h(c, "9. İnformasiya sistemlərində qərarların dəstəklənməsi", "Qərar qəbuletmə üçün analitik model hazırlamaq", "Çoxkriteriyalı çəkili qiymətləndirmə ilə ən yaxşı variantı seçmək.", "Hər kriteriyanın əhəmiyyəti (çəki) və hər variantın balı 1-10 arası verilir. Variantın nəticəsi = ∑(çəki × bal) / ∑çəki. Çəkiləri dəyişdikdə qalibin necə dəyişdiyini canlı görürsünüz (həssaslıq təhlili).");
    const $ = K.ui(c, `<table class="jur"><thead><tr><th>Kriteriya</th><th>Çəki</th>${A.map((a) => `<th>${a}</th>`).join("")}</tr></thead><tbody>${M.map((m, i) => `<tr><td>${m[0]}</td><td><input type="range" min="1" max="10" value="${m[1]}" data-w="${i}"> <b>${m[1]}</b></td>${m[2].map((v, j) => `<td><input type="number" min="1" max="10" value="${v}" data-i="${i}" data-j="${j}" style="width:60px;padding:5px"></td>`).join("")}</tr>`).join("")}</tbody></table><div id="o"></div>`);
    function ciz() {
        const sw = M.reduce((a, m) => a + m[1], 0), r = A.map((a, j) => [a, M.reduce((t, m) => t + m[1] * m[2][j], 0) / sw]), mx = Math.max(...r.map((x) => x[1])), q = r.find((x) => x[1] === mx);
        $("#o").innerHTML = K.bars(r.map(([a, v]) => [a, v, v.toFixed(2), v === mx ? "g" : ""]), 10) + `<div class="summary-box">Tövsiyə olunan variant: <strong>${q[0]}</strong> (${q[1].toFixed(2)} / 10)</div>`;
    }
    c.addEventListener("input", (e) => {
        const d = e.target.dataset; if (d.w !== undefined) { M[d.w][1] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; } else if (d.i !== undefined) M[d.i][2][d.j] = Math.min(10, Math.max(1, +e.target.value || 1)); else return; ciz();
    }); ciz();
};
