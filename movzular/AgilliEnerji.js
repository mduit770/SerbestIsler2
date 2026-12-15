window.Movzular["14"] = function (container) {
    const sektorlar = [
        { ad: "Sektor A (Yaşayış)", serfKwh: 420, limitKwh: 500 },
        { ad: "Sektor B (Kommersiya)", serfKwh: 690, limitKwh: 650 },
        { ad: "Sektor C (İstehsalat)", serfKwh: 810, limitKwh: 900 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>14. Ağıllı enerji idarəetmə informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Enerji sərfiyyatının monitorinq modelini qurmaq</p>
        </div>
        <div class="controls">
            <button id="enerji-yenile-btn">Sayğac Oxunuşlarını Yenilə</button>
        </div>
        <div id="enerji-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Sektor</th>
                    <th>Cari Sərfiyyat</th>
                    <th>Limit</th>
                    <th>Vəziyyət</th>
                </tr>
            </thead>
            <tbody id="enerji-tbody"></tbody>
        </table>
    `;

    const btn = document.getElementById("enerji-yenile-btn");
    const ozetEl = document.getElementById("enerji-ozet");
    const tbody = document.getElementById("enerji-tbody");

    function goster() {
        const cem = sektorlar.reduce((s, x) => s + x.serfKwh, 0);
        const asanlar = sektorlar.filter(x => x.serfKwh > x.limitKwh).length;
        ozetEl.innerHTML = `Ümumi sərfiyyat: <strong>${cem} kVt·s</strong> | Limiti aşan sektorlar: <strong>${asanlar}</strong>`;

        tbody.innerHTML = sektorlar.map(s => {
            const asib = s.serfKwh > s.limitKwh;
            return `
                <tr>
                    <td><strong>${s.ad}</strong></td>
                    <td>${s.serfKwh} kVt·s</td>
                    <td>${s.limitKwh} kVt·s</td>
                    <td>${asib ? "Limit aşıldı!" : "Normal"}</td>
                </tr>
            `;
        }).join("");
    }

    btn.addEventListener("click", () => {
        sektorlar.forEach(s => {
            s.serfKwh = Math.floor(Math.random() * 550) + 350;
        });
        goster();
    });

    goster();
};
