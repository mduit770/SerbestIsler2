window.Movzular["4"] = function (c) {
    const K = Kit, G = ["B.e", "Ç.a", "Çər", "C.a", "Cümə"], S = ["Var", "Qayıb", "Gecikib", "İcazəli"], N = ["Əli Məmmədov", "Aysel Quliyeva", "Elnur Həsənov", "Nigar Əliyeva", "Rəşad Cəfərov", "Leyla Babayeva", "Orxan Qasımov", "Sevinc İsmayılova"];
    K.h(c, "4. Təhsil müəssisələrində davamiyyətə nəzarət sistemi", "Elektron davamiyyət sistemi yaratmaq", "Tələbə davamiyyətini elektron jurnalda aparıb riskli tələbələri aşkar etmək.", "Xanaya klik etdikcə status dəyişir: Var, Qayıb, Gecikib, İcazəli. Davamiyyət faizi = (Var+Gecikib) / (günlər - icazəli). 75%-dən aşağı olan tələbə \"Risk\" kimi işarələnir.");
    const D = N.map(() => G.map(() => (Math.random() < 0.2 ? 1 : 0))), $ = K.ui(c, `<div id="o"></div>`);
    const faiz = (r) => { const z = r.length - r.filter((x) => x === 3).length; return z ? r.filter((x) => x === 0 || x === 2).length / z * 100 : 100; };
    function ciz() {
        const p = D.map(faiz), rs = p.filter((x) => x < 75).length;
        $("#o").innerHTML = K.st([["Orta davamiyyət", Math.round(p.reduce((a, b) => a + b, 0) / p.length) + "%"], ["Risk qrupu", rs, rs ? "l4" : ""], ["Cəmi qayıb", D.flat().filter((x) => x === 1).length]]) +
            `<table class="jur"><thead><tr><th>Tələbə</th>${G.map((g) => `<th>${g}</th>`).join("")}<th>Davamiyyət</th></tr></thead><tbody>${N.map((n, i) => `<tr><td>${n}</td>${D[i].map((s, j) => `<td><button class="ikinci s${s}" data-i="${i}" data-j="${j}">${S[s]}</button></td>`).join("")}<td><span class="badge ${p[i] < 75 ? "no" : "yes"}">${Math.round(p[i])}%${p[i] < 75 ? " Risk" : ""}</span></td></tr>`).join("")}</tbody></table>`;
    }
    $("#o").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { D[b.dataset.i][b.dataset.j] = (D[b.dataset.i][b.dataset.j] + 1) % 4; ciz(); } }); ciz();
};
