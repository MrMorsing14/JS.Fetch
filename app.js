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

  const userData = { name, email, username };

  
  if (editingUserId) {
    
    const updated = await updateUser(editingUserId, userData);

    
    const row = document.querySelector(`[data-user-id="${editingUserId}"]`);
    row.children[0].textContent = updated.name;
    row.children[1].textContent = updated.email;
    row.children[2].textContent = updated.username;

    showMessage("User updated!", "success");
    editingUserId = null; 
  } else {
    
    const created = await createUser(userData);
    displayUser(created);
    showMessage("User created!", "success");
  }

  e.target.reset(); 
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

function clickHandler(e) {
  document.querySelector("#userTable").addEventListener("click", async (e) => {
    if (e.target.classList.contains("edit-btn")) {
      const row = e.target.closest("tr");
      const userId = row.dataset.userId

      document.querySelector("#name").value = row.children[0].textContent.replace(";", "");
      document.querySelector("#email").value = row.children[1].textContent;
      document.querySelector("#userName").value = row.children[2].textContent;

      editingUserId = userId
      showMessage("edidting user..", "success")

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
  
  const msgEl = document.querySelector("#msg");
  msgEl.textContent = message;
  msgEl.className = type;

  setTimeout(() => {
    msgEl.textContent = "";
    msgEl.className = "";
  }, 1000);
}

async function updateUser(id, user) {
  const resp = await fetch(`${BaseURL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!resp.ok) {
    console.error("Failed to update user", resp.statusText);
    showMessage("Failed to update user.", "error");
    return user; 
  }

  return await resp.json();
}
