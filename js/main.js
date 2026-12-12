import { filterUsers } from './filter.js';
import { getUsers } from './users.js';
import { getPosts } from './posts.js';
import { renderUsers } from './ui.js';
const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
let users = [];
function update() {
  const query = search.value.toLowerCase();
  const filtered = filterUsers(users, query);
  filtered.sort((a, b) => sort.value === 'city' ? a.address.city.localeCompare(b.address.city) : a.name.localeCompare(b.name));
  renderUsers(filtered, getPosts);
}
search.oninput = update; sort.onchange = update;
try { users = await getUsers(); update(); }
catch (error) { document.querySelector('#msg').textContent = error.message; }
// ui.js should only render the interface. Keeping fetch and localStorage in data modules separates responsibilities and makes testing easier.
