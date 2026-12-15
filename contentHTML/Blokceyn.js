window.ContentHTML["5"] = `
        <div class="task-header">
            <h2>5. İnformasiya sistemlərində blokçeyn texnologiyası</h2>
            <p><strong>Praktiki tapşırıq:</strong> Blokçeyn əsaslı məlumat qeydiyyatı modelini qurmaq</p>
        </div>
<details class="haqqinda"><summary>Mövzu haqqında</summary><p><b>Məqsəd:</b> Qeydlərin sonradan dəyişdirilməsini hiss edilən etmək.</p><p><b>İş prinsipi:</b> Hər blok əvvəlki blokun hash-ini saxlayır, buna görə zəncir bir-birinə bağlıdır.</p></details>
        <div class="controls">
            <input type="text" id="blok-gonderen" placeholder="Göndərən / Mənbə">
            <input type="text" id="blok-melumat" placeholder="Qeyd məzmunu (məs: Diplom #402)">
            <button id="blok-elave-btn">Blok Yarat</button>
        </div>
        <div id="blok-status" class="summary-box"></div>
        <div id="blok-zenciri"></div>
    `;
