import { BrowserRouter, Routes, Route } from "react-router-dom"
import AppLayout from "./layout/AppLayout"

import Home from "pages/Home"
import PropositionList from "pages/PropositionList"
import PropositionDetails from "pages/PropositionDetails"
import PropositionCreate from "pages/PropositionCreate"
import PageNotFound from "pages/PageNotFound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="propositions" element={<PropositionList />} />
          <Route path="propositions/new" element={<PropositionCreate />} />
          <Route path="propositions/:id" element={<PropositionDetails />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

