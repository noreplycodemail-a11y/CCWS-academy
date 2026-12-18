const API_URL = import.meta.env.VITE_API_URL;

export const submitAcademyEnquiry = async (formData) => {
  const response = await fetch(
    `${API_URL}/academy-enquiry`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(formData),
    }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(
      data.message || "Failed to submit enquiry."
    );
  }

  return data;
};