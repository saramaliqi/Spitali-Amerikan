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
