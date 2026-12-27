import { Row, Col } from "react-bootstrap";
import StaffCard from "./StaffCard.jsx";

function StaffList({ doctors, siteUrl }) {
  return (
    <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
      {doctors.map((doctor) => (
        <Col key={doctor.name}>
          <StaffCard doctor={doctor} siteUrl={siteUrl} />
        </Col>
      ))}
    </Row>
  );
}

export default StaffList;
