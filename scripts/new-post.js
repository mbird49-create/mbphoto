#!/usr/bin/env node
// Scaffold a new Observations post: creates blog/<slug>.html and adds its
// entry to the top of blog.html. Usage:
//   node scripts/new-post.js "Post Title" "One sentence excerpt for the index."

const fs = require("fs");
const path = require("path");

const [, , title, excerpt] = process.argv;

if (!title || !excerpt) {
  console.error('Usage: node scripts/new-post.js "Post Title" "Excerpt for the index"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const root = path.join(__dirname, "..");
const postPath = path.join(root, "blog", `${slug}.html`);
const indexPath = path.join(root, "blog.html");

if (fs.existsSync(postPath)) {
  console.error(`blog/${slug}.html already exists.`);
  process.exit(1);
}

const date = new Date().toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

const postHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Michael Bird Photography</title>
<meta name="description" content="${excerpt}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Jost:wght@400;500&family=Spectral:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/gallery.css">
<script data-goatcounter="https://michaelbird.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>

<header class="top">
  <a class="brand" href="/index.html"><span class="mark" aria-hidden="true">MB</span>Michael Bird</a>
  <nav aria-label="Main"><ul>
    <li><a href="/mebportfolio.html">Portfolio</a></li>
    <li><a href="/blog.html" aria-current="page">Observations</a></li>
    <li><a href="/mebabout.html">About</a></li>
    <li><a href="/mebcontact.html">Contact</a></li>
  </ul></nav>
</header>

<main id="content" class="post">
  <a class="go" href="/blog.html">All observations</a>
  <h1>${title}</h1>
  <p class="date">${date}</p>
  <p class=lead>${excerpt}</p>

  <!-- Write the rest of the post here. -->

</main>

<footer>
  <span>Prints and licensing: <a href="/mebcontact.html">ask Michael</a></span>
  <span><a href="/AI/">AI images</a>, kept separate from the photographs</span>
  <span>© 2026 Michael Bird Photography</span>
</footer>
</body>
</html>
`;

fs.writeFileSync(postPath, postHtml);

const indexEntry = `    <article>
      <h2><a href="/blog/${slug}.html">${title}</a></h2>
      <p class="date">${date}</p>
      <p>${excerpt}</p>
    </article>
`;

const indexHtml = fs.readFileSync(indexPath, "utf8");
const marker = '<div class="posts">\n';
const markerIndex = indexHtml.indexOf(marker);

if (markerIndex === -1) {
  console.error("Could not find the post list marker in blog.html — add the entry manually.");
  process.exit(1);
}

const insertAt = markerIndex + marker.length;
const updatedIndex = indexHtml.slice(0, insertAt) + indexEntry + indexHtml.slice(insertAt);
fs.writeFileSync(indexPath, updatedIndex);

console.log(`Created blog/${slug}.html and added it to blog.html.`);
console.log(`Next: write the post body in blog/${slug}.html, then git add/commit/push.`);
