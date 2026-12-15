window.ContentHTML["13"] = `
        <div class="task-header">
            <h2>13. İnformasiya sistemlərində API texnologiyaları</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sadə API vasitəsilə məlumat mübadiləsi yaratmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> İki sistemin API vasitəsilə məlumat mübadiləsini göstərmək.</p><p><b>İş prinsipi:</b> GET və POST sorğusu göndərin, qayıdan cavabı izləyin (simulyasiya).</p></details>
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
