window.Movzular["24"] = function (container) {
    const xamEmeliyyatlar = [
        { departament: "İKT", emeliyyat: 42, ugurlu: 40, xercAZN: 1200 },
        { departament: "Analitika", emeliyyat: 30, ugurlu: 29, xercAZN: 950 },
        { departament: "Dəstək", emeliyyat: 55, ugurlu: 51, xercAZN: 780 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>24. İnformasiya sistemlərində avtomatlaşdırılmış hesabatların hazırlanması</h2>
            <p><strong>Praktiki tapşırıq:</strong> Avtomatik hesabat yaradan prototip hazırlamaq</p>
        </div>
        <div class="controls">
            <select id="hes-tip">
                <option value="xulasə">Ümumi Xülasə Hesabatı</option>
                <option value="ugur">Uğur Nisbəti Hesabatı</option>
                <option value="xerc">Xərc və Səmərəlilik Hesabatı</option>
            </select>
            <button id="hes-yarat-btn">Hesabatı Generasiya Et</button>
            <button id="hes-kopya-btn">Mətn Hesabatını Kopyala</button>
        </div>
        <div id="hes-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Departament</th>
                    <th>Əməliyyat</th>
                    <th>Uğurlu</th>
                    <th>Uğur %</th>
                    <th>Xərc (AZN)</th>
                </tr>
            </thead>
            <tbody id="hes-tbody"></tbody>
        </table>
        <pre id="hes-metn" style="margin-top:16px; background:#0f172a; color:#e2e8f0; padding:16px; border-radius:8px; overflow-x:auto; font-size:0.86rem;"></pre>
    `;

    const tipEl = document.getElementById("hes-tip");
    const yaratBtn = document.getElementById("hes-yarat-btn");
    const kopyaBtn = document.getElementById("hes-kopya-btn");
    const ozetEl = document.getElementById("hes-ozet");
    const tbody = document.getElementById("hes-tbody");
    const preEl = document.getElementById("hes-metn");

    function hesabatYarat() {
        const tip = tipEl.value;
        const cemEmel = xamEmeliyyatlar.reduce((s, x) => s + x.emeliyyat, 0);
        const cemUgur = xamEmeliyyatlar.reduce((s, x) => s + x.ugurlu, 0);
        const cemXerc = xamEmeliyyatlar.reduce((s, x) => s + x.xercAZN, 0);
        const umumiFaiz = ((cemUgur / cemEmel) * 100).toFixed(1);

        ozetEl.innerHTML = `Hesabat növü: <strong>${tipEl.options[tipEl.selectedIndex].text}</strong> | Ümumi əməliyyat: <strong>${cemEmel}</strong> | Uğur: <strong>${umumiFaiz}%</strong> | Ümumi xərc: <strong>${cemXerc} AZN</strong>`;

        tbody.innerHTML = xamEmeliyyatlar.map(x => {
            const p = ((x.ugurlu / x.emeliyyat) * 100).toFixed(1);
            return `
                <tr>
                    <td><strong>${x.departament}</strong></td>
                    <td>${x.emeliyyat}</td>
                    <td>${x.ugurlu}</td>
                    <td>${p}%</td>
                    <td>${x.xercAZN} AZN</td>
                </tr>
            `;
        }).join("");

        const setirler = [
            `=== AVTOMATİK HESABAT (${new Date().toISOString().slice(0, 10)}) ===`,
            `Rejim: ${tip}`,
            ...xamEmeliyyatlar.map(x => {
                const p = ((x.ugurlu / x.emeliyyat) * 100).toFixed(1);
                return `- ${x.departament}: ${x.ugurlu}/${x.emeliyyat} uğurlu (${p}%), Xərc: ${x.xercAZN} AZN`;
            }),
            `YEKUN: ${cemUgur}/${cemEmel} (${umumiFaiz}%), Cəmi xərc: ${cemXerc} AZN`
        ];
        preEl.textContent = setirler.join("\n");
    }

    yaratBtn.addEventListener("click", hesabatYarat);
    tipEl.addEventListener("change", hesabatYarat);
    kopyaBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(preEl.textContent).catch(() => {});
        }
        ozetEl.innerHTML += ` — <strong>Kopyalandı</strong>`;
    });

    hesabatYarat();
};
