import { useState } from "react";
import "./App.css";
import Info from "./components/Info/Info.jsx";
import About from "./components/About/About.jsx";
import Interests from "./components/Interests/Interests.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="card">
        <div className="card-container">
          <Info />
          <About />
          <Interests />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
