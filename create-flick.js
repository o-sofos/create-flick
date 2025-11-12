#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Get the project name argument (e.g., 'my-app')
const projectName = process.argv[2] || "flick-project";
const rootPath = path.resolve(projectName);
const templateDir = path.join(__dirname, "template");

// Define the core dependencies to install
const flickDependencies = ["@flick/core", "@flick/elements"];

// --- Core Script Logic ---

try {
  console.log(`\n✨ Creating Flick project in ${rootPath}...`);

  // Create the project directory
  fs.mkdirSync(rootPath);

  // Copy all starter files
  fs.cpSync(templateDir, rootPath, { recursive: true });

  // 2. Write the new project's package.json file
  const packageJson = {
    name: projectName,
    version: "0.0.1",
    private: true,
    type: "module",
    scripts: {
      dev: "vite",
      build: "tsc && vite build",
      preview: "vite preview",
    },
    // The project's dependencies: Flick core, Vite, and development tools
    dependencies: {
      // Install the core framework from JSR
      ...Object.fromEntries(
        flickDependencies.map((dep) => [
          dep,
          `npm:@jsr/${dep.replace("@", "").replace("/", "__")}@latest`,
        ])
      ),
    },
    devDependencies: {
      typescript: "^5.2.2",
      vite: "^5.0.0",
      vitest: "^1.0.0",
      jsdom: "^23.0.0",
    },
  };

  fs.writeFileSync(
    path.join(rootPath, "package.json"),
    JSON.stringify(packageJson, null, 2) + "\n"
  );

  // 3. Install dependencies
  console.log("\nInstalling dependencies. This may take a moment...");
  execSync("npm install", { cwd: rootPath, stdio: "inherit" });

  console.log(`\n🎉 Success! Project "${projectName}" is ready.\n`);
  console.log(`Next steps:\n  cd ${projectName}\n  npm run dev`);
} catch (error) {
  console.error("\n❌ An error occurred during setup:", error.message);
  // Clean up directory if creation failed
  if (fs.existsSync(rootPath)) {
    fs.rmSync(rootPath, { recursive: true, force: true });
  }
  process.exit(1);
}
