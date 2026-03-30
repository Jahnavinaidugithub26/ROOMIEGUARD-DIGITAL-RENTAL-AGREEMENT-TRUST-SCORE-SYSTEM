import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Layout from "./components/Layout";
import Expenses from "./pages/Expenses";
import Agreements from "./pages/Agreements";
import Disputes from "./pages/Disputes";
function App() {
  return (
    <Router>
      <Routes>

        {/* Login/Register */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
<Route path="/" element={
  <Layout>
    <Home />
  </Layout>
} />

<Route path="/expenses" element={
  <Layout>
    <Expenses />
  </Layout>
} />

<Route path="/agreements" element={
  <Layout>
    <Agreements />
  </Layout>
} />

<Route path="/disputes" element={
  <Layout>
    <Disputes />
  </Layout>
} />
      </Routes>
    </Router>
  );
}

export default App;