
import { Outlet, useLocation } from "react-router";
import Navbar from "../component/homeComponent/Navbar";
import Footer from "../component/homeComponent/Footer";
import { useLayoutEffect } from "react";
import FloatingLanguageButton from "../component/homeComponent/FloatingLanguageButton";


function Mainlayout() {
 const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname]);

    return <>

        <Navbar />
        <Outlet />
        <Footer />
        <FloatingLanguageButton />

    </>
}
export default Mainlayout;