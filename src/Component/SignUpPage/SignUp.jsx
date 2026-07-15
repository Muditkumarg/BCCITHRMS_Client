import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp() {
  let navigate = useNavigate();
  let [signUpData, setSignUpData] = useState({});
  let [error, setError] = useState({});

  let handleChange = (e) => {
    let { name, value } = e.target;
    setSignUpData({ ...signUpData, [name]: value });
  };

  let formError = {};

  let handleValidate = (signUpData) => {
    if (!signUpData.name) {
      formError.name = "name is required";
    } else if (!signUpData.email) {
      formError.email = "Email is required";
    } else if (!signUpData.password) {
      formError.password = "Password is required";
    } else if (!signUpData.confirmPassword) {
      formError.confirmPassword = "Confirm password is required";
    } else {
      axios
        .post("http://localhost:5000/api/signup", signUpData)
        .then((res) => {
          let { success, message, token } = res.data;
          if (success) {
            alert(message);
            localStorage.setItem("auth_token", token);

            // navigate("/pannel");
          }
        })
        .catch((err) => {
          let { success, message } = err.response.data;
          if (success === false) {
            alert(message);
          }

          console.log(err.response.data);
        });
      console.log("Api data", signUpData);
    }
    setError(formError);
  };

  let handleClick = () => {
    handleValidate(signUpData);
  };
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        <div className="..."></div>
        <div className="m-auto">
          <div className="card w-100 h-150 border-1 border-black-200 rounded-md shadow-xl/50">
            <h1 className="card-header text-center font-bold text-xl">
              Sign Up
            </h1>
            <div className="card-body w-80 h-100 m-auto mt-8">
              <div className="mb-4">
                <div>
                  <label className="font-bold text-sm">Full Name</label>
                </div>
                <input
                  className="w-full border-1 border-black-500 h-8 rounded-md"
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  onChange={handleChange}
                />
                <p>{error.name}</p>
              </div>
              <div className="mb-4">
                <div>
                  <label className="font-bold text-sm">Email</label>
                </div>
                <input
                  className="w-full border-1 border-black-500 h-8 rounded-md"
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  onChange={handleChange}
                />
                <p>{error.email}</p>
              </div>
              <div className="mb-4">
                <div>
                  <label className="font-bold text-sm">Password</label>
                </div>
                <input
                  className="w-full border-1 border-black-500 h-8 rounded-md"
                  type="password"
                  placeholder="Enter your password"
                  name="password"
                  onChange={handleChange}
                />
                <p>{error.password}</p>
              </div>
              <div className="mb-4">
                <div>
                  <label className="font-bold text-sm">Confirm Password</label>
                </div>
                <input
                  className="w-full border-1 border-black-500 h-8 rounded-md"
                  type="password"
                  placeholder="Confirm your password"
                  name="confirmPassword"
                  onChange={handleChange}
                />
                <p>{error.confirmPassword}</p>
              </div>
              <div className="mb-4">
                <button
                  className="w-full bg-blue-500 text-white h-8 rounded-md"
                  onClick={handleClick}
                >
                  Sign Up
                </button>
              </div>
              <div className="text-center">
                <Link to="/" className="text-blue-600 hover:underline">
                  Already have an account?
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="..."></div>
      </div>
    </>
  );
}

export default SignUp;
