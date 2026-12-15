window.Movzular["19"] = function (c) {
    const K = Kit, $ = (s) => c.querySelector(s);
    K.bas(c, "19. Rəqəmsal xəritə və naviqasiya informasiya sistemləri", "Marşrut seçimi prototipi hazırlamaq",
        "<p><b>Məqsəd:</b> Şəhər nöqtələri arasında ən qısa marşrutu tapan naviqasiya modeli qurmaq.</p><p><b>İş prinsipi:</b> Xəritə çəkili qraf kimi saxlanılır (nöqtə - yol - məsafə). Dijkstra alqoritmi ən qısa yolu hesablayır. Xəritədə nöqtələrə ardıcıl klik etməklə də başlanğıc və təyinat seçə bilərsiniz.</p>");
    const A = [["MDU", 80, 80], ["Mərkəzi park", 240, 60], ["Mərkəzi bazar", 400, 90], ["Stadion", 560, 70], ["Xəstəxana", 150, 200], ["Avtovağzal", 320, 230], ["Dəmiryol vağzalı", 500, 270], ["SES", 90, 310]];
    const E = [[0, 1, 1.8], [0, 4, 2.2], [1, 2, 2.1], [1, 4, 2.5], [1, 5, 3.0], [2, 3, 1.7], [2, 5, 1.9], [2, 6, 3.2], [3, 6, 3.0], [4, 5, 2.4], [4, 7, 3.1], [5, 6, 2.0], [5, 7, 4.4]];
    const NQ = { "Piyada": 5, "Velosiped": 15, "Avtobus": 25, "Avtomobil": 40 };
    const sec = (id, ad) => `<label class="sec">${ad}<select id="${id}">${A.map((a, i) => `<option value="${i}">${a[0]}</option>`).join("")}</select></label>`;
    c.insertAdjacentHTML("beforeend", `<div class="controls">${sec("xa", "Haradan")}${sec("xb", "Hara")}<label class="sec">Nəqliyyat<select id="xm">${Object.keys(NQ).map((k) => `<option>${k}</option>`).join("")}</select></label></div><div id="xo" class="summary-box"></div><div class="cizgi" id="xs"></div>`);
    $("#xb").value = 3; let klik = 0;
    function dijkstra(a, b) {
        const d = A.map(() => Infinity), o = A.map(() => -1), k = new Set(A.keys()); d[a] = 0;
        while (k.size) {
            let u = [...k].reduce((x, y) => (d[x] <= d[y] ? x : y)); k.delete(u); if (d[u] === Infinity) break;
            E.forEach(([p, q, w]) => { const v = p === u ? q : q === u ? p : -1; if (v >= 0 && d[u] + w < d[v]) { d[v] = d[u] + w; o[v] = u; } });
        }
        const yol = []; for (let u = b; u >= 0; u = o[u]) yol.unshift(u);
        return { km: d[b], yol: yol[0] === a ? yol : [] };
    }
    function ciz() {
        const a = +$("#xa").value, b = +$("#xb").value, r = dijkstra(a, b), on = new Set(r.yol.slice(1).map((v, i) => [r.yol[i], v].sort().join("-")));
        let s = `<svg viewBox="0 0 640 350">`;
        E.forEach(([p, q, w]) => {
            const u = on.has([p, q].sort().join("-")), [, x1, y1] = A[p], [, x2, y2] = A[q];
            s += `<line class="yol ${u ? "on" : ""}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text class="km" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" text-anchor="middle">${w}</text>`;
        });
        A.forEach(([ad, x, y], i) => (s += `<g class="nq ${i === a ? "bas" : i === b ? "son" : ""} ${r.yol.includes(i) ? "on" : ""}" data-n="${i}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 28}" text-anchor="middle">${ad}</text></g>`));
        $("#xs").innerHTML = s + `</svg>`;
        const v = NQ[$("#xm").value];
        $("#xo").innerHTML = a === b ? "Başlanğıc və təyinat eynidir." : r.yol.length ? `Marşrut: <strong>${r.yol.map((i) => A[i][0]).join(" → ")}</strong><br>Məsafə: <strong>${r.km.toFixed(1)} km</strong> | Vaxt: <strong>${Math.round(r.km / v * 60)} dəq</strong> (${$("#xm").value}, ${v} km/saat) | Keçilən nöqtə: ${r.yol.length}` : "Marşrut tapılmadı.";
    }
    $("#xs").addEventListener("click", (e) => { const g = e.target.closest(".nq"); if (!g) return; $(klik++ % 2 ? "#xb" : "#xa").value = g.dataset.n; ciz(); });
    c.querySelectorAll("select").forEach((s) => s.addEventListener("change", ciz)); ciz();
};
