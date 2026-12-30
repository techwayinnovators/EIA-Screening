import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Screening from "./pages/Screening";
import NewEiaProject from "./pages/NewEiaProject";
import EnvironmentalParameters from "./pages/EnvironmentalParameters";
import EconomicParameters from "./pages/EconomicParameters";
import IndustrialProject from "./pages/IndustrialProject";
import SocialParameters from "./pages/SocialParameters";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/screening" element={<Screening />} />
        <Route path="/new-project" element={<NewEiaProject />} />
        <Route path="/new-project/environmental-parameters" element={<EnvironmentalParameters />} />
        <Route path="/new-project/economic-parameters" element={<EconomicParameters />} />
        <Route path="/new-project/social-parameters" element={<SocialParameters />} />
        <Route path="/new-project/industrial-project" element={<IndustrialProject />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;