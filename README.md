<div align="center">

# my.ai studio

### Moje AI. Twój czas.

Strona-wizytówka my.ai studio: asystenci AI, którzy przejmują powtarzalną pracę w firmach.

**[▶ Zobacz stronę na żywo](https://miaugosia.github.io/myaistudio/)** · PL · ES · EN

<img src="zrzuty/komputer.png" alt="my.ai studio na komputerze" width="72%">&nbsp;&nbsp;<img src="zrzuty/telefon.png" alt="my.ai studio na telefonie" width="20%">

</div>

---

## Co wyróżnia tę stronę

### 🎙️ Asystent, z którym można porozmawiać głosem
Kliknij mikrofon i zapytaj na głos, np. *„Macie wolny termin w piątek?”*. Asystent zrozumie pytanie, odpowie na czacie i przeczyta odpowiedź **kobiecym głosem**. Prowadzi prawdziwą rozmowę: proponuje godziny, a po odpowiedzi *„tak, poproszę 16:30”* rezerwuje wizytę.
To mała próbka „sekretarki głosowej”, którą wdrażam w firmach. Działa w przeglądarce (Chrome, Edge), bez serwera i bez opłat.

<img src="zrzuty/asystent.png" alt="Rozmowa z asystentem" width="100%">

### 🌍 Trzy języki: polski, hiszpański, angielski
Jednym kliknięciem zmienia się cała strona, łącznie z wyszukiwarką branż, czatem i głosem asystenta. Prowadzę firmę w Hiszpanii, więc moi klienci mówią w różnych językach, a strona też.

### 🔍 „Wpisz swoją branżę”
Właściciel firmy wpisuje swoją branżę (np. *fryzjer*, *pizzeria*, *hydraulik*) i od razu widzi konkretne usprawnienia dla siebie, z szacunkiem odzyskanego czasu. Zaznacza, co mu się przyda, i jednym kliknięciem wysyła gotowe zapytanie. Wyszukiwarka zna 17 branż i rozumie nazwy w trzech językach.

<img src="zrzuty/branza.png" alt="Wyszukiwarka branż" width="100%">

### 🧮 Kalkulator oszczędności
Właściciel ustawia suwakami, ile ma dziennie wiadomości i telefonów, ile wizyt umawia i ile warta jest jego godzina. Od razu widzi, ile godzin i pieniędzy odzyska w miesiącu i w roku. Jednym kliknięciem wysyła wynik na WhatsApp. Waluta zmienia się razem z językiem (zł / €).

<img src="zrzuty/kalkulator.png" alt="Kalkulator oszczędności" width="100%">

### 💬 Kontakt bez szukania
Zielony przycisk WhatsApp jest widoczny na całej stronie. Okienko z gotową wiadomością otwiera się samo (raz na wizytę, i nie wtedy, gdy ktoś rozmawia z asystentem). Obok są przyciski „Zadzwoń” i e-mail.

### ✨ Logo ze świecących punktów
Napis my.ai układa się z ponad dwóch tysięcy punktów, które wylatują z dołu ekranu. Gdy najedziesz kursorem, punkty się rozbiegają i wracają.

---

## Jak powstała

Stronę zrobiłam z **Claude** (Claude Code w Orce), krok po kroku, własnymi poleceniami.

1. **Najpierw powstało 18 wersji próbnych** w zupełnie różnych stylach: gazeta, kino, ogród, zegar, hiszpańskie kafelki…
2. **Złożyłam własną „składankę”.** Z każdej wersji podobało mi się coś innego, więc wybrałam kolory i klimat z jednej, a hasło i teksty z innej.
3. **Szlifowanie.** Usuwałam to, co do mnie nie pasowało, poprawiałam teksty, żeby brzmiały profesjonalnie, i dodawałam funkcje, które naprawdę pomagają klientom.

<img src="zrzuty/proces.png" alt="Od 18 wersji do jednej strony" width="100%">

Kilka moich poleceń z pracy nad stroną:

> „Z każdej propozycji podoba mi się coś, ale nie ma takiej, żeby było wszystko, co chcę.”

> „Z Głębi ma być tylko styl, bez tematu głębi. Żadnych zwierząt morskich.”

> „Zrób okno z możliwością wpisania branży, a wtedy pojawia się lista z gotowymi propozycjami, co mogę zrobić.”

> „Zrób 4, 1 i 2, głos ma być kobiecy.”

---

## Technicznie

Zwykła strona statyczna: bez serwera, bez bibliotek, bez instalowania czegokolwiek.

| Plik | Co robi |
|---|---|
| `index.html` | cała strona: wygląd (CSS), teksty w 3 językach, wyszukiwarka branż, kalkulator, czat z asystentem |
| `czasteczki.js` | animacja logo ze świecących punktów (canvas) |
| `zrzuty/` | zrzuty ekranu do tego opisu i obrazek podglądu linku |

- **Głos:** wbudowane w przeglądarkę Web Speech API (rozpoznawanie mowy i czytanie odpowiedzi).
- **Asystent demo:** rozpoznaje temat pytania (termin, cena, język, godziny, dane, wdrożenie, kontakt) w trzech językach i pamięta kontekst rozmowy, np. przy rezerwacji.
- **Telefon:** układ dopasowuje się do małych ekranów.
- **Podgląd linku:** gdy wkleisz adres strony na czacie, pojawi się obrazek z logo i hasłem.

Żeby otworzyć stronę u siebie, wystarczy pobrać pliki i otworzyć `index.html` w przeglądarce.

---

<div align="center">

Zrobione z Claude w ramach **AI Master Mentoring** (praca domowa 02)<br>
Gosia · my.ai studio · PL · ES · EN

</div>
