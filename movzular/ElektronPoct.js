window.Movzular["11"] = function (container) {
    const mesajlar = [
        { kimden: "dekanliq@universitet.edu", movzu: "Sərbəst işlərin təhvil vaxtı", qovluq: "Təhsil", oxunub: false },
        { kimden: "devops@sirket.az", movzu: "Server monitorinq hesabatı", qovluq: "İş", oxunub: true },
        { kimden: "promo@namelum-sayt.xyz", movzu: "1000000 manat uduş bildirişi!", qovluq: "Spam", oxunub: false },
        { kimden: "layihe@komanda.az", movzu: "Sprint planlaşdırma görüşü", qovluq: "İş", oxunub: false }
    ];
    let aktivQovluq = "Hamısı";

    container.innerHTML = `
        <div class="task-header">
            <h2>11. Elektron poçt idarəetmə informasiya sistemləri</h2>
            <p><strong>Praktiki tapşırıq:</strong> Mesajların təsnifatı və axtarışı modelini yaratmaq</p>
        </div>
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

    const qovluqEl = document.getElementById("poct-qovluq");
    const movzuInput = document.getElementById("yeni-mesaj-movzu");
    const elaveBtn = document.getElementById("mesaj-elave-btn");
    const ozetEl = document.getElementById("poct-ozet");
    const tbody = document.getElementById("poct-tbody");

    function avtomatikTesnif(metn) {
        const m = metn.toLowerCase();
        if (m.includes("udu") || m.includes("pulsuz") || m.includes("kliklə") || m.includes("bonus")) {
            return "Spam";
        }
        if (m.includes("dərs") || m.includes("imtahan") || m.includes("sərbəst") || m.includes("universitet")) {
            return "Təhsil";
        }
        return "İş";
    }

    function goster() {
        const oxunmamis = mesajlar.filter(x => !x.oxunub).length;
        ozetEl.innerHTML = `Cəmi mesaj: <strong>${mesajlar.length}</strong> | Oxunmamış: <strong>${oxunmamis}</strong> | Qovluq: <strong>${aktivQovluq}</strong>`;

        const gorunen = mesajlar
            .map((m, idx) => ({ ...m, idx }))
            .filter(m => aktivQovluq === "Hamısı" || m.qovluq === aktivQovluq);

        tbody.innerHTML = gorunen.map(m => `
            <tr>
                <td>${m.kimden}</td>
                <td><strong>${m.movzu}</strong></td>
                <td><code>${m.qovluq}</code></td>
                <td>
                    <button class="bosalt-btn oxu-btn" data-i="${m.idx}">
                        ${m.oxunub ? "Oxunub" : "Oxunmamış (Oxu)"}
                    </button>
                </td>
            </tr>
        `).join("");

        tbody.querySelectorAll(".oxu-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                mesajlar[Number(btn.getAttribute("data-i"))].oxunub = true;
                goster();
            });
        });
    }

    qovluqEl.addEventListener("change", () => {
        aktivQovluq = qovluqEl.value;
        goster();
    });

    elaveBtn.addEventListener("click", () => {
        const movzu = movzuInput.value.trim();
        if (!movzu) return;
        mesajlar.unshift({
            kimden: "sistem@bildiris.az",
            movzu,
            qovluq: avtomatikTesnif(movzu),
            oxunub: false
        });
        movzuInput.value = "";
        goster();
    });

    goster();
};
