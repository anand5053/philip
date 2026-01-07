import React, { useEffect } from "react";
import HeroSection from "@/Layout/Hero-section";
import Master_guidence from "./landing_sections/Master_guidence";
import Stage_excellence from "./landing_sections/Stage_excellence";
import Certification_land from "./landing_sections/Certification_land";
import WhatsAppButton from "@/components/WhatsAppButton";
import Program_card from "./landing_sections/Program_card";
import Legacy_of_Excellence from "./landing_sections/Legacy_of_Excellence";
import Instarament from "./landing_sections/Instarament";
import Question from "./landing_sections/Question";
import Contact_us from "./landing_sections/Contact_us";

const index = () => {

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    // Scroll to hash section on page load with offset for navbar
    const scrollToHash = () => {
      if (window.location.hash) {
        const hash = window.location.hash.substring(1); // Remove the # character
        // Try to find and scroll to the element with offset
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            // Get navbar height (desktop and mobile)
            const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels
            
            // Calculate position with offset
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
          } else {
            // If not found immediately, try again after a delay
            // This accounts for components that might still be loading
            setTimeout(() => {
              const element = document.getElementById(hash);
              if (element) {
                // Get navbar height (desktop and mobile)
                const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels
                
                // Calculate position with offset
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth"
                });
              }
            }, 500);
          }
        }, 100);
      }
    };

    // Scroll to hash section on initial load
    scrollToHash();

    // Listen for hash changes (for in-page navigation)
    window.addEventListener('hashchange', scrollToHash);

    // Cleanup event listener
    return () => {
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <>
      <WhatsAppButton />
      <HeroSection />

      <section>
        <Master_guidence />
      </section>
      <section id="stages">
        <Stage_excellence />
      </section>
      <section id="certifications">
        <Certification_land />
      </section>
      <section>
        <Program_card />
      </section>
      <section id="testimonials">
        <Legacy_of_Excellence />
      </section>
      <section>
        <Instarament />
      </section>
      <section>
        <Question />
      </section>
      <section id="contact">
        <Contact_us />
      </section>
    </>
  );
};

export default index;