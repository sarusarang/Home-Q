import { Routes, Route } from "react-router-dom"
import { Suspense, lazy, useEffect } from "react"
import AOS from "aos";
import "aos/dist/aos.css";



const Landing = lazy(() => import("./Pages/Landing"))
const Header = lazy(() => import("./Components/Header"))
const Footer = lazy(() => import("./Components/Footer"))
const SingleProduct = lazy(() => import("./Pages/SingleProduct"))
const FilterPage = lazy(() => import("./Pages/FilterPage"))
const Privacy = lazy(() => import("./Pages/Privacy"))
const Terms = lazy(() => import("./Pages/Terms"))
const Refund = lazy(() => import("./Pages/Refund"))
const ContactUs = lazy(() => import("./Pages/ContactUs"))
const AboutUs = lazy(() => import("./Pages/AboutUs"))
const NotFound = lazy(() => import("./Pages/NotFound"))
const Search = lazy(() => import("./Pages/SearchProducts"))
const MainLoader = lazy(() => import("./Components/MainLoader"))

function App() {


  useEffect(() => {
    AOS.init()
  }, []);



  return (



    <>

      <Header />

      <Suspense fallback={<MainLoader/>}>


        <Routes>

          <Route path="/" element={<Landing />} />

          <Route path="/pro" element={<SingleProduct />} />

          <Route path="/filter" element={<FilterPage />} />

          <Route path="/privacypolicy" element={<Privacy />} />

          <Route path="/termsconditions" element={<Terms />} />

          <Route path="/refundpolicy" element={<Refund/>} />

          <Route path="/contactus" element={<ContactUs/>} />

          <Route path="/aboutus" element={<AboutUs/>} />

          <Route path="/search" element={<Search/>} />

          <Route path="*" element={<NotFound/>} />

        </Routes>


      </Suspense>


      <Footer />

    </>


  )


}

export default App
