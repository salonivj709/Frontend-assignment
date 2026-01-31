const usersDiv = document.getElementById("users");
const statusText = document.getElementById("status");

function loadUsers() {
  statusText.textContent = "Loading...";
  usersDiv.innerHTML = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      statusText.textContent = "";
      data.forEach(user => {
        usersDiv.innerHTML += `
          <div class="user-card">
            <h3>${user.name}</h3>
            <p>${user.email}</p>
            <p>${user.phone}</p>
          </div>
        `;
      });
    })
    .catch(error => {
      statusText.textContent = "Error loading data!";
    });
}

