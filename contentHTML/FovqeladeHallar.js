window.ContentHTML["12"] = `
        <div class="task-header">
            <h2>12. Fövqəladə halların idarə edilməsi informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Hadisələrin qeydiyyatı və xəbərdarlıq modelini hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Hadisələri qeydiyyata alıb xəbərdarlıq yaymaq.</p><p><b>İş prinsipi:</b> Xəbərdarlıq yaradın və hadisə bitəndə onu həll edilmiş kimi bağlayın.</p></details>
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
