window.Movzular["5"] = function (c) {
    const K = Kit, $ = (s) => c.querySelector(s), D = "00", Z = [];
    K.bas(c, "5. İnformasiya sistemlərində blokçeyn texnologiyası", "Blokçeyn əsaslı məlumat qeydiyyatı modelini qurmaq",
        "<p><b>Məqsəd:</b> Qeydlərin dəyişdirilməzliyini SHA-256 hash zənciri ilə təmin etmək.</p><p><b>İş prinsipi:</b> Hər blok əvvəlki blokun hash-ini saxlayır. Hash \"00\" ilə başlayana qədər nonce axtarılır (mining). Hər hansı blokun məlumatını dəyişsəniz, ondan sonrakı bütün zəncir pozulur. \"Bərpa et\" düyməsi həmin hissəni yenidən mining edir.</p>");
    c.insertAdjacentHTML("beforeend", `<div class="controls"><input id="bd" placeholder="Qeyd (məs: Əli Məmmədov - Qiymət: 95)"><button id="be">Blok əlavə et</button></div><div id="bs" class="summary-box"></div><div class="chain" id="bz"></div>`);
    const hs = (b) => K.sha(b.i + "|" + b.t + "|" + b.d + "|" + b.p + "|" + b.n);
    const mine = async (b) => { b.n = 0; while (!(b.h = await hs(b)).startsWith(D)) b.n++; };
    const yarat = async (d) => { const b = { i: Z.length, t: new Date().toLocaleTimeString("az"), d, p: Z.length ? Z[Z.length - 1].h : "0".repeat(64), n: 0 }; await mine(b); Z.push(b); };
    async function ciz() {
        let s = -1;
        for (let i = 0; i < Z.length; i++) {
            const b = Z[i], ok = (await hs(b)) === b.h && b.h.startsWith(D) && (!i || b.p === Z[i - 1].h);
            if (!ok && s < 0) s = i; b.ok = s < 0;
        }
        $("#bs").innerHTML = `Blok sayı: <strong>${Z.length}</strong> | Çətinlik: <strong>hash "${D}" ilə başlayır</strong> | Vəziyyət: <strong style="color:${s < 0 ? "#15803d" : "#b91c1c"}">${s < 0 ? "Zəncir bütövdür" : "Zəncir #" + s + " blokdan pozulub"}</strong>`;
        $("#bz").innerHTML = Z.map((b, i) => `<div class="blk ${b.ok ? "" : "bad"}">
            <div class="blk-b"><b>Blok #${b.i}</b><span class="badge ${b.ok ? "yes" : "no"}">${b.ok ? "Etibarlı" : "Pozulub"}</span></div>
            <label>Məlumat<input data-i="${i}" value="${K.esc(b.d)}" ${i ? "" : "disabled"}></label>
            <dl><dt>Vaxt</dt><dd>${b.t}</dd><dt>Nonce</dt><dd>${b.n}</dd><dt>Əvvəlki hash</dt><dd class="hash">${b.p}</dd><dt>Hash</dt><dd class="hash">${b.h}</dd></dl>
            ${i === s ? `<button data-fix="${i}">Bu blokdan bərpa et</button>` : ""}</div>`).join("");
    }
    $("#bz").addEventListener("change", (e) => { if (e.target.dataset.i) { Z[e.target.dataset.i].d = e.target.value; ciz(); } });
    $("#bz").addEventListener("click", async (e) => {
        const f = e.target.dataset.fix; if (!f) return;
        e.target.textContent = "Mining gedir...";
        for (let j = +f; j < Z.length; j++) { if (j) Z[j].p = Z[j - 1].h; await mine(Z[j]); }
        ciz();
    });
    $("#be").onclick = async () => { const v = $("#bd").value.trim(); if (!v) return; $("#be").disabled = true; await yarat(v); $("#bd").value = ""; $("#be").disabled = false; ciz(); };
    (async () => { for (const d of ["Genesis blok", "Əli Məmmədov - Qiymət: 95", "Aysel Quliyeva - Qiymət: 88"]) await yarat(d); ciz(); })();
};
