export async function getQuote() {
  const response = await fetch("/api/message");
  return response.json();
}


export async function createQuote(text) {
  const response = await fetch("/api/new-message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text
    })
  });

  return response.json();
}
