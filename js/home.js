// home.js – vetëm për index.html

// ---------- Karta e mjekes në hero ----------

const heroDoctorLink = document.getElementById("heroDoctorLink");

heroDoctorLink.addEventListener("click", function () {
  saveSelection("Kardiologji", "Dr. Arta Berisha");
});

// ---------- Statistikat ----------

// Numrat dalin nga data.js, që të mos mbesin të vjetër kur shtohet një mjek.
document.getElementById("departmentCount").textContent = departments.length;
document.getElementById("doctorCount").textContent = doctors.length;

// map i merr vetem vitet e pervojes, reduce i mbledh.
const experienceYears = doctors.map(function (doctor) {
  return doctor.experience;
});

const totalYears = experienceYears.reduce(function (sum, years) {
  return sum + years;
}, 0);

const averageYears = Math.round(totalYears / doctors.length);
document.getElementById("doctorCount").nextElementSibling.textContent =
  "Mjekë, mesatarisht " + averageYears + " vjet përvojë";

// ---------- Rreshti i mjekëve ----------

const doctorRow = document.getElementById("doctorRow");

function createDoctorCard(doctor) {
  const card = document.createElement("article");
  card.classList.add("doctor-card");
  card.appendChild(createImage(doctor.photo, doctor.name));

  const panel = document.createElement("div");
  panel.classList.add("doctor-panel");
  panel.appendChild(createTextElement("h3", doctor.name, ""));
  panel.appendChild(createTextElement("p", doctor.specialty, ""));
  panel.appendChild(createAppointmentLink(doctor.department, doctor.name));

  card.appendChild(panel);
  return card;
}

function showDoctors() {
  for (let i = 0; i < doctors.length; i++) {
    const card = createDoctorCard(doctors[i]);

    // Karta e tretë është e theksuar, si në dizajn.
    if (i === 2) {
      card.classList.add("featured");
    }

    doctorRow.appendChild(card);
  }
}

showDoctors();

// ---------- Lajmet ----------

const newsList = document.getElementById("newsList");
const newsMessage = document.getElementById("newsMessage");
const moreNewsButton = document.getElementById("moreNewsButton");

// Tre lajmet e para janë në HTML me id newsButton1, newsText1 e kështu me radhë.
for (let i = 1; i <= 3; i++) {
  const button = document.getElementById("newsButton" + i);
  const text = document.getElementById("newsText" + i);
  connectToggle(button, text, button, "Lexo më shumë", "Mbylle");
}

function createNewsCard(news) {
  const card = document.createElement("article");
  card.classList.add("news-card");

  const photo = createImage(news.image, news.alt);
  photo.classList.add("news-photo");
  card.appendChild(photo);

  const body = document.createElement("div");
  body.classList.add("news-body");
  body.appendChild(createTextElement("h3", news.title, ""));
  body.appendChild(createTextElement("p", news.text, ""));

  const moreText = createTextElement("p", news.more, "more-text");
  body.appendChild(moreText);

  const button = createTextElement("button", "Lexo më shumë", "button");
  button.type = "button";
  button.classList.add("button-outline");
  button.classList.add("button-small");
  connectToggle(button, moreText, button, "Lexo më shumë", "Mbylle");
  body.appendChild(button);

  card.appendChild(body);
  return card;
}

function loadMoreNews() {
  // E fshehim butonin menjëherë, që dy klikime të mos i sjellin lajmet dy herë.
  moreNewsButton.style.display = "none";
  newsMessage.textContent = "";
  newsMessage.classList.remove("error");

  fetch("data/news.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      data.forEach(function (news) {
        newsList.appendChild(createNewsCard(news));
      });
    })
    .catch(function (error) {
      console.log("Lajmet nuk u ngarkuan:", error);
      newsMessage.textContent = "Lajmet e tjera nuk u ngarkuan. Hapeni faqen me server lokal (p.sh. Live Server) dhe provoni përsëri.";
      newsMessage.classList.add("error");
      moreNewsButton.style.display = "flex";
    });
}

moreNewsButton.addEventListener("click", loadMoreNews);

// ---------- Zgjedhja e shpejtë e terminit ----------

const homeDepartment = document.getElementById("homeDepartment");
const homeDoctor = document.getElementById("homeDoctor");
const homeContinue = document.getElementById("homeContinue");

fillDepartmentSelect(homeDepartment, "Zgjidh departamentin");
fillDoctorSelect(homeDoctor, "");

homeDepartment.addEventListener("change", function () {
  fillDoctorSelect(homeDoctor, homeDepartment.value);
});

homeContinue.addEventListener("click", function () {
  saveSelection(homeDepartment.value, homeDoctor.value);
});

// ---------- Vlerësimet ----------

const reviewList = document.getElementById("reviewList");
const previousReviews = document.getElementById("previousReviews");
const nextReviews = document.getElementById("nextReviews");

// Indeksi i vlerësimit të parë që shihet.
let reviewStart = 0;

// Gjithmonë 5 yje: të verdhë deri te vlerësimi, të hirtë pas tij.
function createStars(rating) {
  const stars = document.createElement("div");
  stars.classList.add("stars");

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.appendChild(createImage("images/ikonat/star-full.png", ""));
    } else {
      stars.appendChild(createImage("images/ikonat/star-empty.png", ""));
    }
  }

  stars.appendChild(createTextElement("span", rating + " nga 5", ""));
  return stars;
}

function createReviewCard(review) {
  const card = document.createElement("article");
  card.classList.add("review-card");
  card.appendChild(createStars(review.rating));
  card.appendChild(createTextElement("p", review.text, "review-text"));

  const person = document.createElement("div");
  person.classList.add("review-person");
  person.appendChild(createTextElement("span", review.initials, "initials"));

  const personText = document.createElement("div");
  personText.appendChild(createTextElement("h3", review.name, ""));
  personText.appendChild(createTextElement("p", review.visit, ""));
  person.appendChild(personText);

  card.appendChild(person);
  return card;
}

function showReviews() {
  reviewList.innerHTML = "";
  const visibleReviews = reviews.slice(reviewStart, reviewStart + 3);

  for (const review of visibleReviews) {
    reviewList.appendChild(createReviewCard(review));
  }
}

nextReviews.addEventListener("click", function () {
  reviewStart = reviewStart + 3;

  // Pas vlerësimeve të fundit kthehemi te të parat.
  if (reviewStart >= reviews.length) {
    reviewStart = 0;
  }

  showReviews();
});

previousReviews.addEventListener("click", function () {
  reviewStart = reviewStart - 3;

  // Para të parave janë tri të fundit.
  if (reviewStart < 0) {
    reviewStart = reviews.length - 3;
  }

  showReviews();
});

showReviews();
