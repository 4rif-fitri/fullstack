import axios from "axios";
import React from "react";
import { useState } from "react";
import { Button, Form } from 'react-bootstrap'
const Edit = () => {

	let [nama,setNama] = useState(localStorage.getItem("nama"))
	let [newPassword, setNewPassword] = useState("");
	let [password, setPassword] = useState("");

	let update = () => {
		let d = {
      nip: localStorage.getItem("nip"),
      nama: nama,
      newPassword: newPassword,
      password: password,
    };
      axios({
        method: "PUT",
        url: "http://localhost:3200/users/",
        data: d,
      });
    };


  return (
    <>
      <Form className="p-3 my-3 border border-2 shadow">
        <h1>Edit User Data</h1>
        <Form.Group>
          <Form.Label>Nama</Form.Label>
          <Form.Control onChange={(e) => setNama((prev) => e.target.value)} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Password Baru</Form.Label>
          <Form.Control
            onChange={(e) => setNewPassword((prev) => e.target.value)}
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Password Lama</Form.Label>
          <Form.Control onChange={(e) => setPassword((prev) => e.target.value)} />
        </Form.Group>
        <Form.Text>Sila masukkan password lama</Form.Text>
        <br />
        <Button onClick={() => update()}>UPDATE</Button>
      </Form>
    </>
  );
}

export default Edit
