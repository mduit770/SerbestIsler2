window.ContentHTML["2"] = `
        <div class="task-header">
            <h2>2. İnformasiya sistemlərində Big Data texnologiyaları</h2>
            <p><strong>Praktiki tapşırıq:</strong> Böyük həcmli məlumatların təhlilini aparmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Böyük həcmli məlumat axınını toplayıb ümumiləşdirmək.</p><p><b>İş prinsipi:</b> Yeni axın əlavə edin və göstəricilərin necə dəyişdiyini izləyin.</p></details>
        <div class="controls">
            <input type="text" id="menbe-input" placeholder="Mənbə adı (məs: GPS Axını)">
            <input type="number" id="hecm-input" placeholder="Həcm (GB)" min="1" style="max-width:140px; padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px;">
            <button id="elave-bigdata-btn">Axın Əlavə Et</button>
        </div>
        <div id="bigdata-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Mənbə</th>
                    <th>Həcm (GB)</th>
                    <th>Pay (%)</th>
                    <th>Kateqoriya</th>
                </tr>
            </thead>
            <tbody id="bigdata-cedvel"></tbody>
        </table>
    `;
