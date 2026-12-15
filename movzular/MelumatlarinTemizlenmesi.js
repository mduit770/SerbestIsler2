window.Movzular["15"] = function (c) {
    const K = Kit;
    K.h(c, "15. İnformasiya sistemlərində məlumatların təmizlənməsi", "Natamam və təkrarlanan məlumatları aşkar etmək", "Çirkli məlumat bazasında xətaları tapıb avtomatik düzəltmək.", "Aşağıdakı CSV (ad, email, şəhər) məlumatını redaktə edə bilərsiniz. \"Təhlil et\" boş sahələri, yanlış email-i və təkrarları qırmızı ilə göstərir. \"Təmizlə\" boşluqları silir, hərf registrini düzəldir, təkrarları və yararsız sətirləri çıxarır.");
    const $ = K.ui(c, `<textarea id="t">ad,email,şəhər
əli məmmədov,Ali@mail.az,bakı
Aysel Quliyeva,aysel@mail.az,  Mingəçevir
Aysel Quliyeva,AYSEL@mail.az,Mingəçevir
,rashad@mail.az,Gəncə
Nigar Əliyeva,nigar.mail.az,Şəki
elnur həsənov,elnur@mail.az,
Leyla Babayeva,leyla@mail.az,Bakı</textarea><div class="controls"><button id="a">Təhlil et</button><button id="b" class="ikinci">Təmizlə</button></div><div id="o"></div>`);
    const oxu = () => $("#t").value.split("\n").slice(1).filter((x) => x.trim()).map((x) => x.split(",").map((y) => y));
    const cap = (s) => s.trim().toLocaleLowerCase("az").replace(/(^|\s)\S/g, (m) => m.toLocaleUpperCase("az"));
    const em = (s) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(s.trim());
    function tahlil() {
        const R = oxu(), gor = {}, is = [];
        const t = R.map((r, i) => { const k = (r[1] || "").trim().toLowerCase(), tk = gor[k]; gor[k] = 1; const b = [!(r[0] || "").trim(), !em(r[1] || ""), !(r[2] || "").trim()];
            b[0] && is.push(i + 1 + ". sətir: ad boşdur"); b[1] && is.push(i + 1 + ". sətir: email yanlışdır"); b[2] && is.push(i + 1 + ". sətir: şəhər boşdur"); tk && is.push(i + 1 + ". sətir: təkrar qeyd (" + k + ")");
            return `<tr class="${tk ? "bad-c" : ""}">${r.map((x, j) => `<td class="${b[j] ? "bad-c" : ""}">${K.esc(x || "(boş)")}</td>`).join("")}<td>${tk ? "Təkrar" : ""}</td></tr>`; });
        $("#o").innerHTML = K.st([["Sətir sayı", R.length], ["Aşkarlanan xəta", is.length, is.length ? "l4" : "l1"]]) + `<table class="jur"><thead><tr><th>Ad</th><th>Email</th><th>Şəhər</th><th>Qeyd</th></tr></thead><tbody>${t.join("")}</tbody></table><ul>${is.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    }
    $("#a").onclick = tahlil;
    $("#b").onclick = () => {
        const R = oxu(), gor = new Set(), n = R.length, temiz = [];
        R.forEach((r) => { const a = (r[0] || "").trim(), e = (r[1] || "").trim().toLowerCase(), s = (r[2] || "").trim(); if (!a || !s || !em(e) || gor.has(e)) return; gor.add(e); temiz.push([cap(a), e, cap(s)]); });
        $("#t").value = "ad,email,şəhər\n" + temiz.map((x) => x.join(",")).join("\n"); tahlil();
        $("#o").insertAdjacentHTML("afterbegin", `<div class="summary-box">Təmizləmə tamamlandı: ${n} sətirdən <b>${temiz.length}</b> qaldı, <b>${n - temiz.length}</b> sətir silindi.</div>`);
    }; tahlil();
};
