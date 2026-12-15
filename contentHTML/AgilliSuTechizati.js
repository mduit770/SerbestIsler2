window.ContentHTML["21"] = `
        <div class="task-header">
            <h2>21. Ağıllı su təchizatı informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Su sərfiyyatının monitorinq modelini qurmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Su sərfini və təzyiqi izləyib sızmanı erkən görmək.</p><p><b>İş prinsipi:</b> Sensorları oxuyun; anormal göstəriciləri müqayisə edin.</p></details>
        <div class="controls">
            <button id="su-yenile-btn">Sayğac və Təzyiq Sensorlarını Oxu</button>
        </div>
        <div id="su-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Şəbəkə Xətti</th>
                    <th>Sərfiyyat</th>
                    <th>Limit</th>
                    <th>Təzyiq</th>
                    <th>Diaqnostika</th>
                </tr>
            </thead>
            <tbody id="su-tbody"></tbody>
        </table>
    `;
