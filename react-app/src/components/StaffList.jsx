import StaffCard from "./StaffCard.jsx";

function StaffList({ doctors, siteUrl }) {
  return (
    <div className="staff-grid">
      {doctors.map((doctor) => (
        <StaffCard key={doctor.name} doctor={doctor} siteUrl={siteUrl} />
      ))}
    </div>
  );
}

export default StaffList;
