# Endeavour: Hazatérés VR 2

Önálló, statikus WebGL 2 / WebXR projekt, nagyjából 1 perc 56 másodperces, automatikus repüléssel. A csomag nem igényel telepítést a headsetre, npm-et vagy külső CDN-t.

## GitHub Pages és Meta Quest 3

1. Bontsd ki a ZIP-et. Az `index.html`, a JavaScript- és CSS-fájlok, illetve az `assets/` mappa kerüljön a meglévő vagy egy új repó közzétett könyvtárába. Meglévő projektnél írd felül az azonos nevű fájlokat, a régi felesleges `world.js` és `vendor/` törölhető. A ZIP önmagában nem futtatható.
2. A repó `Settings → Pages` lapján válaszd a `Deploy from a branch` lehetőséget, majd például `main` és `/(root)`. Ha a repó már működött Pagesen, nem kell újra beállítanod. Az ingyenes csomaggal nyilvános repóban használható. [GitHub Pages útmutató](https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Nyisd meg a Pages által kiírt **HTTPS** címet közvetlenül a **Meta Quest Browserben**. A VR mód csak biztonságos környezetben indul. [MDN WebXR](https://developer.mozilla.org/docs/Web/API/XRSystem/requestSession).
4. Ülj le, nézz előre, majd válaszd a **Belépés VR-ba** gombot. **Ravasz**: külső kamera → pilótaülés → pilótafülke az ülések mögül. **Markolatgomb**: szünet/folytatás, megállás után újrajátszás. A hang a nyitóképernyőn kapcsolható be. Fizikai Quest 3-as próba nem történt.

Képernyőn: egérrel vagy érintéssel húzva körülnézés, `V` kamera, `Space` szünet, `R` újrakezdés. Az idővonal és a fejezetgombok szabadon használhatók. Helyben fejlesztéshez a könyvtár gyökeréből futtatható a `python -m http.server 8000`, majd megnyitható a `http://localhost:8000`.

## Mit modellez?

- A távoli Föld középpontja és sugara rögzített. A program szemenként számolja ki, hol metszi a látósugár a felszíni és felhőgömböt. A Föld látszólagos mérete tehát a repülőgép mozgásától változik, nincs skálázási animáció. Az alsó légkörben felhőkön keresztüli vizuális átmenet vezet a helyi, fiktív partvidéki futópályához.
- A pilótafülke térbeli geometria: két ülés, hat első ablak, felső és oldalsó panel, középkonzol és kilenc, élő telemetriát megjelenítő kék kijelző. A kapcsolók illusztratívak, nem kezelhetők.
- A pálya, a kezdőtávolság, a sebesség és a magasság stilizált. A start nem történelmileg pontos Space Shuttle-pálya. A projekt nem navigációs, fizikai vagy pilótaképző szimulátor.

## Vizuális források

Visual in this file was generated with Microsoft Copilot. A csomag Föld- és felhőtérképe, kapcsolópaneljei és a többi WebP-anyagtextúra generált vizuális illusztráció; nem valódi NASA-műholdadat, nem földrajzi referenciatérkép. A pilótafülke elrendezésének vizuális referenciája a felhasználó által mellékelt kép; az eredeti fotó nincs beágyazva.
