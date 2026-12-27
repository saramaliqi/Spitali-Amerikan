import { Alert, Form } from "react-bootstrap";

function StaffFilter({ departments, selected, onSelect, count }) {
  return (
    <>
      <Form.Group className="mb-3" controlId="staffDepartment">
        <Form.Label>Filtro sipas departamentit</Form.Label>
        <Form.Select value={selected} onChange={(event) => onSelect(event.target.value)}>
          <option value="">Të gjitha departamentet</option>
          {departments.map((department) => (
            <option key={department.name} value={department.name}>
              {department.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
      <Alert variant="primary">
        {count === 1 ? "Po shfaqet 1 mjek" : `Po shfaqen ${count} mjekë`}
      </Alert>
    </>
  );
}

export default StaffFilter;
