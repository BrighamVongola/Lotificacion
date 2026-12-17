document.addEventListener("DOMContentLoaded", () => {
	const toggle = document.querySelector(".menu-toggle");
	if (!toggle) return;
	const panel = document.querySelector("#main-panel");
	const placeholder = document.querySelector("#main-placeholder");
	if (!panel || !placeholder) return;

	const style = document.createElement("style");
	style.textContent = `
		.menu-toggle { position: relative; z-index: 1002; cursor: pointer; }
		.menu-toggle .hamburger,
		.menu-toggle .hamburger::before,
		.menu-toggle .hamburger::after {
			display: block; width: 26px; height: 3px; border-radius: 3px;
			background: currentColor; transition: transform .3s ease, top .3s ease, opacity .2s ease;
		}
		.menu-toggle .hamburger { position: relative; }
		.menu-toggle .hamburger::before,
		.menu-toggle .hamburger::after { content: ""; position: absolute; left: 0; }
		.menu-toggle .hamburger::before { top: -8px; }
		.menu-toggle .hamburger::after { top: 8px; }
		.menu-toggle[aria-expanded="true"] .hamburger { background: transparent; }
		.menu-toggle[aria-expanded="true"] .hamburger::before { top: 0; transform: rotate(45deg); }
		.menu-toggle[aria-expanded="true"] .hamburger::after { top: 0; transform: rotate(-45deg); }
		.lotificacion-backdrop {
			position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.4);
			opacity: 0; visibility: hidden; transition: opacity .3s ease, visibility .3s ease;
		}
		.lotificacion-backdrop.is-open { opacity: 1; visibility: visible; }
		.lotificacion-menu {
			position: fixed; inset: 0 auto 0 0; z-index: 1001; width: min(320px, 85vw);
			padding: 82px 18px 24px; box-sizing: border-box; overflow-y: auto;
			background: #fff; box-shadow: 4px 0 18px rgba(0,0,0,.18);
			transform: translateX(-105%); transition: transform .35s cubic-bezier(.22,.8,.25,1);
		}
		.lotificacion-menu.is-open { transform: translateX(0); }
		.lotificacion-menu ul { list-style: none; margin: 0; padding: 0; }
		.lotificacion-menu a {
			display: flex; align-items: center; gap: 14px; padding: 12px 10px;
			color: inherit; text-decoration: none; border-radius: 8px;
			font: 600 16px/1.3 Arial, sans-serif; transition: background .2s ease;
		}
		.lotificacion-menu a:hover, .lotificacion-menu a:focus-visible { background: #f0f0f0; }
		.lotificacion-menu img { width: 42px; height: 42px; object-fit: cover; border-radius: 50%; }
		@media (prefers-reduced-motion: reduce) {
			.menu-toggle .hamburger, .menu-toggle .hamburger::before, .menu-toggle .hamburger::after,
			.lotificacion-menu, .lotificacion-backdrop { transition-duration: .01ms; }
		}
	`;
	document.head.appendChild(style);

	const backdrop = document.createElement("div");
	backdrop.className = "lotificacion-backdrop";
	backdrop.setAttribute("aria-hidden", "true");

	const menu = document.createElement("nav");
	menu.className = "lotificacion-menu";
	menu.setAttribute("aria-label", "Menú principal");
	menu.setAttribute("inert", "");
	const list = document.createElement("ul");
	["CAJA", "CLIENTE", "TERRENO", "CIERRE CAJA", "CIERRAR SESION"].forEach((label) => {
		const item = document.createElement("li");
		const link = document.createElement("a");
		const pageName = label.replace(/\s+/g, "-");
		link.href = `./html/${pageName}.HTML`;
		const image = document.createElement("img");
		image.src = "./image/LOGO.jpg";
		image.alt = "";
		image.setAttribute("aria-hidden", "true");
		const text = document.createElement("span");
		text.textContent = label;
		link.append(image, text);
		link.addEventListener("click", (event) => {
			event.preventDefault();
			panel.src = link.href;
			panel.title = label;
			panel.hidden = false;
			placeholder.hidden = true;
			setOpen(false);
		});
		item.appendChild(link);
		list.appendChild(item);
	});
	menu.appendChild(list);
	document.body.append(backdrop, menu);

	const setOpen = (open) => {
		toggle.setAttribute("aria-expanded", String(open));
		toggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
		menu.classList.toggle("is-open", open);
		backdrop.classList.toggle("is-open", open);
		menu.toggleAttribute("inert", !open);
		backdrop.setAttribute("aria-hidden", String(!open));
		document.body.style.overflow = open ? "hidden" : "";
		if (open) menu.querySelector("a")?.focus();
		else toggle.focus();
	};

	toggle.setAttribute("aria-expanded", "false");
	toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
	backdrop.addEventListener("click", () => setOpen(false));
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
	});
});
