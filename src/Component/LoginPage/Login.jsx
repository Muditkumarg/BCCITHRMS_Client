import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

let baseUrl = import.meta.env.VITE_BASE_URL;

import { useState } from "react";

function Login() {
  let navigate = useNavigate();

  let [loginData, setLoginData] = useState({});
  let [error, setError] = useState({});

  let handleChange = (e) => {
    let { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  let formError = {};

  let handleValidate = (loginData) => {
    if (!loginData.email) {
      formError.email = "Email is required";
    } else if (!loginData.password) {
      formError.password = "Password is required";
    } else if (!loginData.confirmPassword) {
      formError.confirmPassword = "Confirm password is required";
    } else {
      axios
        .post(`${baseUrl}/login`, loginData)
        .then((res) => {
          let { success, message, token, role, email } = res.data;

          if (role === "employee") {
            alert(message);
            localStorage.setItem("auth_token", token);
            navigate("/employee", { state: email });
          } else {
            alert(message);
            localStorage.setItem("auth_token", token);
            navigate("/pannel", { state: email });
          }
        })
        .catch((err) => {
          let { success, message } = err.response.data;

          alert(message);

          console.log(err.response.data);
        });
    }
    setError(formError);
  };

  let handleClick = () => {
    handleValidate(loginData);
  };

  console.log(error.email);

  return (
    <>
      <div class="grid grid-cols-3 gap-4">
        <div class="..."></div>
        <div class="m-auto">
          <div className="card w-100 h-150 border-1 border-black-200 rounded-md shadow-xl/50">
            <h1 className="card-header text-center font-bold text-xl">Login</h1>
            <div className="card-body w-80 h-100 m-auto mt-8 ">
              <div className="mb-4">
                <div>
                  <label className="font-bold text-sm">Email</label>
                </div>
                <input
                  className="w-full border-1 border-black-500 h-8 rounded-md"
                  type="email"
                  onChange={handleChange}
                  name="email"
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
                  onChange={handleChange}
                  name="password"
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
                  onChange={handleChange}
                  name="confirmPassword"
                />
                <p>{error.confirmPassword}</p>
              </div>
              <div>
                <button
                  className="w-full bg-blue-500 text-white h-8 rounded-md"
                  onClick={handleClick}
                >
                  Login
                </button>
              </div>
              <Link to="/signup">Don't have an account</Link>
            </div>
          </div>
        </div>
        <div class="..."></div>
      </div>
    </>
  );
}

export default Login;
