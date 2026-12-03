const response = await fetch("http://localhost:5000/api/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    role,
    name,
    email,
    phone,
    password
  })
});

const data = await response.json();
