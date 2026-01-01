import { useFormik } from "formik";
import UserContext from "../Context/UserContext";
import { useContext } from "react";
import register from "../assets/register.avif";
import { Link } from "react-router-dom"
import * as Yup from "yup";

export default function Register() {
  const { handleRegister } = useContext(UserContext);

  const validationSchema = Yup.object({
      username:Yup.string()
        .required("username is required")
        .min(3, "Username must be at least 8 characters"),
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    });

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
      email: ""
    },
    onSubmit: (values, { resetForm }) => {
      const formData = {
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password.trim()
      };
      handleRegister(formData, resetForm);
    },
    validationSchema
  });

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen p-4">
      {/* Image Section */}
      <div className="flex justify-center items-center w-full lg:w-1/2 mb-6 lg:mb-0 hover:scale-105">
        <img src={register} alt="register" className="w-140 h-auto object-cover" />
      </div>

      {/* Form Section */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 max-w-md bg-white p-6 rounded-xl hover:scale-105">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671]">
          Dive Into the World of Stories
        </h2>
        <p className="text-sm text-center text-slate-700 mt-2">
          Discover fun, interactive stories that spark your child's imagination.
        </p>

        <form onSubmit={formik.handleSubmit} className="mt-6 w-full space-y-4">
          {/* Username */}
          <div>
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-500 text-sm">{formik.errors.username}</p>
            )}
            <label htmlFor="username" className="text-xs text-slate-800">Username</label>
            <input
              id="username"
              type="username"
              name="username"
              className="border bg-white rounded w-full p-2 focus:ring-2 focus:ring-purple-400"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter username"
            />
          </div>
          {/* Email */}
          <div>
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}
            <label htmlFor="email" className="text-xs text-slate-800">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              className="border bg-white rounded w-full p-2 focus:ring-2 focus:ring-purple-400"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm">{formik.errors.password}</p>
            )}
            <label htmlFor="password" className="text-xs text-slate-800">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              className="border bg-white rounded w-full p-2 focus:ring-2 focus:ring-purple-400"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter password"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 rounded bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
            disabled={!formik.isValid || formik.isSubmitting}
          >
            {formik.isSubmitting ? "Registering in..." : "Register"}
          </button>
        </form>

        <div className="mt-4 text-center text-slate-900 text-base">
          Already have an account ?{" "}
          <Link to="/login">
            <span className="bg-gradient-to-b from-[#C33764] to-[#1D2671] bg-clip-text text-transparent font-extrabold animate-text-gradient">
              Login
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
