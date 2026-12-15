window.Movzular["4"] = function (container) {
    const telebeler = [
        { ad: "Aysel Məmmədova", qrup: "IT-203", status: "İştirak" },
        { ad: "Murad Əliyev", qrup: "IT-203", status: "Qayıb" },
        { ad: "Nigar Həsənova", qrup: "IT-203", status: "Gecikmə" },
        { ad: "Elvin Quliyev", qrup: "IT-203", status: "İştirak" }
    ];
    let axtaris = "";

    container.innerHTML = `
        <div class="task-header">
            <h2>4. Təhsil müəssisələrində davamiyyətə nəzarət sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Elektron davamiyyət sistemi yaratmaq</p>
        </div>
        <div class="controls">
            <input type="text" id="telebe-axtar" placeholder="Tələbə adına görə axtar...">
            <input type="text" id="yeni-telebe" placeholder="Yeni tələbə adı...">
            <button id="telebe-elave-btn">Əlavə Et</button>
        </div>
        <div id="dav-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Tələbə</th>
                    <th>Qrup</th>
                    <th>Status</th>
                    <th>Dəyişdir</th>
                </tr>
            </thead>
            <tbody id="dav-tbody"></tbody>
        </table>
    `;

    const axtarInput = document.getElementById("telebe-axtar");
    const yeniInput = document.getElementById("yeni-telebe");
    const elaveBtn = document.getElementById("telebe-elave-btn");
    const ozetEl = document.getElementById("dav-ozet");
    const tbody = document.getElementById("dav-tbody");

    function goster() {
        const istirakSay = telebeler.filter(t => t.status === "İştirak").length;
        const faiz = telebeler.length ? Math.round((istirakSay / telebeler.length) * 100) : 0;
        ozetEl.innerHTML = `Ümumi: <strong>${telebeler.length}</strong> | İştirak: <strong>${istirakSay}</strong> | Davamiyyət: <strong>${faiz}%</strong>`;

        const siyahı = telebeler
            .map((t, idx) => ({ ...t, idx }))
            .filter(t => t.ad.toLowerCase().includes(axtaris.toLowerCase()));

        tbody.innerHTML = siyahı.map(t => `
            <tr>
                <td><strong>${t.ad}</strong></td>
                <td>${t.qrup}</td>
                <td>${t.status}</td>
                <td>
                    <select class="status-sec" data-i="${t.idx}">
                        <option value="İştirak" ${t.status === "İştirak" ? "selected" : ""}>İştirak</option>
                        <option value="Gecikmə" ${t.status === "Gecikmə" ? "selected" : ""}>Gecikmə</option>
                        <option value="Qayıb" ${t.status === "Qayıb" ? "selected" : ""}>Qayıb</option>
                    </select>
                </td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".status-sec").forEach(sel => {
            sel.addEventListener("change", () => {
                telebeler[Number(sel.getAttribute("data-i"))].status = sel.value;
                goster();
            });
        });
    }

    axtarInput.addEventListener("input", () => {
        axtaris = axtarInput.value;
        goster();
    });

    elaveBtn.addEventListener("click", () => {
        const ad = yeniInput.value.trim();
        if (!ad) return;
        telebeler.push({ ad, qrup: "IT-203", status: "İştirak" });
        yeniInput.value = "";
        goster();
    });

    goster();
};
