window.Movzular["22"] = function (c) {
    const K = Kit, $ = (s) => c.querySelector(s);
    K.bas(c, "22. İnformasiya sistemlərində risklərin idarə edilməsi", "Risklərin qiymətləndirilməsi cədvəli hazırlamaq",
        "<p><b>Məqsəd:</b> Riskləri ehtimal və təsirə görə qiymətləndirib prioritetləşdirmək.</p><p><b>İş prinsipi:</b> Risk balı = ehtimal × təsir (1-25). Bal 4-ə qədər aşağı, 9-a qədər orta, 16-ya qədər yüksək, daha çoxu kritikdir. Risklər 5×5 matrisdə yerləşir, cədvəl isə ən təhlükəlidən başlayır.</p>");
    const sel = (id, t) => `<label class="sec">${t}<select id="${id}">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>`;
    c.insertAdjacentHTML("beforeend", `<div class="controls"><input id="rn" placeholder="Risk adı">${sel("rp", "Ehtimal")}${sel("ri", "Təsir")}<input id="rt" placeholder="Qarşısını alma tədbiri"><button id="ra">Risk əlavə et</button></div>
        <div class="risk-yer"><div class="mat" id="rm"></div><div id="rs" class="stats"></div></div>
        <table class="jur"><thead><tr><th>#</th><th>Risk</th><th>Bal</th><th>Səviyyə</th><th>Tədbir</th><th></th></tr></thead><tbody id="rj"></tbody></table>`);
    const R = [["Server nasazlığı", 3, 5, "Ehtiyat server və mütəmadi yedəkləmə"], ["Məlumat sızması", 2, 5, "Şifrələmə və giriş nəzarəti"], ["Elektrik kəsilməsi", 4, 3, "UPS və generator"], ["İstifadəçi səhvi", 5, 2, "İstifadəçi təlimi"], ["Lisenziyanın bitməsi", 2, 2, "Vaxt xatırlatması"]];
    const sev = (b) => (b <= 4 ? 1 : b <= 9 ? 2 : b <= 16 ? 3 : 4), ad = ["", "Aşağı", "Orta", "Yüksək", "Kritik"];
    function ciz() {
        let m = `<span class="ox-ad">Təsir ↑ / Ehtimal →</span>`;
        for (let t = 5; t >= 1; t--) for (let p = 1; p <= 5; p++) {
            const ids = R.map((r, i) => (r[1] === p && r[2] === t ? i + 1 : 0)).filter(Boolean);
            m += `<div class="h l${sev(p * t)}" title="Bal: ${p * t}">${ids.map((i) => `<b>${i}</b>`).join("")}</div>`;
        }
        $("#rm").innerHTML = m;
        $("#rs").innerHTML = [1, 2, 3, 4].map((l) => `<div class="st l${l}"><small>${ad[l]}</small><b>${R.filter((r) => sev(r[1] * r[2]) === l).length}</b></div>`).join("");
        $("#rj").innerHTML = R.map((r, i) => [i, r]).sort((a, b) => b[1][1] * b[1][2] - a[1][1] * a[1][2]).map(([i, r]) => `<tr><td>${i + 1}</td><td>${K.esc(r[0])}</td><td>${r[1] * r[2]}</td><td><span class="badge l${sev(r[1] * r[2])}">${ad[sev(r[1] * r[2])]}</span></td><td>${K.esc(r[3])}</td><td><button class="ikinci" data-d="${i}">Sil</button></td></tr>`).join("");
    }
    $("#ra").onclick = () => { const n = $("#rn").value.trim(); if (!n) return; R.push([n, +$("#rp").value, +$("#ri").value, $("#rt").value.trim() || "Təyin edilməyib"]); $("#rn").value = $("#rt").value = ""; ciz(); };
    $("#rj").addEventListener("click", (e) => { if (e.target.dataset.d) { R.splice(+e.target.dataset.d, 1); ciz(); } });
    ciz();
};
