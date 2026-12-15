window.ContentHTML["3"] = `
        <div class="task-header">
            <h2>3. Şəhər tullantılarının idarə edilməsi informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Tullantıların toplanması və izlənməsi modelini hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Tullantı qutularının doluluğunu izləyib daşınmanı vaxtında planlaşdırmaq.</p><p><b>İş prinsipi:</b> Doluluğu artırın; dolan qutunu boşaldın. Diaqramda prioritet qutular görünür.</p></details>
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
