window.Movzular["22"] = function (container) {
    const riskler = [
        { kod: "RSK-1", ad: "Verilənlər bazasının ehtiyat nüsxəsinin pozulması", ehtimal: 2, tesir: 5, tedbir: "Gündəlik avtomatik kross-region backup" },
        { kod: "RSK-2", ad: "API girişlərində kütləvi sorğu (Rate limit çatışmazlığı)", ehtimal: 4, tesir: 3, tedbir: "IP əsaslı rate limiting və WAF qaydası" },
        { kod: "RSK-3", ad: "Üçüncü tərəf servisinin müvəqqəti dayanması", ehtimal: 3, tesir: 4, tedbir: "Retry + fallback keş mexanizmi" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>22. İnformasiya sistemlərində risklərin idarə edilməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Risklərin qiymətləndirilməsi cədvəli hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="text" id="rsk-ad" placeholder="Yeni riskin təsviri...">
            <select id="rsk-ehtimal">
                <option value="1">Ehtimal: 1 (Çox az)</option>
                <option value="2">Ehtimal: 2 (Az)</option>
                <option value="3" selected>Ehtimal: 3 (Orta)</option>
                <option value="4">Ehtimal: 4 (Yüksək)</option>
                <option value="5">Ehtimal: 5 (Çox yüksək)</option>
            </select>
            <select id="rsk-tesir">
                <option value="1">Təsir: 1 (Çox az)</option>
                <option value="2">Təsir: 2 (Az)</option>
                <option value="3">Təsir: 3 (Orta)</option>
                <option value="4" selected>Təsir: 4 (Yüksək)</option>
                <option value="5">Təsir: 5 (Kritik)</option>
            </select>
            <button id="rsk-elave-btn">Risk Əlavə Et</button>
        </div>
        <div id="rsk-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Risk</th>
                    <th>E (1-5)</th>
                    <th>T (1-5)</th>
                    <th>Risk Skoru</th>
                    <th>Səviyyə</th>
                    <th>Azaltma Tədbiri</th>
                </tr>
            </thead>
            <tbody id="rsk-tbody"></tbody>
        </table>
    `;

    const adEl = document.getElementById("rsk-ad");
    const ehtEl = document.getElementById("rsk-ehtimal");
    const tesEl = document.getElementById("rsk-tesir");
    const btn = document.getElementById("rsk-elave-btn");
    const ozetEl = document.getElementById("rsk-ozet");
    const tbody = document.getElementById("rsk-tbody");

    function seviyyəVer(skor) {
        if (skor >= 15) return "Kritik";
        if (skor >= 9) return "Yüksək";
        if (skor >= 4) return "Orta";
        return "Aşağı";
    }

    function goster() {
        const hesabli = riskler
            .map(r => ({ ...r, skor: r.ehtimal * r.tesir }))
            .sort((a, b) => b.skor - a.skor);

        const kritikSay = hesabli.filter(r => r.skor >= 12).length;
        ozetEl.innerHTML = `Cəmi risk: <strong>${hesabli.length}</strong> | Yüksək/Kritik (≥12): <strong>${kritikSay}</strong> | Ən yüksək skor: <strong>${hesabli[0] ? hesabli[0].skor : 0}/25</strong>`;

        tbody.innerHTML = hesabli.map(r => `
            <tr>
                <td><code>${r.kod}</code></td>
                <td><strong>${r.ad}</strong></td>
                <td>${r.ehtimal}</td>
                <td>${r.tesir}</td>
                <td><strong>${r.skor}</strong></td>
                <td>${seviyyəVer(r.skor)}</td>
                <td>${r.tedbir}</td>
            </tr>
        `).join("");
    }

    btn.addEventListener("click", () => {
        const ad = adEl.value.trim();
        if (!ad) return;
        riskler.push({
            kod: `RSK-${riskler.length + 1}`,
            ad,
            ehtimal: Number(ehtEl.value),
            tesir: Number(tesEl.value),
            tedbir: "Monitorinq və nəzarət planı tətbiq edilir"
        });
        adEl.value = "";
        goster();
    });

    goster();
};
