import { Link } from "react-router";
import React, { useState } from "react"
import api from "../lib/axios.js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const SignUp = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const { data } = await api.post(
      "/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(data);
    toast.success(data.message || "Login successful");
    localStorage.setItem("jwt",data.data.token);
    navigate("/");
    setEmail("")
    setPassword("")
  } catch (err) {
    console.log(err);

    const errorResponse = err.response?.data;
    const errorMessage =
      Array.isArray(errorResponse?.error)
        ? errorResponse.error[0]
        : errorResponse?.error ||
          errorResponse?.eror ||
          errorResponse?.message ||
          "Login failed";

    toast.error(errorMessage);
  }
};


  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <div className="card bg-base-100 w-full max-w-md rounded-md">
        <div className="card-body">
          <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

          <form onSubmit={handleSubmit}>
            
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered rounded-md"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered rounded-md"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="card-actions justify-center mb-4">
              <button
                type="submit"
                className="btn btn-primary w-full rounded-md"
              >
                Login
              </button>
            </div>
          </form>

          <div className="text-center">
            <p>
              New User.?{" "}
              <Link to="/signup" className="text-green-500 font-semibold">
                Signup
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
