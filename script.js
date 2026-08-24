const initialPosts = [
  {
    id: 1,
    title: "6 Shorts trends to step out in this summer",
    author: "Jane Doe",
    category: "Holidays",
    date: "2026-03-15",
    image: "summer shorts.jpg",
    content:
      "This summer's biggest shorts trends move away from basic cutoffs toward relaxed tailoring, playful volume, and elevated comfort, featuring standout styles like polished Bermuda jorts, airy bloomers, and silky satin micro-shorts..",
  },
];

let posts = JSON.parse(localStorage.getItem("blog_posts")) || initialPosts;

function saveAndRender() {
  localStorage.setItem("blog_posts", JSON.stringify(posts));
  renderPosts(posts);
}

function renderPosts(postArray) {
  const grid = document.getElementById("postsGrid");
  grid.innerHTML = "";

  if (postArray.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center;">No posts found.</p>';
    return;
  }

  postArray.forEach((post) => {
    const excerpt =
      post.content.length > 100
        ? post.content.substring(0, 100) + "..."
        : post.content;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
            <img src="${post.image || "https://via.placeholder.com/400x200?text=No+Image"}" alt="${post.title}">
            <div class="card-body">
                <div class="card-meta">By ${post.author} | ${post.date} | <strong>${post.category}</strong></div>
                <h3 class="card-title">${post.title}</h3>
                <p class="card-excerpt">${excerpt}</p>
                <div class="card-actions">
                    <button class="btn" onclick="viewPost(${post.id})">Read More</button>
                    <button class="btn btn-danger" onclick="deletePost(${post.id})">Delete</button>
                </div>
            </div>
        `;
    grid.appendChild(card);
  });
}

function handleCreatePost(e) {
  e.preventDefault();
  const newPost = {
    id: Date.now(),
    title: document.getElementById("postTitle").value,
    author: document.getElementById("postAuthor").value,
    category: document.getElementById("postCategory").value,
    image: document.getElementById("postImage").value,
    content: document.getElementById("postContent").value,
    date: new Date().toISOString().split("T")[0],
  };

  posts.unshift(newPost);
  saveAndRender();
  document.getElementById("postForm").reset();
  closeModal("createModal");
}

function filterPosts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query),
  );
  renderPosts(filtered);
}

function viewPost(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  const contentDiv = document.getElementById("viewContent");
  contentDiv.innerHTML = `
        <h2>${post.title}</h2>
        <p style="color: var(--text-light); margin: 10px 0 20px;">By <strong>${post.author}</strong> on ${post.date} | Category: ${post.category}</p>
        ${post.image ? `<img src="${post.image}" style="width:100%; height:250px; object-fit:cover; border-radius:5px; margin-bottom:20px;">` : ""}
        <div style="line-height: 1.6;">${post.content.replace(/\n/g, "<br>")}</div>
    `;
  openModal("viewModal");
}

function deletePost(id) {
  if (confirm("Are you sure you want to delete this post?")) {
    posts = posts.filter((post) => post.id !== id);
    saveAndRender();
  }
}

function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

renderPosts(posts);
