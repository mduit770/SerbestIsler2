window.ContentHTML["7"] = `
        <div class="task-header">
            <h2>7. İnformasiya sistemlərində məlumatların avtomatik axtarışı</h2>
            <p><strong>Praktiki tapşırıq:</strong> Axtarış və filtrasiya sistemi yaratmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Böyük siyahıda lazımi qeydi tez tapmaq.</p><p><b>İş prinsipi:</b> Açar söz yazın və filtr seçin; nəticə dərhal süzülür.</p></details>
        <div class="controls">
            <input type="text" id="axtar-sorğu" placeholder="Açar söz daxil edin (məs: API, 2026)...">
            <select id="kat-filtr">
                <option value="Hamısı">Bütün kateqoriyalar</option>
                <option value="Təhlükəsizlik">Təhlükəsizlik</option>
                <option value="İnfrastruktur">İnfrastruktur</option>
                <option value="Analitika">Analitika</option>
                <option value="Proqramlaşdırma">Proqramlaşdırma</option>
            </select>
        </div>
        <div id="axtar-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Sənəd / Resurs</th>
                    <th>Kateqoriya</th>
                    <th>İl</th>
                </tr>
            </thead>
            <tbody id="axtar-tbody"></tbody>
        </table>
    `;
