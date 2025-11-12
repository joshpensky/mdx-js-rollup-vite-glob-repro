const docs = import.meta.glob("./docs/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

async function run() {
  const foo = await import("./docs/foo.mdx?raw");
  console.log(foo);
  console.log(docs);
}

run();
