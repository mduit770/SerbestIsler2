window.Movzular["13"] = function (container) {
    const bazalar = {
        "/api/users": [
            { id: 1, ad: "Aysel", rol: "Admin" },
            { id: 2, ad: "Murad", rol: "Operator" }
        ],
        "/api/metrics": {
            cpu_load: "34%",
            memory_usage: "61%",
            uptime: "14d 08h"
        }
    };

    container.innerHTML = `
        <div class="task-header">
            <h2>13. İnformasiya sistemlərində API texnologiyaları</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sadə API vasitəsilə məlumat mübadiləsi yaratmaq</p>
        </div>
        <div class="controls">
            <select id="api-endpoint">
                <option value="/api/users">GET /api/users</option>
                <option value="/api/metrics">GET /api/metrics</option>
            </select>
            <button id="api-gonder-btn">Sorğu Göndər (Send)</button>
        </div>
        <div class="controls">
            <input type="text" id="api-yeni-ad" placeholder="POST /api/users üçün yeni ad...">
            <button id="api-post-btn">POST Sorğusu Göndər</button>
        </div>
        <div id="api-status" class="summary-box">Status: <strong>200 OK</strong> — Sorğu gözlənilir</div>
        <pre id="api-cavab" style="background:#0f172a; color:#e2e8f0; padding:16px; border-radius:8px; overflow-x:auto; font-size:0.88rem;"></pre>
    `;

    const endEl = document.getElementById("api-endpoint");
    const getBtn = document.getElementById("api-gonder-btn");
    const adInput = document.getElementById("api-yeni-ad");
    const postBtn = document.getElementById("api-post-btn");
    const statusEl = document.getElementById("api-status");
    const cavabEl = document.getElementById("api-cavab");

    function getSorğu() {
        const path = endEl.value;
        statusEl.innerHTML = `Method: <strong>GET</strong> | Endpoint: <code>${path}</code> | Status: <strong>200 OK</strong>`;
        cavabEl.textContent = JSON.stringify(bazalar[path], null, 2);
    }

    getBtn.addEventListener("click", getSorğu);

    postBtn.addEventListener("click", () => {
        const ad = adInput.value.trim();
        if (!ad) return;
        const yeniUser = { id: bazalar["/api/users"].length + 1, ad, rol: "İstifadəçi" };
        bazalar["/api/users"].push(yeniUser);
        adInput.value = "";
        statusEl.innerHTML = `Method: <strong>POST</strong> | Endpoint: <code>/api/users</code> | Status: <strong>201 Created</strong>`;
        cavabEl.textContent = JSON.stringify({ created: yeniUser, all_users: bazalar["/api/users"] }, null, 2);
    });

    getSorğu();
};
