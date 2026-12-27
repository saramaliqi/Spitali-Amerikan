const departmentList = document.getElementById("departmentList");
const scheduleRows = document.getElementById("scheduleRows");

// ---------- Kartat ----------

// Pjesa i fshehur me katin dhe listën e shërbimeve.
function createDetails(department) {
  const details = document.createElement("div");
  details.classList.add("department-details");
  details.appendChild(createTextElement("strong", "Kati " + department.floor, ""));

  const list = document.createElement("ul");

  for (const service of department.services) {
    list.appendChild(createTextElement("li", service, ""));
  }

  details.appendChild(list);
  return details;
}

function createDepartmentCard(department) {
  const card = document.createElement("article");
  card.classList.add("department-card");
  card.appendChild(createImage(department.icon, ""));
  card.appendChild(createTextElement("h3", department.name, ""));
  card.appendChild(createTextElement("p", department.description, "department-text"));

  const details = createDetails(department);
  card.appendChild(details);

  const detailsButton = createTextElement("button", "Shiko detajet", "button");
  detailsButton.type = "button";
  detailsButton.classList.add("button-grey");
  detailsButton.classList.add("button-small");
  connectToggle(detailsButton, details, detailsButton, "Shiko detajet", "Mbylli detajet");

  // Mjeku mbetet "", sepse këtu zgjidhet vetëm departamenti.
  const link = createAppointmentLink(department.name, "");
  link.classList.add("button");
  link.classList.add("button-primary");
  link.classList.add("button-small");

  const buttons = document.createElement("div");
  buttons.classList.add("card-buttons");
  buttons.appendChild(detailsButton);
  buttons.appendChild(link);
  card.appendChild(buttons);

  return card;
}

function showDepartments() {
  for (const department of departments) {
    departmentList.appendChild(createDepartmentCard(department));
  }
}

// ---------- Tabela e orarit ----------

function createStatusBadge(status) {
  const badge = createTextElement("span", status, "badge");

  if (status === "Ka vende të lira") {
    badge.classList.add("badge-free");
  } else {
    badge.classList.add("badge-few");
  }

  return badge;
}

function showSchedule() {
  for (const department of departments) {
    const row = document.createElement("tr");
    row.appendChild(createTextElement("td", department.name, ""));
    row.appendChild(createTextElement("td", "Kati " + department.floor, ""));
    row.appendChild(createTextElement("td", department.hours, ""));

    const statusCell = document.createElement("td");
    statusCell.appendChild(createStatusBadge(department.status));
    row.appendChild(statusCell);

    scheduleRows.appendChild(row);
  }
}

showDepartments();
showSchedule();