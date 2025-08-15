import { type FC } from "react";
import { useParams } from "react-router-dom";
import type { Course } from "@/types/Courses";
import { Seo } from "@/components/Seo";
import "../style/CourseDetails.scss";

const CourseDetails: FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const courses: Course[] = [
    {
      id: 1,
      title: "DevOps Master Course",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "this is description",
      price: "Rs.15,999",
      status: "Live",
      startDate: "31st August",
      batch: "Batch -86",
      trainingHours: "70 Hours",
      route: "/courses/devops-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/Devops.jpg",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
    {
      id: 2,
      title: "AWS Master Course",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "this is description",
      price: "Rs.9,999",
      status: "Live",
      startDate: "08 June",
      batch: "Batch -85",
      trainingHours: "40 Hours",
      route: "/courses/aws-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/AWS.jpg",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
    {
      id: 3,
      title: "DevOps Basics",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "this is description",
      price: "Rs.7,999",
      status: "Live",
      startDate: "27th April",
      batch: "Batch -84",
      trainingHours: "30 Hours",
      route: "/courses/devops-basics",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/devops-basic.webp",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
    {
      id: 4,
      title: "AWS Basics",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "this is description",
      price: "Rs.5,990",
      status: "Upcoming",
      startDate: "15th Sept",
      batch: "Batch -87",
      trainingHours: "25 Hours",
      route: "/courses/aws-basics",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/aws-basics.webp",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
    {
      id: 5,
      title: "Machine Learning",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "this is description",
      price: "Rs.15,999",
      status: "Live",
      startDate: "10th July",
      batch: "Batch -88",
      trainingHours: "80+ Hours",
      route: "/courses/machine-learning",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/machine-learning.webp",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
    {
      id: 6,
      title: "Networking Master Course",
      instructor: "Nikitha P",
      language: "English",
      description: "this is description",
      price: "Rs.9,999",
      status: "Upcoming",
      startDate: "5th Sept",
      batch: "Batch -89",
      trainingHours: "40 Hours",
      route: "/courses/networking-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-2.jpg",
      highlights: [
        "Comprehensive Curriculum",
        "Hands-On Projects",
        "Expert Instructors",
        "Career-Ready Skills",
      ],
      objectives: [
        "Acquire technical skills, including HTML, CSS, JavaScript, and relevant programming languages",
        "Develop and complete web development projects and interactive applications",
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "Rest APIs",
        "Express",
      ],
    },
  ];

  const foundCourse = courses.find(
    (c) => c.route.toLowerCase() === `/courses/${slug}`
  );

  if (!foundCourse) {
    return (
      <div className="not-found">
        <Seo
          title="Course Not Found"
          description="The requested course could not be found."
        />
        <h2>Course not found</h2>
        <p>The requested course could not be found.</p>
      </div>
    );
  }

  return (
    <main className="course-details-container">
      <Seo title={foundCourse.title} description={foundCourse.description} />

      <section className="course-hero">
        <div className="hero-content">
          <h1>{foundCourse.title}</h1>
          <p className="course-description">{foundCourse.description}</p>
        </div>
        <div className="hero-image">
          <img src={foundCourse.image} alt={foundCourse.title} />
        </div>
      </section>

      <section className="course-highlights">
        <h2>Why This Course?</h2>
        <ul>
          {foundCourse.highlights?.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      </section>

      <section className="course-details-grid">
        <div className="details-card">
          <h3>Start Date</h3>
          <p>{foundCourse.startDate}</p>
        </div>
        <div className="details-card">
          <h3>Batch</h3>
          <p>{foundCourse.batch}</p>
        </div>
        <div className="details-card">
          <h3>Duration</h3>
          <p>{foundCourse.trainingHours}</p>
        </div>
        <div className="details-card">
          <h3>Price</h3>
          <p>{foundCourse.price}</p>
        </div>
      </section>

      <section className="learning-objectives">
        <h2>Learning Objectives</h2>
        <ul>
          {foundCourse.objectives?.map((objective, index) => (
            <li key={index}>{objective}</li>
          ))}
        </ul>
      </section>

      <section className="tech-stack">
        <h2>Tech Stack</h2>
        <div className="stack-grid">
          {foundCourse.stack?.map((tech, index) => (
            <div key={index} className="tech-item">
              {tech}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default CourseDetails;
