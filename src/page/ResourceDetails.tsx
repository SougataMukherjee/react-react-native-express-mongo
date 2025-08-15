import { useParams } from "react-router-dom";
import { useEffect } from "react";
import type { ResourceData, Course } from "@/types/ResourceDetails";
import { useAppDispatch, useAppSelector } from "@/redux/store/store";
import { setCurrentResource } from "@/redux/resourcesSlice";
import { useGetCoursesQuery } from "@/api/courseApi";
import { Seo } from "@/components/Seo";

const mockResources: Record<string, ResourceData> = {
  html: { title: "HTML Guide" },
  css: { title: "CSS Guide" },
  javascript: { title: "JavaScript Guide" },
  react: { title: "React Guide" },
  nodejs: { title: "NodeJS Guide" },
  java: { title: "Java Guide" },
  python: { title: "Python Guide" },
  "ai-ml": { title: "AI Guide" },
  cloud: { title: "Cloud Guide" },
  databases: { title: "DataBase Guide" },
  docker: { title: "Docker Guide" },
};

const ResourceDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { currentResource } = useAppSelector((state) => state.resources);

  const {
    data: apiResponse,
    isLoading: coursesLoading,
    error,
  } = useGetCoursesQuery(null);

  const courses = Array.isArray(apiResponse)
    ? apiResponse
    : apiResponse?.data || [];

  useEffect(() => {
    if (slug && mockResources[slug]) {
      dispatch(setCurrentResource(mockResources[slug]));
    } else {
      dispatch(setCurrentResource(null));
    }
  }, [slug, dispatch]);

  if (!currentResource)
    return <div className="not-found">Resource not found</div>;
  if (coursesLoading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error loading courses</div>;
  if (!courses.length) return <div className="empty">No courses available</div>;

  return (
    <section className="resource-detail">
      <Seo
        title="Free Learning Resources"
        description="Access free resources for HTML, CSS, JavaScript, React, Node.js, Python, AI/ML, Cloud, and more to boost your tech skills."
        keywords="free resources, programming, web development, ai, cloud, docker, databases"
        ogImage="https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/free-resources/React-icon.png"
      />
      <h1>Courses {currentResource.title}</h1>
      <ul className="courses-list">
        {courses.map((course: Course) => (
          <li key={course._id} className="course-item">
            <h3>{course.title}</h3>
            <p className="description">{course.description}</p>
            <div className="course-meta">
              <span
                className={`status ${
                  course.completed ? "completed" : "pending"
                }`}
              >
                {course.completed ? "✅ Completed" : "❌ Pending"}
              </span>
              <span className="created-date">
                Created: {new Date(course.createdAt).toLocaleString()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ResourceDetails;
