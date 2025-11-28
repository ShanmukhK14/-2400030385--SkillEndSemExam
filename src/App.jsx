import LoginForm from "./LoginForm";
import RegistrationForm from "./RegistrationForm";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Reusable Form Handling Hook Demo</h1>

      <LoginForm />
      <RegistrationForm />
    </div>
  );
}
