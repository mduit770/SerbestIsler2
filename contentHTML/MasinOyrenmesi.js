window.ContentHTML["17"] = `
        <div class="task-header">
            <h2>17. İnformasiya sistemlərində maşın öyrənməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sadə proqnozlaşdırma modeli hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Keçmiş məlumatlar əsasında sadə proqnoz vermək.</p><p><b>İş prinsipi:</b> Dəyər daxil edib proqnoz alın; yeni data ilə modeli yenidən öyrədin.</p></details>
        <div class="controls">
            <input type="number" id="ml-x-input" placeholder="Dövr / Ay № (məs: 7)" min="1" value="7">
            <button id="ml-proqnoz-btn">Proqnoz Ver</button>
            <input type="number" id="ml-y-input" placeholder="Faktiki dəyər (məs: 350)" min="1">
            <button id="ml-oyret-btn">Yeni Datanı Öyrət (Retrain)</button>
        </div>
        <div id="ml-model-info" class="summary-box"></div>
        <div id="ml-netice" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Dövr (X)</th>
                    <th>Faktiki (Y)</th>
                    <th>Model Təxmini (Ŷ)</th>
                    <th>Mütləq Xəta (|Y - Ŷ|)</th>
                </tr>
            </thead>
            <tbody id="ml-tbody"></tbody>
        </table>
    `;
