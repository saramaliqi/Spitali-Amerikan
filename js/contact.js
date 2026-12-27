// Çelësi mund te mos ekzistoje ende, atëherë getItem kthen null.
function getSavedList(key) {
  const savedText = localStorage.getItem(key);

  if (savedText === null) {
    return [];
  }

  return JSON.parse(savedText);
}

// localStorage ruan vetëm tekst, prandaj array kthehet në JSON.
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function showMessage(element, text, type) {
  element.classList.remove("success");
  element.classList.remove("error");
  element.classList.add(type);
  element.textContent = text;
}

// ---------- Forma e terminit ----------

const appointmentForm = document.getElementById("appointmentForm");
const patientName = document.getElementById("patientName");
const patientPhone = document.getElementById("patientPhone");
const patientEmail = document.getElementById("patientEmail");
const appointmentDepartment = document.getElementById("appointmentDepartment");
const appointmentDoctor = document.getElementById("appointmentDoctor");
const appointmentDate = document.getElementById("appointmentDate");
const appointmentTime = document.getElementById("appointmentTime");
const appointmentMessage = document.getElementById("appointmentMessage");

// ---------- Telefoni: vetëm numra ----------

const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

// Kalon nëpër çdo shenjë të tekstit dhe i mban vetëm shifrat.
function keepDigits(text) {
  let result = "";

  for (const character of text) {
    if (digits.includes(character)) {
      result = result + character;
    }
  }

  return result;
}

// "input" ndodh pas çdo shenje të shkruar, prandaj shkronja largohet menjëherë.
patientPhone.addEventListener("input", function () {
  patientPhone.value = keepDigits(patientPhone.value);
});

// ---------- Mbushja e listave ----------

// Oraret nga 09:00 deri në 16:30, çdo 30 minuta.
function fillTimes() {
  appointmentTime.appendChild(createOption("", "Zgjidh orën"));

  for (let hour = 9; hour <= 16; hour++) {
    let hourText = "" + hour;

    if (hour < 10) {
      hourText = "0" + hour;
    }

    appointmentTime.appendChild(createOption(hourText + ":00", hourText + ":00"));
    appointmentTime.appendChild(createOption(hourText + ":30", hourText + ":30"));
  }
}

// Merr zgjedhjen që e la faqja e mëparshme dhe pastaj e fshin,
// që forma të jetë e zbrazët herën tjetër.
function useSavedSelection() {
  const savedDepartment = localStorage.getItem("selectedDepartment");
  const savedDoctor = localStorage.getItem("selectedDoctor");

  if (savedDepartment !== null && savedDepartment !== "") {
    appointmentDepartment.value = savedDepartment;
    fillDoctorSelect(appointmentDoctor, savedDepartment);
    appointmentDoctor.value = savedDoctor;
  }

  localStorage.removeItem("selectedDepartment");
  localStorage.removeItem("selectedDoctor");
}

// Kthen terminin që e zë këtë orë, ose undefined kur ora është e lirë.
function findTakenAppointment(list, doctorName, date, time) {
  return list.find(function (appointment) {
    return appointment.doctor === doctorName && appointment.date === date && appointment.time === time;
  });
}

fillDepartmentSelect(appointmentDepartment, "Zgjidh departamentin");
fillDoctorSelect(appointmentDoctor, "");
fillTimes();

// Data me e hershme qe mund te zgjidhet eshte sot.
const today = new Date();
appointmentDate.min = today.toISOString().split("T")[0];
useSavedSelection();

appointmentDepartment.addEventListener("change", function () {
  fillDoctorSelect(appointmentDoctor, appointmentDepartment.value);
});

appointmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (patientName.value === "" || patientPhone.value === "" || patientEmail.value === "") {
    showMessage(appointmentMessage, "Plotësoni emrin, telefonin dhe email-in.", "error");
    return;
  }

  if (patientPhone.value.length < 9) {
    showMessage(appointmentMessage, "Telefoni duhet t'i ketë së paku 9 shifra.", "error");
    return;
  }

  if (appointmentDoctor.value === "" || appointmentDate.value === "" || appointmentTime.value === "") {
    showMessage(appointmentMessage, "Zgjidhni mjekun, datën dhe orën.", "error");
    return;
  }
  // getDay kthen 0 per te dielen dhe 6 per te shtunen.
  const weekDay = new Date(appointmentDate.value).getDay();

  if (weekDay === 0 || weekDay === 6) {
    showMessage(appointmentMessage, "Terminet mbahen vetëm nga e hëna deri të premten.", "error");
    return;
  }
  const appointments = getSavedList("appointments");
  const taken = findTakenAppointment(appointments, appointmentDoctor.value, appointmentDate.value, appointmentTime.value);

  if (taken !== undefined) {
    showMessage(appointmentMessage, "Ky orar është i zënë, zgjidhni një tjetër.", "error");
    return;
  }

  // Telefoni, email-i dhe shënimi nuk ruhen, sepse janë të dhëna personale.
  const appointment = {
    doctor: appointmentDoctor.value,
    department: appointmentDepartment.value,
    date: appointmentDate.value,
    time: appointmentTime.value
  };

  appointments.push(appointment);
  saveList("appointments", appointments);

  showMessage(appointmentMessage, "Termini u ruajt: " + appointment.doctor + ", " + appointment.date + " në orën " + appointment.time + ".", "success");

    // Mesazhi i suksesit fshihet pas 5 sekondave.
  setTimeout(function () {
    appointmentMessage.classList.remove("success");
  }, 5000);

    showMessage(appointmentMessage, "Termini u ruajt: " + ...

  // Mesazhi i suksesit fshihet pas 5 sekondave.
  setTimeout(function () {
    appointmentMessage.classList.remove("success");
  }, 5000);

  appointmentForm.reset();
  appointmentForm.reset();
  fillDoctorSelect(appointmentDoctor, "");
  showAppointments();
});

// ---------- Terminet e mia ----------

const emptyAppointments = document.getElementById("emptyAppointments");
const appointmentTable = document.getElementById("appointmentTable");
const appointmentRows = document.getElementById("appointmentRows");

function cancelAppointment(index) {
  const appointments = getSavedList("appointments");
  appointments.splice(index, 1);
  saveList("appointments", appointments);
  showMessage(appointmentMessage, "Termini u anulua dhe ora është përsëri e lirë.", "success");
  showAppointments();
}

function createAppointmentRow(appointment, index) {
  const row = document.createElement("tr");
  row.appendChild(createTextElement("td", appointment.doctor, ""));
  row.appendChild(createTextElement("td", appointment.department, ""));
  row.appendChild(createTextElement("td", appointment.date, ""));
  row.appendChild(createTextElement("td", appointment.time, ""));

  const cancelButton = createTextElement("button", "Anulo", "button");
  cancelButton.type = "button";
  cancelButton.classList.add("button-outline");
  cancelButton.classList.add("button-small");

  cancelButton.addEventListener("click", function () {
    cancelAppointment(index);
  });

  const actionCell = document.createElement("td");
  actionCell.appendChild(cancelButton);
  row.appendChild(actionCell);

  return row;
}

function showAppointments() {
  const appointments = getSavedList("appointments");
  appointmentRows.innerHTML = "";

  if (appointments.length === 0) {
    emptyAppointments.style.display = "block";
    appointmentTable.style.display = "none";
    return;
  }

  emptyAppointments.style.display = "none";
  appointmentTable.style.display = "block";

  // Na duhet indeksi, që butoni "Anulo" ta dijë cilin termin e fshin.
  for (let i = 0; i < appointments.length; i++) {
    appointmentRows.appendChild(createAppointmentRow(appointments[i], i));
  }
}

showAppointments();

// ---------- Forma e mesazhit ----------

const messageForm = document.getElementById("messageForm");
const messageName = document.getElementById("messageName");
const messageEmail = document.getElementById("messageEmail");
const messageSubject = document.getElementById("messageSubject");
const messageText = document.getElementById("messageText");
const messageStatus = document.getElementById("messageStatus");

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (messageName.value === "" || messageEmail.value === "" || messageSubject.value === "") {
    showMessage(messageStatus, "Plotësoni emrin, email-in dhe temën.", "error");
    return;
  }

  if (messageText.value.length < 10) {
    showMessage(messageStatus, "Mesazhi duhet t'i ketë së paku 10 karaktere.", "error");
    return;
  }

  const messages = getSavedList("messages");

  messages.push({
    name: messageName.value,
    email: messageEmail.value,
    subject: messageSubject.value,
    message: messageText.value
  });

  saveList("messages", messages);
  showMessage(messageStatus, "Mesazhi u ruajt në këtë shfletues. Faleminderit!", "success");
  messageForm.reset();
});
