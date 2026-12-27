const staffDepartment = document.getElementById("staffDepartment");
const staffCount = document.getElementById("staffCount");
const staffList = document.getElementById("staffList");

function createStaffCard(doctor) {
  const card = document.createElement("article");
  card.classList.add("staff-card");

  const photo = createImage(doctor.photo, doctor.name);
  photo.classList.add("staff-photo");
  card.appendChild(photo);

  const body = document.createElement("div");
  body.classList.add("staff-body");
  body.appendChild(createTextElement("h3", doctor.name, ""));
  body.appendChild(createTextElement("p", doctor.specialty, "staff-specialty"));
  body.appendChild(createTextElement("p", "Përvoja: " + doctor.experience + " vjet", ""));
  body.appendChild(createTextElement("p", doctor.days, ""));

  const link = createAppointmentLink(doctor.department, doctor.name);
  link.classList.add("button");
  link.classList.add("button-primary");
  link.classList.add("button-small");

  // Butoni duhet të rrijë brenda një flex-i, që të mos zgjerohet sa karta.
  const buttons = document.createElement("div");
  buttons.classList.add("buttons");
  buttons.appendChild(link);
  body.appendChild(buttons);

  card.appendChild(body);
  return card;
}

function showStaff(list) {
  staffList.innerHTML = "";

  for (const doctor of list) {
    staffList.appendChild(createStaffCard(doctor));
  }

  
  if (list.length === 1) {
    staffCount.textContent = "Po shfaqet 1 mjek";
  } else {
    staffCount.textContent = "Po shfaqen " + list.length + " mjekë";
  }
}

function filterStaff() {
  // Vlera "" eshte opsioni "Te gjitha departamentet".
  if (staffDepartment.value === "") {
    showStaff(doctors);
    return;
  }

  const departmentDoctors = doctors.filter(function (doctor) {
    return doctor.department === staffDepartment.value;
  });

  showStaff(departmentDoctors);
}

fillDepartmentSelect(staffDepartment, "Të gjitha departamentet");
staffDepartment.addEventListener("change", filterStaff);
showStaff(doctors);