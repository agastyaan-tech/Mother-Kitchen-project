import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../Hero/Hero";
import Menu from "../Menu/Menu";
import Location from "../Location/Location";
import BookATable from "../BookATable/BookATable";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>
      <section id="hero"><Hero /></section>
      <section id="menu"><Menu /></section>
      <section id="book-table"><BookATable /></section>
      <section id="location"><Location /></section>
    </>
  );
}

export default Home;
