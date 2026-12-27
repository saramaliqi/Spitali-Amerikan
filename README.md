# Spitali Amerikan

Per projektin e pare ne Web kemi krijuar si grup nje faqe per Spitalin Amerikan. Ideja ka qene qe ta gjesh mjekun, ta shohesh orarin e tij dhe te caktosh nje termin pa pasur nevoje te telefonosh.

[Hape faqen ketu](https://saramaliqi.github.io/Spitali-Amerikan/)

## Çka ka ne faqe?

- **Kryefaqja** ka lajme, keshilla dhe vleresime nga pacientet.
- Te **Departamentet** gjen oraret dhe sherbimet e 12 departamenteve.
- Te **Stafi** gjen listen e 16 mjekeve. Mund t'i filtrosh sipas departamentit dhe te shohesh ne cilat dite punojne.
- Te **Rreth nesh** mund te lexosh per historine e spitalit dhe pyetjet e shpeshta.
- Te **Terminet** mund te caktosh ose anulosh nje termin dhe te shkruash nje mesazh.

## Si caktohet nje termin?

Per shembull, te **Stafi** zgjidh Kardiologji dhe kliko **Cakto termin** te Dr. Arta Berisha. Emri i mjekes dhe departamenti shfaqen automatikisht ne formular. Ploteso te dhenat, zgjidh daten dhe oren, pastaj kliko **Ruaj terminin**.

Nese provon ta caktosh prape te njejtin termin, faqja te tregon qe orari eshte i zene. Te **Terminet e mia** mund ta anulosh dhe ta lirosh ate orar.

Ky eshte projekt studentor. Terminet dhe mesazhet ruhen vetem ne shfletuesin tend (`localStorage`) dhe nuk dergohen ne spital.

## Si kemi punuar ne grup?

Faqen e kemi punuar me HTML, CSS dhe JavaScript. Si grup vendosem qe secili ta shkruaje CSS-in per pjesen e vet. Pasi i perfunduam faqet, i bashkuam te gjitha stilet ne nje fajll te vetem, `css/style.css`. Kete fajll e perdorim edhe te stafi ne React.

## Si hapet projekti ne kompjuter?

Ne VS Code, kliko me te djathten mbi `index.html` dhe zgjidh **Open with Live Server**. Keshtu ngarkohen edhe lajmet nga `data/news.json` kur klikon **Shfaq me shume**.

## Çka kemi punuar me React JS?

Te stafi e kemi ndare punen ne komponente. `StaffFilter` merret me zgjedhjen e departamentit, `StaffList` shfaq listen e mjekeve dhe `StaffCard` paraqet te dhenat e nje mjeku. Per shembull, nese duam ta vendosim specializimin mbi emrin e mjekut, mjafton ta bejme kete ndryshim nje here te `StaffCard.jsx`. Ndryshimi shihet ne te 16 kartelat. `StaffSearch` e kerkon mjekun sipas emrit. Per shembull, nese shkruan "arta", mbetet vetem Dr. Arta Berisha.

Per ta provuar ne kompjuter, duhet ta kesh Node.js te instaluar. Hape terminalin ne folderin kryesor te projektit dhe shkruaj:

```bash
cd react-app
npm install
npm run dev
```

Hape linkun qe te del ne terminal dhe zgjidh **Kardiologji**. Nga 16 mjeke do te shfaqen vetem 2. Me `useState` e ruajme zgjedhjen e departamentit. Sa here e ndryshon zgjedhjen, lista dhe numri i mjekeve ndryshojne menjehere pa e rifreskuar faqen.

Per ta hapur faqen nga linku i GitHub Pages mjafton shfletuesi. React-in e instalon kur do ta provosh kete pjese te kodit ne kompjuter.

## Kush ka punuar?

- **Sara Maliqi**: faqja e departamenteve, bashkimi i projektit dhe pjesa React
- **Jon Kalludra**: kryefaqja, menuja, te dhenat e mjekeve dhe README
- **Arona Krasniqi**: faqja "Rreth nesh" dhe pyetjet e shpeshta
- **Ylli Kelmendi**: faqja e stafit
- **Rida**: faqja e termineve, lajmet dhe kerkimi sipas emrit ne React

## Burimet

- Ikonat: [Icons8](https://icons8.com)
- Fonti: [Montserrat, Google Fonts](https://fonts.google.com/specimen/Montserrat)
- Fotot e stafit: faqja zyrtare e Spitalit Amerikan, te perdorura vetem per projekt studentor
- Fotot e tjera: [Unsplash](https://unsplash.com)
- Librarite: [jQuery](https://jquery.com) dhe [React Bootstrap](https://react-bootstrap.netlify.app)
- AI: Claude na ndihmoi te gjetja e gabimeve dhe te kodi

Emrat dhe te dhenat e mjekeve jane te shpikura dhe nuk u perkasin personave ne foto.
