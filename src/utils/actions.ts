export interface SendEmailResult {
  ok: boolean;
  error?: string;
}

export const sendEmail = async (formData: FormData): Promise<SendEmailResult> => {
  const payload = {
    name: (formData.get("name") as string) || "",
    email: (formData.get("email") as string) || "",
    location: (formData.get("location") as string) || "",
    price: (formData.get("price") as string) || "",
    company: (formData.get("company") as string) || "",
    message: (formData.get("message") as string) || "",
    website: (formData.get("website") as string) || "",
  };

  try {
    const response = await fetch("/api/sendEmail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    let data: { error?: string } = {};
    try {
      data = await response.json();
    } catch {
      data = { error: "Unexpected response from server." };
    }

    if (!response.ok) {
      return {
        ok: false,
        error: data.error || "Failed to send email. Please try again.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
};
