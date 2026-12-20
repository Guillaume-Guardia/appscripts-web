// Généré par scripts/publier-web.mjs : version de l'app, affichée dans le menu.
self.VERSION_APP = "1.179.0";
self.REVIEW = "PR #510 @ 6550b2b";
self.REVIEW_DOSSIER = "509";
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
self.EMPREINTE_APP = "3503d739fbdc";
self.FICHIERS_APP = ["./","app.js","config.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/icon.svg","index.html","manifest.webmanifest","polices/LICENCE.txt","polices/barlow-400.woff2","polices/barlow-600.woff2","polices/barlow-700.woff2","polices/barlow-condensed-700.woff2","signer.html","signer.js","style.css","version.js","../shared/base.css","../shared/config.js","../shared/vendor/qrcode.min.js"];
