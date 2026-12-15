window.ContentHTML["23"] = `
        <div class="task-header">
            <h2>23. Elektron tədbir və konfrans idarəetmə sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Tədbir qeydiyyatı və iştirakçıların idarəetmə sistemini yaratmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Tədbir iştirakçılarını qeydiyyata alıb gəlişini izləmək.</p><p><b>İş prinsipi:</b> İştirakçı əlavə edin və gələndə check-in edin.</p></details>
        <div class="controls">
            <input type="text" id="ted-ad" placeholder="İştirakçının ad soyadı...">
            <input type="text" id="ted-teskilat" placeholder="Qurum / Universitet...">
            <select id="ted-rol">
                <option value="İştirakçı">İştirakçı</option>
                <option value="Spiker">Spiker</option>
                <option value="Moderator">Moderator</option>
            </select>
            <button id="ted-qeyd-btn">Qeydiyyatdan Keçir</button>
        </div>
        <div id="ted-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>İştirakçı</th>
                    <th>Qurum</th>
                    <th>Rol</th>
                    <th>Check-in</th>
                </tr>
            </thead>
            <tbody id="ted-tbody"></tbody>
        </table>
    `;
