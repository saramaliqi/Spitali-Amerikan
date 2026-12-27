import { useState } from "react";
import { departments, doctors } from "../../js/data.js";
import Header from "./components/Header.jsx";
import StaffFilter from "./components/StaffFilter.jsx";
import StaffList from "./components/StaffList.jsx";
import StaffSearch from "./components/StaffSearch.jsx";

// Folderi kryesor i faqes, ku jane fotot dhe faqet HTML.
const siteUrl = "/";

function App() {
  // "" do te thote qe shfaqen te gjitha departamentet.
  const [selectedDepartment, setSelectedDepartment] = useState("");
  // Teksti qe shkruhet te fusha e kerkimit.
  const [searchText, setSearchText] = useState("");

  // Mbesin vetem mjeket qe i pershtaten departamentit dhe emrit.
  const visibleDoctors = doctors.filter(function (doctor) {
    const isInDepartment = selectedDepartment === "" || doctor.department === selectedDepartment;
    const hasName = doctor.name.toLowerCase().includes(searchText.trim().toLowerCase());
    return isInDepartment && hasName;
  });

  return (
    <div className="page">
      <Header siteUrl={siteUrl} />
      <main>
        <section className="section">
          <h1>Stafi mjekësor</h1>
          <StaffSearch text={searchText} onSearch={setSearchText} />
          <StaffFilter
            departments={departments}
            selected={selectedDepartment}
            onSelect={setSelectedDepartment}
            count={visibleDoctors.length}
          />
          <StaffList doctors={visibleDoctors} siteUrl={siteUrl} />
          {visibleDoctors.length === 0 && <p className="empty-message">Nuk u gjet asnjë mjek.</p>}
        </section>
      </main>
    </div>
  );
}

export default App;
