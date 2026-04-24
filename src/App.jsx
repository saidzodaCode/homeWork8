import React from "react";
import Header from "./components/Header/Header.jsx";
import Object from "./components/Object/Object.jsx";
import Contents from "./components/Contents/Contents.jsx";
import Logics from "./components/Logics/Logics.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
    return (
        <>
        <Header/>
        <Object />
        <Contents />
        <Logics />
        <Footer/>
        </>
    );
}