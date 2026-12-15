window.Movzular["6"] = function (container) {
    const yerler = [
        { kod: "A-01", zona: "Giriş yanı", saatQiymet: 2, tutulub: false, avtomobil: "" },
        { kod: "A-02", zona: "Giriş yanı", saatQiymet: 2, tutulub: true, avtomobil: "10-AA-101" },
        { kod: "B-01", zona: "Mərkəzi zolaq", saatQiymet: 1.5, tutulub: false, avtomobil: "" },
        { kod: "B-02", zona: "Mərkəzi zolaq", saatQiymet: 1.5, tutulub: false, avtomobil: "" },
        { kod: "E-01", zona: "Elektromobil (EV)", saatQiymet: 2.5, tutulub: true, avtomobil: "99-EV-505" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>6. Ağıllı parklanma informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Avtomobil dayanacağı üçün rezervasiya prototipi hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="text" id="avto-nomre" placeholder="Avtomobil nömrəsi (məs: 77-BZ-777)">
        </div>
        <div id="park-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Yer</th>
                    <th>Zona</th>
                    <th>Tarif</th>
                    <th>Status</th>
                    <th>Avtomobil</th>
                    <th>Rezervasiya</th>
                </tr>
            </thead>
            <tbody id="park-tbody"></tbody>
        </table>
    `;

    const nomreInput = document.getElementById("avto-nomre");
    const ozetEl = document.getElementById("park-ozet");
    const tbody = document.getElementById("park-tbody");

    function goster() {
        const bosSay = yerler.filter(y => !y.tutulub).length;
        ozetEl.innerHTML = `Boş yerlər: <strong>${bosSay} / ${yerler.length}</strong> | Rezerv etmək üçün nömrə yazın və ya boşaltmaq üçün düyməyə basın.`;

        tbody.innerHTML = yerler.map((y, i) => `
            <tr>
                <td><strong>${y.kod}</strong></td>
                <td>${y.zona}</td>
                <td>${y.saatQiymet} AZN/saat</td>
                <td>${y.tutulub ? "Tutulub" : "Boşdur"}</td>
                <td>${y.avtomobil || "—"}</td>
                <td>
                    <button class="bosalt-btn" data-i="${i}">
                        ${y.tutulub ? "Çıxış / Boşalt" : "Rezerv Et"}
                    </button>
                </td>
            </tr>
        `).join("");

        tbody.querySelectorAll("button").forEach(btn => {
            btn.addEventListener("click", () => {
                const y = yerler[Number(btn.getAttribute("data-i"))];
                if (y.tutulub) {
                    y.tutulub = false;
                    y.avtomobil = "";
                } else {
                    const nomre = nomreInput.value.trim().toUpperCase() || "10-XX-000";
                    y.tutulub = true;
                    y.avtomobil = nomre;
                    nomreInput.value = "";
                }
                goster();
            });
        });
    }

    goster();
};
