import Lenis from "lenis";
import { useEffect, useRef } from "react";
import {ParallaxText } from "./components/ParallaxText";
import { useScroll } from "motion/react";
import VelocityText from "./components/VelocityText";

const App = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="overflow-hidden">
      <div className="h-dvh flex justify-center items-center">
        <h3>Scroll Down</h3>
      </div>
      <h1 className="text-center text-6xl font-serif mb-20">Scroll Parallax</h1>
      <div ref={containerRef} className="space-y-5">
        <ParallaxText
          direction="left"
          progress={scrollYProgress}
          left={"-30%"}
          text="Backend Developer"
          src="https://images.unsplash.com/photo-1604004555489-723a93d6ce74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
        <ParallaxText
          direction="right"
          progress={scrollYProgress}
          left={"-15%"}
          text="Frontend Developer"
          src="https://images.unsplash.com/photo-1586351012965-861624544334?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
        <ParallaxText
          direction="left"
          progress={scrollYProgress}
          left={"-80%"}
          text="Full Stack Developer"
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
      </div>
      <div className="h-dvh" />
      <h1 className="text-center text-6xl font-serif mb-20">Scroll Velocity</h1>
      <VelocityText baseVelocity={-1}>Frontend Developer</VelocityText>
      <VelocityText baseVelocity={3}>UI/UX Designer</VelocityText>
      <div className="h-dvh" />
    </main>
  );
};

export default App;
