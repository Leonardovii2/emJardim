import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Jardim from "./pages/Jardim";
import Quemsomos from "./pages/Quemsomos";
import Contato from "./pages/Contato";

import Detalhes from "./pages/Detalhes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/jardim" element={<Jardim />} />
        <Route path="/quem-somos" element={<Quemsomos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/detalhes/:tipo/:slug" element={<Detalhes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
