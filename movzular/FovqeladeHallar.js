window.Movzular["12"] = function (container) {
    const hadiseler = [
        { kod: "FH-01", nov: "Yanğın siqnalı", erazi: "Sənaye zonası #2", seviyyə: "Yüksək", status: "Briqada yolda" },
        { kod: "FH-02", nov: "Su basması / Boru qəzası", erazi: "Nərimanov pr. 14", seviyyə: "Orta", status: "Qeydə alınıb" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>12. Fövqəladə halların idarə edilməsi informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Hadisələrin qeydiyyatı və xəbərdarlıq modelini hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="text" id="fh-nov" placeholder="Hadisə növü (məs: Güclü külək)">
            <input type="text" id="fh-erazi" placeholder="Ərazi / Ünvan">
            <select id="fh-seviyye">
                <option value="Yüksək">Yüksək</option>
                <option value="Orta">Orta</option>
                <option value="Aşağı">Aşağı</option>
            </select>
            <button id="fh-elave-btn">Xəbərdarlıq Yarat</button>
        </div>
        <div id="fh-xeberdarliq" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Hadisə</th>
                    <th>Ərazi</th>
                    <th>Səviyyə</th>
                    <th>Status</th>
                    <th>Əməliyyat</th>
                </tr>
            </thead>
            <tbody id="fh-tbody"></tbody>
        </table>
    `;

    const novEl = document.getElementById("fh-nov");
    const eraziEl = document.getElementById("fh-erazi");
    const sevEl = document.getElementById("fh-seviyye");
    const btn = document.getElementById("fh-elave-btn");
    const xeberEl = document.getElementById("fh-xeberdarliq");
    const tbody = document.getElementById("fh-tbody");

    function goster() {
        const yuksekSay = hadiseler.filter(h => h.seviyyə === "Yüksək" && h.status !== "Aradan qaldırıldı").length;
        xeberEl.innerHTML = yuksekSay > 0
            ? `<strong>XƏBƏRDARLIQ:</strong> Aktiv yüksək səviyyəli hadisələrin sayı: <strong>${yuksekSay}</strong>. Aidiyyəti xidmətlərə bildiriş göndərilib.`
            : `Hazırda kritik yüksək səviyyəli xəbərdarlıq yoxdur. Aktiv hadisə: <strong>${hadiseler.length}</strong>.`;

        tbody.innerHTML = hadiseler.map((h, i) => `
            <tr>
                <td><code>${h.kod}</code></td>
                <td><strong>${h.nov}</strong></td>
                <td>${h.erazi}</td>
                <td>${h.seviyyə}</td>
                <td>${h.status}</td>
                <td><button class="bosalt-btn fh-btn" data-i="${i}">Həll Et</button></td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".fh-btn").forEach(b => {
            b.addEventListener("click", () => {
                hadiseler[Number(b.getAttribute("data-i"))].status = "Aradan qaldırıldı";
                goster();
            });
        });
    }

    btn.addEventListener("click", () => {
        const nov = novEl.value.trim();
        const erazi = eraziEl.value.trim() || "Mərkəzi sektor";
        if (!nov) return;
        hadiseler.unshift({
            kod: `FH-0${hadiseler.length + 1}`,
            nov,
            erazi,
            seviyyə: sevEl.value,
            status: "Xəbərdarlıq göndərildi"
        });
        novEl.value = "";
        eraziEl.value = "";
        goster();
    });

    goster();
};
