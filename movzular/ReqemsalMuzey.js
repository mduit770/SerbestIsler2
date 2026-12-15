window.Movzular["10"] = function (c) {
    const K = Kit, RG = { Arxeologiya: "#92400e", Etnoqrafiya: "#0f766e", Sənət: "#7c3aed", Tarix: "#1d4ed8" };
    const E = [["Qədim saxsı küp", "Tunc dövrü", "Arxeologiya", "Kür-Araz mədəniyyətinə aid məişət qabı."], ["Xalça nümunəsi", "XIX əsr", "Etnoqrafiya", "Əl ilə toxunmuş ənənəvi naxışlı xalça."], ["Tunc xəncər", "Tunc dövrü", "Arxeologiya", "Qazıntı zamanı tapılmış silah nümunəsi."], ["Miniatür rəsm", "XVI əsr", "Sənət", "Təbriz məktəbinə aid kitab illüstrasiyası."], ["Mis süfrə qabları", "XIX əsr", "Etnoqrafiya", "Gündəlik həyatda işlədilən mis dəst."], ["Qədim sikkə", "Orta əsrlər", "Tarix", "Şirvanşahlar dövrünə aid gümüş sikkə."], ["Əlyazma kitab", "XVII əsr", "Tarix", "Əlyazma divan nüsxəsi."], ["Daş abidə fraqmenti", "Orta əsrlər", "Arxeologiya", "Memarlıq bəzəyinin hissəsi."]];
    K.h(c, "10. Rəqəmsal muzey informasiya sistemi", "Virtual muzey kataloqu hazırlamaq", "Eksponatları rəqəmsal kataloqda toplayıb virtual tur təşkil etmək.", "Kateqoriya və axtarış ilə eksponatları süzün, kartı açıb təfərrüata baxın. \"Virtual tur\" eksponatları avtomatik ardıcıllıqla göstərir. Kataloqa yeni eksponat da əlavə etmək olur.");
    const $ = K.ui(c, `<div class="controls"><input id="q" placeholder="Eksponat axtar"><button id="t">Virtual tur başlat</button></div><div class="tabs" id="tb"></div><div id="dt"></div><div class="kartlar" id="kl"></div>
        <div class="controls"><input id="n1" placeholder="Yeni eksponat adı"><input id="n2" placeholder="Dövr"><select id="n3">${Object.keys(RG).map((k) => `<option>${k}</option>`).join("")}</select><input id="n4" placeholder="Təsvir"><button id="nb" class="ikinci">Kataloqa əlavə et</button></div>`);
    let k = "Hamısı", s = -1, tur = null;
    function ciz() {
        const q = $("#q").value.toLowerCase(), cats = ["Hamısı", ...Object.keys(RG)];
        $("#tb").innerHTML = cats.map((x) => `<button class="${x === k ? "on" : ""}" data-k="${x}">${x}${x === "Hamısı" ? ` (${E.length})` : ` (${E.filter((e) => e[2] === x).length})`}</button>`).join("");
        $("#kl").innerHTML = E.map((e, i) => [e, i]).filter(([e]) => (k === "Hamısı" || e[2] === k) && e[0].toLowerCase().includes(q)).map(([e, i]) => `<div class="kart ${i === s ? "on" : ""}" data-i="${i}"><div class="bn" style="background:${RG[e[2]]}">${e[2]}</div><small>${e[1]}</small><h5>${K.esc(e[0])}</h5></div>`).join("");
        const e = E[s]; $("#dt").innerHTML = e ? `<div class="summary-box"><b>${K.esc(e[0])}</b> - ${e[1]} (${e[2]})<br>${K.esc(e[3])}<br><button class="ikinci" data-g="-1">Əvvəlki</button> <button class="ikinci" data-g="1">Növbəti</button> <small>${s + 1} / ${E.length}</small></div>` : "";
    }
    c.addEventListener("click", (e) => {
        const a = e.target.closest("[data-k]"), b = e.target.closest("[data-i]"), g = e.target.closest("[data-g]");
        if (a) k = a.dataset.k; else if (b) s = +b.dataset.i; else if (g) s = (s + +g.dataset.g + E.length) % E.length; else return; ciz();
    });
    $("#t").onclick = (e) => { if (tur) { clearInterval(tur); tur = null; e.target.textContent = "Virtual tur başlat"; return; } e.target.textContent = "Turu dayandır"; s = -1; tur = K.iv($("#kl"), () => { s = (s + 1) % E.length; ciz(); }, 2000); };
    $("#q").oninput = ciz; $("#nb").onclick = () => { if ($("#n1").value.trim()) { E.push([$("#n1").value.trim(), $("#n2").value.trim() || "Bilinmir", $("#n3").value, $("#n4").value.trim() || "Təsvir yoxdur"]); ciz(); } }; ciz();
};
