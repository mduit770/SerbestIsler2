window.ContentHTML["22"] = `
        <div class="task-header">
            <h2>22. İnformasiya sistemlərində risklərin idarə edilməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Risklərin qiymətləndirilməsi cədvəli hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Riskləri ehtimal və təsirə görə qiymətləndirmək.</p><p><b>İş prinsipi:</b> Risk əlavə edin; bal = ehtimal × təsir prinsipi prioriteti müəyyən edir.</p></details>
        <div class="controls">
            <input type="text" id="rsk-ad" placeholder="Yeni riskin təsviri...">
            <select id="rsk-ehtimal">
                <option value="1">Ehtimal: 1 (Çox az)</option>
                <option value="2">Ehtimal: 2 (Az)</option>
                <option value="3" selected>Ehtimal: 3 (Orta)</option>
                <option value="4">Ehtimal: 4 (Yüksək)</option>
                <option value="5">Ehtimal: 5 (Çox yüksək)</option>
            </select>
            <select id="rsk-tesir">
                <option value="1">Təsir: 1 (Çox az)</option>
                <option value="2">Təsir: 2 (Az)</option>
                <option value="3">Təsir: 3 (Orta)</option>
                <option value="4" selected>Təsir: 4 (Yüksək)</option>
                <option value="5">Təsir: 5 (Kritik)</option>
            </select>
            <button id="rsk-elave-btn">Risk Əlavə Et</button>
        </div>
        <div id="rsk-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Kod</th>
                    <th>Risk</th>
                    <th>E (1-5)</th>
                    <th>T (1-5)</th>
                    <th>Risk Skoru</th>
                    <th>Səviyyə</th>
                    <th>Azaltma Tədbiri</th>
                </tr>
            </thead>
            <tbody id="rsk-tbody"></tbody>
        </table>
    `;
