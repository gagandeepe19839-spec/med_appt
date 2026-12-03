const response = await fetch("http://localhost:5000/api/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email,
    password
  })
});

const data = await response.json();

if (response.ok) {
  localStorage.setItem("token", data.token);
  alert("Login successful!");
} else {
  alert(data.message || "Login failed");
}
