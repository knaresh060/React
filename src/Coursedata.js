import { Modal, Button, Form } from "react-bootstrap";

function Coursedata(props) {

    return (

        <Modal show={props.show} onHide={() => props.setShow(false)}>

            <Modal.Header closeButton>

                <Modal.Title>
                    {props.edit ? "Update Course" : "Add Course"}
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <Form>

                    {/* Course Name */}
                    <Form.Group className="mb-3">

                        <Form.Label>Course Name</Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter Course Name"
                            value={props.course_name}
                            onChange={(e) => props.setcourse_name(e.target.value)}
                        />

                    </Form.Group>

                    {/* Duration */}
                    <Form.Group className="mb-3">

                        <Form.Label>Duration</Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter Duration (e.g. 2 Years)"
                            value={props.duration}
                            onChange={(e) => props.setduration(e.target.value)}
                        />

                    </Form.Group>

                    {/* Fees */}
                    <Form.Group className="mb-3">

                        <Form.Label>Course Fees</Form.Label>

                        <Form.Control
                            type="number"
                            placeholder="Enter Course Fees"
                            value={props.fees}
                            onChange={(e) => props.setfees(e.target.value)}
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

                    <Button
                        variant="success"
                        onClick={props.edited}
                    >
                        Update Course
                    </Button>

                    :

                    <Button
                        variant="primary"
                        onClick={props.handleSave}
                    >
                        Save Course
                    </Button>

                }

            </Modal.Footer>

        </Modal>

    );
}

export default Coursedata;