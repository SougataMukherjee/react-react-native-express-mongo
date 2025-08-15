import React from "react";
import "@/style/Home/PopularCourses.scss";

const courses = [
  { title: "DOCKER", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/docker-icon.png" },
  { title: "KUBERNETES", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/kubernetes_logo.png" },
  { title: "JENKINS", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/jenkins_logo.png" },
  { title: "BASH", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/bash_logo.png" },
  { title: "LINUX", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/Linux-logo.png" },
  {
    title: "JAVA",
    image:
      "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/java-icon.png",
  },
  {
    title: "PYTHON",
    image:
      "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/python-icon.png",
  },
  { title: "AWS", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/aws-logo.png" },
  { title: "TERRAFORM", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/Terraform-logo.png" },
  { title: "REACT JS", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/React-icon.png" },
  { title: "Ansible", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/ansible-logo.png" },
  { title: "GIT", image: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logos/git-logo.png" },
];

const PopularCourses: React.FC = () => {
  return (
    <div className="popular-courses">
      <h2>We Are Expertise At</h2>
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.title} className="course-card">
            <img src={`${course.image}`} alt={course.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularCourses;
