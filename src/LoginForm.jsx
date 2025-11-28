import useForm from "./useForm";

export default function LoginForm() {
  const validateLogin = (values) => {
    const errors = {};
    if (!values.username.trim()) errors.username = "Username is required";
    if (!values.password.trim()) errors.password = "Password is required";
    return errors;
  };

  const form = useForm({
    initialValues: { username: "", password: "" },
    validate: validateLogin,
    onSubmit: (data) => {
      console.log("[LOGIN SUCCESS]", data);
    },
  });

  return (
    <div style={{ margin: "20px", padding: "20px", border: "2px solid #444" }}>
      <h2>Student Login Form</h2>

      <form onSubmit={form.handleSubmit}>
        
        <label>Username</label><br />
        <input
          name="username"
          value={form.values.username}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        {form.touched.username && form.errors.username && (
          <p style={{ color: "red" }}>{form.errors.username}</p>
        )}
        <br /><br />

        <label>Password</label><br />
        <input
          type="password"
          name="password"
          value={form.values.password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        {form.touched.password && form.errors.password && (
          <p style={{ color: "red" }}>{form.errors.password}</p>
        )}
        <br /><br />

        <button type="submit">Login</button>
        <button type="button" onClick={form.resetForm} style={{ marginLeft: "10px" }}>
          Reset
        </button>

      </form>
    </div>
  );
}
