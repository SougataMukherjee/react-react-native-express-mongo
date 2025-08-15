import { useState, type FC } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "../style/Contact.scss";
import { Seo } from "@/components/Seo";

const Contact: FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [dialogTitle, setDialogTitle] = useState<string>("");
  const [dialogMessage, setDialogMessage] = useState<string>("");
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().optional(),
  });
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/users/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }
        );

        const data = await response.json();
        console.log("data: ", data);

        if (response.ok) {
          setDialogTitle("Success!");
          setDialogMessage("Your message has been sent successfully!");
          resetForm();
        } else {
          setDialogTitle("Error");
          setDialogMessage(data.message || "Failed to send message.");
        }

        setIsDialogOpen(true);
      } catch (error) {
        console.error(error);
        setDialogTitle("Error");
        setDialogMessage("Server error. Please try again later.");
        setIsDialogOpen(true);
      } finally {
        setSubmitting(false);
      }
    },
  });
  return (
    <>
      <Seo
        title="Contact Us"
        description="Have questions? Contact NanoAcodeMics support team for assistance with our courses and programs."
        keywords="contact, support, help, questions, nanoacodemics"
      />
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="fixed left-[50%] top-[50%] z-[9999] grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-white p-6 shadow-lg duration-200 sm:rounded-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-900">
              {dialogTitle}
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-700">{dialogMessage}</p>
          <div className="flex justify-end mt-4">
            <button onClick={() => setIsDialogOpen(false)}>OK</button>
          </div>
        </DialogContent>
      </Dialog>

      <main className="contact-container">
        <section className="contact-header">
          <h1>Get in Touch</h1>
          <p>
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>
        </section>

        <div className="contact-content">
          <div className="contact-info">
            <div>
              <img src="https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/contact.avif" />
            </div>
            <h2>Contact Information</h2>
            <div className="info-item">
              <h3>
                <FaPhone />
              </h3>
              <p>+91 814-705-1803</p>
            </div>
            <div className="info-item">
              <h3>
                <HiMail />
              </h3>
              <p>support@nanoacodemics.com</p>
            </div>
            <div className="info-item">
              <h3>
                <FaMapMarkerAlt />
              </h3>
              <p>Bengaluru, Karnataka India</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={formik.handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  className={
                    formik.touched.name && formik.errors.name ? "error" : ""
                  }
                />
                {formik.touched.name && formik.errors.name ? (
                  <div className="error-message">{formik.errors.name}</div>
                ) : null}
              </div>
              <div className="form-group">
                <label htmlFor="email">Your email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className={
                    formik.touched.email && formik.errors.email ? "error" : ""
                  }
                />
                {formik.touched.email && formik.errors.email ? (
                  <div className="error-message">{formik.errors.email}</div>
                ) : null}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">About you?</label>
              <select
                id="subject"
                defaultValue=""
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.subject}
                className={
                  formik.touched.subject && formik.errors.subject ? "error" : ""
                }
              >
                <option value="" disabled>
                  --select--
                </option>
                <option value="student">Student</option>
                <option value="passout">College Passout</option>
                <option value="it">Working Professional (IT)</option>
                <option value="nonit">Working Professional (non IT)</option>
                <option value="professor">Professor</option>
              </select>
              {formik.touched.subject && formik.errors.subject ? (
                <div className="error-message">{formik.errors.subject}</div>
              ) : null}
            </div>

            <div className="form-group">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message..."
                rows={5}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.message}
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </main>
    </>
  );
};

export default Contact;
