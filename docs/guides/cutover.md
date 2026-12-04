# Cutover — przekazanie kont i premiera domeny

Stan na 2026-11-14 (sobota przed premierą). Domena `fundacja.dramaway.pl` jest już na Netlify, pod nią wisi zajawka. Premiera: **niedziela, 15 listopada 2026**.

Wszystkie konta należą do skrzynki `admin@dramaway.pl`. Hasła i kody odzyskiwania są w Bitwardenie Fundacji. Master password powinny znać co najmniej dwie osoby z Fundacji: jedno konto znane jednej osobie kończy się blokadą, gdy ta osoba odejdzie.

Role w Sanity: [sanity-roles.md](sanity-roles.md). Teksty prawne i statystyki: [cutover-foundation.md](cutover-foundation.md). Zajawka: [zajawka-premiera.md](zajawka-premiera.md). Manual dla redakcji: [../redakcja/README.md](../redakcja/README.md).

`centrum.dramaway.pl` zostaje osobną stroną i nie wchodzi w to przekazanie.

## Priorytety

Zasada: przed premierą tylko to, co psuje start albo jest widoczne dla odwiedzających. Reszta po premierze, w kolejności z listy.

### Przed premierą (sobota)

- [x] **`news-syrena` cofnięty do szkicu** (2026-11-14). To wypełniacz z makiety Figmy, jest opublikowany i trafia do kanału aktualności na stronie głównej.
- [x] **Merge PR #159** (polityka, regulamin, linki w stopce, nowy tekst przy formularzu kontaktowym).
- [x] **Formularz kontaktowy** (test 2026-11-14 OK): Netlify → Forms: formularz `contact` jest wykryty, powiadomienie e-mail ustawione na `biuro@dramaway.pl`. Test z linkiem podglądu (`?podglad=`): wiadomość dochodzi i nie wpada do spamu.
- [x] **Newsletter wyłączony** w Studio (ustawienia strony → newsletter) do czasu planu wysyłek Fundacji. Stara lista: 8 potwierdzonych adresów (reszta ~3850 to niepotwierdzony spam), zapisane poza repo.
- [x] Kopia treści: eksport datasetu 2026-11-14 (`private/sanity-snapshots/production-2026-11-14.tar.gz`, lokalnie u wykonawcy). Do skopiowania na dysk Fundacji.

### Dzień premiery (niedziela)

Jedna zmiana w Netlify (kontekst Production) i jeden deploy:

1. Usunąć `COVER_MODE` i `COVER_SECRET`.
2. Dodać `NEXT_PUBLIC_SITE_INDEX=true`. `NEXT_PUBLIC_SITE_URL` zostaje (`https://fundacja.dramaway.pl`), `NEXT_PUBLIC_UMAMI_WEBSITE_ID` też.
3. Trigger deploy → Deploy site.
4. Testy po wdrożeniu: strona główna i podstrony bez zajawki, `robots.txt` wpuszcza roboty i wskazuje sitemap, brak `noindex` w nagłówkach i HTML, `www` → apex, formularz kontaktowy, statystyki Umami.
5. Google Search Console: dodać domenę (weryfikacja rekordem TXT w DNS seohost), zgłosić `https://fundacja.dramaway.pl/sitemap.xml`.

Sekret zajawki był w linkach, historii przeglądarek i logach Netlify. Nie używać go ponownie.

Rollback: Netlify → Deploys → poprzedni deploy → Publish deploy. Treść: eksport datasetu.

### Pierwszy tydzień po premierze

1. **Mapa przekierowań 301** ze starych adresów Drupala (`node/N`, aliasy, landingi edycji, pliki `/sites/fundacja/files/…`). Źródło: zrzut bazy (`url_alias`, `redirect`, `file_managed`). Do tego czasu stare adresy dają 404; stare PDF-y z `/sites/fundacja/files/` dają 404 już od przepięcia DNS (10.11).
2. **Strona 404** w wyglądzie witryny (dziś domyślna strona Next.js), z linkami do głównych działów. Tania, a łagodzi okres przed mapą 301.
3. **Webhook Sanity** → `https://fundacja.dramaway.pl/api/revalidate` (stary adres `dramaway.netlify.app` działa, ale nie powinien zostać na stałe).
4. **Link w treści do starego PDF-a** „Teatr zaangażowany społecznie w Polsce. Teoria i praktyka” (`http://www.fundacja.dramaway.pl/sites/fundacja/files/…`) — podmienić na plik w Sanity.
5. **Newsletter**, gdy Fundacja będzie miała plan wysyłek: MailerLite (darmowy do 250 odbiorców) z podwójnym potwierdzeniem zapisu, klucz API jako sekret w Netlify, informacja pod polem e-mail z linkiem do polityki. Pierwsza wysyłka do 8 potwierdzonych adresów ze starej listy, z łatwym wypisaniem.
6. **Linki do `teatrzaangazowany.dramaway.pl`** — sprawdzone 2026-11-26, raport: [../migration/teatrzaangazowany-linki.md](../migration/teatrzaangazowany-linki.md). Treści nie korzystają z żadnych plików w tej domenie. Na stronie jest 5 linków do podstron starego portalu (jeden już nie działa), każdy ma odpowiednik na nowej stronie. Zostało: podmienić 5 linków w Studio i przekazać Fundacji wnioski (gotowy tekst w raporcie).
7. **Podgląd przy udostępnianiu (Open Graph / Twitter Card)** — poprawione w kodzie 2026-11-26. Przed zmianą każda strona udostępniała się z małą kwadratową ikoną 512×512 i tym samym opisem („Otwieramy na twórczość”), a strona główna miała tytuł „Fundacja Drama Way — Fundacja Drama Way”. Teraz każda podstrona ma własny tytuł, opis i zdjęcie 1200×630 (okładka projektu, zdjęcie z hero, pierwsze zdjęcie edycji, zdjęcie osoby). Gdy dokument nie ma zdjęcia, używany jest obrazek z ustawień strony (Studio → Ustawienia → udostępnianie), a gdy i tam go nie ma, zdjęcie z zajawki (`public/brand/share-default.jpg`). Po wdrożeniu: sprawdzić kilka adresów w Facebook Sharing Debugger (przycisk „Scrape again” czyści starą miniaturkę z pamięci Facebooka) i LinkedIn Post Inspector.
8. **Tytuły edycji z dopiskiem „— Fundacja Drama Way”**: 32 edycje (12 Art Generacje, 20 Teatr Codzienny) mają w polu tytułu pozostałość z Drupala, np. „2017: Pierwszy dzień wolności — Teatr Forum — Fundacja Drama Way”. Przy Teatrze Codziennym ten dopisek widać w nagłówku strony edycji, na liście edycji i w tytule karty przeglądarki. Usunąć końcówkę „— Fundacja Drama Way” (skrypt albo ręcznie w Studio).

### Później

- **Stary hosting seohost:** jest na nim poczta `@dramaway.pl` i `@fundacja.dramaway.pl`. Przed rezygnacją z hostingu trzeba przenieść pocztę.
- **Stary Drupal fundacji (7.79, bez poprawek bezpieczeństwa)** nadal działa pod `188.210.220.188`. Zarchiwizować i wyłączyć. Dostęp do panelu bez zmiany DNS: osobny profil Chrome z `--host-resolver-rules="MAP www.fundacja.dramaway.pl 188.210.220.188"`.
- **`teatrzaangazowany.dramaway.pl`** działa dalej na starym hostingu (seohost, 188.210.220.188) i linkuje do niej około 20 tekstów w Sanity. **Nie wyłączać starego hostingu**, dopóki te linki nie zostaną podmienione albo treści przeniesione.
- Prawnik Fundacji przegląda politykę i regulamin (około miesiąca). Poprawki w Studio, bez zmian w kodzie.
- Sprzątanie kont wykonawcy i role (sekcja Faza A niżej) — przy zakończeniu współpracy.
- CORS w Sanity Manage dla nowej domeny — tylko jeśli coś w przeglądarce zacznie odpytywać Sanity bezpośrednio. Dziś strona czyta Sanity po stronie serwera, więc nie jest potrzebny.

## Faza A — skrzynka i własność

Zrobione, poza sprzątaniem kont wykonawcy i rolami, które zostają na koniec współpracy.

### Skrzynka i DNS

- [x] `admin@dramaway.pl`, hasło i 2FA u Fundacji, wszystko w Bitwardenie (bitwarden.eu).
- [x] Dostęp do DNS `dramaway.pl` i `fundacja.dramaway.pl`: panel seohost. Strefy są dwie (osobno `dramaway.pl` i `fundacja.dramaway.pl`). Poczta `@fundacja.dramaway.pl` zostaje na starym serwerze (MX → `mail.fundacja.dramaway.pl`, osobny rekord A).

### GitHub

Repo jest na **koncie osobistym** `dramaway`, nie w organizacji: darmowy Netlify nie deployuje z prywatnych repo organizacji.

- [x] Konto GitHub `dramaway` na `admin@dramaway.pl`, 2FA. Repo `dramaway/dramaway.pl`, publiczne, ruleset „Ochrona main” (zmiany tylko przez PR z zielonym `check`).
- [x] Netlify deployuje ze `main`. Stary fork wykonawcy zarchiwizowany.
- [x] Sekrety Actions: `SANITY_AUTH_TOKEN` (deploy Studio) i `SANITY_STUDIO_UMAMI_SHARE_URL` (zakładka Statystyki). Studio wdraża się samo po zmianach w `apps/studio/**`.
- [x] Zmiany w kodzie: Copilot, patrz [../redakcja/zmiany-w-kodzie.md](../redakcja/zmiany-w-kodzie.md). `szaroale-pl` jako collaborator.
- [ ] Konto wykonawcy (`waether-the-strm`) usunięte z collaboratorów — na koniec współpracy.

### Netlify

- [x] Team na `admin@dramaway.pl`, 2FA, projekt w tym teamie.
- [x] Env (Production): `NEXT_PUBLIC_SANITY_*`, `NEXT_PUBLIC_SITE_URL=https://fundacja.dramaway.pl`, `SANITY_REVALIDATE_SECRET`, `COVER_MODE`, `COVER_SECRET`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID`. Bez `SANITY_API_WRITE_TOKEN`.
- [x] Deploy Previews publiczne (Visitor access → Public).
- [ ] Redakcja nie dostaje loginu do Netlify. Konto wykonawcy usunięte z teamu — na koniec współpracy.

### Sanity

Faktura i plan siedzą w **organizacji**, nie w roli Administrator projektu.

- [x] Projekt `tr2qdg9j` na organizacji Fundacji, plan non-profit (Growth).
- [ ] Rola Administrator **projektu** dla `admin@dramaway.pl`.
- [ ] Konto wykonawcy usunięte z projektu, jego tokeny (zapis, deploy) unieważnione w Manage → API → Tokens — na koniec współpracy.
- [ ] Token zapisu (`SANITY_API_WRITE_TOKEN`) tylko na czas konkretnego zadania, potem usuwać. Nigdy w env strony.
- [ ] Redakcję zapraszać na własne maile jako **Editor**, nigdy na `admin@dramaway.pl`.

## Faza B — prawo i treści

- [x] Polityka prywatności i regulamin opublikowane w Sanity 2026-11-14. Fundacja: teksty można publikować, prawnik przejrzy je później (około miesiąca). Poczta: SEOHOST Sp. z o.o. (Poznań). Wiadomości z formularza: 12 miesięcy od zakończenia korespondencji. Inspektora ochrony danych nie ma.
- [x] Wizerunek: zgody z formularzy warsztatów (przy osobach niepełnoletnich — rodzic albo opiekun); spektakle opisane jako wydarzenia zbiorowe, bez osobnych zgód. Zespół: prawnie uzasadniony interes.
- [x] Statystyki: Umami Cloud Hobby, region UE, konto `admin@dramaway.pl`. Pomiar działa od 2026-11-10 (także na zajawce). Zakładka Studio → Statystyki.
- [x] Linki w stopce i tekst przy formularzu kontaktowym — PR #159.
- [x] `news-syrena` do szkicu.
- [ ] Mapa 301 (patrz Priorytety, pierwszy tydzień).

## Zajawka

Szczegóły: [zajawka-premiera.md](zajawka-premiera.md). Kroki 1–4 zrobione, krok 5 to dzień premiery.

- [x] 1. Kod na `main`.
- [x] 2. `COVER_MODE=on` i `COVER_SECRET` w Netlify (wszystkie zakresy: bramka czyta je w czasie działania).
- [x] 3. Sprawdzenie na `dramaway.netlify.app`.
- [x] 4. DNS i TLS na `fundacja.dramaway.pl`.
- [ ] 5. Premiera: patrz „Dzień premiery” wyżej.

Jak działa bramka: `COVER_MODE=on` kieruje ruch publiczny na `/` (zajawka), inne ścieżki HTML dostają 302 na `/`. Przechodzą `/_next`, `/api` (w tym webhook) i ścieżki z rozszerzeniem pliku. `?podglad=<sekret>` ustawia ciasteczko podglądu na 30 dni; pusty albo zły parametr je kasuje. Nagłówki cache ustawia middleware.

## Faza C — domena

- [x] `fundacja.dramaway.pl` na Netlify od 2026-11-10: rekord A apex → `75.2.60.5`, `www` CNAME. Certyfikat Let's Encrypt (fundacja + www, odnawia Netlify). HTTP → HTTPS 301, HSTS.
- [x] Apex domeną główną, `www` aliasem. Przekierowanie `www` → apex (301, ta sama ścieżka i zapytanie) robi middleware, przed bramką zajawki i także po premierze.
- [x] `NEXT_PUBLIC_SITE_URL=https://fundacja.dramaway.pl`: canonical, `og:url` i `og:image` wskazują domenę.
- [x] `noindex` zależy tylko od `NEXT_PUBLIC_SITE_INDEX` (nagłówek z `next.config.ts`, meta, `robots.txt`). Nic nie jest na sztywno w `netlify.toml`.
- [ ] Search Console, mapa 301, webhook — patrz Priorytety.
