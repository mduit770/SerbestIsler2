window.Movzular["3"] = function (container) {
    const qutular = [
        { kod: "T-101", rayon: "Nəsimi", doluluq: 88, nov: "Plastik/Kağız" },
        { kod: "T-102", rayon: "Yasamal", doluluq: 40, nov: "Ümumi" },
        { kod: "T-103", rayon: "Xətai", doluluq: 95, nov: "Şüşə/Metal" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>3. Şəhər tullantılarının idarə edilməsi informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Tullantıların toplanması və izlənməsi modelini hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="text" id="yeni-rayon" placeholder="Rayon adı (məs: Səbail)">
            <button id="qutu-elave-btn">Yeni Qutu Əlavə Et</button>
            <button id="doluluq-artir-btn">Doluluğu Simulyasiya Et (+15%)</button>
        </div>
        <div id="tullanti-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Rayon</th>
                    <th>Növ</th>
                    <th>Doluluq</th>
                    <th>Prioritet</th>
                    <th>Əməliyyat</th>
                </tr>
            </thead>
            <tbody id="tullanti-tbody"></tbody>
        </table>
    `;

    const rayonInput = document.getElementById("yeni-rayon");
    const elaveBtn = document.getElementById("qutu-elave-btn");
    const simBtn = document.getElementById("doluluq-artir-btn");
    const ozetEl = document.getElementById("tullanti-ozet");
    const tbody = document.getElementById("tullanti-tbody");

    function goster() {
        const teciliSay = qutular.filter(q => q.doluluq >= 80).length;
        ozetEl.innerHTML = `Ümumi qutu sayı: <strong>${qutular.length}</strong> | Təcili toplanmalı: <strong>${teciliSay}</strong>`;

        tbody.innerHTML = qutular.map((q, i) => {
            const prioritet = q.doluluq >= 80 ? "Təcili (Avto göndər)" : q.doluluq >= 50 ? "Gözləmədə" : "Normal";
            return `
                <tr>
                    <td><strong>${q.kod}</strong></td>
                    <td>${q.rayon}</td>
                    <td>${q.nov}</td>
                    <td>${q.doluluq}%</td>
                    <td>${prioritet}</td>
                    <td><button class="bosalt-btn" data-i="${i}">Boşalt</button></td>
                </tr>
            `;
        }).join("");

        tbody.querySelectorAll(".bosalt-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                qutular[Number(btn.getAttribute("data-i"))].doluluq = 0;
                goster();
            });
        });
    }

    elaveBtn.addEventListener("click", () => {
        const rayon = rayonInput.value.trim();
        if (!rayon) return;
        qutular.push({
            kod: `T-${104 + qutular.length}`,
            rayon,
            doluluq: Math.floor(Math.random() * 60) + 20,
            nov: "Ümumi"
        });
        rayonInput.value = "";
        goster();
    });

    simBtn.addEventListener("click", () => {
        qutular.forEach(q => {
            q.doluluq = Math.min(100, q.doluluq + 15);
        });
        goster();
    });

    goster();
};
