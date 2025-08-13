import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { Slide } from "./components/Slide";
import { useScroll } from "motion/react";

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
      <div className="h-[100vh]" />
      <div ref={containerRef} className="space-y-5">
        <Slide
          direction="left"
          progress={scrollYProgress}
          left={"-30%"}
          text="Backend Developer"
          src="https://images.unsplash.com/photo-1604004555489-723a93d6ce74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
        <Slide
          direction="right"
          progress={scrollYProgress}
          left={"-15%"}
          text="Frontend Developer"
          src="https://images.unsplash.com/photo-1586351012965-861624544334?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
        <Slide
          direction="left"
          progress={scrollYProgress}
          left={"-80%"}
          text="Full Stack Developer"
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdpcmx8ZW58MHx8MHx8fDI%3D"
        />
      </div>
      <div className="h-[100vh]" />
    </main>
  );
};

export default App;
