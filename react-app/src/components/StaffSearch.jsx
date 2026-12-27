function StaffSearch({ text, onSearch }) {
  return (
    <div className="filter">
      <div className="field">
        <label htmlFor="staffSearch">Kërko sipas emrit</label>
        <input
          id="staffSearch"
          type="text"
          placeholder="p.sh. Arta"
          value={text}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>
    </div>
  );
}

export default StaffSearch;
