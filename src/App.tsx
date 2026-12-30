import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Screening from "./pages/Screening";
import NewEiaProject from "./pages/NewEiaProject";

import EnvironmentalParameters from "./pages/EnvironmentalParameters";
import EconomicParameters from "./pages/EconomicParameters";
import IndustrialProject from "./pages/IndustrialProject";
import SocialParameters from "./pages/SocialParameters";
import DraftedEiaProject from "./pages/DraftedEiaProject";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Screening */}
        <Route path="/screening" element={<Screening />} />

        {/* New EIA Project */}
        <Route path="/new-project" element={<NewEiaProject />} />

        {/* Industrial Assessment */}
        <Route
          path="/new-project/industrial-project"
          element={<IndustrialProject />}
        />

        {/* Environmental Parameters */}
        <Route
          path="/new-project/environmental-parameters"
          element={<EnvironmentalParameters />}
        />

        {/* Social Parameters */}
        <Route
          path="/new-project/social-parameters"
          element={<SocialParameters />}
        />

        {/* Economic Parameters */}
        <Route
          path="/new-project/economic-parameters"
          element={<EconomicParameters />}
        />

        {/* Drafted EIA Projects */}
        <Route
          path="/drafted-projects"
          element={<DraftedEiaProject />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;