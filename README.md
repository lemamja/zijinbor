# Serbia Zijin Copper, redizajn sajta (prototip)

Statički sajt (jedna HTML stranica + resursi). Nema potrebe za instalacijom ni build korakom.

## Objavljivanje na GitHub Pages

1. Napravite novi repozitorijum na GitHub-u (npr. `zijin-redesign`).
2. Otpremite sadržaj ovog foldera u koren repozitorijuma (`index.html`, folder `assets` i fajl `.nojekyll`).
   - Preko web interfejsa: *Add file, Upload files*, prevucite sve fajlove i folder `assets`, pa *Commit changes*.
3. Otvorite *Settings, Pages*. Pod *Build and deployment* izaberite *Deploy from a branch*, granu `main` i folder `/ (root)`, pa *Save*.
4. Za minut ili dva sajt je dostupan na `https://KORISNIK.github.io/zijin-redesign/`.

Sajt koristi relativne putanje, pa radi i na adresi sa podfolderom (`/zijin-redesign/`) i na sopstvenom domenu.
Sopstveni domen se podešava u *Settings, Pages, Custom domain*.

## Napomene

- Navigacija koristi `#/` rute, pa nije potrebna posebna konfiguracija servera.
- Fontovi se učitavaju sa jsDelivr CDN-a, zato je za ispravan prikaz potrebna internet veza.
- Forme (kontakt, prijava, žalbe, obaveštenja o konkursima) su demo i nisu povezane sa pravim servisom.
- Izbor u cookie baneru se čuva samo u pregledaču posetioca (localStorage).
- Hero video (`assets/video/hero.mp4`) ima oko 9 MB. GitHub dozvoljava fajlove do 100 MB.
