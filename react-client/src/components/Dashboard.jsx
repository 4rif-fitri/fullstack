import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { Container, Table, Card, Button } from "react-bootstrap";
import Edit from "./Edit";
// import {Edit} from "./Edit"; //function

const Dashboard = () => {
let [noti,setNoti] = useState(false)
  let [data, setData] = useState([]);
  // Logika otentikasi tetap sama
  useEffect(() => {
    if (!localStorage.getItem("name") || !localStorage.getItem("nip")) {
      console.log("Tidak ada data otentikasi");
      window.location.replace("/login"); // Uncomment ini jika ingin redirect
    } else {
      console.log("Ada data otentikasi");
    }
  }, [noti]);

  let logout = () => {
    localStorage.clear();
    window.location.replace("/login");
  };

  // Data dummy untuk tabel (Ganti dengan data aktual anda)
  const dataTransaksi = [
    {
      id: 1,
      tanggal: "2025-12-01",
      deskripsi: "Pembelian Alat Tulis",
      jumlah: "Rp 50.000",
    },
    {
      id: 2,
      tanggal: "2025-12-05",
      deskripsi: "Pengadaan Kopi",
      jumlah: "Rp 120.000",
    },
    {
      id: 3,
      tanggal: "2025-12-10",
      deskripsi: "Maintenance Server",
      jumlah: "Rp 500.000",
    },
    {
      id: 4,
      tanggal: "2025-12-12",
      deskripsi: "Transportasi Rapat",
      jumlah: "Rp 85.000",
    },
  ];

  let kehadiran = (param) => {
    axios({
      method: "POST",
      url: `http://localhost:3200/kehadiran/${param}`,
      data: {
        nip: localStorage.getItem("nip"),
      },
    }).then((res) => {
      console.log(res);
		setNoti(true)
    });
  };

  useEffect(() => {
    axios({
      method: "GET",
      url: "http://localhost:3200/kehadiran/",
    }).then((res) => {
      // console.log(res.data.data);
      setData(res.data.data);
    });
  }, [data]);


  return (
    <>
      <Container className="mt-4">

        {/* Header Dashboard */}
        <div className="mb-4">
          <h1 className="text-primary">Selamat Datang di Dashboard</h1>
          <p className="lead">Pantauan ringkas data anda.</p>
          <hr />
        </div>

        {/* Informasi Pengguna */}
        <Card className="mb-4 shadow-sm">
          <Card.Body>
            <Card.Title>👤 Detail Pengguna</Card.Title>
            <p>Halo, **{localStorage.getItem("name") || "Pengguna"}**!</p>
            <p>NIP: **{localStorage.getItem("nip") || "-"}**</p>
            <Button onClick={() => logout()} variant="outline-danger" size="sm">
              Logout
            </Button>
          </Card.Body>
        </Card>

			<Edit />
        
		  <Card className="my-3 p-3">
          <h1>IN | OUT</h1>
          <Button onClick={() => kehadiran("in")} className="bg-success">
            In
          </Button>
          <Button onClick={() => kehadiran("out")} className="bg-danger">
            OUT
          </Button>
        </Card>

        {/* Bagian Tabel */}
        <Card className="shadow">
          <Card.Header as="h5">📊 Data Transaksi Terbaru</Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>#</th>
                  <th>NIP</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {data.map((data, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{data.users_nip}</td>
                    <td>{data.status}</td>
                    <td>{data.createdAt}</td>
                  </tr>
                ))}
                {/* {dataTrqansaksi.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.tanggal}</td>
                    <td>{item.deskripsi}</td>
                    <td>{item.jumlah}</td>
                    <td>
                      <Button variant="info" size="sm" className="me-2">
                        Lihat
                      </Button>
                      <Button variant="warning" size="sm">
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))} */}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default Dashboard;
