import { useState, useEffect, useRef, type FC } from "react";
import "@/style/Home/Testimonial.scss";
import { CometCard } from "@/components/ui/comet-card";

const testimonials = [
  {
    name: "NTSS Teja Reddy",
    role: "Student",
    quote:
      "Nellore's best location for learning new computer technologies. I took two courses there before beginning my undergraduate studies; the teachers were very interactive, and the curriculum was well-structured, which gave me an advantage over my peers during the course of my studies.",
  },
  {
    name: "Preethi Thorna",
    role: "Student",
    quote:
      "I have completed my C language. The institute provided good teaching and guiding. It was a great experience for me. The course and time flexibility were wonderful.",
  },
  {
    name: "Sindhu Kommi",
    role: "Student",
    quote:
      "I have enrolled in 3 courses. The best computer training institute in Nellore. If you are looking for company-based training, join this institute. Well experienced staff, topics thoroughly explained, very good guidance, project-based classroom training with best curriculum.",
  },
  {
    name: "Sindhu Kommi",
    role: "Student",
    quote:
      "I have enrolled in 3 courses. The best computer training institute in Nellore. If you are looking for company-based training, join this institute. Well experienced staff, topics thoroughly explained, very good guidance, project-based classroom training with best curriculum.",
  },
  {
    name: "Dr. Rajesh Kumar",
    role: "Senior Software Engineer, Google",
    quote:
      "The advanced algorithms course transformed my approach to problem-solving. The industry-relevant curriculum and expert instructors helped me secure my current position at Google.",
  },
  {
    name: "Priya Malhotra",
    role: "UX Designer, Adobe",
    quote:
      "The UI/UX bootcamp gave me the perfect blend of theory and practical skills. My portfolio from the course projects helped me land multiple job offers!",
  },
  {
    name: "Aarav Patel",
    role: "Computer Science Student",
    quote:
      "As someone with zero coding experience, the Python fundamentals course was incredibly beginner-friendly. Within 3 months I was building my own applications!",
  },
];

const Testimonial: FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const scrollAmountRef = useRef(0);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const animate = () => {
      if (!isHovering && slider) {
        scrollAmountRef.current += 2;
        slider.scrollLeft = scrollAmountRef.current;

        if (
          scrollAmountRef.current >=
          slider.scrollWidth - slider.clientWidth
        ) {
          scrollAmountRef.current = 0;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovering]);

  return (
    <section className="testimonial-section">
      <h2>Testimonials</h2>
      <div className="testimonial-slider" ref={sliderRef}>
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={`${item.name}-${index}`}>
            <CometCard>
              <div
                className="testimonial-content"
                aria-label={`Testimonial from ${item.name}`}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className="quote-icon">❝</div>
                <p className="quote">{item.quote}</p>
                <div className="name">{item.name}</div>
                <div className="role">{item.role}</div>
                <div className="stars">★★★★★</div>
              </div>
            </CometCard>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
