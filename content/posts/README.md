# Blog posts

Each post is one Markdown file in this folder. The file name becomes the web
address: `my-first-post.md` → `/blog/my-first-post`.

Start every file with this block:

```
---
title: "The title of the post"
date: "2026-12-01"
description: "One or two sentences. Shown on the blog list and in Google."
---

The post text goes here. Use ## for a heading, - for a list, and
[link text](https://example.com) for a link.
```

Newest posts show first.

`coming-soon.md` is a placeholder (it has `placeholder: true`). It keeps the
blog page from looking empty, stays out of Google and the sitemap, and does not
make the "Writing" link appear. Delete it when you publish your first real post.
The "Writing" link in the header appears on its own once a real post exists.
