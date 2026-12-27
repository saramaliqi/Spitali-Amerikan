import { Form } from "react-bootstrap";

function StaffSearch({ text, onSearch }) {
  return (
    <Form.Group className="my-3" controlId="staffSearch">
      <Form.Label>Kërko sipas emrit</Form.Label>
      <Form.Control
        type="text"
        placeholder="p.sh. Arta"
        value={text}
        onChange={(event) => onSearch(event.target.value)}
      />
    </Form.Group>
  );
}

export default StaffSearch;
