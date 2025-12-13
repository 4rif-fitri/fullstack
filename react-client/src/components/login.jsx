import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { Typewriter } from "react-simple-typewriter";
import axios from "axios";


const Login = ({ title, des }) => {
  const [ic, setIc] = useState("");
  const [password, setPassword] = useState("");

  let handleIC = (value) => {
    setIc(value);
  };

  let handlePassword = (value) => {
    setPassword(value);
  };

  let handleSubmit = (e) => {

    let reqData = {
      "nip":ic,
      "password" : password
    }

    
    axios({
      method: "POST",
      url: "http://localhost:3200/users/login",
      data: reqData,
    }).then((res) => {
      localStorage.setItem("nip", res.data.data.nip);
      localStorage.setItem("name", res.data.data.nama);
      window.location.replace("/dashboard")
      // console.log(res.data.data.nama);
      
    });//cecth finaly
  };

  return (
    <Container>
      <div className="d-flex justify-content-center fw-bold h3 my-4">
        {/* <Typewriter words={[title, des]} loop cursor /> */}
        <h1>Login Page User</h1>
      </div>

      <Form className="w-80 mx-auto p-5 shadow-lg border border-2 border-black">
        <Form.Group>
          <Form.Label>NIP</Form.Label>
          <Form.Control
            className="fw-bold"
            placeholder="Msukkan Ic Anda..."
            type="number"
            required
            onChange={(e) => handleIC(e.target.value)}
          />
        </Form.Group>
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
        <Button onClick={(e) => handleSubmit(e)} className="mt-3">
          Login Sekarang
        </Button>
      </Form>
    </Container>
  );
};

export default Login;
