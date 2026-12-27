function StaffCard({ doctor, siteUrl }) {
  // Të njëjtët çelësa si te js/main.js, që contact.html ta gjejë zgjedhjen.
  function saveSelection() {
    localStorage.setItem("selectedDepartment", doctor.department);
    localStorage.setItem("selectedDoctor", doctor.name);
  }

  return (
    <article className="staff-card">
      <img className="staff-photo" src={siteUrl + doctor.photo} alt={doctor.name} />
      <div className="staff-body">
        <h3>{doctor.name}</h3>
        <p className="staff-specialty">{doctor.specialty}</p>
        <p>Përvoja: {doctor.experience} vjet</p>
        <p>{doctor.days}</p>
        <div className="buttons">
          <a
            className="button button-primary button-small"
            href={siteUrl + "contact.html"}
            onClick={saveSelection}
          >
            Cakto termin
          </a>
        </div>
      </div>
    </article>
  );
}

export default StaffCard;
