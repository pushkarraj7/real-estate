import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import LandingPage from "./components/LandingPage";
import Blog from "./components/Blog";
import PrivacyPolicy from "./components/PrivacyPolicy"
import Contact from "./components/Contact";
import TermsAndConditions from "./components/TermsConditions";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/landing" element={<Landing />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsAndConditions />} />
        <Route path="/contact" element={<Contact />} />'
      </Routes>
    </Router>
  );
}

export default App;