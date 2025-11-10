import { BrowserRouter, Route, Routes } from "react-router-dom";
import ArtistPage from "./ArtistPage";
import SongPage from "./SongPage";
import Page from "./Page";

function App() {
  return (
    <BrowserRouter basename="/project2/">
      <Routes>
        <Route element={<Page />} path="/" />
        <Route element={<SongPage />} path="/song/:id" />
        <Route element={<ArtistPage />} path="/artist/:id" />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
