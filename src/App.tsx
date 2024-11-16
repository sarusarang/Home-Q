import { Routes, Route } from "react-router-dom"
import { Suspense, lazy, useEffect } from "react"
import AOS from "aos";
import "aos/dist/aos.css";



const Landing = lazy(() => import("./Pages/Landing"))
const Header = lazy(() => import("./Components/Header"))
const Footer = lazy(() => import("./Components/Footer"))
const SingleProduct = lazy(() => import("./Pages/SingleProduct"))
const FilterPage = lazy(() => import("./Pages/FilterPage"))

function App() {


  useEffect(() => {
    AOS.init()
  }, []);



  return (



    <>

      <Header />



      <Suspense fallback={<div></div>}>


        <Routes>

          <Route path="/" element={<Landing />} />

          <Route path="/pro" element={<SingleProduct />} />

          <Route path="/filter" element={<FilterPage />} />


        </Routes>


      </Suspense>


      <Footer />

    </>


  )


}

export default App
