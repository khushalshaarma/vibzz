import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import socialAnimation from "../../assets/social.json"; // Register intro animation
import loginIcon from "../../assets/Login icon.json"; // NEW Login transition animation
import "./register.scss";

const Register = () => {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
  });

  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showLoginAnim, setShowLoginAnim] = useState(false); // control login transition

  const handleChange = (e) => {
    setInputs((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", inputs);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  // 🔹 Handle "Login" click from Register page
  const handleLoginClick = () => {
    setShowLoginAnim(true);
    setTimeout(() => {
      navigate("/login");
    }, 2000); // match animation length
  };

  return (
    <div className="register">
      {/* Step 1: Show Register intro animation first */}
      {!showForm && !showLoginAnim && (
        <div className="animation-box">
          <Lottie
            animationData={socialAnimation}
            loop={false}
            onComplete={() => setShowForm(true)}
          />
        </div>
      )}

      {/* Step 2: Show Login transition animation when clicking "Login" */}
      {showLoginAnim && (
        <div className="animation-box">
          <Lottie animationData={loginIcon} loop={false} />
        </div>
      )}

      {/* Step 3: Show Register form */}
      {showForm && !showLoginAnim && (
        <motion.div
          className="card"
          initial={{ scale: 0, y: -200 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
        >
          <div className="left">
            <h1>Khush Vibe.</h1>
            <p>
              Welcome to Khush Vibe!  
              Register today and be part of the community.
            </p>
            <span>Do you have an account?</span>
            <motion.button
              onClick={handleLoginClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Login
            </motion.button>
          </div>

          <div className="right">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
              <input
                name="username"
                type="text"
                placeholder="Username"
                onChange={handleChange}
                value={inputs.username}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                value={inputs.email}
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                onChange={handleChange}
                value={inputs.password}
                required
              />
              <input
                name="name"
                type="text"
                placeholder="Name"
                onChange={handleChange}
                value={inputs.name}
                required
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, backgroundColor: "#4CAF50" }}
                whileTap={{ scale: 0.95 }}
              >
                Register
              </motion.button>
              {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Register;
