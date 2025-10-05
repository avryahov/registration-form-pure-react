import { useEffect, useRef, useState } from "react";
import Field from "./Field";

const validateEmail = (email) => !email.includes("@") && "Некорректный Email";
const validatePassword = (password) =>
  password.length < 6 && "Пароль должен содержать минимум 6 символов";
const validateConfirmPassword = (confirmPassword, password) =>
  confirmPassword !== password && "Пароли не совпадают";

const RegistrationForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const submitButtonRef = useRef(null);

  useEffect(() => {
    if (
      email &&
      password &&
      confirmPassword &&
      !emailError &&
      !passwordError &&
      !confirmPasswordError
    ) {
      submitButtonRef.current.focus();
    }
  }, [
    email,
    password,
    confirmPassword,
    emailError,
    passwordError,
    confirmPasswordError,
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, confirmPassword });
  };

  const isDisable = !!emailError || !!passwordError || !!confirmPasswordError;
  return (
    <form className="form" onSubmit={handleSubmit}>
      <Field
        label="Email"
        type="email"
        validate={validateEmail}
        value={email}
        onChange={(value, error) => {
          setEmail(value);
          setEmailError(error);
        }}
      />
      <Field
        label="Пароль"
        type="password"
        validate={validatePassword}
        value={password}
        onChange={(value, error) => {
          setPassword(value);
          setPasswordError(error);
        }}
      />
      <Field
        label="Повторите пароль"
        type="password"
        validate={(value) => validateConfirmPassword(value, password)}
        value={confirmPassword}
        onChange={(value, error) => {
          setConfirmPassword(value);
          setConfirmPasswordError(error);
        }}
      />
      <button
        ref={submitButtonRef}
        type="submit"
        disabled={isDisable}
        className="submitButton"
      >
        Зарегистрироваться
      </button>
    </form>
  );
};

export default RegistrationForm;
