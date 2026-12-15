window.Movzular["18"] = function (container) {
    const modulSinaqlari = [
        { modul: "Auth & Session API", cavabMs: 85, xetaFaizi: 0.2, buraxilisReqSec: 420 },
        { modul: "Axtarış İndeksi", cavabMs: 140, xetaFaizi: 0.5, buraxilisReqSec: 290 },
        { modul: "Analitik Hesabat Mühərriki", cavabMs: 490, xetaFaizi: 2.4, buraxilisReqSec: 65 },
        { modul: "Bildiriş Növbəsi", cavabMs: 110, xetaFaizi: 0.1, buraxilisReqSec: 510 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>18. İnformasiya sistemlərinin performansının qiymətləndirilməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sistemin sürət və səmərəlilik göstəricilərini təhlil etmək</p>
        </div>
        <div class="controls">
            <button id="perf-test-btn">Yeni Yük Testi apar (Simulyasiya)</button>
            <select id="perf-siralama">
                <option value="bal">Səmərəlilik balına görə</option>
                <option value="suret">Ən sürətli (az ms)</option>
                <option value="xeta">Ən az xəta (%)</option>
            </select>
        </div>
        <div id="perf-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Modul</th>
                    <th>Cavab vaxtı</th>
                    <th>Xəta payı</th>
                    <th>Throughput</th>
                    <th>Səmərəlilik Balı</th>
                    <th>Qiymət</th>
                </tr>
            </thead>
            <tbody id="perf-tbody"></tbody>
        </table>
    `;

    const testBtn = document.getElementById("perf-test-btn");
    const siraEl = document.getElementById("perf-siralama");
    const ozetEl = document.getElementById("perf-ozet");
    const tbody = document.getElementById("perf-tbody");

    function balHesabla(m) {
        const suretBal = Math.max(0, 50 - m.cavabMs / 12);
        const xetaBal = Math.max(0, 25 - m.xetaFaizi * 8);
        const thBal = Math.min(25, m.buraxilisReqSec / 25);
        return Math.round(suretBal + xetaBal + thBal);
    }

    function goster() {
        const ortMs = Math.round(modulSinaqlari.reduce((s, x) => s + x.cavabMs, 0) / modulSinaqlari.length);
        const ortXeta = (modulSinaqlari.reduce((s, x) => s + x.xetaFaizi, 0) / modulSinaqlari.length).toFixed(2);
        const cemReq = modulSinaqlari.reduce((s, x) => s + x.buraxilisReqSec, 0);

        ozetEl.innerHTML = `Orta cavab vaxtı: <strong>${ortMs} ms</strong> | Orta xəta: <strong>${ortXeta}%</strong> | Ümumi buraxılış: <strong>${cemReq} req/s</strong>`;

        const siyahı = modulSinaqlari.map(m => ({ ...m, bal: balHesabla(m) }));
        if (siraEl.value === "suret") siyahı.sort((a, b) => a.cavabMs - b.cavabMs);
        else if (siraEl.value === "xeta") siyahı.sort((a, b) => a.xetaFaizi - b.xetaFaizi);
        else siyahı.sort((a, b) => b.bal - a.bal);

        tbody.innerHTML = siyahı.map(m => {
            const qiymet = m.bal >= 80 ? "Əla" : m.bal >= 60 ? "Qənaətbəxş" : "Optimizasiya tələb edir";
            return `
                <tr>
                    <td><strong>${m.modul}</strong></td>
                    <td>${m.cavabMs} ms</td>
                    <td>${m.xetaFaizi}%</td>
                    <td>${m.buraxilisReqSec} req/s</td>
                    <td><strong>${m.bal}/100</strong></td>
                    <td>${qiymet}</td>
                </tr>
            `;
        }).join("");
    }

    testBtn.addEventListener("click", () => {
        modulSinaqlari.forEach(m => {
            m.cavabMs = Math.floor(Math.random() * 420) + 60;
            m.xetaFaizi = Number((Math.random() * 2.8).toFixed(1));
            m.buraxilisReqSec = Math.floor(Math.random() * 480) + 70;
        });
        goster();
    });

    siraEl.addEventListener("change", goster);
    goster();
};
