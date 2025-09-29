// AboutPage.js
import React from "react";

const AboutPage = () => {
  return (
    <>
      <div
        style={{
          backgroundColor: "lavender",
          textAlign: "center",
          padding: "20px",
          margin: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>About Our Digital Mental Health App</h2>
        <p>
          Our app is designed to make mental health care simple, accessible, and
          stigma-free. We provide tools to track moods, manage stress, and
          practice mindfulness anytime, anywhere.
        </p>
        <br />

        <h3>Our Mission</h3>
        <p>
          To empower individuals with easy-to-use, evidence-based tools for
          emotional well-being.
        </p>
        <br />

        <h3>Our Vision</h3>
        <p>
          A world where taking care of your mind is as normal as taking care of
          your body.
        </p>
        <br />

        <h3>Our Approach</h3>
        <p>
          Personalized, science-backed exercises and daily check-ins to help you
          stay balanced.
        </p>

        <br />
        <button
          onClick={() => (window.location.href = "/")}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            backgroundColor: "purple",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Back to Home
        </button>
      </div>

      <style>
        {`
          h2 {
            color: purple;
          }
          h3 {
            margin-top: 10px;
            color: darkslateblue;
          }
          p {
            color: #333;
            font-size: 15px;
          }
          button:hover {
            background-color: darkviolet;
          }
        `}
      </style>
    </>
  );
};

export default AboutPage;
