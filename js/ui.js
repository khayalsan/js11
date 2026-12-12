export function renderUsers(users, loadPosts) {
  const list = document.querySelector('#users');
  list.replaceChildren();
  for (const user of users) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = user.name;
    const posts = document.createElement('ul');
    li.append(button, ` - ${user.address.city}`, posts);
    button.onclick = async () => {
      button.disabled = true;
      try {
        posts.replaceChildren(...(await loadPosts(user.id)).map(post => {
          const item = document.createElement('li'); item.textContent = post.title; return item;
        }));
      } catch (error) { posts.textContent = error.message; }
      finally { button.disabled = false; }
    };
    list.append(li);
  }
}
