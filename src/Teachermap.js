import Button from "react-bootstrap/Button";

function Teachermap(props) {

    return (

        props.data.map((list, index) => {

            return (

                <tr key={list._id || index}>

                    <td>{list.id || index + 1}</td>

                    <td>{list.name}</td>

                    <td>{list.email}</td>

                    <td>{list.mobile}</td>

                    <td>{list.subject}</td>

                    <td>{list.salary}</td>

                    <td>{list.age}</td>

                    <td>
                        <Button
                            variant="success"
                            onClick={() => props.editing(list)}
                        >
                            Edit
                        </Button>
                    </td>

                    <td>
                        <Button
                            variant="danger"
                            onClick={() => props.del(list)}
                        >
                            Delete
                        </Button>
                    </td>

                </tr>

            );

        })

    );

}

export default Teachermap;