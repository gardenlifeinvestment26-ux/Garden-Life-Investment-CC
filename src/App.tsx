import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Creative from "./pages/Creative";
import ITSolutions from "./pages/ITSolutions";
import MusicEducation from "./pages/MusicEducation";
import Recording from "./pages/Recording";
import Contact from "./pages/Contact";
import Store from "./pages/Store";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creative" element={<Creative />} />
          <Route path="/it-solutions" element={<ITSolutions />} />
          <Route path="/music-education" element={<MusicEducation />} />
          <Route path="/recording" element={<Recording />} />
          <Route path="/store" element={<Store />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
