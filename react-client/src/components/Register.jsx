import { useState } from "react";
import { Container, Form, Button, InputGroup } from "react-bootstrap";
import { Typewriter } from "react-simple-typewriter";
import axios from "axios";

const Register = ({ title, des }) => {
  const [ic, setIc] = useState("");
  const [nama, setNama] = useState("");
  const [password, setPassword] = useState("");

  let handleIC = (value) => {
    setIc(value);
  };

  let handleName = (value) => {
    setNama(value);
  };

  let handlePassword = (value) => {
    setPassword(value);
  };

  let handleSubmit = (e) => {
    let reqData = {
      nip: ic,
      nama: nama,
      password: password,
    };

		 axios({
			method: "POST",
			url: "http://localhost:3200/users/",
			data: reqData,
		 }).then((res) => {
			console.log(res);
			window.location.replace("/login")
		 }); //cecth finaly
		

  };

  return (
    <Container>
      <div className="d-flex justify-content-center fw-bold h3 my-4">
        <h1>
          <Typewriter words={[title]} loop cursor />
        </h1>
        {/* <h1>{title}</h1> */}
      </div>

      <Form className="w-80 mx-auto p-5 shadow-lg border border-2 border-black">
        <Form.Group>
          <Form.Label>NIP</Form.Label>
          <Form.Control
            className="fw-bold"
            placeholder="Msukkan Ic..."
            type="number"
            required
            onChange={(e) => handleIC(e.target.value)}
          />
        </Form.Group>
        <br />
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control
            className="fw-bold"
            placeholder="Msukkan name..."
            required
            onChange={(e) => handleName(e.target.value)}
          />
        </Form.Group>
        <br />
        <Form.Group>
          <Form.Label>Password</Form.Label>
          <Form.Control
            className="fw-bold"
            placeholder="Masukkan Password..."
            type="password"
            required
            onChange={(e) => handlePassword(e.target.value)}
          />
        </Form.Group>
        <br />

        <InputGroup>
          <center>
            <Button
				m   variant="success" onClick={(e) => handleSubmit(e)}>
              Register
            </Button>
            <Button variant="danger">Cencel</Button>
          </center>
        </InputGroup>
      </Form>
    </Container>
  );
};

export default Register;
