window.ContentHTML["19"] = `
        <div class="task-header">
            <h2>19. Rəqəmsal xəritə və naviqasiya informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Marşrut seçimi prototipi hazırlamaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> İki nöqtə arasında uyğun marşrutu seçmək.</p><p><b>İş prinsipi:</b> Başlanğıc və son nöqtəni seçib marşrut variantlarını müqayisə edin.</p></details>
        <div class="controls">
            <select id="nav-baslangic">
                <!--d0-->
            </select>
            <select id="nav-son">
                <!--d1-->
            </select>
            <select id="nav-rejim">
                <option value="vaxt">Ən sürətli (Vaxt)</option>
                <option value="mesafe">Ən qısa (Məsafə)</option>
                <option value="xerc">Ən qənaətcil (Xərc)</option>
            </select>
        </div>
        <div id="nav-tovsiye" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Marşrut Adı</th>
                    <th>Məsafə</th>
                    <th>Təxmini vaxt</th>
                    <th>Tıxac / Sıxlıq</th>
                    <th>Təxmini xərc</th>
                </tr>
            </thead>
            <tbody id="nav-tbody"></tbody>
        </table>
    `;
