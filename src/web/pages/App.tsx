import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Text } from "../components/catalyst-ui/Text.tsx";
import { LeaderboardPage } from "./Leaderboard.tsx";
import ArtistListPage from "./ArtistListPage.tsx";
import Navbar from "../components/Navbar.tsx";
import RegisterPage from "./RegisterPage.tsx";
import SongListPage from "./SongListPage.tsx";
import SignInPage from "./SignInPage.tsx";
import ArtistPage from "./ArtistPage";
import HomePage from "./HomePage.tsx";
import SongPage from "./SongPage";
import UserPage from "./UserPage";

function App() {
  return (
    <BrowserRouter basename="/project2/">
      <Navbar />

      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<SongListPage />} path="/songs" />
        <Route element={<SongPage />} path="/song/:id" />
        <Route element={<ArtistPage />} path="/artist/:id" />
        <Route element={<ArtistListPage />} path="artists" />
        <Route element={<SignInPage />} path="/sign-in" />
        <Route element={<RegisterPage />} path="/register" />
        <Route element={<UserPage />} path="/user/:username" />
        <Route element={<LeaderboardPage />} path="/leaderboard" />
      </Routes>

      <footer className="flex flex-row gap-4 mt-16 mb-4">
        <img alt="R☆YS Logo" className="w-12 h-12 rounded-md" src="/project2/rays.png" />

        <div className="flex flex-col gap-0">
          <Text>R☆YS</Text>
          <Text>Est. {new Date().getFullYear()}. No rights reserved.</Text>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
