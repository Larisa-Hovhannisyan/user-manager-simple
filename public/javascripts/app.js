const apiURL = '/users';

async function loadUsers(sort='') {
  const search = document.getElementById('search').value;
  let url = apiURL + '?';
  if(sort) url += 'sort=' + sort + '&';
  if(search) url += 'search=' + search;
  const res = await fetch(url);
  const users = await res.json();

  const table = document.getElementById('userTable');
  table.innerHTML = '';
  users.forEach(user => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.age}</td>
      <td>${user.email}</td>
      <td class="actions">
        <button class="edit-btn" onclick="editUser('${user._id}', '${user.name}', ${user.age}, '${user.email}')">Edit</button>
        <button class="delete-btn" onclick="deleteUser('${user._id}')">Delete</button>
      </td>`;
    table.appendChild(row);
  });
}

document.getElementById('userForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const email = document.getElementById('email').value;
  await fetch(apiURL, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name, age, email})
  });
  e.target.reset();
  loadUsers();
});

document.getElementById('search').addEventListener('input', () => loadUsers());

async function deleteUser(id){
  if(!confirm('Delete user?')) return;
  await fetch(apiURL + '/' + id, { method:'DELETE' });
  loadUsers();
}

async function editUser(id, name, age, email){
  const newName = prompt('New Name', name);
  const newAge = prompt('New Age', age);
  const newEmail = prompt('New Email', email);
  if(newName && newAge && newEmail){
    await fetch(apiURL + '/' + id, {
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({name:newName, age:newAge, email:newEmail})
    });
    loadUsers();
  }
}

loadUsers();
