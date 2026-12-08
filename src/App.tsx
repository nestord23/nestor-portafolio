import { lazy, Suspense } from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import Header from "./components/layout/Header";
import { Marquee } from "./components/layout/Marquee";
import { RosaryDivider } from "./components/layout/RosaryDivider";
import ScrollToTop from "./components/layout/ScrollToTop";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Footer from "./components/sections/Footer";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import { useActiveSection } from "./lib/navigation";

const ParticleField = lazy(() => import("./components/effects/ParticleField"));

const App = () => {
  const { active, goTo } = useActiveSection();

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={null}>
          <ParticleField activeSection={active} />
        </Suspense>

        <Header active={active} onNavigate={goTo} />

        <main className="relative z-10">
          <Hero onNavigate={goTo} />
          <Marquee />
          <About />
          <RosaryDivider />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
