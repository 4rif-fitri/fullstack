import { Button } from "react-bootstrap";
import Login from "./components/login";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import PageNotFound from "./components/PageNotFound";
import Register from "./components/Register";


function App() {


  return (
    <>
      {/* <Button variant="dark">LOREM</Button>
      <Login title="Login" /> */}
      <Router>
        <Routes>
          <Route path="/" element={<Home title="Home Page" />} />
          <Route path="/login" element={<Login title="Login Page" des="MINI KEHADIRAN APP" />}/>
          <Route path="/register" element={<Register title="Register Page User" des="Register" />}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
