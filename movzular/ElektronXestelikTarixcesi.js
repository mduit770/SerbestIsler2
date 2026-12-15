window.Movzular["8"] = function (container) {
    const pasiyentler = [
        {
            ad: "Rəşad Kərimov",
            yas: 34,
            qanQrupu: "A(II)+",
            qeydler: [
                { tarix: "2026-10-12", hekim: "Dr. Əliyeva", diaqnoz: "Mövsümi kəskin respirator inf.", teyinat: "Maye qəbulu, istirahət" }
            ]
        },
        {
            ad: "Leyla İsmayılova",
            yas: 27,
            qanQrupu: "O(I)+",
            qeydler: [
                { tarix: "2026-11-03", hekim: "Dr. Hüseynov", diaqnoz: "Vitamin D defisiti", teyinat: "Analiz nəzarəti və əlavə" }
            ]
        }
    ];
    let aktivIdx = 0;

    container.innerHTML = `
        <div class="task-header">
            <h2>8. Elektron xəstəlik tarixçəsinin idarə edilməsi sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Elektron tibbi qeydiyyat prototipi hazırlamaq</p>
        </div>
        <div class="controls">
            <select id="pasiyent-sec">
                ${pasiyentler.map((p, i) => `<option value="${i}">${p.ad} (${p.yas} yaş, ${p.qanQrupu})</option>`).join("")}
            </select>
        </div>
        <div id="pasiyent-melumat" class="summary-box"></div>
        <div class="controls">
            <input type="text" id="diaqnoz-input" placeholder="Yeni diaqnoz...">
            <input type="text" id="teyinat-input" placeholder="Təyinat / müalicə...">
            <button id="qeyd-elave-btn">Qeyd Əlavə Et</button>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Tarix</th>
                    <th>Həkim</th>
                    <th>Diaqnoz</th>
                    <th>Təyinat</th>
                </tr>
            </thead>
            <tbody id="tarixce-tbody"></tbody>
        </table>
    `;

    const secEl = document.getElementById("pasiyent-sec");
    const melEl = document.getElementById("pasiyent-melumat");
    const diaqnozEl = document.getElementById("diaqnoz-input");
    const teyinatEl = document.getElementById("teyinat-input");
    const btn = document.getElementById("qeyd-elave-btn");
    const tbody = document.getElementById("tarixce-tbody");

    function goster() {
        const p = pasiyentler[aktivIdx];
        melEl.innerHTML = `Pasiyent: <strong>${p.ad}</strong> | Yaş: <strong>${p.yas}</strong> | Qan qrupu: <strong>${p.qanQrupu}</strong> | Qeyd sayı: <strong>${p.qeydler.length}</strong>`;
        tbody.innerHTML = p.qeydler.map(q => `
            <tr>
                <td>${q.tarix}</td>
                <td>${q.hekim}</td>
                <td><strong>${q.diaqnoz}</strong></td>
                <td>${q.teyinat}</td>
            </tr>
        `).join("");
    }

    secEl.addEventListener("change", () => {
        aktivIdx = Number(secEl.value);
        goster();
    });

    btn.addEventListener("click", () => {
        const diaqnoz = diaqnozEl.value.trim();
        const teyinat = teyinatEl.value.trim() || "Həkim nəzarəti";
        if (!diaqnoz) return;
        pasiyentler[aktivIdx].qeydler.unshift({
            tarix: new Date().toISOString().slice(0, 10),
            hekim: "Dr. Məmmədov",
            diaqnoz,
            teyinat
        });
        diaqnozEl.value = "";
        teyinatEl.value = "";
        goster();
    });

    goster();
};
