// main.js – kodi i përbashkët. Ngarkohet në të 5 faqet, para fajllit të faqes.

// ---------- Menuja në telefon ----------

const menuButton = document.getElementById("menuButton");
const menuLabel = document.getElementById("menuLabel");
const mainNav = document.getElementById("mainNav");

let isMenuOpen = false;

menuButton.addEventListener("click", function () {
  mainNav.classList.toggle("menu-open");
  isMenuOpen = !isMenuOpen;

  if (isMenuOpen) {
    menuLabel.textContent = "Mbyll";
  } else {
    menuLabel.textContent = "Menu";
  }
});

// ---------- Funksione ndihmëse ----------

// Krijon një element me tekst. Klasa mund të jetë "" kur nuk na duhet.
function createTextElement(tag, text, cssClass) {
  const element = document.createElement(tag);
  element.textContent = text;

  if (cssClass !== "") {
    element.classList.add(cssClass);
  }

  return element;
}

function createImage(src, alt) {
  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  return image;
}

// Butoni hap ose mbyll panelin. label është elementi ku ndërron teksti.
function connectToggle(button, panel, label, openText, closeText) {
  let isOpen = false;

  button.addEventListener("click", function () {
    panel.classList.toggle("open");
    isOpen = !isOpen;

    if (isOpen) {
      label.textContent = closeText;
    } else {
      label.textContent = openText;
    }
  });
}

// ---------- Zgjedhja që bartet te contact.html ----------

function saveSelection(departmentName, doctorName) {
  localStorage.setItem("selectedDepartment", departmentName);
  localStorage.setItem("selectedDoctor", doctorName);
}

// Klikimi e ruan zgjedhjen, pastaj linku e hap vetë contact.html.
function createAppointmentLink(departmentName, doctorName) {
  const link = createTextElement("a", "Cakto termin", "");
  link.href = "contact.html";

  link.addEventListener("click", function () {
    saveSelection(departmentName, doctorName);
  });

  return link;
}

// ---------- Listat select ----------

function createOption(value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  return option;
}

// firstText është teksti i opsionit të parë, që ka vlerën "".
function fillDepartmentSelect(select, firstText) {
  select.appendChild(createOption("", firstText));

  for (const department of departments) {
    select.appendChild(createOption(department.name, department.name));
  }
}

// Në listë hyjnë vetëm mjekët e departamentit të zgjedhur.
function fillDoctorSelect(select, departmentName) {
  select.innerHTML = "";

  if (departmentName === "") {
    select.appendChild(createOption("", "Së pari zgjidh departamentin"));
    return;
  }

  const departmentDoctors = doctors.filter(function (doctor) {
    return doctor.department === departmentName;
  });

  select.appendChild(createOption("", "Zgjidh mjekun"));

  for (const doctor of departmentDoctors) {
    select.appendChild(createOption(doctor.name, doctor.name));
  }
}
