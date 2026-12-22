import { Col, Container, Row, Table, Button } from "react-bootstrap";
import Headerlogin from "./Headerlogin";
import Loginfooter from "./Loginfooter";
import Dashboard from "./Dashboard";
import { useEffect, useState } from "react";
import Coursemap from "./Coursemap";
import Coursedata from "./Coursedata";
import api from "./api";

function Courselist() {

    // Course form fields
    const [course_name, setcourse_name] = useState("");
    const [duration, setduration] = useState("");
    const [fees, setfees] = useState("");

    // Store course data
    const [list, setlist] = useState([]);

    // Show and hide form
    const [show, setShow] = useState(false);

    // Edit course
    const [edit, setedit] = useState(false);
    const [course_Name, setcourse_Name] = useState("");

    // Automatically call GET API
    useEffect(() => {
        getdata();
    }, []);

    // GET API
    async function getdata() {
        try {
            const response = await fetch(api.courseget);
            const result = await response.json();

            console.log(result);

            if (result.status === 200) {
                setlist(result.message);
            }
            else {
                setlist([]);
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    // Reset form
    function resetform() {
        setcourse_name("");
        setduration("");
        setfees("");
        setcourse_Name("");
        setedit(false);
    }

    // Add Course button
    function addcourse() {
        resetform();
        setShow(true);
    }

    // POST API - Insert Course
    async function handleSave() {

        const coursedata = {
            course_name,
            duration,
            fees: Number(fees)
        };

        const posting = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(coursedata)
        };

            const response = await fetch(api.courseins, posting);
            const result = await response.json();

            console.log(result);
            if (result.status === 200 && result.result?.acknowledged === true) {
                alert("Course inserted successfully");
                setShow(false);
                getdata();
                resetform();
            }
            else {
                alert("Course not inserted");
            }
        }
       

    // DELETE API
    async function del(list) {
        const optionapi = {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        };
            const response = await fetch(
                `${api.coursedel}/${encodeURIComponent(list.course_name)}`,
                optionapi
            );
            const result = await response.json();
            console.log(result);
            if (result.result.deletedCount > 0) {
                alert("Course deleted successfully");
                getdata();
            }
            else {
                alert("Course not deleted");
            }
        }
        

    // Open Edit Form
    function editing(list) {

        setcourse_name(list.course_name);
        setduration(list.duration);
        setfees(list.fees);

        setcourse_Name(list.course_Name);

        setShow(true);
        setedit(true);
    }

    // PUT API - Update Course
    async function edited() {
        const optionapi = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                course_name,
                duration,
                fees: Number(fees)
            })
        };
            const response = await fetch(
                `${api.courseupd}/${encodeURIComponent(course_name)}`,
                optionapi
            );
            const result = await response.json();
            console.log(result);
            if (response.ok && result.status === 200 &&
                result.result.modifiedCount > 0) {
                alert("Course updated successfully");
                setShow(false);
                resetform();
                getdata();
            }
            else {
                alert("Course not updated or no changes made");
            }
        }
       

    return (

        <div>

            <Headerlogin />

            <Container fluid className="p-0">

                <Row className="g-0">

                    {/* Sidebar */}
                    <Col xs={12} md={2}>
                        <Dashboard />
                    </Col>

                    {/* Main Content */}
                    <Col md={10} className="p-3 text-center">

                        <h4>
                            <u>Welcome to Course List</u>
                        </h4>

                        <Table striped bordered hover responsive>

                            <thead>
                                <tr className="table-dark">

                                    <th>ID</th>
                                    <th>Course Name</th>
                                    <th>Duration</th>
                                    <th>Fees</th>
                                    <th colSpan={2}>Action</th>

                                </tr>
                            </thead>

                            <tbody>

                                <Coursemap
                                    data={list}
                                    editing={editing}
                                    del={del}
                                />

                            </tbody>

                        </Table>

                        <Button onClick={addcourse}>
                            Add Course
                        </Button>

                        <Coursedata

                            course_name={course_name}
                            setcourse_name={setcourse_name}

                            duration={duration}
                            setduration={setduration}

                            fees={fees}
                            setfees={setfees}

                            show={show}
                            setShow={setShow}

                            edit={edit}
                            edited={edited}
                            handleSave={handleSave}

                        />

                    </Col>

                </Row>

            </Container>

            <Loginfooter />

        </div>
    );
}

export default Courselist;