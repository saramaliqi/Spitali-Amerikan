import { useState } from "react";
import { departments, doctors } from "../../js/data.js";
import Header from "./components/Header.jsx";
import StaffFilter from "./components/StaffFilter.jsx";
import StaffList from "./components/StaffList.jsx";

// Folderi kryesor i faqes, ku janë fotot dhe faqet HTML.
const siteUrl = "/";

function App() {
  // "" do të thotë "Të gjitha departamentet".
  const [selectedDepartment, setSelectedDepartment] = useState("");

  const visibleDoctors = doctors.filter(function (doctor) {
    return selectedDepartment === "" || doctor.department === selectedDepartment;
  });

  return (
    <div className="page">
      <Header siteUrl={siteUrl} />
      <main>
        <section className="section">
          <h1>Stafi mjekësor</h1>
          <StaffFilter
            departments={departments}
            selected={selectedDepartment}
            onSelect={setSelectedDepartment}
            count={visibleDoctors.length}
          />
          <StaffList doctors={visibleDoctors} siteUrl={siteUrl} />
        </section>
      </main>
    </div>
  );
}

export default App;
