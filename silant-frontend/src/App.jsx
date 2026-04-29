import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

import MachinePage from "./pages/MachinePage";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainPage from "./pages/MainPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/main" element={<MainPage />} />
            <Route path="/machines/:id" element={<MachinePage />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
