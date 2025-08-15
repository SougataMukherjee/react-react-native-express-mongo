import { useState } from "react";
import { Input } from "@/components/ui/input";
import PhoneInput from "react-phone-number-input";
import { CardBody, CardContainer } from "@/components/ui/3d-card";
import "react-phone-number-input/style.css";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "../style/Courses.scss";
import type { Course } from "@/types/Courses";
import { Seo } from "@/components/Seo";
import { useNavigate, Outlet } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();
  // const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [phone, setPhone] = useState<string | undefined>("");
  // const [openDetailsDialog, setOpenDetailsDialog] = useState<boolean>(false);
  const [openEnrollDialog, setOpenEnrollDialog] = useState<boolean>(false);
  const [enrollForm, setEnrollForm] = useState({
    name: "",
    email: "",
    mobile: "",
    courseId: "",
  });
  const courses: Course[] = [
    {
      id: 1,
      title: "DevOps Master Course",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "",
      overPrice: "Rs.15,999",
      price: "Rs.5,999",
      status: "Live",
      startDate: "31st August",
      // batch: "Batch -86",
      trainingHours: "70 Hours",
      route: "/courses/devops-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/Devops.jpg",
    },
    {
      id: 2,
      title: "AWS Master Course",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "",
      overPrice: "Rs.12,999",
      price: "Rs.3,999",
      status: "Live",
      startDate: "08 June",
      // batch: "Batch -85",
      trainingHours: "40 Hours",
      route: "/courses/aws-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/AWS.jpg",
    },
    {
      id: 3,
      title: "DevOps Basics",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "",
      overPrice: "Rs.17,999",
      price: "Rs.4,999",
      status: "Live",
      startDate: "27th April",
      // batch: "Batch -84",
      trainingHours: "30 Hours",
      route: "/courses/devops-basics",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/devops-basic.webp",
    },
    {
      id: 4,
      title: "AWS Basics",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "",
      overPrice: "Rs.11,999",
      price: "Rs.5,990",
      status: "Upcoming",
      startDate: "15th Sept",
      // batch: "Batch -87",
      trainingHours: "25 Hours",
      route: "/courses/aws-basics",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/aws-basics.webp",
    },
    {
      id: 5,
      title: "Machine Learning",
      instructor: "Sreekanth Jaladanki",
      language: "English",
      description: "",
      overPrice: "Rs.35,999",
      price: "Rs.15,999",
      status: "Live",
      startDate: "10th July",
      // batch: "Batch -88",
      trainingHours: "80+ Hours",
      route: "/courses/machine-learning",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/courses/machine-learning.webp",
    },
    {
      id: 6,
      title: "Networking Master Course",
      instructor: "Nikitha P",
      language: "English",
      description: "",
      overPrice: "Rs.20,999",
      price: "Rs.9,999",
      status: "Upcoming",
      startDate: "5th Sept",
      // batch: "Batch -89",
      trainingHours: "40 Hours",
      route: "/courses/networking-master-course",
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-2.jpg",
    },
  ];
  const handleCourseClick = (route: string) => {
    navigate(route);
  };

  const handleEnrollClick = (courseId: number) => {
    setEnrollForm({
      ...enrollForm,
      courseId: courseId.toString(),
    });
    setOpenEnrollDialog(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEnrollForm({
      ...enrollForm,
      [name]: value,
    });
  };

  const handleEnrollSubmit = () => {
    // Here you would typically send the data to your backend
    console.log("Enrollment data:", enrollForm);
    // Reset form and close dialog
    setEnrollForm({
      name: "",
      email: "",
      mobile: "",
      courseId: "",
    });
    setPhone(undefined);
    setOpenEnrollDialog(false);
    // You might want to show a success message here
  };

  return (
    <>
      <Seo
        title="Our Courses"
        description="Explore our comprehensive courses in DevOps, AWS, Machine Learning, and more at NanoAcodeMics."
        keywords="courses, devops, aws, machine learning, nanoacodemics"
      />
      <Dialog open={openEnrollDialog} onOpenChange={setOpenEnrollDialog}>
        <DialogContent
          className="fixed left-[50%] top-[50%] z-[9999] grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-white p-6 shadow-lg duration-200 sm:rounded-lg"
          onInteractOutside={(e) => {
            e.preventDefault();
            setOpenEnrollDialog(false);
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Enroll in{" "}
              {
                courses.find((c) => c.id.toString() === enrollForm.courseId)
                  ?.title
              }
            </DialogTitle>
            <DialogDescription>Please fill out the form</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="name" className="text-right">
                Name
              </label>
              <Input
                id="name"
                name="name"
                value={enrollForm.name}
                onChange={handleInputChange}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="email" className="text-right">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={enrollForm.email}
                onChange={handleInputChange}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="mobile" className="text-right">
                Mobile
              </label>
              <div className="col-span-3">
                <PhoneInput
                  international
                  defaultCountry="IN"
                  value={phone}
                  onChange={(value) => {
                    setPhone(value);
                    setEnrollForm({ ...enrollForm, mobile: value || "" });
                  }}
                  className="phone-input w-full"
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    padding: "8px",
                  }}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <button>Cancel</button>
            </DialogClose>
            <button
              type="submit"
              onClick={handleEnrollSubmit}
              disabled={!enrollForm.name || !enrollForm.email || !phone}
            >
              Submit
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <main className="courses-page">
        <h1 className="page-title">
          <span className="gradient-text">Our</span> courses
        </h1>

        <section className="courses-grid">
          {courses.map((course) => (
            <CardContainer className="inter-var">
              <CardBody className="bg-gray-50">
                <div key={course.id} className="course-card shadow-2xl">
                  {(course.id === 1 || course.id === 2) && (
                    <div className="course-ribbon">Popular</div>
                  )}

                  <div className="card-image">
                    <img src={course.image} alt={course.title} loading="lazy" />
                    <div className="image-overlay"></div>
                  </div>

                  <div className="card-content">
                    <div className="course-meta">
                      <span className="training-hours">
                        {course.trainingHours}
                      </span>
                      <span className="batch">{course.batch}</span>
                    </div>

                    <h3 className="course-title">{course.title}</h3>
                    <p className="instructor">{course.instructor}</p>
                    <p className="course-description">{course.description}</p>

                    <div className="card-footer">
                      <div className="action-buttons-one">
                        <span className="price-overline">
                          {course.overPrice}
                        </span>
                        <span className="price">{course.price}</span>
                      </div>
                      <div className="action-buttons-two">
                        <button
                          className="enroll"
                          onClick={() => handleEnrollClick(course.id)}
                        >
                          Enroll Now
                        </button>
                        <button
                          className="view-details"
                          onClick={() => {
                            // setSelectedCourse(course);
                            // setOpenDetailsDialog(true);
                            handleCourseClick(course.route);
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </section>
        <Outlet />
      </main>
    </>
  );
};

export default Courses;
