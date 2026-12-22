import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Screening from "./pages/Screening";
import NewEiaProject from "./pages/NewEiaProject";
import EnvironmentalParameters from "./pages/EnvironmentalParameters";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/screening" element={<Screening />} />
        <Route path="/new-project" element={<NewEiaProject />} />
        <Route path="/new-project/environmental-parameters" element={<EnvironmentalParameters />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;