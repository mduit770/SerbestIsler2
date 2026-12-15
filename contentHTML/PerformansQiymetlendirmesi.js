window.ContentHTML["18"] = `
        <div class="task-header">
            <h2>18. İnformasiya sistemlərinin performansının qiymətləndirilməsi</h2>
            <p><strong>Praktiki tapşırıq:</strong> Sistemin sürət və səmərəlilik göstəricilərini təhlil etmək</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Sistemin sürət və səmərəlilik göstəricilərini ölçmək.</p><p><b>İş prinsipi:</b> Yük testini təkrarlayın və nəticələri diaqramda müqayisə edin.</p></details>
        <div class="controls">
            <button id="perf-test-btn">Yeni Yük Testi apar (Simulyasiya)</button>
            <select id="perf-siralama">
                <option value="bal">Səmərəlilik balına görə</option>
                <option value="suret">Ən sürətli (az ms)</option>
                <option value="xeta">Ən az xəta (%)</option>
            </select>
        </div>
        <div id="perf-ozet" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Modul</th>
                    <th>Cavab vaxtı</th>
                    <th>Xəta payı</th>
                    <th>Throughput</th>
                    <th>Səmərəlilik Balı</th>
                    <th>Qiymət</th>
                </tr>
            </thead>
            <tbody id="perf-tbody"></tbody>
        </table>
    `;
