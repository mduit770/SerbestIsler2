window.Movzular["20"] = function (container) {
    let cihazA = [
        { id: "K-1", ad: "Sensor Qovşağı #1", deyer: 22.4, versiya: 1 },
        { id: "K-2", ad: "Sensor Qovşağı #2", deyer: 19.8, versiya: 1 }
    ];
    let cihazB = [
        { id: "K-1", ad: "Sensor Qovşağı #1", deyer: 22.4, versiya: 1 },
        { id: "K-2", ad: "Sensor Qovşağı #2", deyer: 19.8, versiya: 1 }
    ];
    let sonSync = "Hələ sinxronlaşdırılmayıb";

    container.innerHTML = `
        <div class="task-header">
            <h2>20. İnformasiya sistemlərində məlumatların sinxronlaşdırılması</h2>
            <p><strong>Praktiki tapşırıq:</strong> İki cihaz və ya sistem arasında məlumat sinxronlaşdırılmasını nümayiş etdirmək</p>
        </div>
        <div class="controls">
            <button id="sync-a-deyis-btn">Cihaz A-da Dəyəri Dəyiş</button>
            <button id="sync-b-deyis-btn">Cihaz B-də Dəyəri Dəyiş</button>
            <button id="sync-et-btn">İki İstiqamətli Sinxronlaşdır (Sync)</button>
        </div>
        <div id="sync-status" class="summary-box"></div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Obyekt</th>
                    <th>Cihaz A (v / dəyər)</th>
                    <th>Cihaz B (v / dəyər)</th>
                    <th>Uyğunluq</th>
                </tr>
            </thead>
            <tbody id="sync-tbody"></tbody>
        </table>
    `;

    const aBtn = document.getElementById("sync-a-deyis-btn");
    const bBtn = document.getElementById("sync-b-deyis-btn");
    const syncBtn = document.getElementById("sync-et-btn");
    const statusEl = document.getElementById("sync-status");
    const tbody = document.getElementById("sync-tbody");

    function goster() {
        const ferqSay = cihazA.filter((a, i) => a.deyer !== cihazB[i].deyer || a.versiya !== cihazB[i].versiya).length;
        statusEl.innerHTML = `Fərqli / Sinxronlaşmamış obyekt: <strong>${ferqSay}</strong> | Son əməliyyat: <strong>${sonSync}</strong>`;

        tbody.innerHTML = cihazA.map((a, i) => {
            const b = cihazB[i];
            const uygun = a.deyer === b.deyer && a.versiya === b.versiya;
            return `
                <tr>
                    <td><code>${a.id}</code></td>
                    <td><strong>${a.ad}</strong></td>
                    <td>v${a.versiya} — <strong>${a.deyer}</strong></td>
                    <td>v${b.versiya} — <strong>${b.deyer}</strong></td>
                    <td>${uygun ? "Sinxron" : "Fərq var (Sync gözləyir)"}</td>
                </tr>
            `;
        }).join("");
    }

    aBtn.addEventListener("click", () => {
        cihazA[0].deyer = Number((cihazA[0].deyer + 1.5).toFixed(1));
        cihazA[0].versiya += 1;
        sonSync = "Cihaz A yeniləndi (K-1)";
        goster();
    });

    bBtn.addEventListener("click", () => {
        cihazB[1].deyer = Number((cihazB[1].deyer + 2.1).toFixed(1));
        cihazB[1].versiya += 1;
        sonSync = "Cihaz B yeniləndi (K-2)";
        goster();
    });

    syncBtn.addEventListener("click", () => {
        for (let i = 0; i < cihazA.length; i++) {
            if (cihazA[i].versiya >= cihazB[i].versiya) {
                cihazB[i] = { ...cihazA[i] };
            } else {
                cihazA[i] = { ...cihazB[i] };
            }
        }
        sonSync = `Tam sinxronlaşdırma tamamlandı (${new Date().toLocaleTimeString()})`;
        goster();
    });

    goster();
};
