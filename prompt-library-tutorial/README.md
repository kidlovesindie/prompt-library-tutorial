# Cloudflare Prompt Library

This is a simple React application built with Vite that serves as a prompt library tutorial. It features a responsive UI and prompt categories.

## Project Structure

The project is now organized into a modular structure:

-   `/index.html`: The main HTML entry point.
-   `/src/main.jsx`: The main React render entry point.
-   `/src/index.css`: TailwindCSS directives and global styles.
-   `/src/App.jsx`: The main application component that assembles the layout and handles state.
-   `/src/data/prompts.js`: Contains all the prompt text data. This makes it easy to update prompts without touching component logic.
-   `/src/components/`: Contains all reusable React components.
    -   `PromptTile.jsx`: The individual clickable tile for each prompt.
    -   `PromptDisplay.jsx`: The sticky card at the bottom that shows the selected prompt's text and handles the copy action.

## Project Setup

1.  **Extract Files:** Place all the provided files and directories (`package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, the `src` directory, and the `workers` directory) into a new project folder.

2.  **Install Dependencies:** Open your terminal in the project folder and run:
    ```bash
    npm install
    ```

3.  **Run Development Server:** Start the local development server by running:
    ```bash
    npm run dev
    ```
    You can now access the application at `http://localhost:5173` (or whatever port your terminal indicates).

### Cloudflare Worker and D1 Setup (Backend)

You will need to create a Cloudflare Worker and bind a D1 database to it.

**1. Create a D1 Database:**
In your Cloudflare Dashboard, create a new D1 database. Execute the following SQL to create the necessary table:

```sql
CREATE TABLE prompt_counts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  prompt_title TEXT NOT NULL UNIQUE,
  copy_count INTEGER DEFAULT 1,
  last_copied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);