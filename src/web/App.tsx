import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ArtistListPage from "./pages/ArtistListPage/ArtistListPage.tsx";
import { LeaderboardPage } from "./pages/Leaderboard/Leaderboard.tsx";
import RegisterPage from "./pages/RegisterPage/RegisterPage.tsx";
import SongListPage from "./pages/SongListPage/SongListPage.tsx";
import ArtistPage from "./pages/ArtistPage/ArtistPage.tsx";
import SignInPage from "./pages/SignInPage/SignInPage.tsx";
import { Text } from "./components/catalyst-ui/Text.tsx";
import HomePage from "./pages/HomePage/HomePage.tsx";
import SongPage from "./pages/SongPage/SongPage.tsx";
import UserPage from "./pages/UserPage/UserPage.tsx";
import { NotFoundPage } from "./pages/NotFound.tsx";
import Navbar from "./components/Navbar.tsx";

function App() {
  return (
    <BrowserRouter basename="/project2/">
      <ScrollToTop />

      <Navbar />
      <main className="h-full">
        <Routes>
          <Route element={<NotFoundPage name="Page" />} path="*" />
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
      </main>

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

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default App;
