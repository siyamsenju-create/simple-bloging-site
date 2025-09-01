function addPost() {
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();

  if (title === "" || content === "") {
    alert("Please fill in both fields before publishing.");
    return;
  }

  // Create post container
  const post = document.createElement("div");
  post.classList.add("post");

  // Create elements
  const postTitle = document.createElement("h2");
  postTitle.innerText = title;

  const postContent = document.createElement("p");
  postContent.innerText = content;

  const postDate = document.createElement("small");
  const date = new Date();
  postDate.innerText = "Published on " + date.toLocaleString();

  // Append to post
  post.appendChild(postTitle);
  post.appendChild(postContent);
  post.appendChild(postDate);

  // Add post to posts section
  document.getElementById("posts").prepend(post);

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}
