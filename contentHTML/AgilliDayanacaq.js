window.ContentHTML["1"] = `
        <div class="task-header">
            <h2>1. Ağıllı dayanacaq informasiya sistemi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Dayanacaq və nəqliyyat məlumatlarının izlənməsi modelini hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Sərnişinə avtobusun nə vaxt gələcəyini və nə qədər dolu olduğunu göstərmək.</p><p><b>İş prinsipi:</b> Dayanacağı seçin; simulyasiya vaxtı irəli çəkir, gələn reys yenidən planlaşdırılır.</p></details>
        <div class="controls">
            <select id="dayanacaq-filtr">
                <option value="Hamısı">Bütün dayanacaqlar</option>
                <!--d0-->
            </select>
            <button id="simulyasiya-btn">1 Dəqiqə İrəli Çək (Simulyasiya)</button>
        </div>
        <div id="dayanacaq-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Marşrut</th>
                    <th>İstiqamət</th>
                    <th>Dayanacaq</th>
                    <th>Gəlmə vaxtı</th>
                    <th>Sıxlıq</th>
                </tr>
            </thead>
            <tbody id="reys-cedveli"></tbody>
        </table>
    `;
