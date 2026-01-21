const API_URL = "http://localhost:5000/api/users";

async function fetchUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();
  const userList = document.getElementById("user-list");
  userList.innerHTML = "";

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.name} (${user.email}) - Age: ${user.age} `;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.marginLeft = "10px";
    editBtn.onclick = () => editUser(user);
    li.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.marginLeft = "5px";
    delBtn.onclick = () => deleteUser(user._id);
    li.appendChild(delBtn);

    userList.appendChild(li);
  });
}

async function createOrUpdateUser(event) {
  event.preventDefault();
  const id = document.getElementById("userId").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age })
    });
    document.getElementById("submitBtn").textContent = "Add User";
    document.getElementById("userId").value = "";
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age })
    });
  }

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("age").value = "";

  fetchUsers();
}

function editUser(user) {
  document.getElementById("userId").value = user._id;
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("age").value = user.age;
  document.getElementById("submitBtn").textContent = "Update User";
}

async function deleteUser(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchUsers();
}

fetchUsers();
