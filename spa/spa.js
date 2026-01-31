const content = document.getElementById("content");

function navigate(page) {
  if (page === "home") {
    content.innerHTML = `
      <h1>Home</h1>
      <p>Welcome to our Single Page Application.</p>
    `;
  }

  if (page === "about") {
    content.innerHTML = `
      <h1>About</h1>
      <p>This SPA is built using only HTML, CSS and JavaScript.</p>
    `;
  }

  if (page === "contact") {
    content.innerHTML = `
      <h1>Contact</h1>
      <p>Email: example@gmail.com</p>
      <p>Phone: 9876543210</p>
    `;
  }
}

// default page
navigate("home");
