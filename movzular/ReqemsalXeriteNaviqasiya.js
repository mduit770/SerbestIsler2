window.Movzular["19"] = function (container) {
    const noqteler = ["Mərkəz Plaza", "Universitet Kampusu", "Texnopark", "Liman Terminalı", "Şimal Parkı"];
    const marşrutlar = [
        {
            baslangic: "Mərkəz Plaza",
            son: "Texnopark",
            variantlar: [
                { ad: "Əsas Prospekt", mesafeKm: 8.4, deqiqe: 16, sixliq: "Orta", odenisAZN: 0.6 },
                { ad: "Sahil Magistralı (Sürətli)", mesafeKm: 10.2, deqiqe: 12, sixliq: "Az", odenisAZN: 1.1 },
                { ad: "Qısa Məhəllədaxili Yol", mesafeKm: 7.1, deqiqe: 21, sixliq: "Yüksək", odenisAZN: 0.4 }
            ]
        },
        {
            baslangic: "Universitet Kampusu",
            son: "Liman Terminalı",
            variantlar: [
                { ad: "Mərkəzi Tunel Marşrutu", mesafeKm: 11.5, deqiqe: 18, sixliq: "Az", odenisAZN: 0.9 },
                { ad: "Şəhər Dairəvi Yolu", mesafeKm: 14.0, deqiqe: 24, sixliq: "Orta", odenisAZN: 0.7 }
            ]
        }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>19. Rəqəmsal xəritə və naviqasiya informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Marşrut seçimi prototipi hazırlamaq</p>
        </div>
        <div class="controls">
            <select id="nav-baslangic">
                ${noqteler.map(n => `<option value="${n}">${n}</option>`).join("")}
            </select>
            <select id="nav-son">
                ${noqteler.map((n, i) => `<option value="${n}" ${i === 2 ? "selected" : ""}>${n}</option>`).join("")}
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

    const basEl = document.getElementById("nav-baslangic");
    const sonEl = document.getElementById("nav-son");
    const rejimEl = document.getElementById("nav-rejim");
    const tovsiyeEl = document.getElementById("nav-tovsiye");
    const tbody = document.getElementById("nav-tbody");

    function hesabla() {
        const a = basEl.value;
        const b = sonEl.value;
        if (a === b) {
            tovsiyeEl.innerHTML = `Başlanğıc və təyinat nöqtəsi eynidir (<strong>${a}</strong>). Marşrut tələb olunmur.`;
            tbody.innerHTML = `<tr><td colspan="5">Fərqli başlanğıc və son nöqtə seçin.</td></tr>`;
            return;
        }

        const tapilan = marşrutlar.find(m => m.baslangic === a && m.son === b);
        const variantlar = tapilan
            ? [...tapilan.variantlar]
            : [
                { ad: "Birbaşa Şəhər Marşrutu", mesafeKm: 9.6, deqiqe: 17, sixliq: "Orta", odenisAZN: 0.7 },
                { ad: "Alternativ Dairəvi Yol", mesafeKm: 12.1, deqiqe: 15, sixliq: "Az", odenisAZN: 0.9 }
            ];

        const rejim = rejimEl.value;
        if (rejim === "mesafe") variantlar.sort((x, y) => x.mesafeKm - y.mesafeKm);
        else if (rejim === "xerc") variantlar.sort((x, y) => x.odenisAZN - y.odenisAZN);
        else variantlar.sort((x, y) => x.deqiqe - y.deqiqe);

        const enYaxsi = variantlar[0];
        tovsiyeEl.innerHTML = `<strong>${a} → ${b}</strong> | Optimal seçim: <strong>${enYaxsi.ad}</strong> (${enYaxsi.deqiqe} dəq, ${enYaxsi.mesafeKm} km, ${enYaxsi.odenisAZN.toFixed(2)} AZN)`;

        tbody.innerHTML = variantlar.map((v, i) => `
            <tr>
                <td><strong>${i === 0 ? "★ " : ""}${v.ad}</strong></td>
                <td>${v.mesafeKm} km</td>
                <td>${v.deqiqe} dəq</td>
                <td>${v.sixliq}</td>
                <td>${v.odenisAZN.toFixed(2)} AZN</td>
            </tr>
        `).join("");
    }

    basEl.addEventListener("change", hesabla);
    sonEl.addEventListener("change", hesabla);
    rejimEl.addEventListener("change", hesabla);
    hesabla();
};
