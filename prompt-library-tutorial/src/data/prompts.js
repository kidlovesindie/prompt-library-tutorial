/**
 * @description This file dynamically imports all individual prompt definition files
 * from the `/prompts` directory and exports them in a structured format.
 */

// 1. Use Vite's glob import to grab all .prompt.js files.
const promptModules = import.meta.glob('../prompts/**/*.prompt.js', { eager: true });

// 2. Process the imported modules into a single, flat array of prompt objects.
const allPrompts = Object.values(promptModules)
  .map(module => module.prompt)
  .filter(Boolean); // Filter out any potentially empty or invalid modules.

// 3. Group the prompts by the 'category' property defined in each prompt file.
const promptsData = allPrompts.reduce((acc, prompt) => {
  const category = prompt.category || "Uncategorized";
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(prompt);
  return acc;
}, {});

// 4. Export everything for the rest of the application to use.
export { promptsData, allPrompts };