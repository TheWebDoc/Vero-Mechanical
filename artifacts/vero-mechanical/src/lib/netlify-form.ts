export async function submitNetlifyForm(form: HTMLFormElement, formName: string) {
  const formData = new FormData(form);
  formData.set("form-name", formName);

  const encoded = new URLSearchParams();
  formData.forEach((value, key) => {
    encoded.append(key, typeof value === "string" ? value : "");
  });

  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: encoded.toString(),
  });

  if (!response.ok) {
    throw new Error("The form submission failed.");
  }
}