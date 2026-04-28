import React, { useState } from "react";
import TextInput from "../TextInput/TextInput";
import api from "../../api/api.jsx";
import MessagePopUp from "../MessagePopUp/MessagePopUp";

export default function SignUpInput() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [signUpMessage, setSignUpMessage] = useState("");

  const data = {
    email: userEmail,
    password: userPassword,
    first_name: firstName,
    last_name: lastName,
  };
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!firstName || !lastName || !userEmail || !userPassword) {
      setSignUpMessage("Please fill out all fields.");
      return;
    }
    api
      .post("/users", data)
      .then((response) => {
        if (response.status === 201) {
          setSignUpMessage(`Successfully SignUp ${response.data.email}`);
          setUserPassword("");
          setUserEmail("");
          setLastName("");
          setFirstName("");
        }
      })
      .catch((error) => {
        console.error("SignUp error:", error);
        if (error.response) {
          // Server responded with error status
          if (error.response.status === 409) {
            setSignUpMessage("Email already exists");
          } else if (error.response.status >= 500) {
            setSignUpMessage("Server error - please try again later");
          } else if (error.response.data?.description) {
            setSignUpMessage(error.response.data.description);
          } else {
            setSignUpMessage("Ensure you input correct details");
          }
        } else if (error.request) {
          // Request sent but no response
          setSignUpMessage("No response from server - check connection");
        } else {
          // Error in request setup
          setSignUpMessage("Error: " + error.message);
        }
      });
  };
  return (
    <>
      {signUpMessage && (
        <MessagePopUp message={signUpMessage} setMessage={setSignUpMessage} />
      )}
      <form onClick={(e) => e.preventDefault}>
        <div>
          <h1>Sign Up</h1>
        </div>
        <TextInput
          label="first name"
          type="text"
          name="name"
          placeholder="First Name"
          value={firstName}
          setValue={setFirstName}
        />
        <TextInput
          label="Last name"
          type="text"
          name="name"
          placeholder="Last Name"
          value={lastName}
          setValue={setLastName}
        />
        <TextInput
          label="email"
          type="email"
          name="email"
          placeholder="email"
          value={userEmail}
          setValue={setUserEmail}
        />
        <TextInput
          label="password"
          type="password"
          name="password"
          placeholder="********"
          value={userPassword}
          setValue={setUserPassword}
        />
        <button className="btn_login button-block" onClick={handleFormSubmit}>
          Sign Up
        </button>
      </form>
    </>
  );
}
