import { type FC } from "react";
import "../style/About.scss";
import type { CardData } from "@/types/About";
import { Seo } from "@/components/Seo";

const About: FC = () => {
  const cards: CardData[] = [
    {
      id: 1,
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/students.avif",
      heading: "For College Students",
      description:
        "Boost your academic learning with practical skills that give you an edge in the job market.",
    },
    {
      id: 2,
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/Job.jpg",
      heading: "For Job Seekers",
      description:
        "Get job-ready with nano courses that teach the exact skills employers want..",
    },
    {
      id: 3,
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/professional.avif",
      heading: "For Professionals",
      description:
        "Upskill on your schedule with courses that boost your career instantly.",
    },
    {
      id: 4,
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/ourapproach.avif",
      heading: "Our Approach",
      description:
        "We believe in nano learning—short, focused courses with maximum impact in less time.",
    },
  ];
  return (
    <main className="about-page">
      <Seo
        title="About NanoAcodeMics"
        description="Empowering the next generation of tech professionals through focused, efficient learning that transforms careers and builds futures."
        keywords="about, nanoacodemics, tech education, career transformation"
        ogImage="https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/ourapproach.avif"
      />
      <section className="about-header">
        <h1>
          About <span className="gradient-text">Nano Acodemics</span>
        </h1>
        <p>
          Empowering the next generation of tech professionals through focused,
          efficient learning that transforms careers and builds futures
        </p>
      </section>

      <section className="cards-container">
        {cards.map((card) => (
          <div key={card.id} className="card">
            <img src={card.image} alt={card.heading} loading="lazy" />
            <h3>{card.heading}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
};

export default About;
