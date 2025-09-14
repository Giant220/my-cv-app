import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", comment: "" });

  const handleNameChange = (e) => {
    let value = e.target.value;
    value = value.replace(/\d/g, ""); 
    setName(value);

    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, name: "❌ Name cannot be empty" }));
    } else {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      setErrors((prev) => ({ ...prev, email: "❌ Enter a valid email" }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const handleCommentChange = (e) => {
    let value = e.target.value;
    value = value.replace(/\d/g, "");
    const words = value.trim().split(/\s+/);

  
    if (words.length > 3) return;

    setComment(value);

    if (!value) {
      setErrors((prev) => ({ ...prev, comment: "❌ Comment cannot be empty" }));
    } else {
      setErrors((prev) => ({ ...prev, comment: "" }));
    }
  };

  return (
    <div className="contact card">
      <h2>Contact Me</h2>
      <form>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={handleNameChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={handleEmailChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <textarea
          placeholder="Your Comment (max 3 words)"
          value={comment}
          onChange={handleCommentChange}
        />
        {errors.comment && <p className="error">{errors.comment}</p>}

        <button
          type="submit"
          disabled={
            !name || !email || !comment || errors.name || errors.email || errors.comment
          }
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default Contact;
