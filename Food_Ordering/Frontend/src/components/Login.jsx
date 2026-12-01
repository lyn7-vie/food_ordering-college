import React, { useContext, useState } from "react";
import "./component.css";
import { useSearchParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { storeContext } from "../context/Store";
import axios from "axios";

const Login = ({ setshowLogin }) => {
  const { url, setToken } = useContext(storeContext);

  const [State, setState] = useState("Log In");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const Login_on = async (event) => {
    event.preventDefault();
    let url_new = url;
    if (State === "Log In") {
      url_new += "/api/user/login";
    } else {
      url_new += "/api/user/register";
    }
    const response = await axios.post(url_new, data);

    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setshowLogin(false);
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div className="login">
      <form onSubmit={Login_on} className="login-container">
        <div className="login-title">
          <h2>{State}</h2>
          <img
            onClick={() => setshowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-input">
          {State === "Log In" ? (
            <></>
          ) : (
            <input
              name="name"
              onChange={onChange}
              value={data.name}
              type="text"
              placeholder="Name"
              required
            />
          )}

          <input
            name="email"
            onChange={onChange}
            value={data.email}
            type="text"
            placeholder="Email"
            required
          />
          <input
            name="password"
            onChange={onChange}
            value={data.password}
            type="text"
            placeholder="Password"
            required
          />
        </div>
        <button type="submit">
          {State === "Sign Up" ? "Create account" : "Log in"}
        </button>
        <div className="login-condition">
          <input type="checkbox" required />
          <p>I agree</p>
        </div>
        {State === "Log In" ? (
          <p>
            Create A New Account?{" "}
            <span onClick={() => setState("Sign Up")}>Click Here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setState("Log In")}>Log In</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;
