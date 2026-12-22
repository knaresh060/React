import { Col, Container, Row, Table, Button } from "react-bootstrap";
import Headerlogin from "./Headerlogin";
import Loginfooter from "./Loginfooter";
import Dashboard from "./Dashboard";
import { useEffect, useState } from "react";
import Teachermap from "./Teachermap";
import Teacherdata from "./Teacherdata";
import api from "./api";

function Teacherlist() {

    // Teacher form fields
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [mobile, setmobile] = useState("");
    const [subject, setsubject] = useState("");
    const [salary, setsalary] = useState("");
    const [age, setage] = useState("");

    // Store teacher records
    const [list, setlist] = useState([]);

    // Hide and show form
    const [show, setShow] = useState(false);

    // Edit teacher
    const [edit, setedit] = useState(false);
    const [Name, setName] = useState("");

    // Automatically call GET API
    useEffect(() => {
        getdata();
    }, []);

    // GET API
    async function getdata() {
        try {
            const response = await fetch(api.teacherget);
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

    // POST API
    async function handleSave() {

        const teacherdata = {
            name,
            email,
            mobile,
            subject,
            salary,
            age
        };

        const posting = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(teacherdata)
        };

      
            const response = await fetch(api.teacherins, posting);
            const result = await response.json();

            console.log(result);

            if (result.status === 200 && result.result.acknowledged === true) {

                alert("Teacher inserted successfully");

                setShow(false);
                getdata();
                resetform();
            }
            else {
                alert("Teacher not inserted");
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
                `${api.teacherdel}/${encodeURIComponent(list.name)}`,
                optionapi
            );
            const result = await response.json();
            console.log(result);
            if (result.result.deletedCount > 0) {
                alert("Teacher deleted successfully");
                getdata();
            }
            else {
                alert("Teacher not deleted");
            }
        }
       

    // OPEN EDIT FORM
    function editing(list) {

        setname(list.name);
        setemail(list.email);
        setmobile(list.mobile);
        setsubject(list.subject);
        setsalary(list.salary);
        setage(list.age);

        setName(list.name);

        setShow(true);
        setedit(true);
    }

    // PUT API
    async function edited() {

        const optionapi = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                mobile,
                subject,
                salary,
                age
            })
        };

        try {
            const response = await fetch(
                `${api.teacherupd}/${encodeURIComponent(Name)}`,optionapi);

            const result = await response.json();

            console.log(result);

            if (result.status === 200 && result.result.modifiedCount > 0) {

                alert("Teacher updated successfully");

                setShow(false);
                setedit(false);

                resetform();
                getdata();
            }
            else {
                alert("Teacher not updated or no changes made");
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    // RESET FORM
    function resetform() {
        setname("");
        setemail("");
        setmobile("");
        setsubject("");
        setsalary("");
        setage("");
        setName("");
        setedit(false);
    }

    // OPEN ADD TEACHER FORM
    function addteacher() {
        resetform();
        setShow(true);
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
                            <u>Welcome to Teacher List</u>
                        </h4>

                        <Table striped bordered hover responsive>

                            <thead>
                                <tr className="table-dark">
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Mobile</th>
                                    <th>Subject</th>
                                    <th>Salary</th>
                                    <th>Age</th>
                                    <th colSpan={2}>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                <Teachermap
                                    data={list}
                                    editing={editing}
                                    del={del}
                                />
                            </tbody>

                        </Table>

                        <Button onClick={addteacher}>
                            Add Teacher
                        </Button>

                        <Teacherdata
                            name={name}
                            setname={setname}
                            email={email}
                            setemail={setemail}
                            mobile={mobile}
                            setmobile={setmobile}
                            subject={subject}
                            setsubject={setsubject}
                            salary={salary}
                            setsalary={setsalary}
                            age={age}
                            setage={setage}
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

export default Teacherlist;