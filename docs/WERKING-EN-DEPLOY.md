# Werking en deploy: software.vancoli.be

Laatst nagekeken op 30 december 2026. Deze repo is openbaar: accountnamen, serveradressen en paden staan hier bewust niet in.

> **Deze site verwijst sinds 30 december 2026 door naar https://vancoillielabs.be en de deploy staat uit.** Een push zet niets meer online. De uitleg hieronder beschrijft hoe het werkte en geldt weer als je de site terugzet.
>
> - **Doorverwijzing:** de `.htaccess` in de map van de site op de server. Die wijkt nu af van de versie in deze repo.
> - **Terugzetten:** zet de workflow weer aan met `gh workflow enable deploy-static-site.yml` en start hem. De workflow zet dan alle bestanden opnieuw online, ook de `.htaccess` uit deze repo. Controleer dat laatste op de server.
> - De bestanden van de oude site zijn op 30 december 2026 van de server gewist, op de `.htaccess` na. Verwijder die en het subdomein niet: dan stopt de doorverwijzing.

## Wat het is

De site van Vancoillie Studio, met de apps, de software en de websitepakketten, in het Nederlands en Engels. Het is een Next.js-site die als gewone HTML-bestanden online staat. Er is geen database, geen servercode en geen cronjob.

## Waar het online staat

| URL | Waar | Wie zet het online |
| --- | --- | --- |
| https://software.vancoli.be | Eigen map bij Hostinger | GitHub Actions in deze repo |

Die map wordt gedeeld met de pagina https://vancoli.be/software/ van de VANCOLI-site. Daarom zijn er twee startpagina's:

- `index.html` is van de VANCOLI-site;
- `studio-index.html` is van deze site.

De [`.htaccess`](../.github/hosting/software-subdomain.htaccess) toont `studio-index.html` alleen op `software.vancoli.be`. Behoud die scheiding als je een van beide deploys aanpast.

## Opbouw van de repo

| Pad | Wat |
| --- | --- |
| `app/` | Nederlandse pagina's; de Engelse staan in `app/en/` |
| `components/ui/` | Onderdelen van de pagina's |
| `lib/i18n.ts` | De meeste teksten en links, in beide talen |
| `lib/routes.ts` | Adressen van de pagina's |
| `public/` | Beelden en iconen |
| `.github/hosting/` | De `.htaccess` die mee online gaat |
| `.github/workflows/deploy-static-site.yml` | De deploy |

## Lokaal draaien

Nodig: Node 22 (de versie van de workflow).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # schrijft de site naar out/
```

## Zo gaat een wijziging online

**Wanneer:** bij elke push naar `main`, ook als alleen documentatie wijzigt. Met de hand kan via **Actions → Deploy software.vancoli.be → Run workflow**.

**Wat de workflow doet:**

1. Installeert de pakketten en bouwt de site naar `out/`.
2. Kopieert `out/` naar `deploy/`, hernoemt `index.html` naar `studio-index.html` en voegt de `.htaccess` toe.
3. Uploadt `deploy/` via FTPS op poort 21.

**Secrets in GitHub** (Settings → Secrets and variables → Actions):

| Secret | Waarvoor |
| --- | --- |
| `FTP_SERVER` | FTP-server van Hostinger |
| `FTP_USERNAME` | FTP-account dat alleen in de map van deze site start |
| `FTP_PASSWORD` | Wachtwoord van dat account |

De waarden vind je in Hostinger bij de FTP-accounts van `vancoli.be`. Is een wachtwoord ooit gedeeld of op een schermafbeelding te zien geweest, vervang het dan.

**Wat blijft staan op de server:** de uploadactie houdt in een eigen bestand bij wat zij zelf heeft geplaatst (`state-name` in de workflow). Alleen die bestanden wijzigt of verwijdert ze. De `index.html` van de VANCOLI-site blijft dus staan. Wijzig `state-name` niet zonder reden.

**Nakijken:** de run is groen in het tabblad Actions. Open daarna https://software.vancoli.be en https://vancoli.be/software/. Ze moeten elk hun eigen pagina tonen.

**Terugzetten:**

```bash
git revert <commit>
git push origin main
```

De vorige versie staat online zodra de workflow klaar is.

### Opnieuw opzetten bij een nieuwe host

1. Laat `software.vancoli.be` naar de map van de site wijzen en zet HTTPS aan.
2. Maak een FTP-account dat in precies die map start.
3. Zet de drie secrets in GitHub.
4. Start de workflow.

## Externe diensten

De site linkt naar de App Store, Google Play en sociale media. Contact loopt via een maillink. Er zijn geen API-sleutels nodig.

## Problemen oplossen

| Wat je ziet | Wat je doet |
| --- | --- |
| `550 SSL/TLS required on the control channel` | De upload is niet versleuteld. Zet `protocol: ftps` terug in de workflow. Hostinger weigert onversleutelde FTP vanaf 6 januari 2027. |
| Aanmelden op FTP lukt niet | Kijk `FTP_USERNAME` en `FTP_PASSWORD` na. |
| Certificaatfout over de servernaam | `security: loose` in de workflow vangt dit op. De uitleg staat in de workflow zelf. |
| `software.vancoli.be` toont de VANCOLI-pagina | De `.htaccess` of `studio-index.html` ontbreekt. Start de workflow opnieuw. |

## Bekende aandachtspunten

- De namen Vancoillie Studio en Vancoli verdwijnen geleidelijk ten voordele van Vancoillie Labs (https://vancoillielabs.be; de naam is voorlopig). Deze site verwijst daar sinds 30 december 2026 naar door.
- `vancoilliestudio.be` bestaat niet meer. In `lib/i18n.ts` wijzen nog vier links naar `invoxa.vancoilliestudio.be`. Het nieuwe adres is https://invoxa.vancoillielabs.be.
- `components/ui/websites-page.tsx` en `components/ui/website-examples.tsx` linken naar `vancoillie-ithulp.be`, dat niet antwoordt. De site van Vancoillie IT Hulp is https://vancoillieithulp.be.
