window.ContentHTML["9"] = `
        <div class="task-header">
            <h2>9. İnformasiya sistemlərində qərarların dəstəklənməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Qərar qəbuletmə üçün analitik model hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Alternativləri meyarlara görə müqayisə edib qərarı əsaslandırmaq.</p><p><b>İş prinsipi:</b> Meyarların çəkisini dəyişin və reytinqin necə dəyişdiyinə baxın.</p></details>
        <div class="controls">
            <label style="display:flex; align-items:center; gap:6px; font-size:0.9rem;">
                Xərc çəkisi:
                <input type="range" id="xerc-ceki" min="10" max="70" value="40">
                <span id="xerc-deyer">40%</span>
            </label>
        </div>
        <div id="qerar-tovsiye" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Alternativ</th>
                    <th>Xərc (1-10)</th>
                    <th>Sürət (1-10)</th>
                    <th>Təhlükəsizlik (1-10)</th>
                    <th>Yekun Bal</th>
                </tr>
            </thead>
            <tbody id="qerar-tbody"></tbody>
        </table>
    `;
