# FutureMe 📅

**FutureMe** je mobilna aplikacija, ki uporabnikom omogoča ustvarjanje digitalnih časovnih kapsul. Vanjo lahko shranijo sporočila, fotografije, videoposnetke in zvočne posnetke, ki se odklenejo šele na vnaprej določen datum v prihodnosti.

Glavni namen aplikacije je ohranjanje spominov, spremljanje osebnega napredka in pošiljanje sporočil svojemu prihodnjemu jazu.

## 🎯 Namen projekta

Ljudje si pogosto postavljajo cilje in načrte za prihodnost, vendar sčasoma pozabijo na svoje pretekle misli, izkušnje in pričakovanja.

FutureMe ponuja preprost in interaktiven način shranjevanja spominov in sporočil za določene trenutke v prihodnosti.

## ✨ Glavne funkcionalnosti

- **Uporabniški račun** – Lokalna registracija in prijava uporabnikov.
- **Ustvarjanje časovnih kapsul** – Ustvarjanje osebnih digitalnih časovnih kapsul.
- **Večpredstavnostna vsebina** – Dodajanje besedil, fotografij, videoposnetkov in zvočnih posnetkov.
- **Načrtovanje odklepa** – Izbira točnega datuma in ure odklepa kapsule.
- **Odštevanje** – Prikaz preostalega časa do odklepa.
- **Obvestila** – Obvestilo uporabniku, ko se kapsula odklene.
- **Upravljanje kapsul** – Pregledovanje, urejanje in brisanje obstoječih kapsul.
- **Delovanje brez interneta** – Dostop do lokalno shranjenih kapsul brez internetne povezave.
- **Spremljanje napredka** – Shranjevanje spominov in spremljanje osebnih ciljev skozi čas.

## 🛠️ Uporabljene tehnologije

| Tehnologija | Namen |
|---|---|
| React Native | Razvoj mobilne aplikacije |
| Expo | Razvojno okolje |
| TypeScript | Programski jezik |
| SQLite | Lokalna podatkovna baza |
| Expo Notifications | Lokalna obvestila |
| Expo Image Picker | Izbira fotografij in videoposnetkov |
| Expo Audio | Snemanje in predvajanje zvoka |
| Jest | Enotsko testiranje |
| React Native Testing Library | Komponentno testiranje |
| ESLint | Preverjanje kakovosti kode |
| Prettier | Oblikovanje kode |
| Git in GitHub | Upravljanje različic |
| GitHub Actions | Avtomatizacija preverjanja kode |

## 🌐 Zunanji API-ji

Aplikacija bo uporabljala zunanje API-je za pridobivanje dodatnih informacij ob odpiranju časovnih kapsul.

- **Open-Meteo API** – Pridobivanje vremenskih podatkov.
- **DummyJSON Quotes API** – Pridobivanje motivacijskih citatov.

Pridobljeni podatki bodo predpomnjeni v lokalni SQLite bazi, kar bo zmanjšalo število nepotrebnih zahtevkov in omogočilo prikaz podatkov tudi brez internetne povezave.

## 🗄️ Podatkovna baza

Aplikacija bo uporabljala lokalno podatkovno bazo SQLite.

Načrtovane tabele:

- `users` – Podatki o uporabniških računih in prijavi.
- `capsules` – Podatki o časovnih kapsulah in datumih odklepa.
- `media` – Poti do fotografij, videoposnetkov in zvočnih datotek.
- `api_cache` – Predpomnjeni odgovori zunanjih API-jev.

## 📱 Zasloni aplikacije

Aplikacija bo vsebovala naslednje zaslone:

1. Začetni zaslon.
2. Zaslon za prijavo.
3. Zaslon za registracijo.
4. Domači zaslon.
5. Zaslon za ustvarjanje kapsule.
6. Zaslon s podrobnostmi kapsule.
7. Zaslon odklenjene kapsule.
8. Galerija.
9. Nastavitve.

## 🚀 Namestitev in zagon

### Predpogoji

Za zagon projekta potrebuješ:

- Node.js
- npm
- Git
- Expo Go (za razvoj in testiranje)

### Namestitev

Kloniraj GitHub repozitorij:

```bash
git clone URL_TVOJEGA_REPOZITORIJA
```

Odpri mapo projekta:

```bash
cd FutureMe
```

Namesti potrebne odvisnosti:

```bash
npm install
```

Zaženi razvojni strežnik:

```bash
npx expo start
```

Za testiranje na mobilnem telefonu skeniraj QR-kodo z aplikacijo Expo Go.

## 🧪 Testiranje

Projekt bo vključeval avtomatizirano in ročno testiranje.

- Jest za enotske teste.
- React Native Testing Library za komponentne teste.
- Ročno testiranje na fizični napravi Android.
- Testiranje delovanja brez internetne povezave.
- Testiranje zunanjih API-jev in obravnave napak.
- Testiranje predpomnjenja podatkov.

## 📂 Struktura projekta

```text
FutureMe/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── src/
│   ├── components/
│   ├── screens/
│   ├── navigation/
│   ├── database/
│   ├── services/
│   ├── hooks/
│   ├── utils/
│   └── types/
│
├── __tests__/
│
├── ARCHITECTURE.md
├── App.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Zasebnost in shranjevanje podatkov

FutureMe je zasnovan kot aplikacija, ki daje prednost lokalnemu shranjevanju podatkov.

- Uporabniški računi in podatki o kapsulah se shranjujejo lokalno.
- Večpredstavnostne datoteke se shranjujejo na napravi.
- Sinhronizacija z oblakom ni predvidena.
- Podatki zunanjih API-jev se predpomnijo lokalno.
- Podatki uporabnika se ne prenašajo samodejno med napravami.

## 📌 Status projekta

**Status:** V razvoju

FutureMe je šolski projekt, ki se razvija z uporabo React Native in Expo.

Funkcionalnosti in tehnične podrobnosti se lahko med razvojem še spremenijo.

## 👨‍💻 Avtor

**Razvijalec:** Marko Kamenik

**Projekt:** FutureMe

**Platforma:** Android

---

*Your memories. Your goals. Your future.*
