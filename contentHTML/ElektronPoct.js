window.ContentHTML["11"] = `
        <div class="task-header">
            <h2>11. Elektron poçt idarəetmə informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Mesajların təsnifatı və axtarışı modelini yaratmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Gələn mesajları təsnif edib axtarmaq.</p><p><b>İş prinsipi:</b> Mesaj əlavə edin, kateqoriyaya görə süzün və oxunmuş kimi qeyd edin.</p></details>
        <div class="controls">
            <select id="poct-qovluq">
                <option value="Hamısı">Bütün mesajlar</option>
                <option value="İş">İş</option>
                <option value="Təhsil">Təhsil</option>
                <option value="Spam">Spam</option>
            </select>
            <input type="text" id="yeni-mesaj-movzu" placeholder="Yeni mesaj mövzusu (avtomatik təsnif olunur)...">
            <button id="mesaj-elave-btn">Mesaj Əlavə Et</button>
        </div>
        <div id="poct-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Göndərən</th>
                    <th>Mövzu</th>
                    <th>Qovluq</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody id="poct-tbody"></tbody>
        </table>
    `;
