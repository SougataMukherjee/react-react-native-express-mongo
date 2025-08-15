import { type FC } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import "../style/FreeResources.scss";
import { SiTensorflow } from "react-icons/si";
import { AiOutlineCloudServer } from "react-icons/ai";
import type { ResourceCard } from "@/types/FreeResources";

const FreeResources: FC = () => {
  const navigate = useNavigate();

  const resources: ResourceCard[] = [
    {
      id: 1,
      name: "HTML",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/HTML-icon.png",
      route: "/free-resources/html",
    },
    {
      id: 2,
      name: "CSS",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/css-icon.png",
      route: "/free-resources/css",
    },
    {
      id: 3,
      name: "JavaScript",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/javascript-icon.png",
      route: "/free-resources/javascript",
    },
    {
      id: 4,
      name: "React",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/React-icon.png",
      route: "/free-resources/react",
    },
    {
      id: 5,
      name: "Node.js",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/node.png",
      route: "/free-resources/nodejs",
    },

    {
      id: 6,
      name: "Java",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/java-icon.png",
      route: "/free-resources/java",
    },

    {
      id: 7,
      name: "Python",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/python-icon.png",
      route: "/free-resources/python",
    },
    {
      id: 8,
      name: "AI/ML",
      icon: <SiTensorflow />,
      route: "/free-resources/ai-ml",
    },
    {
      id: 9,
      name: "Cloud",
      icon: <AiOutlineCloudServer />,
      route: "/free-resources/cloud",
    },
    {
      id: 10,
      name: "Databases",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/database-icon.png",
      route: "/free-resources/databases",
    },

    {
      id: 11,
      name: "Docker",
      icon: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/docker-icon.png",
      route: "/free-resources/docker",
    },
  ];

  const handleCardClick = (route: string) => {
    navigate(route);
  };

  return (
    <main className="free-resources-container">
      <h1 className="resources-header">
        <span className="gradient-text">Resources</span>
      </h1>

      <section className="resources-grid">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="resource-card"
            onClick={() => handleCardClick(resource.route)}
          >
            {typeof resource.icon === "string" &&
            (resource.icon.endsWith(".png") ||
              resource.icon.endsWith(".svg")) ? (
              <img src={resource.icon} alt="" width="70px" loading="lazy" />
            ) : (
              <div className="resource-icon">{resource.icon}</div>
            )}
            <h3 className="resource-name">{resource.name}</h3>
          </div>
        ))}
      </section>
      <Outlet />
    </main>
  );
};

export default FreeResources;
