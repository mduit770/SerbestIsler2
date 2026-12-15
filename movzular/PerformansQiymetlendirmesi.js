window.Movzular["18"] = function (c) {
    const K = Kit, TAR = [];
    K.h(c, "18. İnformasiya sistemlərinin performansının qiymətləndirilməsi", "Sistemin sürət və səmərəlilik göstəricilərini təhlil etmək", "Üç axtarış üsulunun real sürətini ölçüb səmərəliliyi müqayisə etmək.", "Brauzer N ədədlik massivdə 500 axtarış aparır və hər üsulun real vaxtını performance.now() ilə ölçür: xətti axtarış O(n), ikili axtarış O(log n), Set strukturu O(1). Massiv böyüdükcə fərq artır.");
    const $ = K.ui(c, `<div class="controls"><select id="n"><option value="1000">1 000 element</option><option value="10000">10 000 element</option><option value="100000" selected>100 000 element</option><option value="1000000">1 000 000 element</option></select><button id="b">Ölçməni başlat</button></div><div id="o"></div><div id="j"></div>`);
    $("#b").onclick = () => {
        const N = +$("#n").value, A = Array.from({ length: N }, (_, i) => i * 2), S = new Set(A), Q = Array.from({ length: 500 }, () => A[Math.random() * N | 0]);
        const ol = (f) => { const t = performance.now(); let x = 0; for (const q of Q) x += f(q) ? 1 : 0; return [performance.now() - t, x]; };
        const lin = ol((q) => { for (let i = 0; i < N; i++) if (A[i] === q) return 1; return 0; });
        const ik = ol((q) => { let l = 0, r = N - 1; while (l <= r) { const m = (l + r) >> 1; if (A[m] === q) return 1; A[m] < q ? (l = m + 1) : (r = m - 1); } return 0; });
        const st = ol((q) => S.has(q)), mx = Math.max(lin[0], ik[0], st[0], 0.01);
        TAR.unshift([N.toLocaleString("az"), lin[0].toFixed(2), ik[0].toFixed(2), st[0].toFixed(2), (lin[0] / Math.max(st[0], 0.01)).toFixed(0) + "x"]);
        $("#o").innerHTML = K.st([["Tapılan", lin[1] + " / 500"], ["Ən sürətli", st[0] <= ik[0] ? "Set" : "İkili axtarış"], ["Xətti / Set fərqi", TAR[0][4], "l2"]]) + K.bars([["Xətti axtarış O(n)", lin[0], lin[0].toFixed(2) + " ms", "d"], ["İkili axtarış O(log n)", ik[0], ik[0].toFixed(2) + " ms", "w"], ["Set O(1)", st[0], st[0].toFixed(2) + " ms", "g"]], mx);
        $("#j").innerHTML = `<h4 class="alt">Ölçmə tarixçəsi (ms)</h4>` + K.tb(["Element", "Xətti", "İkili", "Set", "Fərq"], TAR.slice(0, 6));
    };
    $("#b").click();
};
