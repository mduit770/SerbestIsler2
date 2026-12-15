window.Movzular["9"] = function (container) {
    const alternativler = [
        { ad: "Variant A: Bulud SaaS", xerс: 8, suret: 9, tehlukesizlik: 8 },
        { ad: "Variant B: Lokal Server", xerс: 5, suret: 6, tehlukesizlik: 9 },
        { ad: "Variant C: Hibrid Model", xerс: 7, suret: 8, tehlukesizlik: 9 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>9. İnformasiya sistemlərində qərarların dəstəklənməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Qərar qəbuletmə üçün analitik model hazırlamaq</p>
        </div>
        <div class="controls">
            <label style="display:flex; align-items:center; gap:6px; font-size:0.9rem;">
                Xərc çəkisi:
                <input type="range" id="xerc-ceki" min="10" max="70" value="40">
                <span id="xerc-deyer">40%</span>
            </label>
        </div>
        <div id="qerar-tovsiye" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Alternativ</th>
                    <th>Xərc (1-10)</th>
                    <th>Sürət (1-10)</th>
                    <th>Təhlükəsizlik (1-10)</th>
                    <th>Yekun Bal</th>
                </tr>
            </thead>
            <tbody id="qerar-tbody"></tbody>
        </table>
    `;

    const rangeEl = document.getElementById("xerc-ceki");
    const deyerEl = document.getElementById("xerc-deyer");
    const tovsiyeEl = document.getElementById("qerar-tovsiye");
    const tbody = document.getElementById("qerar-tbody");

    function hesabla() {
        const wXerc = Number(rangeEl.value) / 100;
        const qalan = 1 - wXerc;
        const wSuret = +(qalan * 0.58).toFixed(2);
        const wTeh = +(1 - wXerc - wSuret).toFixed(2);
        deyerEl.textContent = `${Math.round(wXerc * 100)}%`;

        const hesablanmis = alternativler
            .map(a => {
                const bal = +(a.xerс * wXerc + a.suret * wSuret + a.tehlukesizlik * wTeh).toFixed(2);
                return { ...a, bal };
            })
            .sort((a, b) => b.bal - a.bal);

        const enYaxsi = hesablanmis[0];
        tovsiyeEl.innerHTML = `Çəkilər — Xərc: <strong>${Math.round(wXerc * 100)}%</strong>, Sürət: <strong>${Math.round(wSuret * 100)}%</strong>, Təhlükəsizlik: <strong>${Math.round(wTeh * 100)}%</strong> | Tövsiyə olunan qərar: <strong>${enYaxsi.ad} (${enYaxsi.bal} bal)</strong>`;

        tbody.innerHTML = hesablanmis.map((a, idx) => `
            <tr>
                <td><strong>${idx === 0 ? "★ " : ""}${a.ad}</strong></td>
                <td>${a.xerс}</td>
                <td>${a.suret}</td>
                <td>${a.tehlukesizlik}</td>
                <td><strong>${a.bal}</strong></td>
            </tr>
        `).join("");
    }

    rangeEl.addEventListener("input", hesabla);
    hesabla();
};
