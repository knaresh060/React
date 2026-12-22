import Button from "react-bootstrap/Button";


function Coursemap(props) {

    return (

        props.data.map((list, index) => {

            return (

                <tr key={list._id || index}>

                    <td>{list.id || index + 1}</td>

                    <td>{list.course_name}</td>

                    <td>{list.duration}</td>

                    <td>{list.fees}</td>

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

export default Coursemap;