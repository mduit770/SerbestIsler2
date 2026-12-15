window.Movzular["1"] = function (container) {
    const dayanacaqlar = ["28 May m/s", "Gənclik m/s", "Elmlər Akademiyası", "Koroğlu m/s"];
    let seciliDayanacaq = "Hamısı";

    const reysler = [
        { kod: "14", dayanacaq: "28 May m/s", deqiqe: 2, sixliq: 78, istiqamet: "Əhmədli" },
        { kod: "88", dayanacaq: "Gənclik m/s", deqiqe: 6, sixliq: 42, istiqamet: "Xətai" },
        { kod: "5", dayanacaq: "Elmlər Akademiyası", deqiqe: 1, sixliq: 91, istiqamet: "20 Yanvar" },
        { kod: "18", dayanacaq: "Koroğlu m/s", deqiqe: 9, sixliq: 55, istiqamet: "Qara Qarayev" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>1. Ağıllı dayanacaq informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Dayanacaq və nəqliyyat məlumatlarının izlənməsi modelini hazırlamaq</p>
        </div>
        <div class="controls">
            <select id="dayanacaq-filtr">
                <option value="Hamısı">Bütün dayanacaqlar</option>
                ${dayanacaqlar.map(d => `<option value="${d}">${d}</option>`).join("")}
            </select>
            <button id="simulyasiya-btn">1 Dəqiqə İrəli Çək (Simulyasiya)</button>
        </div>
        <div id="dayanacaq-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Marşrut</th>
                    <th>İstiqamət</th>
                    <th>Dayanacaq</th>
                    <th>Gəlmə vaxtı</th>
                    <th>Sıxlıq</th>
                </tr>
            </thead>
            <tbody id="reys-cedveli"></tbody>
        </table>
    `;

    const filtrEl = document.getElementById("dayanacaq-filtr");
    const simBtn = document.getElementById("simulyasiya-btn");
    const ozetEl = document.getElementById("dayanacaq-ozet");
    const tbody = document.getElementById("reys-cedveli");

    function yenile() {
        const gorunen = seciliDayanacaq === "Hamısı"
            ? reysler
            : reysler.filter(r => r.dayanacaq === seciliDayanacaq);

        const ortaSixliq = gorunen.length
            ? Math.round(gorunen.reduce((s, r) => s + r.sixliq, 0) / gorunen.length)
            : 0;

        ozetEl.innerHTML = `Aktiv dayanacaq: <strong>${seciliDayanacaq}</strong> | Görünən reys: <strong>${gorunen.length}</strong> | Orta sıxlıq: <strong>${ortaSixliq}%</strong>`;

        tbody.innerHTML = gorunen.map(r => {
            const vaxtMetni = r.deqiqe === 0 ? "<strong>Dayanacaqdadır</strong>" : `${r.deqiqe} dəq`;
            const sixliqStatus = r.sixliq >= 85 ? "Yüksək" : r.sixliq >= 60 ? "Orta" : "Az";
            return `
                <tr>
                    <td><strong>#${r.kod}</strong></td>
                    <td>${r.istiqamet}</td>
                    <td>${r.dayanacaq}</td>
                    <td>${vaxtMetni}</td>
                    <td>${r.sixliq}% (${sixliqStatus})</td>
                </tr>
            `;
        }).join("");
    }

    filtrEl.addEventListener("change", () => {
        seciliDayanacaq = filtrEl.value;
        yenile();
    });

    simBtn.addEventListener("click", () => {
        reysler.forEach(r => {
            if (r.deqiqe > 0) {
                r.deqiqe -= 1;
            } else {
                r.deqiqe = Math.floor(Math.random() * 8) + 3;
                r.sixliq = Math.floor(Math.random() * 65) + 25;
            }
        });
        yenile();
    });

    yenile();
};
