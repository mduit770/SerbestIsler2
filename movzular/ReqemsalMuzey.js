window.Movzular["10"] = function (container) {
    const eksponatlar = [
        { kod: "EX-01", ad: "Qədim Astronomik Cihaz", zal: "Elm və Tarix", dovr: "XII əsr", tesvir: "Ulduz mövqelərinin müşahidəsi üçün hazırlanmış metal alət." },
        { kod: "EX-02", ad: "Xalça Toxuculuq Nümunəsi", zal: "İncəsənət", dovr: "XIX əsr", tesvir: "Təbii boyalarla işlənmiş ənənəvi həndəsi ornamentli toxuma." },
        { kod: "EX-03", ad: "İlk Mexaniki Hesablama Maşını", zal: "Texnologiya", dovr: "XX əsr", tesvir: "Ədədi əməliyyatların avtomatlaşdırılmasının ilkin nümunələrindən biri." }
    ];
    let seciliKod = eksponatlar[0].kod;

    container.innerHTML = `
        <div class="task-header">
            <h2>10. Rəqəmsal muzey informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Virtual muzey kataloqu hazırlamaq</p>
        </div>
        <div class="controls">
            <select id="zal-filtr">
                <option value="Hamısı">Bütün zallar</option>
                <option value="Elm və Tarix">Elm və Tarix</option>
                <option value="İncəsənət">İncəsənət</option>
                <option value="Texnologiya">Texnologiya</option>
            </select>
            <input type="text" id="muzey-axtar" placeholder="Eksponat adı ilə axtar...">
        </div>
        <div id="eksponat-detal" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Eksponat</th>
                    <th>Zal</th>
                    <th>Dövr</th>
                    <th>Baxış</th>
                </tr>
            </thead>
            <tbody id="muzey-tbody"></tbody>
        </table>
    `;

    const zalEl = document.getElementById("zal-filtr");
    const axtarEl = document.getElementById("muzey-axtar");
    const detalEl = document.getElementById("eksponat-detal");
    const tbody = document.getElementById("muzey-tbody");

    function detalGoster() {
        const item = eksponatlar.find(e => e.kod === seciliKod) || eksponatlar[0];
        detalEl.innerHTML = `
            <p><strong>${item.ad}</strong> (<code>${item.kod}</code>) — <em>${item.dovr}</em></p>
            <p style="margin-top:4px;">${item.tesvir}</p>
        `;
    }

    function siyahiniGoster() {
        const zal = zalEl.value;
        const q = axtarEl.value.trim().toLowerCase();
        const filtered = eksponatlar.filter(e =>
            (zal === "Hamısı" || e.zal === zal) &&
            (!q || e.ad.toLowerCase().includes(q) || e.dovr.toLowerCase().includes(q))
        );

        tbody.innerHTML = filtered.map(e => `
            <tr>
                <td><code>${e.kod}</code></td>
                <td><strong>${e.ad}</strong></td>
                <td>${e.zal}</td>
                <td>${e.dovr}</td>
                <td><button class="bosalt-btn bax-btn" data-kod="${e.kod}">Aç</button></td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".bax-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                seciliKod = btn.getAttribute("data-kod");
                detalGoster();
            });
        });
    }

    zalEl.addEventListener("change", siyahiniGoster);
    axtarEl.addEventListener("input", siyahiniGoster);
    detalGoster();
    siyahiniGoster();
};
