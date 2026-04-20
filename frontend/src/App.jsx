import { Routes, Route ,useLocation} from "react-router-dom";

import HomePage from './Landing-page/home/HomePage.jsx'
import Signup from './Landing-page/signup/Signup.jsx'
import AboutPage from './Landing-page/about/AboutPage.jsx'
import PricingPage from './Landing-page/pricing/PricingPage.jsx'
import ProductPage from './Landing-page/products/ProductPage.jsx'
import SupportPage from './Landing-page/support/SupportPage.jsx'
import Navbar from './Landing-page/Navbar.jsx'
import Footer from './Landing-page/Footer.jsx'
import NotFound from './Landing-page/NotFound.jsx'
import Dashboard from "./components/dashboard/Dashboard.jsx";
import Home from "./components/dashboard/Home.jsx"

function App() {
// Create a list of all pages that should NOT have a Navbar
const homePages = ["/dashboard", "/funds", "/orders", "/holdings", "/positions","/apps","/home"];

// Check if the current page is in that list
const hideNavFooter = homePages.some(path => location.pathname.startsWith(path));
  return (
    <>
    {!hideNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/home/*" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    {!hideNavFooter && <Footer />}
    </>
  );
}

export default App;