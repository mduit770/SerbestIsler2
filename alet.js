// Bütün mövzular üçün ortaq alətlər: axtarış, sıralama, diaqram, CSV, çap
function aletlerElaveEt(kok) {
    const yarat = (tag, props) => Object.assign(document.createElement(tag), props);
    const deyer = (td) => {
        const sec = td.querySelector("select");
        return (sec ? sec.value : td.textContent).trim();
    };
    const panel = yarat("div", { className: "alet-panel" });
    const cap = yarat("button", { textContent: "Çap et / PDF", onclick: () => window.print() });
    panel.append(cap);

    kok.querySelectorAll(".data-table").forEach((cedvel) => {
        const tbody = cedvel.tBodies[0];
        const basliqlar = [...cedvel.tHead.rows[0].cells];
        const axtar = yarat("input", { type: "text", placeholder: "Cədvəldə axtar..." });
        const csv = yarat("button", { textContent: "CSV yüklə" });
        const diaqram = yarat("div", { className: "diaqram" });
        const bar = yarat("div", { className: "controls alet-panel" });
        bar.append(axtar, csv);
        cedvel.before(bar);
        cedvel.after(diaqram);
        const setirler = () => [...tbody.rows];

        function ciz() {
            const rows = setirler().filter((r) => !r.hidden && r.cells.length === basliqlar.length);
            let ad = "", data = [];
            // Əvvəlcə rəqəmli sütun axtarılır (kod və tarix sütunları nəzərə alınmır)
            const i = basliqlar.findIndex((th, k) =>
                k > 0 && !/kod|№|marşrut|tarix|saat/i.test(th.textContent) &&
                rows.length && rows.every((r) => /^-?\d+([.,]\d+)?(\s|%|$)/.test(deyer(r.cells[k]))));
            if (i > 0) {
                ad = basliqlar[i].textContent;
                data = rows.map((r) => [deyer(r.cells[0]), parseFloat(deyer(r.cells[i]).replace(",", "."))]);
            } else {
                // Rəqəm yoxdursa, təkrarlanan kateqoriyalar sayılır
                for (let k = 0; k < basliqlar.length && !data.length; k++) {
                    const say = {};
                    rows.forEach((r) => (say[deyer(r.cells[k])] = (say[deyer(r.cells[k])] || 0) + 1));
                    const n = Object.keys(say).length;
                    if (n > 1 && n < rows.length) {
                        ad = basliqlar[k].textContent + " üzrə say";
                        data = Object.entries(say);
                    }
                }
            }
            diaqram.replaceChildren();
            if (!data.length) return;
            const max = Math.max(...data.map((d) => Math.abs(d[1])), 1);
            diaqram.append(yarat("h4", { textContent: ad }));
            data.forEach(([etiket, v]) => {
                const sira = yarat("div", { className: "diaqram-sira" });
                const zolaq = yarat("i", {});
                zolaq.style.width = (Math.abs(v) / max) * 100 + "%";
                const yol = yarat("span", {});
                yol.append(zolaq);
                sira.append(yarat("span", { textContent: etiket }), yol, yarat("b", { textContent: v }));
                diaqram.append(sira);
            });
        }

        const suz = () => {
            const q = axtar.value.trim().toLocaleLowerCase("az");
            setirler().forEach((r) => (r.hidden = !!q && ![...r.cells].map(deyer).join(" ").toLocaleLowerCase("az").includes(q)));
            ciz();
        };
        axtar.oninput = suz;
        basliqlar.forEach((th, k) => {
            let yon = 1;
            th.title = "Sıralamaq üçün klikləyin";
            th.style.cursor = "pointer";
            th.onclick = () => {
                tbody.append(...setirler().sort((a, b) =>
                    yon * deyer(a.cells[k]).localeCompare(deyer(b.cells[k]), "az", { numeric: true })));
                yon = -yon;
            };
        });
        csv.onclick = () => {
            const sira = (hucreler) => hucreler.map((x) => `"${x.replace(/"/g, '""')}"`).join(";");
            const metn = [sira(basliqlar.map((t) => t.textContent.trim())),
                ...setirler().filter((r) => !r.hidden).map((r) => sira([...r.cells].map(deyer)))].join("\n");
            const url = URL.createObjectURL(new Blob(["\ufeff" + metn], { type: "text/csv" }));
            yarat("a", { href: url, download: "hesabat.csv" }).click();
            URL.revokeObjectURL(url);
        };
        const musahide = new MutationObserver(() => {
            suz();
            musahide.takeRecords();
        });
        musahide.observe(tbody, { childList: true });
        suz();
    });
    kok.append(panel);
}
