window.ContentHTML["8"] = `
        <div class="task-header">
            <h2>8. Elektron xəstəlik tarixçəsinin idarə edilməsi sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Elektron tibbi qeydiyyat prototipi hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Pasiyentin müayinə tarixçəsini bir yerdə saxlamaq.</p><p><b>İş prinsipi:</b> Pasiyenti seçin və yeni qeyd əlavə edin. Nümunə məlumatlar uydurmadır.</p></details>
        <div class="controls">
            <select id="pasiyent-sec">
                <!--d0-->
            </select>
        </div>
        <div id="pasiyent-melumat" class="summary-box"></div>
        <div class="controls">
            <input type="text" id="diaqnoz-input" placeholder="Yeni diaqnoz...">
            <input type="text" id="teyinat-input" placeholder="Təyinat / müalicə...">
            <button id="qeyd-elave-btn">Qeyd Əlavə Et</button>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Tarix</th>
                    <th>Həkim</th>
                    <th>Diaqnoz</th>
                    <th>Təyinat</th>
                </tr>
            </thead>
            <tbody id="tarixce-tbody"></tbody>
        </table>
    `;
