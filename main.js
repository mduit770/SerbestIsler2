window.Movzular = {};
window.ContentHTML = {};

const isSahesi = document.getElementById("is-sahesi");
const menyu = document.getElementById("movzu-siyahisi");
const baslangic = `<h1>Xoş gəlmisiniz!</h1>
    <p>Siyahıdan bir mövzu seçin və onun praktiki tapşırıq modelini açın. Cəmi ${SIYAHI.length} sərbəst iş var.</p>`;

menyu.innerHTML = SIYAHI.map(([, ad], i) =>
    `<li><button data-id="${i + 1}">${i + 1}. ${ad}</button></li>`).join("");

const yuklenen = {};
const yukle = (yol) => (yuklenen[yol] ||= new Promise((ok, xeta) => {
    document.body.append(Object.assign(document.createElement("script"), { src: yol, onload: ok, onerror: xeta }));
}));

async function ac() {
    const id = Number(location.hash.slice(1));
    const movzu = SIYAHI[id - 1];
    menyu.querySelectorAll("button").forEach((b) => b.classList.toggle("active", Number(b.dataset.id) === id));
    if (!movzu) {
        isSahesi.innerHTML = baslangic;
        return;
    }
    window.scrollTo({ top: 0 });
    menyu.querySelector(".active")?.scrollIntoView({ block: "nearest" });
    try {
        await yukle(`contentHTML/${movzu[0]}.js`);
        await yukle(`movzular/${movzu[0]}.js`);
        if (Number(location.hash.slice(1)) !== id) return;
        isSahesi.innerHTML = "";
        window.Movzular[id](isSahesi);
        aletlerElaveEt(isSahesi);
    } catch {
        isSahesi.innerHTML = `<h2>Mövzu #${id}</h2><p>Fayl yüklənmədi: ${movzu[0]}.js</p>`;
    }
}

menyu.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) location.hash = btn.dataset.id;
});

document.getElementById("movzu-axtar").addEventListener("input", (e) => {
    const q = e.target.value.toLocaleLowerCase("az");
    menyu.querySelectorAll("li").forEach((li) => (li.hidden = !li.textContent.toLocaleLowerCase("az").includes(q)));
});

window.addEventListener("hashchange", ac);
ac();
