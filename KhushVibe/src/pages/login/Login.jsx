import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import Lottie from "lottie-react";
import secureLogin from "../../assets/Secure Login (1).json"; // left panel animation
import searchUsers from "../../assets/search users.json"; // transition animation
import "./login.scss";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });

  const [showTransition, setShowTransition] = useState(false); // control animation

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Show transition animation
    setShowTransition(true);

    // Simulate login user (replace with real auth later)
    const user = {
      id: Date.now(),
      name: inputs.username,
      profilePic:
        "https://images.pexels.com/photos/3228727/pexels-photo-3228727.jpeg?auto=compress&cs=tinysrgb&w=1600",
    };

    login(user);
  };

  // 🚀 If transition is active, show fullscreen animation
  if (showTransition) {
    return (
      <div className="transition-container">
        <Lottie
          animationData={searchUsers}
          loop={false}
          style={{ width: "360px", height: "360px" }}
          onComplete={() => navigate("/")} // 👈 Navigate after animation finishes
        />
      </div>
    );
  }

  return (
    <div className="login">
      <div className="card">
        {/* LEFT SIDE */}
        <div className="left">
          <div className="animation-wrapper">
            <Lottie
              animationData={secureLogin}
              loop={true}
              className="lottie-bg"
            />
          </div>
          <div className="overlay-content">
            <h1>Hello World.</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero cum,
              alias totam numquam ipsa exercitationem dignissimos, error nam,
              consequatur.
            </p>
            <span>Don't you have an account?</span>
            <Link to="/register">
              <button className="register-btn">Register</button>
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <h1>Login</h1>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
