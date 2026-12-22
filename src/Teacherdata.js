import { Modal, Button, Form } from "react-bootstrap";

function Teacherdata(props) {

    return (

        <Modal show={props.show} onHide={() => props.setShow(false)}>

            <Modal.Header closeButton>

                <Modal.Title>
                    {props.edit ? "Update Teacher" : "Add Teacher"}
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <Form>

                    <Form.Group className="mb-3">
                        <Form.Label>Teacher Name</Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter Name"
                            value={props.name}
                            onChange={(e) => props.setname(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>

                        <Form.Control
                            type="email"
                            placeholder="Enter Email"
                            value={props.email}
                            onChange={(e) => props.setemail(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Mobile</Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter Mobile"
                            value={props.mobile}
                            onChange={(e) => props.setmobile(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Subject</Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter Subject"
                            value={props.subject}
                            onChange={(e) => props.setsubject(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Salary</Form.Label>

                        <Form.Control
                            type="number"
                            placeholder="Enter Salary"
                            value={props.salary}
                            onChange={(e) => props.setsalary(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Age</Form.Label>

                        <Form.Control
                            type="number"
                            placeholder="Enter Age"
                            value={props.age}
                            onChange={(e) => props.setage(e.target.value)}
                        />
                    </Form.Group>

                </Form>

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={() => props.setShow(false)}
                >
                    Close
                </Button>

                {props.edit ?

                    <Button variant="success" onClick={props.edited}>
                        Update Teacher
                    </Button>

                    :

                    <Button variant="primary" onClick={props.handleSave}>
                        Save Teacher
                    </Button>

                }

            </Modal.Footer>

        </Modal>

    );
}

export default Teacherdata;