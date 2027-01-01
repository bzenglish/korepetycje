# Kajet

**Kajet** to darmowa aplikacja dla korepetytorów: uczniowie, kalendarz lekcji, płatności, pakiety i notatki z zajęć.
Działa w przeglądarce na iPhonie, iPadzie, Androidzie, Windows i Macu, także bez internetu.

**👉 Otwórz program: [bzenglish.github.io/korepetycje](https://bzenglish.github.io/korepetycje/)** – możesz od razu wypróbować wersję demo, bez konta i bez Dropboxa.

## Jak to działa

- **Ta strona zawiera tylko kod aplikacji.** Nie ma tu żadnych danych uczniów.
- **Dane każdego korepetytora są w jego własnym Dropbox**, w osobnym folderze aplikacji.
- **Dane są szyfrowane (AES-256) hasłem korepetytora na jego urządzeniu**, zanim cokolwiek trafi do internetu. Dropbox, GitHub ani nikt inny nie odczyta ich bez hasła.
- **Z jednej strony może korzystać kilku korepetytorów.** Każdy ma własne konto Dropbox, własną aplikację Dropbox (własny klucz) i własne hasło, więc dane są całkowicie rozdzielone.
- **Bez internetu aplikacja działa dalej**, a zmiany wysyła sama, gdy wróci połączenie.

---

## Dla nowego korepetytora: konfiguracja (jednorazowo, ok. 10 minut)

**🧪 Chcesz najpierw wypróbować?** Otwórz stronę aplikacji i na ekranie pierwszej konfiguracji kliknij **„Wypróbuj wersję demo”**. Aplikacja uruchomi się z przykładowymi uczniami, bez Dropbox i bez hasła. Demo nic nie zapisuje w chmurze, a zmiany znikają po zamknięciu karty przeglądarki (odświeżenie strony ich nie kasuje). Nie wpisuj w demo prawdziwych danych uczniów. Link dla rodzica działa w demo tylko jako „📸 Migawka”. Gdy zechcesz zacząć naprawdę, kliknij **„Zakończ demo i skonfiguruj Dropbox”** i przejdź do kroków poniżej.

### 1. Utwórz własną „aplikację” w Dropbox

Dropbox bywa po polsku albo po angielsku, więc podaję obie nazwy: „polska” / „English”.

1. Jeśli nie masz konta Dropbox, załóż darmowe na https://www.dropbox.com
2. Wejdź na https://www.dropbox.com/developers/apps i kliknij **„Utwórz aplikację” / „Create app”**.
3. Wybierz:
   - **„Dostęp w określonym zakresie” / „Scoped access”**,
   - **„Folder aplikacji” / „App folder”**. To ważne: aplikacja widzi wtedy tylko swój folder, a nie Twoje pozostałe pliki. Nie wybieraj „Full Dropbox”.
   - **Nazwa** musi być unikalna na świecie, np. `Korepetycje-XY-2027`, gdzie XY to Twoje inicjały.
4. Zakładka **„Uprawnienia” / „Permissions”**, sekcja „Zakresy indywidualne” / „Individual Scopes”. Ustaw dokładnie tak:

   | Uprawnienie | Ustawienie |
   |---|---|
   | account_info.write | ☐ **odznacz** |
   | account_info.read | ☑ zostaw (szare, wymagane przez Dropbox) |
   | files.metadata.write | ☐ puste |
   | files.metadata.read | ☑ **zaznacz** |
   | files.content.write | ☑ **zaznacz** |
   | files.content.read | ☑ **zaznacz** |
   | sharing.write | ☑ **zaznacz** (potrzebne tylko do linku dla rodzica) |
   | sharing.read | ☑ **zaznacz** (j.w.) |
   | wszystkie pozostałe | ☐ puste |

   Kliknij **„Zapisz zmiany”** u góry strony (w starszym wyglądzie: **„Prześlij” / „Submit”** na samym dole). Bez tego połączenie nie zadziała.
5. W menu po lewej kliknij **„Poświadczenia” / „Credentials”** (ikona klucza). Z kolumny **„Klucz”** skopiuj klucz aplikacji: ciąg ok. 15 małych liter i cyfr. Stan „Projektowanie” jest w porządku.
   - **„Klucz tajny” / „App secret” nie jest potrzebny.** Nigdzie go nie wpisuj i nikomu nie podawaj.
   - Zakładka „Ustawienia” (Domeny, Webhooki) nie jest potrzebna, nic tam nie wpisuj.
   - Na jednym koncie Dropbox wystarczy **jedna** aplikacja Korepetycje.

### 2. Pierwsze uruchomienie (komputer)

1. Otwórz adres tej aplikacji, czyli adres strony GitHub Pages tego repozytorium.
2. Wklej **swój** klucz aplikacji i kliknij **„Zapisz klucz”**.
3. Kliknij **„1. Otwórz Dropbox”**, zaloguj się na **swoje** konto Dropbox i kliknij **„Zezwól”**. Dropbox pokaże kod: skopiuj go.
4. Wróć do aplikacji, wklej kod i kliknij **„3. Połącz”**.
5. Wybierz, jak zacząć: z przykładowymi danymi, od pustej aplikacji albo z kopii zapasowej.
6. Ustaw hasło i **zapisz je w bezpiecznym miejscu**, np. w menedżerze haseł. Hasła nie da się odzyskać ani zresetować.

### 3. Kolejne urządzenia (iPhone, drugi komputer)

Na pierwszym urządzeniu wejdź w Ustawienia → **„🔗 Kopiuj link dla nowego urządzenia”** i wyślij ten link sobie, np. w notatce. Link zawiera **Twój** klucz, więc nie trzeba go przepisywać. Jest Twój: otwieraj go tylko na swoich urządzeniach.

**iPhone / iPad:**
1. Otwórz link w **Safari**.
2. Kliknij „Udostępnij” (kwadrat ze strzałką), potem **„Do ekranu początkowego”** i „Dodaj”.
3. Uruchom aplikację **z ikony** na ekranie i dopiero tam połącz się z Dropbox. iPhone trzyma aplikację z ikony osobno od Safari.
4. „1. Otwórz Dropbox” → zaloguj się → „Zezwól” → przytrzymaj kod palcem → „Kopiuj” → wróć do aplikacji → wklej kod → „3. Połącz” → wpisz hasło.

**Windows / Mac:** otwórz link w Chrome, Edge lub Safari i połącz się tak samo. W Chrome i Edge możesz kliknąć „Zainstaluj” na końcu paska adresu. Na Macu w Safari: Plik → „Dodaj do Docka”.

**Jedna przeglądarka to jeden korepetytor.** Jeśli dwie osoby używają tego samego komputera, niech każda korzysta z innej przeglądarki albo z osobnego profilu przeglądarki.

---

## Codzienne używanie

- **Każda zmiana zapisuje się od razu** w Twoim Dropbox.
- **Zmiany z innego urządzenia** pojawiają się same w ciągu kilkunastu sekund.
- **Żółta informacja „otwarta także na urządzeniu…”** oznacza, że aplikacja jest otwarta na dwóch urządzeniach naraz. Wtedy pracuj na jednym.
- **Bez internetu** pracujesz normalnie. Zmiany wysyłają się same, gdy wróci połączenie.
- **Jeśli w międzyczasie zmieniono dane na innym urządzeniu**, aplikacja zapyta, którą wersję zachować. Druga nie przepada, tylko trafia do folderu `konflikty`.
- **Wybór ucznia przy nowej lekcji:** w polu „Uczeń” wpisz kilka liter imienia, nazwiska, przedmiotu lub klasy i naciśnij Enter (strzałkami wybierzesz innego z listy). Pod polem są też przyciski **„Ostatnio”** z uczniami, z którymi ostatnio były lekcje. Gdy dodajesz lekcję z profilu ucznia, jest on już wybrany; innego wybierzesz przyciskiem „Zmień ucznia”.
- **Wygląd – styl i kolory:** w Ustawieniach → „Wygląd” wybierasz **styl**, który zmienia cały wygląd aplikacji – położenie i kształt menu, wygląd i miejsce otwierania okien, kształt przycisków, czcionki i tło:
  - **Nowoczesny** (domyślny) – menu u góry, okna na środku.
  - **Zeszyt** – tło w kratkę, „odręczne” nagłówki, przyciski jak naklejki.
  - **Panel boczny** – menu w ciemnym panelu po lewej (na komputerze), okna wysuwają się z prawej jak szuflada.
  - **Szkło** – kolorowe tło, półprzezroczyste karty, pływający pasek u góry i menu jako „dok” z ikonami na dole ekranu, okna wyskakują na środku.
  - **Plakat** – grube czarne ramki i twarde cienie, menu jako duże zakładki na całą szerokość, okna wysuwają się od dołu.
  - **Tablica** – zielona tablica i kreda, menu jako drewniana półka na kredę na dole, przyciski „rysowane ręcznie”, okna jak kartka w linie przypięta pinezką.
  - **Terminal** – czarny ekran i zielona czcionka maszynowa, menu jako pasek klawiszy F1–F5 na dole, przyciski w [nawiasach], okna na cały ekran.

  Do stylów Nowoczesny, Zeszyt, Panel boczny i Szkło możesz dobrać **kolory** (Indygo, Morski, Zielony, Różany, Pomarańczowy, Grafitowy, Ciemny); Plakat, Tablica i Terminal mają własne kolory. Kolory przedmiotów się nie zmieniają, a wydruki są zawsze jasne. Wybór zapisuje się w danych korepetytora, więc działa na każdym jego urządzeniu.

  **Eksport i import wyglądu:** przyciski „⤓ Eksportuj wygląd do pliku” i „⤒ Importuj wygląd z pliku” (Ustawienia → Wygląd). Plik `wyglad-….json` zawiera tylko wygląd: styl, kolory, opcjonalnie kolory przedmiotów, logo i zdjęcie (zdjęcie domyślnie nie jest dołączane). Nie ma w nim żadnych danych uczniów ani lekcji, więc można go bezpiecznie przekazać innej osobie prowadzącej. Przy imporcie wybierasz, co wczytać; aplikacja sprawdza plik i pomija wszystko, co nie jest poprawnym ustawieniem wyglądu.
- **Logo i zdjęcie korepetytora:** w Ustawieniach → „Logo i zdjęcie” wybierasz plik (JPG, PNG lub WebP). Logo pojawia się w nagłówku aplikacji, na zestawieniu i regulaminie do druku oraz na stronie dla rodzica; zdjęcie – na stronie dla rodzica obok „Prowadzi:”. Obrazy są automatycznie zmniejszane i zapisywane razem z resztą danych, zaszyfrowane w Dropbox danego korepetytora – każdy ma własne logo i zdjęcie, nic nie trafia na GitHub.
- **Cennik ucznia:** w edycji ucznia ustawiasz domyślny czas i cenę lekcji, a w części **„Cennik dla innych długości lekcji”** możesz dodać inne pozycje, np. 45 min – 80 zł, 90 min – 140 zł. Każdy uczeń może mieć inny cennik. Przy dodawaniu lekcji cena wpisuje się sama po wybraniu ucznia i zmienia się razem z czasem trwania (dla długości spoza cennika – proporcjonalnie do ceny domyślnej). W lekcji grupowej każdy uczeń dostaje cenę ze swojego cennika. Cenę zawsze możesz zmienić ręcznie – wtedy aplikacja już jej nie nadpisze. Zmiana cennika nie zmienia cen lekcji, które już są w kalendarzu. **Lekcja bezpłatna** (np. próbna): w oknie lekcji, w części „Płatność”, zaznacz „🎁 Lekcja bezpłatna” – cena zmieni się na 0 zł, a lekcja nie będzie liczona jako zaległość.
- **Kilka przedmiotów u jednego ucznia** (np. matematyka i angielski): w edycji ucznia, pod linkami Meet/Drive, kliknij **„+ Dodaj kolejny przedmiot”**. Każdy przedmiot ma własny czas lekcji, cenę, cennik, kolor i (opcjonalnie) własne linki Meet/Drive – puste oznaczają te same co przy pierwszym przedmiocie. Przy dodawaniu lekcji pojawia się pole **„Przedmiot”**: po jego zmianie czas i cena wpisują się z cennika tego przedmiotu. Lekcja cykliczna i lekcja grupowa też zapamiętują przedmiot (w grupie aplikacja sama dobiera przedmiot pasujący do reszty grupy). „Poprzednia lekcja” pokazuje notatki z tego samego przedmiotu. Płatności, pakiety, regulamin i link dla rodzica są wspólne – rodzic widzi oba przedmioty na jednej stronie, z kolorowym oznaczeniem przy każdej lekcji. Gdy usuniesz przedmiot, jego lekcje przechodzą na pierwszy przedmiot (nic nie znika).
- **Lekcja cykliczna:** przy dodawaniu lekcji zaznacz „Lekcja cykliczna” i wybierz, jak często: **co tydzień**, **co 2 tygodnie**, **codziennie** albo **w dni robocze (pon–pt)**. Możesz podać datę końca; bez niej lekcje są tworzone pół roku do przodu i dopisywane automatycznie. Cykl zakończysz w profilu ucznia.
- **Lekcja grupowa:** „+ Dodaj lekcję” → **„👥 Lekcja grupowa – kilku uczniów naraz”**. Uczniów dodajesz wyszukiwarką: wpisz kilka liter imienia, nazwiska, przedmiotu lub klasy i naciśnij Enter (strzałkami wybierzesz innego z listy). Możesz też kliknąć **„Dodaj wszystkich znalezionych”** (np. po wpisaniu „matematyka kl. 8”) albo jednym kliknięciem wziąć **skład z ostatnich grup**. Ucznia usuwasz krzyżykiem przy jego imieniu. Każdemu ustawiasz cenę. W kalendarzu grupa jest jedną pozycją. Po lekcji kliknij **„✓ Wszyscy obecni”** i zmień tylko tych, których nie było. Notatki są wspólne, a w wierszu ucznia możesz dopisać uwagę tylko dla niego. Płatności i pakiety liczą się każdemu osobno.
- **Przerwa w zajęciach (urlop, choroba):** na ekranie Start lub w Kalendarzu kliknij **„🏖 Przerwa / urlop”**. Podajesz dni (od–do), powód widoczny dla rodziców (urlop, choroba albo „przerwa” bez podawania powodu) i opcjonalnie krótką informację, np. „Lekcje odrobimy w lutym”. Lekcje w tych dniach zostaną odwołane **bezpłatnie, z Twojej strony**, do wyboru: z dodaniem do „Do odrobienia” albo bez. Od razu pojawi się gotowy e-mail do rodziców wszystkich tych uczniów, wysyłany jako **UDW** (nikt nie widzi adresów innych). Rodzice z linkiem zobaczą u góry strony informację o przerwie, a przy lekcji powód odwołania. Dni przerwy są zakreskowane w kalendarzu i nie pojawiają się w wolnych terminach. Przerwę zmienisz lub usuniesz na ekranie Start – po usunięciu odwołane lekcje wracają jako zaplanowane.
- **Święta i dni wolne:** aplikacja zna polskie dni ustawowo wolne od pracy (także ruchome: Wielkanoc, Boże Ciało, Zielone Świątki; Wigilia od 2025 r.). Lekcje cykliczne w te dni są automatycznie odwołane – bezpłatnie, bez odrabiania, a rodzic widzi w swoim linku powód („dzień wolny – Boże Ciało”). W Kalendarzu święta są oznaczone 🎉. W Ustawieniach → „🎉 Święta i dni wolne” możesz wyłączyć tę funkcję albo odznaczyć święta, w które uczysz (np. Wigilia). Lekcje dodane ręcznie w święto zostają bez zmian, a odwołaną lekcję przywrócisz w jej oknie.
- **Scenariusze lekcji:** gotowe notatki (temat, praca domowa, plan na następne zajęcia) do wielokrotnego użycia. W oknie lekcji kliknij **„💾 Zapisz jako scenariusz”**, żeby zapisać obecne notatki, albo **„📋 Wstaw scenariusz”**, żeby wstawić gotowe – na górze listy są scenariusze z przedmiotu ucznia i ostatnio używane. Gdy lekcja ma już notatki, wybierasz: dopisać czy zastąpić. Działa też w lekcjach grupowych. Listę scenariuszy przeglądasz, edytujesz i usuwasz w Ustawieniach → „📋 Scenariusze lekcji”. Scenariusze są zapisywane razem z danymi (zaszyfrowane) i są w kopii zapasowej.
- **Materiały (pliki i linki):** w scenariuszu i w oknie lekcji (także grupowej) jest sekcja **„📎 Materiały”**. **„📎 Dodaj plik”** wgrywa PDF albo obraz (do 20 MB) do Twojego Dropboxa, do folderu aplikacji `/materialy` – osobno od danych, więc program nie zwalnia. **„🔗 Dodaj link”** dodaje link, np. do Dysku Google albo YouTube. Kliknięcie nazwy otwiera materiał. Wstawienie scenariusza do lekcji przenosi też jego materiały. Pliki nie są szyfrowane (to materiały do nauki – nie wgrywaj tam danych osobowych uczniów). Plik wgrany, ale niezapisany (Anuluj), oraz plik usunięty z listy, którego nie używa już żaden scenariusz ani lekcja, trafia do kosza Dropbox (można go odzyskać). Przy usuwaniu scenariusza możesz usunąć też jego pliki, a w Ustawieniach → „📋 Scenariusze lekcji” przycisk **„🧹 Usuń nieużywane pliki”** sprząta folder. Pliki działają tylko z połączonym Dropboxem (w demo – same linki).
- **Odwołanie jednej lekcji z powiadomieniem:** otwórz lekcję → Status **„Odwołana”** → Kto odwołał **„Ja”** → wpisz powód (opcjonalnie) → **Zapisz**. Od razu otworzy się gotowa wiadomość do rodzica z datą, godziną, powodem i informacją o odrobieniu. Treść możesz zmienić przed wysłaniem. Przy lekcji grupowej (**„✕ Odwołaj całą lekcję”** → **„Ja”** → Zapisz) wiadomość pójdzie do wszystkich rodziców jako UDW (ukryta kopia). Wiadomość możesz też przygotować przyciskiem **„✉ Powiadom o odwołaniu”** w oknie lekcji.
- **Lekcja do odrobienia:** przy odwołaniu lekcji zostaw zaznaczone **„↺ Do odrobienia”**. Lekcja trafi na listę w profilu ucznia i na ekranie Start. Kliknij tam **„Zaplanuj odrobienie”**. Jeśli lekcja była opłacona z góry, płatność sama przejdzie na nowy termin.
- **Kolory przedmiotów:** każdy przedmiot (matematyka, angielski itd.) ma własny kolor. Widać go jako pasek przy lekcjach w kalendarzu i na listach, w kółku z inicjałami ucznia i na stronie dla rodzica. Kolory dobierają się same; inny wybierzesz w Ustawieniach → **„Kolory przedmiotów”**. Status lekcji (zaplanowana, odbyła się, odwołana…) nadal pokazuje tło i etykieta.
- **Google Meet i Google Drive:** w edycji ucznia wpisz link do spotkania (Google Meet) i do folderu z materiałami (Google Drive). Dla zajęć grupowych linki wpisuje się w oknie lekcji grupowej – w cyklu obowiązują dla wszystkich lekcji tej grupy. Przycisk **„▶ Google Meet”** pojawia się przy zaplanowanych lekcjach, link trafia też do e-maila z przypomnieniem i na stronę rodzica. Folder w Google Drive trzeba udostępnić uczniowi/rodzicowi w samym Google Drive (np. „Każdy, kto ma link”) – aplikacja tylko podaje adres.
- **Zestawienie dla rodzica:** w profilu ucznia kliknij **„📄 Zestawienie”**. Wybierasz miesiąc i drukujesz (albo zapisujesz jako PDF), wysyłasz e-mailem lub kopiujesz tekst. To zestawienie, nie faktura.
- **Regulamin zajęć:** w Ustawieniach wybierz **„Utwórz regulamin”**. Aplikacja przygotuje wzór z Twoich ustawień: płatności, odwoływanie i odrabianie lekcji, zajęcia grupowe, ochrona danych (RODO). Tekst możesz dowolnie zmienić. W profilu ucznia wyślesz go e-mailem albo wydrukujesz do podpisu i zaznaczysz **„✓ Zaakceptowany”**. Gdy zmienisz regulamin, przy uczniach pojawi się informacja, że trzeba wysłać nową wersję. To wzór, nie porada prawna.
  Gdy w Ustawieniach → „Twoje dane i lekcje” zmienisz liczbę godzin na bezpłatne odwołanie albo opcję o płatnym późnym odwołaniu, aplikacja sama poprawi te zasady w § 3 regulaminu (także jeśli regulamin był ręcznie edytowany). Przy każdym „Zapisz ustawienia” liczba godzin w regulaminie jest wyrównywana do ustawień, nawet jeśli wcześniej się różniła i zapisze nową wersję – rodzice zobaczą w linku prośbę o akceptację zmian. Jeśli w Twoim regulaminie nie ma tych zdań, aplikacja poinformuje, że trzeba je poprawić ręcznie.
  Tak samo imię i nazwisko z Ustawień trafia do regulaminu (nagłówek i § 6 – administrator danych).
  **Wersje i zmiany:** każda zmiana treści zapisuje nową wersję regulaminu, a poprzednia zostaje w historii (w oknie regulaminu: „🕘 Historia wersji” z podglądem do druku). Przy zapisie możesz wpisać krótko **„Co zmieniono?”** – przy zmianach automatycznych (godziny odwołania, imię i nazwisko) opis dopisze się sam. Rodzic, który zaakceptował wcześniejszą wersję, zobaczy w linku ramkę **„🔎 Co się zmieniło”**: Twoje opisy zmian oraz zmienione punkty – stary tekst przekreślony na czerwono, nowy podświetlony na zielono – a pod spodem całą aktualną treść do ponownej akceptacji.
- **Limit działalności nierejestrowanej:** wybierz Podsumowanie → **„📒 Limit i ewidencja”**. Widzisz tam przychód w kwartale i ile zostało do limitu. Jest też ewidencja sprzedaży do druku lub CSV, z samymi datami i kwotami, bez danych uczniów. Gdy dojdziesz do 80% limitu, na ekranie Start pojawi się ostrzeżenie. Kwotę limitu każdy korepetytor wpisuje sam, raz w roku (225% płacy minimalnej, sprawdź na podatki.gov.pl). Gdy kwoty na bieżący rok brakuje, ekran Start o tym przypomina, a w grudniu przypomina o limicie na nowy rok. Sposób liczenia przychodu ustawisz w Ustawieniach.

### Link dla rodzica

Rodzic może w każdej chwili sprawdzić zajęcia swojego dziecka – bez logowania i bez instalowania aplikacji. Wystarczy, że otworzy link od Ciebie.

**Jednorazowe przygotowanie (dla każdego korepetytora):**

1. Wejdź na [dropbox.com/developers/apps](https://www.dropbox.com/developers/apps) i wybierz swoją aplikację.
2. Zakładka **„Uprawnienia” / „Permissions”** → zaznacz **sharing.write** (sharing.read zaznaczy się sam) → kliknij **„Zapisz zmiany”** u góry strony (w starszym wyglądzie: „Prześlij” / „Submit” na dole). Po zapisaniu przycisk robi się szary.
3. W aplikacji Korepetycje: Ustawienia → **„Połącz ponownie z Dropbox”** i zaloguj się jeszcze raz. Zrób to na każdym urządzeniu, z którego chcesz tworzyć linki – nowe uprawnienie działa dopiero po ponownym połączeniu.

Jeśli tego nie zrobisz, aplikacja przy próbie utworzenia linku sama pokaże tę instrukcję.

**Tworzenie linku:** profil ucznia → **„Utwórz link dla rodzica”**. Potem możesz go skopiować, wysłać e-mailem (do adresu ucznia/rodzica) albo otworzyć podgląd, żeby zobaczyć dokładnie to, co widzi rodzic.

**Co widzi rodzic:**
- u góry: jakie to korepetycje, imię i nazwisko ucznia oraz kto prowadzi zajęcia,
- linki do zajęć online (Google Meet) i materiałów (Google Drive) – osobno dla zajęć indywidualnych i dla każdej grupy,
- najbliższe zajęcia (ok. 4 miesiące do przodu) i odwołane terminy,
- odbyte zajęcia z poprzedniego i bieżącego miesiąca: temat, pracę domową i uwagę dla ucznia,
- zaległe płatności, dane do przelewu, pakiety (ile lekcji zostało) i lekcje do odrobienia,
- informację o przerwie w zajęciach (urlop, choroba) i powód odwołania lekcji,
- wolne terminy, jeśli je włączysz (poniżej),
- przyciski kontaktu z Tobą (WhatsApp, SMS, telefon, Messenger…), jeśli je włączysz (poniżej),
- regulamin zajęć.

**Czego rodzic nie widzi:** Twoich prywatnych notatek o uczniu z profilu, innych uczniów (przy zajęciach grupowych widzi tylko „zajęcia grupowe”), Twoich przychodów ani niczego spoza tego jednego ucznia. Rodzic niczego też nie może zmienić.

**Jak to działa:** dane ucznia są szyfrowane osobnym kluczem i zapisywane w Dropbox w folderze `rodzice/`. Klucz jest tylko w linku (w części po znaku `#`, której przeglądarka nie wysyła do żadnego serwera). Strona rodzica sama się aktualizuje – po każdej Twojej zmianie aplikacja w ciągu kilku sekund zapisuje nową wersję.

**Akceptacja regulaminu:** jeśli masz regulamin (Ustawienia → „Regulamin zajęć”), rodzic przy pierwszym wejściu w link zobaczy najpierw regulamin. Wpisuje swoje imię i nazwisko, zaznacza akceptację i dopiero wtedy widzi harmonogram. Później nie musi już akceptować – chyba że zmienisz regulamin, wtedy przy następnym wejściu zaakceptuje nową wersję. Strona rodzica nie może sama zapisać niczego w Twoim Dropbox, dlatego po akceptacji rodzic wysyła Ci gotowy e-mail z potwierdzeniem (na adres z Ustawień → „Twój e-mail”). Gdy go dostaniesz, w profilu ucznia kliknij **„✓ Zaakceptowany”** – od tej chwili rodzic nie zobaczy już prośby o akceptację, także na innym telefonie czy komputerze. Bez tego akceptacja jest zapamiętana tylko w przeglądarce, w której rodzic ją kliknął.

**Wolne terminy i prośba o termin:** w Ustawieniach → **„Wolne terminy dla rodziców”** zaznacz „Pokazuj…” i przyciskiem **„+ godziny”** ustaw, w które dni i godziny możesz prowadzić zajęcia (w jednym dniu może być kilka przedziałów). Wybierasz też, na ile tygodni do przodu pokazywać terminy, z jakim wyprzedzeniem (np. najwcześniej za 1 dzień), co ile minut może zaczynać się lekcja i jaka ma być przerwa między lekcjami. Rodzic widzi w linku listę wolnych godzin – długość lekcji to domyślny czas ucznia. Zajęte godziny (lekcje wszystkich uczniów) i dni przerw są pomijane automatycznie, a rodzic **nie widzi**, kto ma zajęcia w pozostałych godzinach. Między wolnymi godzinami widzi za to zajęcia swojego dziecka (📘 z godziną, np. „📘 17:00–18:00 · lekcja”), żeby łatwo dobrać termin obok nich. Po kliknięciu godziny rodzic może zaznaczyć „Na stałe – co tydzień” i kliknąć **„✉ Poproś e-mailem”** albo **„💬 Poproś przez WhatsApp”** – otworzy się gotowa wiadomość do Ciebie (e-mail na adres z Ustawień → „Twój e-mail”, WhatsApp – jeśli włączysz go w „Kontakt dla rodziców”; bez żadnego z nich terminy się nie pokazują). Nic nie rezerwuje się samo: lekcję dodajesz Ty, po potwierdzeniu. Lista odświeża się po każdej Twojej zmianie w aplikacji; godziny, które już minęły, strona rodzica ukrywa sama. Migawka nie zawiera wolnych terminów.

**Prośba o odwołanie lekcji:** przy każdej zaplanowanej lekcji rodzic widzi przycisk **„✕ Poproś o odwołanie”**. Otwiera się okno z zasadami odwoływania (z Twoich ustawień: ile godzin przed lekcją można odwołać bezpłatnie i czy późne odwołanie jest płatne) oraz z informacją, czy rodzic zdąży jeszcze odwołać bezpłatnie i do kiedy. Gdy jest już za późno, pojawia się czerwone ostrzeżenie: według regulaminu lekcja jest płatna (kwota albo lekcja z pakietu), a wysłać prośbę można dopiero po zaznaczeniu „Rozumiem, że lekcja będzie płatna”. Rodzic może dopisać powód i poprosić o odrobienie. Prośba trafia do Ciebie jako gotowa wiadomość przez WhatsApp, SMS lub e-mail (kanały z „Kontakt z osobą prowadzącą” albo Twój e-mail). To tylko prośba – lekcję odwołujesz w programie po jej otrzymaniu. Zasady ustawiasz w Ustawieniach → „Twoje dane i lekcje” (opcja o późnym odwołaniu i liczba godzin). Przycisk nie pokazuje się, gdy nie włączono żadnego kanału kontaktu, ani w migawce.

**Kontakt z Tobą:** w Ustawieniach → **„Kontakt dla rodziców”** wpisz numer telefonu i zaznacz, czym rodzic może się z Tobą skontaktować: **WhatsApp**, **SMS**, **Zadzwoń**, **Signal**, **E-mail** (adres z „Twój e-mail”). Możesz też wpisać nazwę profilu (albo wkleić link) z **Messengera**, **Telegrama** lub **Instagrama** oraz godziny, w których odpisujesz (np. „pon–pt 9:00–19:00”). Domyślnie wszystko jest wyłączone – pokaże się tylko to, co zaznaczysz lub wpiszesz. Rodzic widzi przyciski **„Kontakt z osobą prowadzącą”** na samej górze strony, w kolorowym nagłówku – w jednej linii pod „Prowadzi: …”, a przy każdej zaplanowanej lekcji link **„💬 Napisz w sprawie tej lekcji”** z datą i godziną w treści. WhatsApp i SMS otwierają się z gotowym początkiem wiadomości (z imieniem i nazwiskiem ucznia), Messenger, Telegram i Instagram otwierają samą rozmowę. Nic nie wysyła się samo – rodzic klika „Wyślij” w swoim komunikatorze. Pamiętaj, że numer i profile widzi każdy, kto ma link dla rodzica.

**Kto ma link, ten widzi dane** – wysyłaj go tylko rodzicowi lub opiekunowi.

- **„🔄 Nowy link”** – stary link przestaje działać, powstaje nowy (np. gdy link trafił do niewłaściwej osoby).
- **„Wyłącz link”** – rodzic traci dostęp, plik w Dropbox jest usuwany.
- Archiwizacja lub usunięcie ucznia automatycznie wyłącza jego link.
- **„📸 Migawka”** – link, w którym dane są zapisane w środku (też zaszyfrowane): zajęcia na 6 tygodni do przodu, płatności i praca domowa. Działa bez Dropbox, ale się nie aktualizuje. Przydaje się, gdyby zwykły link z jakiegoś powodu nie działał.

Uwaga: Dropbox nie gwarantuje oficjalnie bezpośredniego pobierania plików z linków udostępnionych w przeglądarce. Dziś działa; gdyby Dropbox to kiedyś zmienił, strona rodzica pokaże komunikat, a wtedy można wysyłać migawki.

### Gdzie są dane w Dropbox

W Dropbox: folder **Aplikacje** (lub **Apps**) → nazwa Twojej aplikacji:

| Plik / folder | Co zawiera |
|---|---|
| `dane.json` | wszystkie dane (zaszyfrowane) |
| `kopie/` | kopia z każdego dnia, ostatnie 60 dni |
| `konflikty/` | wersje odłożone przy konflikcie lub przy „zacznij od nowa” |
| `status/` | które urządzenia są teraz otwarte |
| `rodzice/` | dane dla linków rodziców (każdy plik zaszyfrowany osobnym kluczem) |

Każdą kopię można przywrócić: pobierz plik z Dropbox, potem w aplikacji Ustawienia → **„⤒ Wczytaj kopię…”**.

---

## Problemy

- **„Kod jest nieprawidłowy albo wygasł”**: kod z Dropbox jest jednorazowy i ważny kilka minut. Kliknij ponownie „Otwórz Dropbox”.
- **„This app has reached its user limit”**: klucz i konto Dropbox nie pasują do siebie, czyli klucz jest jednej osoby, a konto drugiej. Na ekranie łączenia sprawdź pokazany klucz i porównaj go ze swoim (Dropbox → Poświadczenia → Klucz). Jeśli się różni, kliknij „Zmień klucz aplikacji Dropbox”. Jeśli jest dobry, wyloguj się z Dropbox w tej przeglądarce i zaloguj na swoje konto. **Nie zwiększaj limitu użytkowników.**
- **Błąd uprawnień przy „Zezwól”**: sprawdź krok 1.4 (zaznaczenia i „Prześlij”), potem w aplikacji Ustawienia → „Połącz ponownie z Dropbox”.
- **Zmieniłeś uprawnienia w Dropbox po połączeniu urządzenia**: zmiana nie działa wstecz. Na każdym urządzeniu kliknij Ustawienia → „Połącz ponownie z Dropbox”.
- **„Połączenie z Dropbox wygasło lub zostało cofnięte”**: Ustawienia → „Połącz ponownie z Dropbox”. Niewysłane zmiany nie przepadną.
- **Zapomniane hasło**: nie da się go odzyskać. Na ekranie hasła kliknij „Nie pamiętam hasła” → „Zacznij od nowa z nowym hasłem”. Stary plik zostanie odłożony w folderze `konflikty`.
- **Zgubiony telefon**: w Dropbox wejdź w Ustawienia konta → „Połączone aplikacje” / „Connected apps” i odłącz swoją aplikację. Bez hasła dane i tak są nie do odczytania. Rozważ też zmianę hasła w aplikacji.
- **Urządzenie, którego już nie używasz**: Ustawienia → „Odłącz to urządzenie”.

---

## Dla właściciela repozytorium

- **Repozytorium zawiera 10 plików:** `index.html`, `rodzic.html` (strona dla rodzica), `sw.js`, `manifest.webmanifest`, `ikona.png`, `podglad.png` (obrazek podglądu linku na Facebooku i w komunikatorach), `LICENSE` (licencja), `README.md` (ta instrukcja) i pusty plik `.nojekyll`. Ten ostatni sprawia, że GitHub udostępnia README.md bez przeróbek, a aplikacja pokazuje tę instrukcję pod przyciskiem 📖 na ekranie konfiguracji. Plik `.github/FUNDING.yml` (w folderze `.github`) dodaje na GitHubie przycisk „Sponsor” z linkiem do wsparcia.
- **Klucz aplikacji Dropbox nie jest zapisany w repozytorium:** każdy korepetytor wpisuje swój przy pierwszej konfiguracji i zostaje on tylko na jego urządzeniu. (Dawny plik `konfiguracja.json` nie jest już potrzebny – jeśli jest w repozytorium, można go usunąć.)
- **Aktualizacja:** „Add file” → „Upload files” → przeciągnij nowe pliki → „Commit changes”. Po 1–2 minutach urządzenia dostaną nową wersję; czasem trzeba zamknąć i ponownie otworzyć aplikację. Dane w Dropbox się nie zmieniają.
- **GitHub Pages:** Settings → Pages → „Deploy from a branch”, `main`, `/ (root)`.

## Bezpieczeństwo i RODO

- **Szyfrowanie:** dane uczniów są wyłącznie w Dropbox korepetytora, zaszyfrowane (AES-256, klucz wyprowadzany z hasła przez PBKDF2) na jego urządzeniu.
- **Kompresja i wydajność:** przed zaszyfrowaniem dane są kompresowane (gzip), więc plik `dane.json` jest kilka–kilkanaście razy mniejszy, a zapis i otwieranie szybsze nawet przy setkach uczniów i dziesiątkach tysięcy lekcji. Starsze, nieskompresowane pliki otwierają się bez zmian i przy najbliższym zapisie same przechodzą na nowy format. Na karcie ucznia widać 40 ostatnich lekcji – resztę pokazuje przycisk „Pokaż całą historię”. Po aktualizacji odśwież aplikację na wszystkich urządzeniach (wymaga Chrome/Edge/Firefox lub Safari 16.4+).
- **Co jest w repozytorium:** tylko kod. Brak danych, haseł i tajnych kluczy. Klucz aplikacji Dropbox nie jest tajny: bez logowania do Dropbox i bez hasła do danych nic nie daje.
- **Zakres dostępu:** aplikacja ma dostęp tylko do własnego folderu w Dropbox. Uprawnienie do udostępniania (sharing) służy tylko do linków dla rodziców i dotyczy wyłącznie plików w folderze `rodzice/`.
- **Link dla rodzica:** dane jednego ucznia, zaszyfrowane osobnym losowym kluczem, który jest tylko w linku. Ani Dropbox, ani GitHub nie widzą klucza. Link można w każdej chwili wyłączyć.
- **Minimalizacja danych:** wpisuj tylko dane potrzebne do zajęć. U uczniów niepełnoletnich podawaj kontakt do rodzica lub opiekuna.
- **Ochrona przed obcymi skryptami (CSP):** obie strony mają politykę bezpieczeństwa treści. Program nie ładuje żadnych zewnętrznych skryptów, czcionek ani statystyk, a może łączyć się tylko z Dropboxem (oraz z GitHubem po instrukcję). Strona rodzica może pobrać wyłącznie zaszyfrowany plik z Dropbox i nie wczytuje niczego z zewnątrz – nawet gdyby ktoś znalazł błąd w wyświetlaniu danych, nie wyśle ich ani klucza z linku na obcy serwer.
- **Unieważnianie linku rodzica:** „Nowy link” albo „Wyłącz link” (oraz archiwizacja ucznia) usuwa zaszyfrowany plik w Dropbox – stary link od razu przestaje działać. Wyjątek: **„📸 Migawka”** ma dane zapisane w samym linku, więc działa zawsze i nie da się jej wyłączyć – wysyłaj ją tylko zaufanej osobie.

### Gdzie to sprawdzić w kodzie

Cały kod jest jawny: logika programu jest wewnątrz `index.html` (znaczniki `<script>`), strona rodzica w `rodzic.html`, praca bez internetu w `sw.js`. Nie ma innych plików z kodem ani zewnętrznych bibliotek.

| Co | Gdzie (nazwa funkcji) | Szczegóły |
|---|---|---|
| Klucz z hasła | `deriveKey` w `index.html` | PBKDF2, SHA-256, 250 000 powtórzeń, losowa sól 16 bajtów |
| Szyfrowanie danych | `encryptStr` / `decryptObj` w `index.html` | AES-GCM 256 bit, nowy losowy IV (12 bajtów) przy każdym zapisie, gzip przed szyfrowaniem |
| „Zapamiętaj hasło” | `rememberedKey` w IndexedDB | zapisywany jest klucz jako nieeksportowalny obiekt przeglądarki, nie hasło |
| Link rodzica | `parentUpload` / `snapshotLink` w `index.html`, `decrypt` w `rodzic.html` | osobny losowy klucz AES-GCM 256 bit na ucznia, tylko w części linku po `#` (nie trafia do serwera); nowy IV przy każdym zapisie |
| Logowanie do Dropbox | `dbxAuthUrl` / `dbxToken` w `index.html` | OAuth z PKCE, bez sekretu aplikacji; token tylko w pamięci przeglądarki korepetytora |
| Wyświetlanie danych | `esc` w obu plikach | cały tekst z danych jest zabezpieczany przed wstawieniem HTML; linki tylko `https://`, obrazki tylko `data:image` |
| Pamięć offline | `sw.js` | zapisuje tylko pliki aplikacji z tej samej strony – nigdy danych ani odpowiedzi z Dropbox |

## Wyszukiwarki (Google)

Strona programu ma opis i dane strukturalne dla wyszukiwarek. Pod ekranem pierwszej konfiguracji (gdy nie podano jeszcze klucza Dropbox) jest sekcja **„O programie”** – krótki opis, funkcje i częste pytania. Osoby, które mają już połączony Dropbox, jej nie widzą. Link dla rodzica (rodzic.html) jest wyłączony z wyszukiwarek.

Aby strona szybciej pojawiła się w Google, można ją zgłosić w Google Search Console (search.google.com/search-console) – dodać adres strony i poprosić o zindeksowanie.

## Wesprzyj projekt

Program jest darmowy i taki zostanie. Jeśli oszczędza Ci czas, możesz dobrowolnie postawić autorowi kawę: **[buycoffee.to/bzenglish](https://buycoffee.to/bzenglish)** ☕

## Licencja

Program jest udostępniony na licencji **GNU AGPL-3.0 z dodatkowymi warunkami** (pełna treść w pliku [LICENSE](LICENSE)). W skrócie:

- Możesz za darmo używać programu, kopiować go, zmieniać i udostępniać innym – także na własnej stronie (np. GitHub Pages).
- Jeśli udostępniasz program lub jego zmienioną wersję (również jako stronę w internecie), musisz udostępnić jej kod źródłowy na tej samej licencji.
- **Na stronie musi pozostać widoczny napis z linkiem do oryginalnego repozytorium**: „📚 Kajet – darmowy program open source · kod źródłowy: github.com/bzenglish/korepetycje” – w aplikacji i na stronie dla rodzica. Nie wolno go usuwać, ukrywać ani zmieniać linku.
- Zmieniona wersja musi być oznaczona jako zmieniona (np. „zmodyfikowana wersja – <nazwa>”) i nie może udawać oryginału.
- Program jest dostarczany „tak jak jest”, bez żadnej gwarancji.
