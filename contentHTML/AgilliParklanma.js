window.ContentHTML["6"] = `
        <div class="task-header">
            <h2>6. Ağıllı parklanma informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Avtomobil dayanacağı üçün rezervasiya prototipi hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Boş park yerini tapmaq və rezerv etmək.</p><p><b>İş prinsipi:</b> Yeri seçib rezerv edin və ya boşaldın; boş yerlərin sayı yenilənir.</p></details>
        <div class="controls">
            <input type="text" id="avto-nomre" placeholder="Avtomobil nömrəsi (məs: 77-BZ-777)">
        </div>
        <div id="park-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Yer</th>
                    <th>Zona</th>
                    <th>Tarif</th>
                    <th>Status</th>
                    <th>Avtomobil</th>
                    <th>Rezervasiya</th>
                </tr>
            </thead>
            <tbody id="park-tbody"></tbody>
        </table>
    `;
