window.Movzular["23"] = function (c) {
    const K = Kit; let cap = 5;
    K.h(c, "23. Elektron tədbir və konfrans idarəetmə sistemi", "Tədbir qeydiyyatı və iştirakçıların idarəetmə sistemini yaratmaq", "Tədbirə qeydiyyatı, yer limitini və gözləmə siyahısını idarə etmək.", "Qeydiyyatdan keçən iştirakçı yer varsa \"Təsdiqləndi\", yoxdursa \"Gözləmə siyahısı\" statusu alır. Təsdiqlənmiş iştirakçı ləğv olunarsa, siyahıdakı ilk gözləyən avtomatik təsdiqlənir. Tədbir günü giriş qeydə alınır. Eyni email təkrar qeydiyyatdan keçə bilməz.");
    const P = [{ a: "Aysel Quliyeva", e: "aysel@mail.az", t: "Tələbə", w: 0, g: 1 }, { a: "Əli Məmmədov", e: "ali@mail.az", t: "Müəllim", w: 0, g: 0 }];
    const $ = K.ui(c, `<h4 class="alt">Elektron tədbir: Rəqəmsal Transformasiya Konfransı</h4><div class="controls"><input id="a" placeholder="Ad, soyad"><input id="e" placeholder="Email"><select id="t"><option>Tələbə</option><option>Müəllim</option><option>Qonaq</option></select><button id="b">Qeydiyyatdan keç</button><label class="sec">Tutum<input id="c" type="number" value="5" min="1" style="width:70px;padding:6px"></label></div><div id="ms"></div><div id="o"></div>`);
    function ciz() {
        const T = P.filter((p) => !p.w), W = P.filter((p) => p.w);
        $("#o").innerHTML = K.st([["Təsdiqlənən", T.length + " / " + cap], ["Gözləmə siyahısı", W.length, W.length ? "l2" : ""], ["Gəliş", T.length ? Math.round(T.filter((p) => p.g).length / T.length * 100) + "%" : "0%"]]) + K.bars([["Yer doluluğu", T.length, Math.round(T.length / cap * 100) + "%", T.length >= cap ? "d" : "g"]], cap) +
            K.tb(["İştirakçı", "Email", "Tip", "Status", "Giriş", ""], P.map((p, i) => [K.esc(p.a), K.esc(p.e), p.t, `<span class="badge ${p.w ? "l2" : "yes"}">${p.w ? "Gözləmədə" : "Təsdiqləndi"}</span>`, p.w ? "-" : `<button class="ikinci" data-g="${i}">${p.g ? "Gəlib" : "Qeyd et"}</button>`, `<button class="ikinci" data-x="${i}">Ləğv</button>`]));
    }
    $("#b").onclick = () => {
        const a = $("#a").value.trim(), e = $("#e").value.trim().toLowerCase(), m = $("#ms");
        if (!a || !/^\S+@\S+\.\S+$/.test(e)) { m.innerHTML = `<div class="alarm">Ad və düzgün email daxil edin.</div>`; return; }
        if (P.some((p) => p.e === e)) { m.innerHTML = `<div class="alarm">Bu email artıq qeydiyyatdadır.</div>`; return; }
        const w = P.filter((p) => !p.w).length >= cap ? 1 : 0; P.push({ a, e, t: $("#t").value, w, g: 0 }); m.innerHTML = `<div class="summary-box">${w ? "Yer yoxdur, gözləmə siyahısına əlavə olundunuz." : "Qeydiyyat təsdiqləndi."}</div>`; $("#a").value = $("#e").value = ""; ciz();
    };
    $("#c").oninput = (e) => { cap = Math.max(1, +e.target.value || 1); ciz(); };
    $("#o").addEventListener("click", (e) => {
        const g = e.target.dataset.g, x = e.target.dataset.x;
        if (g !== undefined) P[g].g ^= 1; else if (x !== undefined) { const was = !P[x].w; P.splice(x, 1); if (was) { const n = P.find((p) => p.w); if (n) n.w = 0; } } else return; ciz();
    }); ciz();
};
