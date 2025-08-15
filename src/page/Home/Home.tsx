import { NavLink } from "react-router-dom";
import "../../style/Home/Home.scss";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import SplitText from "gsap/SplitText";
import { FaArrowRight } from "react-icons/fa";
import ChatbotButton from "@/components/chatbot/ChatbotButton";
import { BiLogoPlayStore } from "react-icons/bi";
import PopularCourses from "./PopularCourses";
import Testimonial from "./Testimonial";
// import { useDeviceType } from "@/hook/useDeviceType";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Seo } from "@/components/Seo";
// Register plugin
gsap.registerPlugin(SplitText);

const Home = () => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const splitInstance = useRef<SplitText | null>(null);

  useLayoutEffect(() => {
    if (!headingRef.current) return;

    splitInstance.current = new SplitText(headingRef.current, {
      type: "chars",
    });

    gsap.from(splitInstance.current.chars, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power4.out",
      stagger: 0.05,
    });

    return () => {
      splitInstance.current?.revert();
    };
  }, []);

  return (
    <>
      <Seo
        title="Home page"
        description="The requested course could not be found."
      />
      <AuroraBackground>
        <section className="home-section">
          <h3 className="responsive-heading" ref={headingRef}>
            <span className="line-part">Transform Your</span>
            <span className="line-part">Future with </span>
          </h3>

          <h3 className="responsive-heading gradient-text">
            <span className="line-part">Nano</span>{" "}
            <span className="line-part">Acodemics</span>
          </h3>
          <p>
            Empower your career with our expert-led online courses. Perfect for
            college students and professionals seeking to enhance their skills
            in the digital age.
          </p>
          <NavLink to="/courses">
            <button className="btn">
              View Courses <FaArrowRight />
            </button>
          </NavLink>
          <ChatbotButton />
        </section>
      </AuroraBackground>
      <PopularCourses />
      <Testimonial />
      <p className="home-section-footer">
        <span>made with ❤️ in Bangalore.</span>
        <span>
          Download App from <BiLogoPlayStore />
        </span>
      </p>
    </>
  );
};

export default Home;
