import sky from './assets/t2.jpg'
import windowImg from './assets/window1.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ChevronDown, ChevronsDown } from 'lucide-react'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger);

function App() {

  const heroRef = useRef(null);
  const windowContainerRef = useRef(null);
  const skyContainerRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroHeaderRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const windowContainer = windowContainerRef.current;
    const skyContainer = skyContainerRef.current;
    const heroCopy = heroCopyRef.current;
    const heroHeader = heroHeaderRef.current;

    if (!windowContainer || !skyContainer || !heroCopy || !heroHeader) return;

    // lenis smooth scroll setup
    const lenis = new Lenis();
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const skyHeight      = skyContainer.offsetHeight;
    const viewportHeight = window.innerHeight;
    const moveDistance   = skyHeight - viewportHeight;

    gsap.set(heroCopy, { yPercent: 100 });

    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 3}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        let windowScale;
        if (progress <= 0.5) {
          windowScale = 1 + (progress/0.5) *9;
        } else {
          windowScale = 10;
        }

        gsap.set(windowContainer, {
          scale: windowScale
        });
        gsap.set(heroHeader , {
          scale: windowScale,
          z: progress * 600
        });
        gsap.set(skyContainer , {
          y: -progress * moveDistance,
        });

        let heroCopyY;
        if (progress <= 0.66) {
          heroCopyY=100;
        } else if (progress >= 1) {
          heroCopyY = 0;
        } else {
          heroCopyY = 100 * (1 - (progress - 0.66)/0.34);
        }

        gsap.set(heroCopy, {
          yPercent: heroCopyY
        });
      }
    });

    return () => {
      st.kill();
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };

  }, [])

  return (
    <div className='overflow-x-hidden'>
      <section
        className="hero perspective-[1000px]  text-light"
        ref={heroRef}
      >
        <div
          ref={skyContainerRef}
          className="sky-container h-[350svh]"
        >
          <img src={sky} />
        </div>

        <div
          ref={heroCopyRef}
          className='hero-copy h-svh flex
          justify-center items-center'
        >
          <h1 className='w-[85%]'>
            What unfolds here is not a scene, but a duration.
            A sustained moment where scale dissolves, edges soften,
            and perception lingers longer than expected.
            The frame holds steady while the world behind it shifts
          </h1>
        </div>

        <div
          ref={windowContainerRef}
          className='window-container h-svh'>
          <img src={windowImg} />
        </div>

        <div
          ref={heroHeaderRef}
          className='hero-header h-svh p-8 flex'>
          <div className='col'>
            <h1>
              An aperture <br />
              into stillness
            </h1>
            <p className='w-[50%]'>
              A constructed moment, suspended between form and vastness.
              Light,
              surface, and scale are carefully arranged to suggest movement
              without urgency, presence without intrusion.
            </p>
          </div>
          <div className='col items-end text-right'>
            <p className='w-[50%] flex justify-end gap-1'>
              <span>Scroll Down</span>
              <span className='pt-1'><ChevronsDown/></span>
            </p>
            <h1>
              Where distance <br />
              becomes a presence
            </h1>
          </div>
        </div>
      </section>

      <section className='outro p-8 flex justify-center items-center
      text-center bg-dark text-light'>
        <h1>End of view</h1>
      </section>
    </div>
  )
}

export default App
