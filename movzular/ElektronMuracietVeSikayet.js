window.Movzular["16"] = function (container) {
    const muracietler = [
        { kod: "MR-101", muracietci: "Kamran Əliyev", nov: "Şikayət", kateqoriya: "İctimai nəqliyyat", status: "Baxılır", cavab: "Marşrut xətti üzrə araşdırma başlandı.", tarix: "2026-12-10" },
        { kod: "MR-102", muracietci: "Səbinə Hacıyeva", nov: "Müraciət", kateqoriya: "Rəqəmsal xidmət", status: "Həll edilib", cavab: "Arayış elektron kabinetə göndərildi.", tarix: "2026-12-11" },
        { kod: "MR-103", muracietci: "Tural Məmmədov", nov: "Şikayət", kateqoriya: "Kommunal", status: "Qeydə alınıb", cavab: "Gözləmədədir.", tarix: "2026-12-13" }
    ];
    let aktivStatus = "Hamısı";
    let axtaris = "";
    let seciliKod = muracietler[0].kod;

    container.innerHTML = `
        <div class="task-header">
            <h2>16. Elektron müraciət və şikayətlərin idarə edilməsi sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Müraciətlərin qeydiyyatı və izlənməsi sistemini hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="text" id="mr-ad" placeholder="Müraciətçinin adı...">
            <select id="mr-nov">
                <option value="Müraciət">Müraciət</option>
                <option value="Şikayət">Şikayət</option>
            </select>
            <select id="mr-kat">
                <option value="Rəqəmsal xidmət">Rəqəmsal xidmət</option>
                <option value="İctimai nəqliyyat">İctimai nəqliyyat</option>
                <option value="Kommunal">Kommunal</option>
            </select>
            <input type="text" id="mr-metn" placeholder="Müraciət / şikayət məzmunu...">
            <button id="mr-elave-btn">Qeydiyyata Al</button>
        </div>
        <div class="controls">
            <input type="text" id="mr-axtar" placeholder="Kod və ya ad üzrə axtar...">
            <select id="mr-filtr-status">
                <option value="Hamısı">Bütün statuslar</option>
                <option value="Qeydə alınıb">Qeydə alınıb</option>
                <option value="Baxılır">Baxılır</option>
                <option value="Həll edilib">Həll edilib</option>
            </select>
        </div>
        <div id="mr-ozet" class="summary-box"></div>
        <div id="mr-detal" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Müraciətçi</th>
                    <th>Növ / Kateqoriya</th>
                    <th>Status</th>
                    <th>İdarəetmə</th>
                </tr>
            </thead>
            <tbody id="mr-tbody"></tbody>
        </table>
    `;

    const adEl = document.getElementById("mr-ad");
    const novEl = document.getElementById("mr-nov");
    const katEl = document.getElementById("mr-kat");
    const metnEl = document.getElementById("mr-metn");
    const elaveBtn = document.getElementById("mr-elave-btn");
    const axtarEl = document.getElementById("mr-axtar");
    const filtrEl = document.getElementById("mr-filtr-status");
    const ozetEl = document.getElementById("mr-ozet");
    const detalEl = document.getElementById("mr-detal");
    const tbody = document.getElementById("mr-tbody");

    function detalYenile() {
        const item = muracietler.find(m => m.kod === seciliKod) || muracietler[0];
        if (!item) return;
        detalEl.innerHTML = `
            <p><strong>Detallı Baxış — ${item.kod}</strong> (${item.tarix}) | Status: <strong>${item.status}</strong></p>
            <p style="margin-top:4px;">Müraciətçi: <strong>${item.muracietci}</strong> (${item.nov} — ${item.kateqoriya})</p>
            <p style="margin-top:4px;">Qeyd / Cavab: ${item.cavab}</p>
        `;
    }

    function goster() {
        const hellSay = muracietler.filter(m => m.status === "Həll edilib").length;
        const aktivSay = muracietler.length - hellSay;
        ozetEl.innerHTML = `Cəmi qeyd: <strong>${muracietler.length}</strong> | Aktiv / Baxılan: <strong>${aktivSay}</strong> | Həll edilib: <strong>${hellSay}</strong>`;

        const siyahı = muracietler
            .map((m, idx) => ({ ...m, idx }))
            .filter(m => {
                const stUygun = aktivStatus === "Hamısı" || m.status === aktivStatus;
                const q = axtaris.trim().toLowerCase();
                const axtarUygun = !q || m.kod.toLowerCase().includes(q) || m.muracietci.toLowerCase().includes(q) || m.kateqoriya.toLowerCase().includes(q);
                return stUygun && axtarUygun;
            });

        tbody.innerHTML = siyahı.map(m => `
            <tr>
                <td><code>${m.kod}</code></td>
                <td><strong>${m.muracietci}</strong></td>
                <td>${m.nov} / ${m.kateqoriya}</td>
                <td>
                    <select class="mr-st-sec" data-i="${m.idx}">
                        <option value="Qeydə alınıb" ${m.status === "Qeydə alınıb" ? "selected" : ""}>Qeydə alınıb</option>
                        <option value="Baxılır" ${m.status === "Baxılır" ? "selected" : ""}>Baxılır</option>
                        <option value="Həll edilib" ${m.status === "Həll edilib" ? "selected" : ""}>Həll edilib</option>
                    </select>
                </td>
                <td><button class="bosalt-btn mr-bax-btn" data-kod="${m.kod}">Detal</button></td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".mr-st-sec").forEach(sel => {
            sel.addEventListener("change", () => {
                const item = muracietler[Number(sel.getAttribute("data-i"))];
                item.status = sel.value;
                item.cavab = sel.value === "Həll edilib"
                    ? "Müraciət icra olunub və bağlanıb."
                    : `Status yeniləndi: ${sel.value}.`;
                goster();
                detalYenile();
            });
        });

        tbody.querySelectorAll(".mr-bax-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                seciliKod = btn.getAttribute("data-kod");
                detalYenile();
            });
        });
    }

    elaveBtn.addEventListener("click", () => {
        const muracietci = adEl.value.trim() || "Anonim Vətəndaş";
        const metn = metnEl.value.trim();
        if (!metn) return;
        const yeniKod = `MR-${101 + muracietler.length}`;
        muracietler.unshift({
            kod: yeniKod,
            muracietci,
            nov: novEl.value,
            kateqoriya: katEl.value,
            status: "Qeydə alınıb",
            cavab: metn,
            tarix: new Date().toISOString().slice(0, 10)
        });
        seciliKod = yeniKod;
        adEl.value = "";
        metnEl.value = "";
        goster();
        detalYenile();
    });

    axtarEl.addEventListener("input", () => {
        axtaris = axtarEl.value;
        goster();
    });

    filtrEl.addEventListener("change", () => {
        aktivStatus = filtrEl.value;
        goster();
    });

    goster();
    detalYenile();
};
