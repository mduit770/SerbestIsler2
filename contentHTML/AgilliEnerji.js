window.ContentHTML["14"] = `
        <div class="task-header">
            <h2>14. Ağıllı enerji idarəetmə informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Enerji sərfiyyatının monitorinq modelini qurmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Enerji sərfiyyatını izləyib israfı aşkar etmək.</p><p><b>İş prinsipi:</b> Sayğac oxunuşlarını yeniləyin və yüksək sərfiyyatlı obyektləri müqayisə edin.</p></details>
        <div class="controls">
            <button id="enerji-yenile-btn">Sayğac Oxunuşlarını Yenilə</button>
        </div>
        <div id="enerji-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Sektor</th>
                    <th>Cari Sərfiyyat</th>
                    <th>Limit</th>
                    <th>Vəziyyət</th>
                </tr>
            </thead>
            <tbody id="enerji-tbody"></tbody>
        </table>
    `;
