import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const schema = Yup.object({
  studentName: Yup.string().required(),
  course: Yup.string().required(),
  comments: Yup.string().min(10),
});

function FeedbackForm() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl text-white">

      <h2 className="text-2xl font-bold text-center mb-6">
        Feedback
      </h2>

      {success && (
        <div className="bg-green-500/20 text-green-300 p-3 rounded-lg mb-4 text-center">
          Feedback Submitted!
        </div>
      )}

      <Formik
        initialValues={{ studentName: "", course: "", comments: "" }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          setSuccess(true);
          resetForm();
          setTimeout(() => setSuccess(false), 2500);
        }}
      >
        <Form className="space-y-4">

          <Field name="studentName" placeholder="Name"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20" />

          <Field
            name="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />

          <Field as="select" name="course"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-black">
            <option value="">Select Course</option>
            <option>React</option>
            <option>Java</option>
            <option>Python</option>
          </Field>

          <Field as="textarea" name="comments"
            placeholder="Comments"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20" />

          <button className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg">
            Submit
          </button>

        </Form>
      </Formik>
    </div>
  );
}

export default FeedbackForm;