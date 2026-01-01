import { useFormik } from "formik";
import * as Yup from "yup";
import UserContext from "../Context/UserContext";
import { useContext } from "react";
import login from "../assets/login.png";
import { Link } from "react-router-dom";

export default function Login() {
  const { handleLogin } = useContext(UserContext);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const formData = {
        email: values.email.trim(),
        password: values.password.trim(),
      };
      handleLogin(formData, resetForm);
    },
  });

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen">
      {/* Image Section */}
      <div className="flex justify-center items-center w-full lg:w-1/2 m-2 lg:mb-0 hover:scale-105">
        <img src={login} alt="login" className="w-100 h-auto object-fill" />
      </div>

      {/* Form Section */}
      <div className="flex flex-col justify-center items-center gap-4 w-full lg:w-1/2 max-w-md hover:scale-105">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671]">
          Start your child's adventure today!
        </h2>
        <p className="text-sm text-center text-slate-700 mt-4">
           Get started today and watch their imagination soar! 
        </p>

        <form onSubmit={formik.handleSubmit} className="mt-6 w-full space-y-4">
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
            {formik.isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-center text-slate-900 text-base">
          Don't have an account?{" "}
          <Link to="/register">
            <span className="bg-gradient-to-b from-[#C33764] to-[#1D2671] bg-clip-text text-transparent font-extrabold animate-text-gradient">
              Create One
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}