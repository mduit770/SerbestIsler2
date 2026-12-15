window.Movzular["23"] = function (container) {
    const limit = 5;
    const istirakcilar = [
        { ad: "Aynur Quliyeva", teskilat: "BDU", rol: "Spiker", checkIn: true },
        { ad: "Orxan Vəliyev", teskilat: "AzInTelecom", rol: "İştirakçı", checkIn: false },
        { ad: "Zəhra Babayeva", teskilat: "ADA", rol: "Moderator", checkIn: true }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>23. Elektron tədbir və konfrans idarəetmə sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Tədbir qeydiyyatı və iştirakçıların idarəetmə sistemini yaratmaq</p>
        </div>
        <div class="controls">
            <input type="text" id="ted-ad" placeholder="İştirakçının ad soyadı...">
            <input type="text" id="ted-teskilat" placeholder="Qurum / Universitet...">
            <select id="ted-rol">
                <option value="İştirakçı">İştirakçı</option>
                <option value="Spiker">Spiker</option>
                <option value="Moderator">Moderator</option>
            </select>
            <button id="ted-qeyd-btn">Qeydiyyatdan Keçir</button>
        </div>
        <div id="ted-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>İştirakçı</th>
                    <th>Qurum</th>
                    <th>Rol</th>
                    <th>Check-in</th>
                </tr>
            </thead>
            <tbody id="ted-tbody"></tbody>
        </table>
    `;

    const adEl = document.getElementById("ted-ad");
    const tesEl = document.getElementById("ted-teskilat");
    const rolEl = document.getElementById("ted-rol");
    const btn = document.getElementById("ted-qeyd-btn");
    const ozetEl = document.getElementById("ted-ozet");
    const tbody = document.getElementById("ted-tbody");

    function goster() {
        const gelenSay = istirakcilar.filter(i => i.checkIn).length;
        const qalanYer = Math.max(0, limit - istirakcilar.length);
        ozetEl.innerHTML = `Konfrans: <strong>"Rəqəmsal Transformasiya 2026"</strong> | Qeydiyyat: <strong>${istirakcilar.length}/${limit}</strong> (Boş yer: <strong>${qalanYer}</strong>) | Check-in: <strong>${gelenSay}</strong>`;

        tbody.innerHTML = istirakcilar.map((item, idx) => `
            <tr>
                <td>${idx + 1}</td>
                <td><strong>${item.ad}</strong></td>
                <td>${item.teskilat}</td>
                <td>${item.rol}</td>
                <td>
                    <button class="bosalt-btn ted-chk-btn" data-i="${idx}">
                        ${item.checkIn ? "Daxil olub (Ləğv et)" : "Check-in Et"}
                    </button>
                </td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".ted-chk-btn").forEach(b => {
            b.addEventListener("click", () => {
                const idx = Number(b.getAttribute("data-i"));
                istirakcilar[idx].checkIn = !istirakcilar[idx].checkIn;
                goster();
            });
        });
    }

    btn.addEventListener("click", () => {
        if (istirakcilar.length >= limit) {
            ozetEl.innerHTML = `<strong>Yer dolub!</strong> Maksimum iştirakçı limiti (${limit}) tamamlanıb.`;
            return;
        }
        const ad = adEl.value.trim();
        if (!ad) return;
        istirakcilar.push({
            ad,
            teskilat: tesEl.value.trim() || "Sərbəst iştirakçı",
            rol: rolEl.value,
            checkIn: false
        });
        adEl.value = "";
        tesEl.value = "";
        goster();
    });

    goster();
};
