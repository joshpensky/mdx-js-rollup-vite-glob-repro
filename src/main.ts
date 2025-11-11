const docs = import.meta.glob("./docs/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

console.log(docs);
