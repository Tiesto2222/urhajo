# Endeavour · Hazatérés VR

Körülbelül 96 másodperces, automatikus, kétkamerás, 3D WebXR-élmény. Ülő használatra készült. Nem igényel telepítést a headsetre, csomagkezelőt vagy CDN-t; a statikus projekt tartalmazza a futtatásához szükséges fájlokat.

## Közzététel a GitHub Pagesen

1. Bontsd ki a ZIP-et. Új, üres GitHub-repóba töltsd fel a kibontott tartalmat: az `index.html` kerüljön a repó gyökerébe az `assets/` és `vendor/` mellé. Ne csak a ZIP-fájlt töltsd fel. GitHub Free esetén ehhez nyilvános repót használj.
2. A repóban nyisd meg a **Settings → Pages** menüt. A **Source** legyen **Deploy from a branch**; válaszd a `main` ágat (vagy azt az ágat, ahová feltöltötted), a mappa legyen **`/(root)`**, majd **Save**.
3. A Pages beállításoknál megjelenő HTTPS címet nyisd meg a **Meta Quest Browserben**. A sima `github.com` repóoldal nem a futtatható oldal. A címen válaszd a **Belépés VR-ba** gombot, majd hagyd jóvá a böngésző kérését.
4. Fejmozgással nézhetsz körül. **Ravasz**: külső kamera/pilótafülke; **markolatgomb**: szünet/folytatás. Megállás után a **markolatgomb** újraindítja a repülést. A hang alapból ki van kapcsolva; a VR indítása előtt a nyitóképernyőn kapcsolható be.

### Képernyős nézet

Egérrel vagy érintéssel húzva nézhetsz körbe. `V`: nézetváltás, `Space`: szünet, `R`: újra. Az idővonalon és a fejezetgombokkal közvetlenül a belépéshez vagy a leszálláshoz ugorhatsz. Helyben fejlesztéshez futtasd ebben a könyvtárban a `python -m http.server 8000` parancsot, majd nyisd meg a `http://localhost:8000` címet. A fájl közvetlen megnyitása nem helyettesíti a webkiszolgálót.

### Ha a VR gomb nem aktív

Ellenőrizd, hogy a közzétett **HTTPS** Pages címen vagy, közvetlenül a friss **Meta Quest Browserben**, nem egy alkalmazáson belüli előnézetben. A fizikai headsetes kompatibilitást helyben kell ellenőrizni. Érdemes ülve kezdeni, és kellemetlenség esetén szüneteltetni vagy kilépni.

## Források és korlátok

- Visual in this file was generated with Microsoft Copilot. Az `assets/` négy eredeti generált anyagtextúrát tartalmaz; ezek nem eredeti NASA-fotók.
- A 3D geometria, az anyagok és a műszerek az Endeavour (OV-105) ihlette közelítések. A repülés időben sűrített, a magasság és a sebesség illusztratív. A nappali jelenet, a pálya és a környezet nem történeti rekonstrukció. Nem pilótaképző vagy aerodinamikai szimulátor.
- Referencia a hővédő csempékről: [NASA / National Archives, STS-134](https://nara.getarchive.net/media/s134e007943-sts-134-sts-134-idc-focused-inspection-of-tps-tiles-915361).
- [GitHub Pages közzétételi beállítások](https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). [WebXR API, MDN](https://developer.mozilla.org/docs/Web/API/XRSystem/requestSession).
- A mellékelt Three.js r170 MIT-licence a `vendor/THREE-LICENSE.txt` fájlban olvasható.
