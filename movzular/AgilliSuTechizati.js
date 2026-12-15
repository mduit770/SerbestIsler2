window.Movzular["21"] = function (container) {
    const xetler = [
        { kod: "W-01", zona: "Xətt 1 (Mərkəz)", axinM3Sa: 48, limitM3Sa: 60, tezyiqBar: 3.4 },
        { kod: "W-02", zona: "Xətt 2 (Sənaye)", axinM3Sa: 94, limitM3Sa: 80, tezyiqBar: 2.1 },
        { kod: "W-03", zona: "Xətt 3 (Yaşayış)", axinM3Sa: 36, limitM3Sa: 50, tezyiqBar: 3.6 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>21. Ağıllı su təchizatı informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Su sərfiyyatının monitorinq modelini qurmaq</p>
        </div>
        <div class="controls">
            <button id="su-yenile-btn">Sayğac və Təzyiq Sensorlarını Oxu</button>
        </div>
        <div id="su-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Şəbəkə Xətti</th>
                    <th>Sərfiyyat</th>
                    <th>Limit</th>
                    <th>Təzyiq</th>
                    <th>Diaqnostika</th>
                </tr>
            </thead>
            <tbody id="su-tbody"></tbody>
        </table>
    `;

    const btn = document.getElementById("su-yenile-btn");
    const ozetEl = document.getElementById("su-ozet");
    const tbody = document.getElementById("su-tbody");

    function goster() {
        const cemAxin = xetler.reduce((s, x) => s + x.axinM3Sa, 0);
        const xeberdarliqSay = xetler.filter(x => x.axinM3Sa > x.limitM3Sa || x.tezyiqBar < 2.5).length;

        ozetEl.innerHTML = `Ümumi su axını: <strong>${cemAxin} m³/saat</strong> | Anomaliya / Sızma xəbərdarlığı: <strong>${xeberdarliqSay}</strong>`;

        tbody.innerHTML = xetler.map(x => {
            const anomaliya = x.axinM3Sa > x.limitM3Sa || x.tezyiqBar < 2.5;
            const diaqnoz = anomaliya
                ? "<strong>Xəbərdarlıq:</strong> Limit aşımı və ya təzyiq dəyişikliyi"
                : "Normal rejim";
            return `
                <tr>
                    <td><code>${x.kod}</code></td>
                    <td><strong>${x.zona}</strong></td>
                    <td>${x.axinM3Sa} m³/saat</td>
                    <td>${x.limitM3Sa} m³/saat</td>
                    <td>${x.tezyiqBar} bar</td>
                    <td>${diaqnoz}</td>
                </tr>
            `;
        }).join("");
    }

    btn.addEventListener("click", () => {
        xetler.forEach(x => {
            x.axinM3Sa = Math.floor(Math.random() * 75) + 25;
            x.tezyiqBar = Number((Math.random() * 2.2 + 1.8).toFixed(1));
        });
        goster();
    });

    goster();
};
