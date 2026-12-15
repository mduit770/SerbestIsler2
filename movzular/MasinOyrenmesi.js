window.Movzular["17"] = function (container) {
    const telimDatalari = [
        { x: 1, y: 120 },
        { x: 2, y: 155 },
        { x: 3, y: 190 },
        { x: 4, y: 235 },
        { x: 5, y: 270 },
        { x: 6, y: 310 }
    ];

    function modelOyret(data) {
        const n = data.length;
        const sumX = data.reduce((s, d) => s + d.x, 0);
        const sumY = data.reduce((s, d) => s + d.y, 0);
        const sumXY = data.reduce((s, d) => s + d.x * d.y, 0);
        const sumX2 = data.reduce((s, d) => s + d.x * d.x, 0);

        const w = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const b = (sumY - w * sumX) / n;

        const mae = (data.reduce((s, d) => s + Math.abs(d.y - (w * d.x + b)), 0) / n).toFixed(2);
        return { w, b, mae };
    }

    container.innerHTML = `
        <div class="task-header">
            <h2>17. İnformasiya sistemlərində maşın öyrənməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sadə proqnozlaşdırma modeli hazırlamaq</p>
        </div>
        <div class="controls">
            <input type="number" id="ml-x-input" placeholder="Dövr / Ay № (məs: 7)" min="1" value="7">
            <button id="ml-proqnoz-btn">Proqnoz Ver</button>
            <input type="number" id="ml-y-input" placeholder="Faktiki dəyər (məs: 350)" min="1">
            <button id="ml-oyret-btn">Yeni Datanı Öyrət (Retrain)</button>
        </div>
        <div id="ml-model-info" class="summary-box"></div>
        <div id="ml-netice" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Dövr (X)</th>
                    <th>Faktiki (Y)</th>
                    <th>Model Təxmini (Ŷ)</th>
                    <th>Mütləq Xəta (|Y - Ŷ|)</th>
                </tr>
            </thead>
            <tbody id="ml-tbody"></tbody>
        </table>
    `;

    const xInput = document.getElementById("ml-x-input");
    const yInput = document.getElementById("ml-y-input");
    const proqnozBtn = document.getElementById("ml-proqnoz-btn");
    const oyretBtn = document.getElementById("ml-oyret-btn");
    const infoEl = document.getElementById("ml-model-info");
    const neticeEl = document.getElementById("ml-netice");
    const tbody = document.getElementById("ml-tbody");

    function goster() {
        const { w, b, mae } = modelOyret(telimDatalari);
        infoEl.innerHTML = `Model: <strong>Xətti Reqressiya (Ŷ = ${w.toFixed(2)}·X + ${b.toFixed(2)})</strong> | Təlim nümunəsi: <strong>${telimDatalari.length}</strong> | Orta mütləq xəta (MAE): <strong>${mae}</strong>`;

        const hedefX = Number(xInput.value) || (telimDatalari.length + 1);
        const texminY = (w * hedefX + b).toFixed(1);
        neticeEl.innerHTML = `Proqnoz nəticəsi: <strong>X = ${hedefX}</strong> üçün gözlənilən dəyər <strong>Ŷ ≈ ${texminY}</strong>`;

        tbody.innerHTML = telimDatalari.map(d => {
            const yhat = w * d.x + b;
            const xeta = Math.abs(d.y - yhat).toFixed(1);
            return `
                <tr>
                    <td>#${d.x}</td>
                    <td><strong>${d.y}</strong></td>
                    <td>${yhat.toFixed(1)}</td>
                    <td>${xeta}</td>
                </tr>
            `;
        }).join("");
    }

    proqnozBtn.addEventListener("click", goster);

    oyretBtn.addEventListener("click", () => {
        const yeniY = Number(yInput.value);
        if (!yeniY || yeniY <= 0) return;
        const yeniX = telimDatalari.length + 1;
        telimDatalari.push({ x: yeniX, y: yeniY });
        xInput.value = String(yeniX + 1);
        yInput.value = "";
        goster();
    });

    goster();
};
