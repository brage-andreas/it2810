import { BrowserRouter, Route, Routes } from "react-router-dom";
import SongPage from "./SongPage";
import Page from "./Page";

function App() {
  return (
    <BrowserRouter basename="/project2/">
      <Routes>
        <Route element={<Page />} path="/" />
        <Route element={<SongPage />} path="/song/:id" />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
