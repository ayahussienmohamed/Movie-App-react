import { useState } from "react";
import "./register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    const newErrors = {};

     if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

     if (!formData.username) {
      newErrors.username = "Username is required.";
    } else if (/\s/.test(formData.username)) {
      newErrors.username = "Username cannot contain spaces.";
    }

     const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must be at least 8 chars, include lowercase, uppercase, digit, and special character.";
    }

     if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required.";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

     if (!formData.terms) {
      newErrors.terms = "You must agree to the terms.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(" Account created successfully (dummy submit)");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">CREATE ACCOUNT</h2>

        <form onSubmit={handleSubmit}>
           <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

           <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

           <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-input"
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && <p className="error-text">{errors.username}</p>}
          </div>

           <div className="form-group password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </span>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

           <div className="form-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Repeat your password"
              className="form-input"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <p className="error-text">{errors.confirmPassword}</p>
            )}
          </div>

           <div className="terms">
            <input
              type="checkbox"
              name="terms"
              id="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label htmlFor="terms">
              I agree all statements in <a href="#!">Terms of service</a>
            </label>
          </div>
          {errors.terms && <p className="error-text">{errors.terms}</p>}

           <button type="submit" className="btn-signup">
            SIGN UP
          </button>

           <p className="login-link">
            Have already an account ? <a href="#!">Login here</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
