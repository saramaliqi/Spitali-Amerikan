function StaffFilter({ departments, selected, onSelect, count }) {
  return (
    <div className="filter">
      <div className="field">
        <label htmlFor="staffDepartment">Filtro sipas departamentit</label>
        <select
          id="staffDepartment"
          value={selected}
          onChange={(event) => onSelect(event.target.value)}
        >
          <option value="">Të gjitha departamentet</option>
          {departments.map((department) => (
            <option key={department.name} value={department.name}>
              {department.name}
            </option>
          ))}
        </select>
      </div>
      <p>{count === 1 ? "Po shfaqet 1 mjek" : `Po shfaqen ${count} mjekë`}</p>
    </div>
  );
}

export default StaffFilter;
