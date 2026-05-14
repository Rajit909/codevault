import bcrypt from "bcryptjs";

async function main() {
  // Dynamic import so this works before prisma generate
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaClient } = require("@prisma/client");
  const prisma = new PrismaClient();

  console.log("🌱 Seeding database...");

  // Create demo user
  const password = await bcrypt.hash("demo1234", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@cloudvault.app" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@cloudvault.app",
      password,
    },
  });

  // Create folders
  const folders = await Promise.all([
    prisma.folder.upsert({
      where: { id: "folder-projects" },
      update: {},
      create: { id: "folder-projects", name: "Projects", color: "#6c63ff", userId: user.id },
    }),
    prisma.folder.upsert({
      where: { id: "folder-docs" },
      update: {},
      create: { id: "folder-docs", name: "Documents", color: "#3ecf8e", userId: user.id },
    }),
  ]);

  // Create sample snippets
  await prisma.snippet.upsert({
    where: { id: "snippet-hello" },
    update: {},
    create: {
      id: "snippet-hello",
      title: "Hello World — TypeScript",
      language: "ts",
      content: `// CloudVault demo snippet
const greet = (name: string): string => {
  return \`Hello, \${name}! Welcome to CloudVault.\`;
};

console.log(greet("World"));`,
      userId: user.id,
      starred: true,
    },
  });

  await prisma.snippet.upsert({
    where: { id: "snippet-fetch" },
    update: {},
    create: {
      id: "snippet-fetch",
      title: "Fetch with error handling",
      language: "ts",
      content: `async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
  }
  return res.json() as Promise<T>;
}`,
      userId: user.id,
    },
  });

  console.log("✅ Seed complete!");
  console.log("📧 Demo login: demo@cloudvault.app / demo1234");
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
