window.ContentHTML["16"] = `
        <div class="task-header">
            <h2>16. Elektron müraciət və şikayətlərin idarə edilməsi sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Müraciətlərin qeydiyyatı və izlənməsi sistemini hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Vətəndaş müraciətlərini qeydiyyatdan icraya qədər izləmək.</p><p><b>İş prinsipi:</b> Müraciət əlavə edin, statusunu dəyişin, detalına baxın.</p></details>
        <div class="controls">
            <input type="text" id="mr-ad" placeholder="Müraciətçinin adı...">
            <select id="mr-nov">
                <option value="Müraciət">Müraciət</option>
                <option value="Şikayət">Şikayət</option>
            </select>
            <select id="mr-kat">
                <option value="Rəqəmsal xidmət">Rəqəmsal xidmət</option>
                <option value="İctimai nəqliyyat">İctimai nəqliyyat</option>
                <option value="Kommunal">Kommunal</option>
            </select>
            <input type="text" id="mr-metn" placeholder="Müraciət / şikayət məzmunu...">
            <button id="mr-elave-btn">Qeydiyyata Al</button>
        </div>
        <div class="controls">
            <input type="text" id="mr-axtar" placeholder="Kod və ya ad üzrə axtar...">
            <select id="mr-filtr-status">
                <option value="Hamısı">Bütün statuslar</option>
                <option value="Qeydə alınıb">Qeydə alınıb</option>
                <option value="Baxılır">Baxılır</option>
                <option value="Həll edilib">Həll edilib</option>
            </select>
        </div>
        <div id="mr-ozet" class="summary-box"></div>
        <div id="mr-detal" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Müraciətçi</th>
                    <th>Növ / Kateqoriya</th>
                    <th>Status</th>
                    <th>İdarəetmə</th>
                </tr>
            </thead>
            <tbody id="mr-tbody"></tbody>
        </table>
    `;
