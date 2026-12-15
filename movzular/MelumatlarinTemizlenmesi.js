window.Movzular["15"] = function (container) {
    let qeydler = [
        { id: 1, ad: "Aysel Əliyeva", email: "aysel@mail.az" },
        { id: 2, ad: "Aysel Əliyeva", email: "aysel@mail.az" },
        { id: 3, ad: "Murad", email: "" },
        { id: 4, ad: "", email: "nigar@mail.az" },
        { id: 5, ad: "Nigar Həsənova", email: "nigar@mail.az" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>15. İnformasiya sistemlərində məlumatların təmizlənməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Natamam və təkrarlanan məlumatları aşkar etmək</p>
        </div>
        <div class="controls">
            <button id="temizle-btn">Dublikat və Natamam Qeydləri Təmizlə</button>
            <button id="berpa-btn">İlkin Xam Bazanı Bərpa Et</button>
        </div>
        <div id="temiz-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Ad Soyad</th>
                    <th>E-poçt</th>
                    <th>Diaqnoz</th>
                </tr>
            </thead>
            <tbody id="temiz-tbody"></tbody>
        </table>
    `;

    const temizBtn = document.getElementById("temizle-btn");
    const berpaBtn = document.getElementById("berpa-btn");
    const ozetEl = document.getElementById("temiz-ozet");
    const tbody = document.getElementById("temiz-tbody");

    const ilkBaza = JSON.parse(JSON.stringify(qeydler));

    function yoxla() {
        const gorulenAcarlar = new Set();
        let natamamSay = 0;
        let dublikatSay = 0;

        const analizli = qeydler.map(q => {
            const acar = `${q.ad.trim().toLowerCase()}|${q.email.trim().toLowerCase()}`;
            const natamam = !q.ad.trim() || !q.email.trim();
            const dublikat = gorulenAcarlar.has(acar);
            if (!natamam) gorulenAcarlar.add(acar);

            if (natamam) natamamSay++;
            if (dublikat) dublikatSay++;

            let diaqnoz = "Təmiz";
            if (natamam && dublikat) diaqnoz = "Natamam + Təkrarlanan";
            else if (natamam) diaqnoz = "Natamam sahə";
            else if (dublikat) diaqnoz = "Təkrarlanan qeyd";

            return { ...q, diaqnoz };
        });

        ozetEl.innerHTML = `Cəmi qeyd: <strong>${qeydler.length}</strong> | Natamam: <strong>${natamamSay}</strong> | Təkrarlanan: <strong>${dublikatSay}</strong>`;

        tbody.innerHTML = analizli.map(x => `
            <tr>
                <td>#${x.id}</td>
                <td>${x.ad || "<em>[Boş]</em>"}</td>
                <td>${x.email || "<em>[Boş]</em>"}</td>
                <td><strong>${x.diaqnoz}</strong></td>
            </tr>
        `).join("");
    }

    temizBtn.addEventListener("click", () => {
        const unikal = [];
        const acarlar = new Set();
        qeydler.forEach(q => {
            if (!q.ad.trim() || !q.email.trim()) return;
            const k = `${q.ad.trim().toLowerCase()}|${q.email.trim().toLowerCase()}`;
            if (!acarlar.has(k)) {
                acarlar.add(k);
                unikal.push(q);
            }
        });
        qeydler = unikal;
        yoxla();
    });

    berpaBtn.addEventListener("click", () => {
        qeydler = JSON.parse(JSON.stringify(ilkBaza));
        yoxla();
    });

    yoxla();
};
