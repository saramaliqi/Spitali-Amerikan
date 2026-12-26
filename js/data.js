// data.js – të dhënat e spitalit.
// Ngarkohet i pari, që fajllat e tjerë JS t'i gjejnë gati këto array.

const departments = [
  {
    name: "Kardiologji",
    floor: 1,
    hours: "08:00 – 18:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/cardiology.png",
    description: "Kontrolle të zemrës dhe të enëve të gjakut, për të rritur.",
    services: ["Elektrokardiogram (EKG)", "Ultratinguj i zemrës", "Matje e tensionit gjatë 24 orëve"]
  },
  {
    name: "Neurologji",
    floor: 2,
    hours: "08:00 – 17:00",
    status: "Pak vende të lira",
    icon: "images/ikonat/neurology.png",
    description: "Vizita për kokëdhimbje, marramendje dhe probleme të nervave.",
    services: ["Vizitë neurologjike", "Elektroencefalogram (EEG)", "Kontroll pas trajtimit"]
  },
  {
    name: "Pediatri",
    floor: 1,
    hours: "08:00 – 18:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/pediatrics.png",
    description: "Kujdes për foshnjat, fëmijët dhe adoleshentët, bashkë me prindërit.",
    services: ["Kontroll sistematik", "Përcjellje e rritjes", "Këshillim për prindërit"]
  },
  {
    name: "Ortopedi",
    floor: 3,
    hours: "08:30 – 17:30",
    status: "Ka vende të lira",
    icon: "images/ikonat/orthopedics.png",
    description: "Trajtim i lëndimeve dhe i dhimbjeve në kocka, nyje dhe muskuj.",
    services: ["Vizitë ortopedike", "Rëntgen", "Vendosje dhe heqje e gipsit"]
  },
  {
    name: "Dermatologji",
    floor: 2,
    hours: "09:00 – 17:00",
    status: "Pak vende të lira",
    icon: "images/ikonat/dermatology.png",
    description: "Kontrolle të lëkurës, të flokëve dhe të thonjve.",
    services: ["Kontroll i nishaneve", "Vizitë për alergji të lëkurës", "Kontroll pas trajtimit"]
  },
  {
    name: "Oftalmologji",
    floor: 3,
    hours: "09:00 – 17:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/ophthalmology.png",
    description: "Kontroll i shikimit dhe i shëndetit të syve, për çdo moshë.",
    services: ["Matje e shikimit", "Matje e shtypjes së syrit", "Përshkrim i syzeve"]
  },
  {
    name: "Gjinekologji dhe obstetrikë",
    floor: 4,
    hours: "08:00 – 18:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/gynecology.png",
    description: "Kontrolle për gratë dhe përcjellje e shtatzënisë, deri në lindje.",
    services: ["Kontroll gjinekologjik", "Ultratinguj i shtatzënisë", "Këshillim para lindjes"]
  },
  {
    name: "Kirurgji e përgjithshme",
    floor: 4,
    hours: "08:00 – 17:00",
    status: "Pak vende të lira",
    icon: "images/ikonat/surgery.png",
    description: "Vlerësim para operacionit, ndërhyrje dhe kontrolle pas tyre.",
    services: ["Konsultë para operacionit", "Operacione laparoskopike", "Përcjellje e plagës"]
  },
  {
    name: "Urologji",
    floor: 3,
    hours: "09:00 – 17:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/urology.png",
    description: "Kontrolle të veshkave, të fshikëzës dhe të rrugëve urinare.",
    services: ["Vizitë urologjike", "Ultratinguj i veshkave", "Analizë e urinës"]
  },
  {
    name: "Gastrohepatologji",
    floor: 2,
    hours: "08:30 – 17:30",
    status: "Pak vende të lira",
    icon: "images/ikonat/gastroenterology.png",
    description: "Vizita për stomakun, zorrët dhe mëlçinë.",
    services: ["Gastroskopi", "Kolonoskopi", "Ultratinguj i barkut"]
  },
  {
    name: "ORL",
    floor: 4,
    hours: "09:00 – 17:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/ent.png",
    description: "Kontrolle të veshit, të hundës dhe të fytit, për çdo moshë.",
    services: ["Matje e dëgjimit", "Kontroll i sinuseve", "Vizitë për dhimbje të fytit"]
  },
  {
    name: "Endokrinologji",
    floor: 2,
    hours: "08:00 – 17:00",
    status: "Ka vende të lira",
    icon: "images/ikonat/endocrinology.png",
    description: "Kontrolle të hormoneve, të tiroides dhe të diabetit.",
    services: ["Kontroll i tiroides", "Përcjellje e diabetit", "Analiza të hormoneve"]
  }
];

const doctors = [
  {
    name: "Dr. Arta Berisha",
    department: "Kardiologji",
    specialty: "Kardiologe",
    experience: 14,
    days: "E hënë – e premte",
    photo: "images/doctor-1.jpg"
  },
  {
    name: "Dr. Besnik Morina",
    department: "Kardiologji",
    specialty: "Kardiolog",
    experience: 9,
    days: "E hënë – e premte",
    photo: "images/doctor-2.jpg"
  },
  {
    name: "Dr. Elira Gashi",
    department: "Neurologji",
    specialty: "Neurologe",
    experience: 11,
    days: "E hënë – e premte",
    photo: "images/doctor-3.jpg"
  },
  {
    name: "Dr. Driton Hoxha",
    department: "Neurologji",
    specialty: "Neurolog",
    experience: 22,
    days: "E hënë – e premte",
    photo: "images/doctor-4.jpg"
  },
  {
    name: "Dr. Vjosa Shala",
    department: "Pediatri",
    specialty: "Pediatre",
    experience: 8,
    days: "E hënë – e premte",
    photo: "images/doctor-5.jpg"
  },
  {
    name: "Dr. Ilir Kelmendi",
    department: "Ortopedi",
    specialty: "Ortoped",
    experience: 10,
    days: "E hënë – e premte",
    photo: "images/doctor-6.jpg"
  },
  {
    name: "Dr. Teuta Bajrami",
    department: "Dermatologji",
    specialty: "Dermatologe",
    experience: 13,
    days: "E hënë – e premte",
    photo: "images/doctor-7.jpg"
  },
  {
    name: "Dr. Agron Rexhepi",
    department: "Oftalmologji",
    specialty: "Oftalmolog",
    experience: 17,
    days: "E hënë – e premte",
    photo: "images/doctor-8.jpg"
  },
  {
    name: "Dr. Mimoza Krasniqi",
    department: "Gjinekologji dhe obstetrikë",
    specialty: "Gjinekologe",
    experience: 16,
    days: "E hënë – e premte",
    photo: "images/doctor-9.jpg"
  },
  {
    name: "Dr. Fatmir Osmani",
    department: "Gjinekologji dhe obstetrikë",
    specialty: "Gjinekolog",
    experience: 19,
    days: "E hënë – e premte",
    photo: "images/doctor-10.jpg"
  },
  {
    name: "Dr. Luan Zeka",
    department: "Kirurgji e përgjithshme",
    specialty: "Kirurg",
    experience: 24,
    days: "E hënë – e premte",
    photo: "images/doctor-11.jpg"
  },
  {
    name: "Dr. Rina Halili",
    department: "Kirurgji e përgjithshme",
    specialty: "Kirurge",
    experience: 9,
    days: "E hënë – e premte",
    photo: "images/doctor-12.jpg"
  },
  {
    name: "Dr. Genc Maliqi",
    department: "Urologji",
    specialty: "Urolog",
    experience: 12,
    days: "E hënë – e premte",
    photo: "images/doctor-13.jpg"
  },
  {
    name: "Dr. Albana Ukaj",
    department: "Gastrohepatologji",
    specialty: "Gastrohepatologe",
    experience: 10,
    days: "E hënë – e premte",
    photo: "images/doctor-14.jpg"
  },
  {
    name: "Dr. Kushtrim Bytyqi",
    department: "ORL",
    specialty: "Specialist i ORL-së",
    experience: 7,
    days: "E hënë – e premte",
    photo: "images/doctor-15.jpg"
  },
  {
    name: "Dr. Zana Ferati",
    department: "Endokrinologji",
    specialty: "Endokrinologe",
    experience: 15,
    days: "E hënë – e premte",
    photo: "images/doctor-16.jpg"
  }
];

const reviews = [
  {
    text: "Terminin e caktova nga telefoni në mbrëmje, dhe të nesërmen më pritën saktë në orë. Gjithçka ishte e qartë që nga hyrja.",
    rating: 5,
    name: "Lirie K.",
    initials: "LK",
    visit: "Vizitë në Kardiologji"
  },
  {
    text: "Mjekja foli me vajzën time me durim dhe na tregoi çdo hap para kontrollit. Dolëm nga ordinanca pa asnjë frikë.",
    rating: 5,
    name: "Arben M.",
    initials: "AM",
    visit: "Vizitë në Pediatri"
  },
  {
    text: "Më pëlqeu që në faqe shihet kati dhe orari i departamentit. Nuk humba kohë duke kërkuar nëpër korridore.",
    rating: 4,
    name: "Shqipe D.",
    initials: "SHD",
    visit: "Vizitë në Oftalmologji"
  },
  {
    text: "M'u desh ta anuloja terminin dhe e bëra me një klikim. Pastaj zgjodha një ditë tjetër pa telefonuar askënd.",
    rating: 5,
    name: "Valon B.",
    initials: "VB",
    visit: "Vizitë në Ortopedi"
  },
  {
    text: "Gjatë shtatzënisë erdha çdo muaj te e njëjta mjeke. Më shpjegoi qartë çdo rezultat dhe kurrë nuk u ndjeva e nxituar.",
    rating: 5,
    name: "Edona R.",
    initials: "ER",
    visit: "Vizitë në Gjinekologji"
  },
  {
    text: "Kontrolli i dëgjimit zgjati pak dhe rezultatin e mora menjëherë. Vetëm parkingu ishte i mbushur në mëngjes.",
    rating: 4,
    name: "Burim H.",
    initials: "BH",
    visit: "Vizitë në ORL"
  }
];

const faqs = [
  {
    question: "Çka duhet të sjell në vizitën e parë?",
    answer: "Një dokument identifikimi, raportet e mëparshme nëse i keni dhe listën e barnave që i përdorni."
  },
  {
    question: "Sa herët duhet të vij para terminit?",
    answer: "Mjafton të vini 10 minuta më herët, që të paraqiteni në recepsion dhe ta gjeni katin."
  },
  {
    question: "Si ta anuloj një termin?",
    answer: "Hapeni faqen Terminet, gjeni tabelën \"Terminet e mia\" dhe klikoni butonin \"Anulo\" te termini përkatës."
  },
  {
    question: "A mund të caktoj termin për të shtunën?",
    answer: "Jo. Vizitat me termin mbahen nga e hëna deri të premten. Të shtunën dhe të dielën punon vetëm urgjenca."
  },
  {
    question: "Ku ruhen terminet e mia?",
    answer: "Vetëm në shfletuesin tuaj. Ruhen mjeku, departamenti, data dhe ora, kurse telefoni, email-i dhe shënimi nuk ruhen."
  }
];
