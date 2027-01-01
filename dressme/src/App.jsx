import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import Home from "./Home/Home.jsx";
import SignIn from "./Accounts/SignIn.jsx";
import SignUp from "./Accounts/SignUp.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import SearchOverlay from "./components/SearchOverlay.jsx";
import QuickViewModal from "./components/QuickViewModal.jsx";
import Toast from "./components/Toast.jsx";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="App min-h-screen bg-[#F8F6F2] text-[#171512]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/SignIn" element={<SignIn />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/SignUp" element={<SignUp />} />
            <Route path="*" element={<Home />} />
          </Routes>

          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <Toast />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
