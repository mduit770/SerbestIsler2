window.ContentHTML["24"] = `
        <div class="task-header">
            <h2>24. İnformasiya sistemlərində avtomatlaşdırılmış hesabatların hazırlanması</h2>
            <p><strong>Praktiki tapşırıq:</strong> Avtomatik hesabat yaradan prototip hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Hesabatı əl əməyi olmadan hazırlamaq.</p><p><b>İş prinsipi:</b> Parametri seçib hesabatı generasiya edin və mətni kopyalayın.</p></details>
        <div class="controls">
            <select id="hes-tip">
                <option value="xulasə">Ümumi Xülasə Hesabatı</option>
                <option value="ugur">Uğur Nisbəti Hesabatı</option>
                <option value="xerc">Xərc və Səmərəlilik Hesabatı</option>
            </select>
            <button id="hes-yarat-btn">Hesabatı Generasiya Et</button>
            <button id="hes-kopya-btn">Mətn Hesabatını Kopyala</button>
        </div>
        <div id="hes-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Departament</th>
                    <th>Əməliyyat</th>
                    <th>Uğurlu</th>
                    <th>Uğur %</th>
                    <th>Xərc (AZN)</th>
                </tr>
            </thead>
            <tbody id="hes-tbody"></tbody>
        </table>
        <pre id="hes-metn" style="margin-top:16px; background:#0f172a; color:#e2e8f0; padding:16px; border-radius:8px; overflow-x:auto; font-size:0.86rem;"></pre>
    `;
