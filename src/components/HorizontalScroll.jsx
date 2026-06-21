import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PortalEnvironment from "./PortalEnvironment";
import NavBar from "./NavBar";
import { portalData } from "../data/portalData";

export default function HorizontalScroll() {
  const targetRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // For horizontal scroll, we map scrollYProgress to an x offset
  // We have portalData.length items, each is 100vw.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${100 * (portalData.length - 1)}vw`]);

  if (isMobile) {
    // Fallback to vertical scrolling on mobile
    return (
      <div className="bg-charcoal text-parchment overflow-x-hidden">
        <NavBar progress={scrollYProgress} />
        <div className="flex flex-col">
          {portalData.map((data, index) => (
            <PortalEnvironment key={data.id} data={data} index={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-charcoal text-parchment">
      <NavBar progress={scrollYProgress} />
      {/* The tall container that we scroll vertically to drive the horizontal track */}
      <section ref={targetRef} style={{ height: `${portalData.length * 100}vh` }} className="relative">
        {/* The sticky window that holds the sliding track */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <motion.div style={{ x }} className="flex h-full w-max">
            {portalData.map((data, index) => (
              <PortalEnvironment key={data.id} data={data} index={index} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
