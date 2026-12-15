window.Movzular["24"] = function (c) {
    const K = Kit, AY = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun"], D = [[12000, 8000], [13500, 8600], [12800, 9100], [15200, 9400], [16100, 9900], [17400, 10300]]; let no = 1;
    K.h(c, "24. İnformasiya sistemlərində avtomatlaşdırılmış hesabatların hazırlanması", "Avtomatik hesabat yaradan prototip hazırlamaq", "Xam məlumatdan avtomatik mətnli və qrafikli hesabat yaratmaq.", "Cədvəldə aylıq gəlir və xərc dəyişdirilir. \"Hesabat yarat\" seçilmiş göstərici üzrə yekun, orta, ən yaxşı və ən zəif ay, artım tendensiyası kimi nəticələri avtomatik hesablayıb mətnə çevirir. Hesabat çap edilə bilər.");
    const $ = K.ui(c, `<table class="jur"><thead><tr><th>Ay</th><th>Gəlir (AZN)</th><th>Xərc (AZN)</th></tr></thead><tbody>${AY.map((a, i) => `<tr><td>${a}</td>${[0, 1].map((j) => `<td><input type="number" value="${D[i][j]}" data-i="${i}" data-j="${j}" style="width:110px;padding:5px"></td>`).join("")}</tr>`).join("")}</tbody></table><div class="controls"><select id="m"><option value="0">Gəlir</option><option value="1">Xərc</option><option value="2">Mənfəət</option></select><button id="b">Hesabat yarat</button><button id="p" class="ikinci">Çap et</button></div><div id="o"></div>`);
    c.addEventListener("input", (e) => { const d = e.target.dataset; if (d.i !== undefined) D[d.i][d.j] = +e.target.value || 0; });
    $("#p").onclick = () => window.print();
    $("#b").onclick = () => {
        const m = +$("#m").value, ad = ["Gəlir", "Xərc", "Mənfəət"][m], V = D.map((d) => (m === 2 ? d[0] - d[1] : d[m])), T = V.reduce((a, b) => a + b, 0), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V)), art = (V[V.length - 1] - V[0]) / (V[0] || 1) * 100, f = (x) => Math.round(x).toLocaleString("az");
        $("#o").innerHTML = `<div class="summary-box"><h3>Hesabat №${String(no++).padStart(3, "0")}: ${ad} təhlili</h3><small>Yaradılma tarixi: ${new Date().toLocaleString("az")} | Dövr: ${AY[0]} - ${AY[AY.length - 1]}</small>
            <p>Dövr ərzində ümumi ${ad.toLowerCase()} <b>${f(T)} AZN</b>, aylıq orta göstərici isə <b>${f(T / V.length)} AZN</b> olmuşdur. Ən yüksək göstərici <b>${AY[mx]}</b> ayında (${f(V[mx])} AZN), ən aşağı göstərici <b>${AY[mn]}</b> ayında (${f(V[mn])} AZN) qeydə alınıb.</p>
            <p>${AY[0]} ayı ilə müqayisədə ${AY[AY.length - 1]} ayında göstərici <b>${Math.abs(art).toFixed(1)}%</b> ${art >= 0 ? "artmışdır" : "azalmışdır"}. ${m === 1 ? (art > 0 ? "Xərclərin artımı nəzarətə götürülməlidir." : "Xərc azalması müsbət haldır.") : (art > 0 ? "Tendensiya müsbətdir." : "Tendensiya mənfidir, əlavə tədbirlər tələb olunur.")}</p></div>` +
            K.bars(V.map((v, i) => [AY[i], v, f(v), i === mx ? "g" : i === mn ? "d" : ""])) + K.line(V, Math.max(...V) * 1.1);
    }; $("#b").click();
};
