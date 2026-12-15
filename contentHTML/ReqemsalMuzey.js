window.ContentHTML["10"] = `
        <div class="task-header">
            <h2>10. Rəqəmsal muzey informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Virtual muzey kataloqu hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Muzey eksponatlarını virtual kataloqda təqdim etmək.</p><p><b>İş prinsipi:</b> Eksponatı axtarın və ətraflı məlumatını açın.</p></details>
        <div class="controls">
            <select id="zal-filtr">
                <option value="Hamısı">Bütün zallar</option>
                <option value="Elm və Tarix">Elm və Tarix</option>
                <option value="İncəsənət">İncəsənət</option>
                <option value="Texnologiya">Texnologiya</option>
            </select>
            <input type="text" id="muzey-axtar" placeholder="Eksponat adı ilə axtar...">
        </div>
        <div id="eksponat-detal" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Eksponat</th>
                    <th>Zal</th>
                    <th>Dövr</th>
                    <th>Baxış</th>
                </tr>
            </thead>
            <tbody id="muzey-tbody"></tbody>
        </table>
    `;
