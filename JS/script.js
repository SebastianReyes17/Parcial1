document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector("header");
    const nav = document.querySelector("nav");
    if (!header || !nav) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-toggle";
    button.textContent = "Menú";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "menu-principal");
    nav.id = "menu-principal";
    header.insertBefore(button, nav);

    button.addEventListener("click", function () {
        const abierto = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!abierto));
        nav.classList.toggle("is-open", !abierto);
        button.textContent = abierto ? "Menú" : "Cerrar";
    });
});
