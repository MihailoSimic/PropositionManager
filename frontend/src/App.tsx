import { BrowserRouter, Routes, Route } from "react-router-dom"
import AppLayout from "./layout/AppLayout"

import Home from "pages/home/Home"
import PropositionList from "pages/propositionList/PropositionList"
import PropositionDetails from "pages/propositionDetails/PropositionDetails"
import PropositionCreate from "pages/propositionCreate/PropositionCreate"
import PageNotFound from "pages/pageNotFound/PageNotFound"

import "@ui5/webcomponents/dist/Assets.js";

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

