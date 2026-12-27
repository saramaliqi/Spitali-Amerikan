import { Badge, Button, Card } from "react-bootstrap";

function StaffCard({ doctor, siteUrl }) {
  // Ruhet zgjedhja, qe contact.html ta plotesoje vete formen.
  function saveSelection() {
    localStorage.setItem("selectedDepartment", doctor.department);
    localStorage.setItem("selectedDoctor", doctor.name);
  }

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={siteUrl + doctor.photo} alt={doctor.name} />
      <Card.Body>
        <Card.Title>{doctor.name}</Card.Title>
        <Badge bg="secondary">{doctor.specialty}</Badge>
        <Card.Text className="my-3">
          Përvoja: {doctor.experience} vjet
          <br />
          {doctor.days}
        </Card.Text>
        <Button href={siteUrl + "contact.html"} onClick={saveSelection}>
          Cakto termin
        </Button>
      </Card.Body>
    </Card>
  );
}

export default StaffCard;
