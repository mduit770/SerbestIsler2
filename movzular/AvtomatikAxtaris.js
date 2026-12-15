window.Movzular["7"] = function (container) {
    const senedler = [
        { basliq: "Kibertəhlükəsizlik standartları 2026", kateqoriya: "Təhlükəsizlik", il: 2026 },
        { basliq: "Bulud verilənlər bazalarının arxitekturası", kateqoriya: "İnfrastruktur", il: 2025 },
        { basliq: "Maşın öyrənməsində məlumatların hazırlanması", kateqoriya: "Analitika", il: 2026 },
        { basliq: "REST və GraphQL API dizayn prinsipləri", kateqoriya: "Proqramlaşdırma", il: 2024 },
        { basliq: "Sıfır etimad (Zero Trust) şəbəkə modeli", kateqoriya: "Təhlükəsizlik", il: 2025 }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>7. İnformasiya sistemlərində məlumatların avtomatik axtarışı</h2>
            <p><strong>Praktiki tapşırıq:</strong> Axtarış və filtrasiya sistemi yaratmaq</p>
        </div>
        <div class="controls">
            <input type="text" id="axtar-sorğu" placeholder="Açar söz daxil edin (məs: API, 2026)...">
            <select id="kat-filtr">
                <option value="Hamısı">Bütün kateqoriyalar</option>
                <option value="Təhlükəsizlik">Təhlükəsizlik</option>
                <option value="İnfrastruktur">İnfrastruktur</option>
                <option value="Analitika">Analitika</option>
                <option value="Proqramlaşdırma">Proqramlaşdırma</option>
            </select>
        </div>
        <div id="axtar-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Sənəd / Resurs</th>
                    <th>Kateqoriya</th>
                    <th>İl</th>
                </tr>
            </thead>
            <tbody id="axtar-tbody"></tbody>
        </table>
    `;

    const sorğuEl = document.getElementById("axtar-sorğu");
    const katEl = document.getElementById("kat-filtr");
    const ozetEl = document.getElementById("axtar-ozet");
    const tbody = document.getElementById("axtar-tbody");

    function axtar() {
        const q = sorğuEl.value.trim().toLowerCase();
        const kat = katEl.value;

        const neticeler = senedler.filter(s => {
            const katUygun = kat === "Hamısı" || s.kateqoriya === kat;
            const metnUygun = !q || s.basliq.toLowerCase().includes(q) || String(s.il).includes(q);
            return katUygun && metnUygun;
        });

        ozetEl.innerHTML = `Tapılan qeyd sayı: <strong>${neticeler.length}</strong> / ${senedler.length}`;
        tbody.innerHTML = neticeler.length
            ? neticeler.map(s => `
                <tr>
                    <td><strong>${s.basliq}</strong></td>
                    <td>${s.kateqoriya}</td>
                    <td>${s.il}</td>
                </tr>
            `).join("")
            : `<tr><td colspan="3">Uyğun məlumat tapılmadı.</td></tr>`;
    }

    sorğuEl.addEventListener("input", axtar);
    katEl.addEventListener("change", axtar);
    axtar();
};
