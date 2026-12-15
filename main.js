const isSahesi = document.getElementById("is-sahesi");
const duymeler = document.querySelectorAll("#movzu-siyahisi button");

duymeler.forEach((btn) => {
    btn.addEventListener("click", () => {
        duymeler.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const id = btn.getAttribute("data-id");
        isSahesi.innerHTML = "";

        const renderFn = window.Movzular && window.Movzular[id];
        if (typeof renderFn === "function") {
            renderFn(isSahesi);
        } else {
            isSahesi.innerHTML = `
                <h2>Mövzu #${id}</h2>
                <p>Bu mövzunun .js faylı hələ əlavə edilməyib.</p>
            `;
        }
    });
});