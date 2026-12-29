# Korepetycje

Aplikacja dla korepetytorów: uczniowie, kalendarz lekcji, płatności, pakiety i notatki z zajęć.
Działa w przeglądarce na iPhonie, iPadzie, Androidzie, Windows i Macu, także bez internetu.

## Jak to działa

- **Ta strona zawiera tylko kod aplikacji.** Nie ma tu żadnych danych uczniów.
- **Dane każdego korepetytora są w jego własnym Dropbox**, w osobnym folderze aplikacji.
- **Dane są szyfrowane (AES-256) hasłem korepetytora na jego urządzeniu**, zanim cokolwiek trafi do internetu. Dropbox, GitHub ani nikt inny nie odczyta ich bez hasła.
- **Z jednej strony może korzystać kilku korepetytorów.** Każdy ma własne konto Dropbox, własną aplikację Dropbox (własny klucz) i własne hasło, więc dane są całkowicie rozdzielone.
- **Bez internetu aplikacja działa dalej**, a zmiany wysyła sama, gdy wróci połączenie.

---

## Dla nowego korepetytora: konfiguracja (jednorazowo, ok. 10 minut)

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
   | wszystkie pozostałe | ☐ puste |

   Na samym dole strony kliknij **„Prześlij” / „Submit”**. Bez tego połączenie nie zadziała.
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

### Gdzie są dane w Dropbox

W Dropbox: folder **Aplikacje** (lub **Apps**) → nazwa Twojej aplikacji:

| Plik / folder | Co zawiera |
|---|---|
| `dane.json` | wszystkie dane (zaszyfrowane) |
| `kopie/` | kopia z każdego dnia, ostatnie 60 dni |
| `konflikty/` | wersje odłożone przy konflikcie lub przy „zacznij od nowa” |
| `status/` | które urządzenia są teraz otwarte |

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

- **Repozytorium zawiera 7 plików:** `index.html`, `sw.js`, `manifest.webmanifest`, `ikona.png`, `konfiguracja.json`, `README.md` (ta instrukcja) i pusty plik `.nojekyll`. Ten ostatni sprawia, że GitHub udostępnia README.md bez przeróbek, a aplikacja pokazuje tę instrukcję pod przyciskiem 📖 na ekranie konfiguracji.
- **`konfiguracja.json` zostaw z pustym kluczem:** `{ "dropboxAppKey": "" }`. Klucz wpisany tutaj byłby domyślny dla wszystkich korepetytorów. Każdy korepetytor używa swojego.
- **Aktualizacja:** „Add file” → „Upload files” → przeciągnij nowe pliki → „Commit changes”. Po 1–2 minutach urządzenia dostaną nową wersję; czasem trzeba zamknąć i ponownie otworzyć aplikację. Dane w Dropbox się nie zmieniają.
- **GitHub Pages:** Settings → Pages → „Deploy from a branch”, `main`, `/ (root)`.

## Bezpieczeństwo i RODO

- **Szyfrowanie:** dane uczniów są wyłącznie w Dropbox korepetytora, zaszyfrowane (AES-256, klucz wyprowadzany z hasła przez PBKDF2) na jego urządzeniu.
- **Co jest w repozytorium:** tylko kod. Brak danych, haseł i tajnych kluczy. Klucz aplikacji Dropbox nie jest tajny: bez logowania do Dropbox i bez hasła do danych nic nie daje.
- **Zakres dostępu:** aplikacja ma dostęp tylko do własnego folderu w Dropbox.
- **Minimalizacja danych:** wpisuj tylko dane potrzebne do zajęć. U uczniów niepełnoletnich podawaj kontakt do rodzica lub opiekuna.
