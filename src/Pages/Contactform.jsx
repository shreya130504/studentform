import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const schema = Yup.object({
  fullName: Yup.string().min(2).required("Required"),
  email: Yup.string().email().required("Required"),
  message: Yup.string().min(10).required("Required"),
});

function ContactForm() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl text-white shadow-2xl">

      <h2 className="text-2xl font-bold text-center mb-6">
        Contact 
      </h2>

      {success && (
        <div className="bg-green-500/20 text-green-300 p-3 rounded-lg mb-4 text-center">
          Submitted Successfully
        </div>
      )}

      <Formik
        initialValues={{ fullName: "", email: "", message: "" }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          setSuccess(true);
          resetForm();
          setTimeout(() => setSuccess(false), 2500);
        }}
      >
        <Form className="space-y-4">

          <Field
            name="fullName"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <ErrorMessage name="fullName" component="div" className="text-red-400 text-sm" />

          <Field
            name="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />

          <Field
            as="textarea"
            name="message"
            placeholder="Message"
            rows="4"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <ErrorMessage name="message" component="div" className="text-red-400 text-sm" />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold"
          >
            Submit
          </button>

        </Form>
      </Formik>
    </div>
  );
}

export default ContactForm;