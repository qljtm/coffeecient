import { useState } from "react";
import Nav          from "./components/Nav.jsx";
import HomePage     from "./pages/HomePage.jsx";
import AboutPage    from "./pages/AboutPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import AuthPage     from "./pages/AuthPage.jsx";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);

  const logout = () => {
    setUser(null);
    setPage("home");
  };

  return (
    <>
      <Nav page={page} setPage={setPage} user={user} logout={logout} />
      {page === "home"     && <HomePage     setPage={setPage} user={user} />}
      {page === "about"    && <AboutPage />}
      {page === "products" && <ProductsPage setPage={setPage} user={user} />}
      {page === "login"    && <AuthPage     mode="login"    setPage={setPage} setUser={setUser} />}
      {page === "register" && <AuthPage     mode="register" setPage={setPage} setUser={setUser} />}
    </>
  );
}
