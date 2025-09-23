window.addEventListener("DOMContentLoaded", initApp);

const BaseURL = "https://jsonplaceholder.typicode.com/users";

async function initApp() {
  const users = await getUsersAsync();
  displayUsers(users);
  clickHandler();

  const form = document.querySelector("#userForm");
  form.addEventListener("submit", handleFormSubmit);
}

async function getUsersAsync() {
  const response = await fetch(BaseURL);
  if (!response.ok) {
    console.error("Fetch error", response.statusText);
  }
  return await response.json();
}

function displayUsers(users) {
  users.forEach((u) => displayUser(u));
}

function displayUser(user) {
  const tbody = document.querySelector("#userTable tbody");
  const row = document.createElement("tr");
  const nameEl = document.createElement("td");
  nameEl.textContent = `${user.name};`;
  const emailEl = document.createElement("td");
  emailEl.textContent = `${user.email}`;
  const userNameEl = document.createElement("td");
  userNameEl.textContent = `${user.username}`;
  const actionsEl = document.createElement("td");

  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  actionsEl.appendChild(editBtn);
  actionsEl.appendChild(deleteBtn);

  row.appendChild(nameEl);
  row.appendChild(emailEl);
  row.appendChild(userNameEl);
  row.appendChild(actionsEl);

  row.dataset.userId = user.id;

  tbody.appendChild(row);
}

async function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const username = document.querySelector("#userName").value.trim();

  const newUser = { name, email, username };

  try {
    const created = await createUser(newUser);
    displayUser(created);
    showMessage("User created!", "success");

    e.target.reset();
  } catch (err) {
    console.error(err);
    showMessage("Failed to create user.", "error");
  }
}

async function createUser(user) {
  const resp = await fetch(BaseURL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!resp.ok) {
    console.log("ERROR: " + resp.status);
    console.log("ERROR: " + resp.statusText);
  }

  return await resp.json();
}

async function deleteUser(id) {
  const resp = await fetch(`${BaseURL}/${id}`, {
    method: "DELETE",
  });

  if (!resp.ok) {
    console.error("Failed to delete user", resp.statusText);
    return false;
  }
  return true;
}

function clickHandler() {
  document.querySelector("#userTable").addEventListener("click", async (e) => {
    if (e.target.classList.contains("edit-btn")) {
      console.log("Edit clicked");
    } else if (e.target.classList.contains("delete-btn")) {
      const row = e.target.closest("tr");
      const userId = row.dataset.userId;

      const success = await deleteUser(userId);
      if (success) {
        row.remove();
        showMessage("User deleted!", "success");
      } else {
        showMessage("Failed to delete user.", "error");
      }
    }
  });
}
function showMessage(message, type = "success") {
  console.log(message);
  const msgEl = document.querySelector("#msg");
  msgEl.textContent = message;
  msgEl.className = type;

  setTimeout(() => {
    msgEl.textContent = "";
    msgEl.className = "";
  }, 3000);
}
