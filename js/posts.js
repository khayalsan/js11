export async function getPosts(userId) {
  const key = `posts-${userId}`;
  const cached = localStorage.getItem(key);
  if (cached) return JSON.parse(cached);
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const posts = await response.json();
  localStorage.setItem(key, JSON.stringify(posts));
  return posts;
}
