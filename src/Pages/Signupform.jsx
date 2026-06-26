import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

function SignupForm() {
  const [isLogin, setIsLogin] = useState(false);
  const [success, setSuccess] = useState(false);

  // 👉 validation schema changes based on login/signup
  const validationSchema = Yup.object(
    isLogin
      ? {
          email: Yup.string().email("Invalid Email").required("Required"),
          password: Yup.string().min(6, "Min 6 characters").required("Required"),
        }
      : {
          email: Yup.string().email("Invalid Email").required("Required"),
          password: Yup.string().min(6, "Min 6 characters").required("Required"),
          confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Required"),
        }
  );

  return (
    <div className="w-full max-w-xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl text-white">

      {/* TITLE */}
      <h2 className="text-2xl font-bold text-center mb-2">
        {isLogin ? "Login" : "Sign Up"}
      </h2>

      <p className="text-center text-sm text-gray-300 mb-4">
        {isLogin ? "Welcome back!" : "Create your account"}
      </p>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="mb-4 bg-green-500/20 text-green-300 p-3 rounded-lg text-center">
          {isLogin ? "Login Successful 🎉" : "Signup Successful 🎉"}
        </div>
      )}

      <Formik
        initialValues={{
          email: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log(values);
          setSuccess(true);
          resetForm();

          setTimeout(() => setSuccess(false), 2000);
        }}
      >
        <Form className="space-y-4">

          {/* EMAIL */}
          <div>
            <Field
              name="email"
              placeholder="Email"
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
            />
            <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />
          </div>

          {/* PASSWORD */}
          <div>
            <Field
              type="password"
              name="password"
              placeholder="Password"
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
            />
            <ErrorMessage name="password" component="div" className="text-red-400 text-sm" />
          </div>

          {/* CONFIRM PASSWORD (ONLY SIGNUP) */}
          {!isLogin && (
            <div>
              <Field
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-400 text-sm"
              />
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition font-semibold"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          {/* TOGGLE */}
          <p
            className="text-center text-sm text-blue-300 cursor-pointer hover:underline"
            onClick={() => {
              setIsLogin(!isLogin);
              setSuccess(false);
            }}
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </p>
        </Form>
      </Formik>
    </div>
  );
}

export default SignupForm;