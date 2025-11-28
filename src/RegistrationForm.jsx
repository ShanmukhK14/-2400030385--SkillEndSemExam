import useForm from "./useForm";

export default function RegistrationForm() {
  const validateRegister = (values) => {
    const errors = {};

    if (!values.name.trim()) errors.name = "Full name is required";
    if (!values.email.trim()) errors.email = "Email is required";
    if (!values.department.trim()) errors.department = "Choose a department";

    if (values.password.length < 6)
      errors.password = "Password must be at least 6 characters";

    return errors;
  };

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      department: "",
      password: "",
      year: "",
    },
    validate: validateRegister,
    onSubmit: (data) => {
      console.log("[REGISTRATION SUCCESS]", data);
    },
  });

  return (
    <div style={{ margin: "20px", padding: "20px", border: "2px solid #444" }}>
      <h2>Student Registration Form</h2>

      <form onSubmit={form.handleSubmit}>

        <label>Name</label><br />
        <input
          name="name"
          value={form.values.name}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        {form.touched.name && form.errors.name && (
          <p style={{ color: "red" }}>{form.errors.name}</p>
        )}
        <br /><br />

        <label>Email</label><br />
        <input
          type="email"
          name="email"
          value={form.values.email}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        {form.touched.email && form.errors.email && (
          <p style={{ color: "red" }}>{form.errors.email}</p>
        )}
        <br /><br />

        <label>Department</label><br />
        <select
          name="department"
          value={form.values.department}
          onChange={form.handleChange}
        >
          <option value="">Select</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="AIML">AIML</option>
          <option value="IT">IT</option>
        </select>
        {form.errors.department && (
          <p style={{ color: "red" }}>{form.errors.department}</p>
        )}
        <br /><br />

        <label>Year of Study</label><br />
        <select
          name="year"
          value={form.values.year}
          onChange={form.handleChange}
        >
          <option value="">Select</option>
          <option value="1st year">1st year</option>
          <option value="2nd year">2nd year</option>
          <option value="3rd year">3rd year</option>
          <option value="4th year">4th year</option>
        </select>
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

        <button type="submit">Register</button>
        <button type="button" onClick={form.resetForm} style={{ marginLeft: "10px" }}>
          Reset
        </button>

      </form>
    </div>
  );
}
