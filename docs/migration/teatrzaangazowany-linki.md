# Linki do `teatrzaangazowany.dramaway.pl` w treściach nowej strony

Stan na 2026-11-26. Przeszukane: wszystkie dokumenty w Sanity (`production`, 138 dokumentów, łącznie ze szkicami) oraz HTML opublikowanych stron.

## Wniosek w skrócie

- **Żadna treść nowej strony nie kieruje do pliku** (PDF, obrazka, załącznika) w domenie `teatrzaangazowany.dramaway.pl`. Wszystkie linki prowadzą do podstron starego portalu (metody, ludzie, projekty, publikacje).
- **Na stronie widać 5 takich linków na 3 podstronach.** Jeden z nich prowadzi do innej domeny, `www.teatrzaangazowany.pl`, i już nie działa (błąd 502).
- Każdy z tych 5 linków ma odpowiednik na nowej stronie, więc można je podmienić bez przenoszenia treści.
- Pozostałe 19 linków jest w treściach, których strona nie wyświetla (szczegóły niżej).
- Po podmianie 5 linków wyłączenie starego hostingu nie zepsuje nic na nowej stronie. Stary portal przestanie wtedy działać tylko dla osób, które wchodzą na niego bezpośrednio, np. z wyszukiwarki.

Stary portal nadal działa (odpowiada 200). Przy kilku zapytaniach pod rząd odpowiada 429 (zbyt wiele zapytań), więc nie dało się sprawdzić każdego adresu z osobna.

## Linki widoczne na stronie

| Podstrona | Tekst linku i kontekst | Stary adres | Propozycja podmiany |
|---|---|---|---|
| [/projekty/teatr-codzienny](https://fundacja.dramaway.pl/projekty/teatr-codzienny) | „tutaj” w opisie Teatru ze Społecznością | `teatrzaangazowany.dramaway.pl/metody/teatr-zaangazowany-spolecznie/teatr-ze-spolecznoscia` | `/baza-wiedzy#metody` |
| [/projekty-zakonczone](https://fundacja.dramaway.pl/projekty-zakonczone) | nagłówek „WIELOGŁOS – program profilaktyki alkoholowej” | `teatrzaangazowany.dramaway.pl/projekty/wieloglos-program-profilaktyki-alkoholowej` | `/projekty/wieloglos` |
| [/projekty-zakonczone](https://fundacja.dramaway.pl/projekty-zakonczone) | „Koordynator projektu – Aldona Żejmo-Kudelska” | `teatrzaangazowany.dramaway.pl/ludzie/aldona-zejmo-kudelska` | `/zespol/aldona-zejmo-kudelska` |
| [/projekty/art-generacje](https://fundacja.dramaway.pl/projekty/art-generacje) (posłowie) | „2017 – Art Generacje 2015-16 – międzypokoleniowy projekt edukacji kulturalnej…” (adres wklejony jako tekst linku) | `teatrzaangazowany.dramaway.pl/czytelnia/publikacje/art-generacje-2015-16-…` | `/czytelnia/art-generacje-2015-16-miedzypokoleniowy-projekt-edukacji-kulturalnej-jako` (PDF w Sanity) |
| [/projekty/art-generacje](https://fundacja.dramaway.pl/projekty/art-generacje) (posłowie) | „2016 – publikacja o metodzie Teatru Ze Społecznością” | `www.teatrzaangazowany.pl/czytelnia/publikacje/teatr-ze-spolecznoscia-jako-teatr-zmiany-…` — **nie działa (502)** | `/czytelnia/teatr-ze-spolecznoscia-jako-teatr-zmiany-publikacja-drama-way-2016` (PDF w Sanity) |

Na [/fundacja](https://fundacja.dramaway.pl/fundacja), w historii, jest zdanie „Rozwijamy portal teatrzaangazowany.dramaway.pl”. To zwykły tekst bez linku i opis tego, co się działo w danym roku, więc może zostać.

## Linki w treściach, których strona nie wyświetla

Te linki są w Sanity, ale odwiedzający ich nie zobaczą. Trzeba o nich pamiętać, jeśli któraś z tych treści wróci na stronę.

- **Strona `teatr-codzienny` (`page-drupal-34`)**: 13 linków (opisy metod, scenariusz „Marzenia marzeniami”, osoby z zespołu). Adres `/teatr-codzienny` przekierowuje na projekt o tym samym slugu, więc ta strona się nie wyświetla. To pozostałość po migracji z Drupala, a jej treść jest już w projekcie.
- **Strona `to-mi-gra` (`page-drupal-40`)**: 5 linków (publikacja, projekt, osoby). Sytuacja taka sama: adres przekierowuje na projekt `to-mi-gra`.
- **Publikacje `publikacja-mi-gra` i `hidzra-marta-fortowska`**: po 1 linku w treści. Te publikacje otwierają się od razu jako PDF, więc treść ze stroną nie jest pokazywana. Link w `publikacja-mi-gra` prowadzi do `www.teatrzaangazowany.pl` i nie działa.

Dwie strony-pozostałości (`page-drupal-34`, `page-drupal-40`) można usunąć z Sanity albo zostawić jako źródło. Nie mają wpływu na stronę.

## Do przekazania Fundacji

> Sprawdziliśmy, czy nowa strona korzysta z plików lub stron starego portalu teatrzaangazowany.dramaway.pl. Plików nie używa wcale. Na nowej stronie było 5 linków do starego portalu (na podstronach Teatr Codzienny, Projekty zakończone i Art Generacje). Jeden z nich już nie działał. Wszystkie mają odpowiedniki na nowej stronie: [podmieniamy je / proponujemy je podmienić]. Po tej zmianie wyłączenie starego hostingu nie wpłynie na nową stronę.
>
> Do decyzji po Państwa stronie: czy stary portal teatrzaangazowany.dramaway.pl ma dalej działać jako archiwum. Część jego treści (np. sylwetki „ludzi teatru”, opisy metod) nie została przeniesiona na nową stronę. Jeśli portal ma zostać wyłączony, warto zdecydować, czy któreś z tych treści trzeba wcześniej przenieść. Stary hosting obsługuje też pocztę @dramaway.pl, więc i tak nie można go wyłączyć od razu.
