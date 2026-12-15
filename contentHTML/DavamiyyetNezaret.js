window.ContentHTML["4"] = `
        <div class="task-header">
            <h2>4. Təhsil müəssisələrində davamiyyətə nəzarət sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Elektron davamiyyət sistemi yaratmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Tələbə davamiyyətini elektron qeyd etmək.</p><p><b>İş prinsipi:</b> Tələbə əlavə edin və iştirakını işarələyin; faiz avtomatik hesablanır.</p></details>
        <div class="controls">
            <input type="text" id="telebe-axtar" placeholder="Tələbə adına görə axtar...">
            <input type="text" id="yeni-telebe" placeholder="Yeni tələbə adı...">
            <button id="telebe-elave-btn">Əlavə Et</button>
        </div>
        <div id="dav-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Tələbə</th>
                    <th>Qrup</th>
                    <th>Status</th>
                    <th>Dəyişdir</th>
                </tr>
            </thead>
            <tbody id="dav-tbody"></tbody>
        </table>
    `;
