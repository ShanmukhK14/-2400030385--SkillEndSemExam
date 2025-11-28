import { useState } from "react";

export default function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // For field update
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValues = { ...values, [name]: value };
    setValues(updatedValues);

    console.log(`[CHANGE] ${name}: ${value}`);

    if (validate) {
      const validationErrors = validate(updatedValues);
      setErrors(validationErrors);
    }
  };

  // For blur event (field touched)
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    console.log(`[BLUR] ${name} touched`);
  };

  // On submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("[SUBMIT] Form Submitted:", values);

    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);

      // Don't submit if validation fails
      if (Object.keys(validationErrors).length > 0) {
        console.log("[VALIDATION FAILED]");
        return;
      }
    }

    onSubmit(values);
  };

  // Resetting the form
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    console.log("[RESET] Form reset to initial state");
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}
