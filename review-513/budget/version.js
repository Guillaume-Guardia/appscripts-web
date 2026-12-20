// Généré par scripts/publier-web.mjs : version de l'app, affichée dans le menu.
self.VERSION_APP = "1.181.0";
self.REVIEW = "PR #513 @ 564e5f4";
self.REVIEW_DOSSIER = "513";
if (self.document && !self.BANDEAU_REVIEW) {
	self.BANDEAU_REVIEW = true;
	document.addEventListener("DOMContentLoaded", () => {
		document.title = `[Review] ${document.title}`;
		const bandeau = document.createElement("div");
		// Mesures de l'écran (replis de l'iPhone, voir shared/pwa.js), refaites comme les replis.
		const decrire = () => {
			const sonde = document.createElement("div");
			sonde.style.cssText = "position:fixed;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";
			document.body.append(sonde);
			const { paddingTop: zone, paddingBottom: zoneBas } = getComputedStyle(sonde);
			sonde.remove();
			const racine = document.documentElement;
			const mode = matchMedia("(display-mode: standalone)").matches || navigator.standalone ? "installée" : "navigateur";
			const repli = racine.hasAttribute("data-sous-barre-etat") ? "repli" : "sans repli";
			const bas = racine.style.getPropertyValue("--bas-manquant") || "0";
			bandeau.textContent = `Review · ${self.REVIEW} · ${mode} · zone ${zone}/${zoneBas} · ${innerHeight}/${screen.height} · ${repli} · bas ${bas}`;
		};
		decrire();
		for (const evenement of ["load", "pageshow", "resize"]) addEventListener(evenement, decrire);
		setInterval(decrire, 2000);
		bandeau.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:1000;padding:2px 8px;border-radius:6px;background:#b45309;color:#fff;font:12px system-ui,sans-serif;pointer-events:none";
		document.body.append(bandeau);
	});
}
self.EMPREINTE_APP = "6f05dec0a6f8";
self.FICHIERS_APP = ["./","app.js","bulletins.css","choix-mois.css","comptes.css","config.js","dialogues.css","fiches.css","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/icon.svg","index.html","manifest.webmanifest","ordinateur.css","pages.css","soldes.css","style.css","version.js","../shared/base.css","../shared/config.js","../shared/vendor/qrcode.min.js"];
