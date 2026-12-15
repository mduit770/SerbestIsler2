window.ContentHTML["20"] = `
        <div class="task-header">
            <h2>20. İnformasiya sistemlərində məlumatların sinxronlaşdırılması</h2>
            <p><strong>Praktiki tapşırıq:</strong> İki cihaz və ya sistem arasında məlumat sinxronlaşdırılmasını nümayiş etdirmək</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> İki cihazdakı məlumatı eyni vəziyyətə gətirmək.</p><p><b>İş prinsipi:</b> Hər cihazda dəyəri dəyişin, sonra sinxronlaşdırın və hansının qaldığına baxın.</p></details>
        <div class="controls">
            <button id="sync-a-deyis-btn">Cihaz A-da Dəyəri Dəyiş</button>
            <button id="sync-b-deyis-btn">Cihaz B-də Dəyəri Dəyiş</button>
            <button id="sync-et-btn">İki İstiqamətli Sinxronlaşdır (Sync)</button>
        </div>
        <div id="sync-status" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Obyekt</th>
                    <th>Cihaz A (v / dəyər)</th>
                    <th>Cihaz B (v / dəyər)</th>
                    <th>Uyğunluq</th>
                </tr>
            </thead>
            <tbody id="sync-tbody"></tbody>
        </table>
    `;
