import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import BrandSettings from "@/react-app/pages/BrandSettings";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/brand-settings" element={<BrandSettings />} />
      </Routes>
    </Router>
  );
}
