window.Movzular["5"] = function (container) {
    const zencir = [
        { index: 0, gonderen: "Sistem", alici: "Reyestr", mebleg: "Başlanğıc Qeyd", prevHash: "000000", hash: "7f4a21" }
    ];

    container.innerHTML = `
        <div class="task-header">
            <h2>5. İnformasiya sistemlərində blokçeyn texnologiyası</h2>
            <p><strong>Praktiki tapşırıq:</strong> Blokçeyn əsaslı məlumat qeydiyyatı modelini qurmaq</p>
        </div>
        <div class="controls">
            <input type="text" id="blok-gonderen" placeholder="Göndərən / Mənbə">
            <input type="text" id="blok-melumat" placeholder="Qeyd məzmunu (məs: Diplom #402)">
            <button id="blok-elave-btn">Blok Yarat</button>
        </div>
        <div id="blok-status" class="summary-box"></div>
        <div id="blok-zenciri"></div>
    `;

    const gondInput = document.getElementById("blok-gonderen");
    const melInput = document.getElementById("blok-melumat");
    const btn = document.getElementById("blok-elave-btn");
    const statusEl = document.getElementById("blok-status");
    const zencirEl = document.getElementById("blok-zenciri");

    function hashHesabla(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return (h >>> 0).toString(16).padStart(8, "0").slice(0, 8);
    }

    function goster() {
        statusEl.innerHTML = `Zəncir uzunluğu: <strong>${zencir.length} blok</strong> | Tamlıq statusu: <strong>Etibarlı (Hər blok əvvəlki hash-ə bağlıdır)</strong>`;
        zencirEl.innerHTML = zencir.map(b => `
            <div class="block-card">
                <p><strong>Blok #${b.index}</strong> — <span>${b.gonderen}</span></p>
                <p>Məlumat: <strong>${b.mebleg}</strong></p>
                <p>Əvvəlki Hash: <code>${b.prevHash}</code> | Cari Hash: <code>${b.hash}</code></p>
            </div>
        `).join("");
    }

    btn.addEventListener("click", () => {
        const gonderen = gondInput.value.trim() || "İstifadəçi";
        const mebleg = melInput.value.trim();
        if (!mebleg) return;
        const son = zencir[zencir.length - 1];
        const yeniIndex = son.index + 1;
        const hash = hashHesabla(`${yeniIndex}|${gonderen}|${mebleg}|${son.hash}`);
        zencir.push({
            index: yeniIndex,
            gonderen,
            alici: "Zəncir",
            mebleg,
            prevHash: son.hash,
            hash
        });
        gondInput.value = "";
        melInput.value = "";
        goster();
    });

    goster();
};
