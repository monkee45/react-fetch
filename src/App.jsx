import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import User from "./components/User.jsx";
import NotFound from "./components/NotFound.jsx";
import { Suspense, lazy } from "react";
import "./App.css";

// Lazy load pages (optional, improves performance)
const LazyHome = lazy(() => import("./components/Home.jsx"));
const LazyUser = lazy(() => import("./components/User.jsx"));

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> {/* Render nested routes here */}
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading....</p>}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<LazyHome />} />
            <Route path="/user/:username" element={<LazyUser />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
