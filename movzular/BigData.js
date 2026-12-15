window.Movzular["2"] = function (container) {
    const axinlar = [
        { menbe: "IoT Sensorlar", hecmGB: 140 },
        { menbe: "Veb Loglar", hecmGB: 320 },
        { menbe: "Mobil Telemetriya", hecmGB: 580 },
        { menbe: "Ödəniş Axını", hecmGB: 210 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>2. İnformasiya sistemlərində Big Data texnologiyaları</h2>
            <p><strong>Praktiki tapşırıq:</strong> Böyük həcmli məlumatların təhlilini aparmaq</p>
        </div>
        <div class="controls">
            <input type="text" id="menbe-input" placeholder="Mənbə adı (məs: GPS Axını)">
            <input type="number" id="hecm-input" placeholder="Həcm (GB)" min="1" style="max-width:140px; padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px;">
            <button id="elave-bigdata-btn">Axın Əlavə Et</button>
        </div>
        <div id="bigdata-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Mənbə</th>
                    <th>Həcm (GB)</th>
                    <th>Pay (%)</th>
                    <th>Kateqoriya</th>
                </tr>
            </thead>
            <tbody id="bigdata-cedvel"></tbody>
        </table>
    `;

    const menbeInput = document.getElementById("menbe-input");
    const hecmInput = document.getElementById("hecm-input");
    const elaveBtn = document.getElementById("elave-bigdata-btn");
    const ozetEl = document.getElementById("bigdata-ozet");
    const tbody = document.getElementById("bigdata-cedvel");

    function analiz() {
        const cem = axinlar.reduce((t, x) => t + x.hecmGB, 0);
        const orta = (cem / axinlar.length).toFixed(1);
        const maxItem = axinlar.reduce((a, b) => (a.hecmGB > b.hecmGB ? a : b));

        ozetEl.innerHTML = `Ümumi həcm: <strong>${cem} GB</strong> | Orta həcm: <strong>${orta} GB</strong> | Ən böyük mənbə: <strong>${maxItem.menbe} (${maxItem.hecmGB} GB)</strong>`;

        tbody.innerHTML = axinlar.map(x => {
            const pay = ((x.hecmGB / cem) * 100).toFixed(1);
            const kat = x.hecmGB >= 400 ? "Yüksək həcm (Batch/Stream)" : "Standart axın";
            return `
                <tr>
                    <td><strong>${x.menbe}</strong></td>
                    <td>${x.hecmGB} GB</td>
                    <td>${pay}%</td>
                    <td>${kat}</td>
                </tr>
            `;
        }).join("");
    }

    elaveBtn.addEventListener("click", () => {
        const menbe = menbeInput.value.trim() || "Yeni Məlumat Axını";
        const hecm = Number(hecmInput.value);
        if (!hecm || hecm <= 0) return;
        axinlar.push({ menbe, hecmGB: hecm });
        menbeInput.value = "";
        hecmInput.value = "";
        analiz();
    });

    analiz();
};
