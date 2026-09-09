import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Disciplines from "./pages/Disciplines";
import DisciplineDetail from "./pages/DisciplineDetail";
import Sedes from "./pages/Sedes";
import SedeDetail from "./pages/SedeDetail";
import Plans from "./pages/Plans";
import Trainers from "./pages/Trainers";
import Results from "./pages/Results";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/disciplinas" element={<Disciplines />} />
        <Route path="/disciplinas/:slug" element={<DisciplineDetail />} />
        <Route path="/sedes" element={<Sedes />} />
        <Route path="/sedes/:slug" element={<SedeDetail />} />
        <Route path="/planes" element={<Plans />} />
        <Route path="/entrenadores" element={<Trainers />} />
        <Route path="/resultados" element={<Results />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/terminos-y-condiciones" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
