import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import ProgramsHero from "../components/programs/ProgramsHero";
import ProgramDetails from "../components/programs/ProgramDetails";
import Footer from "../components/layout/Footer";
import AdmissionProcess from "../components/programs/AdmissionProcess";
import CareerGuidance from "../components/programs/CareerGuidance";

const Programs = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <main>
        <ProgramsHero />
        <ProgramDetails />
        <AdmissionProcess/>
        <CareerGuidance/>
      </main>

      <Footer />
    </>
  );
};

export default Programs;