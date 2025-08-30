# AirinVerse - Interactive 3D Website

This project is a modern, interactive website for Airin Graha Solusindo, an IT solutions company. It's built with a focus on a vibrant, 3D aesthetic to create an immersive user experience.

## Tech Stack

This project is built with a modern, performant, and developer-friendly tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/) - A collection of beautifully designed, accessible, and customizable components.
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a consistent and clean icon set.

## Project Structure

The codebase is organized to be modular and easy to navigate:

```
.
├── src
│   ├── app                 # Main application folder (Next.js App Router)
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout for the entire application
│   │   └── page.tsx        # The main entry point and home page
│   ├── components
│   │   ├── layout          # Structural components (Header, Footer)
│   │   ├── sections        # Components for each section of the landing page
│   │   └── ui              # Reusable UI components from Shadcn/ui
│   └── lib
│       └── utils.ts        # Utility functions (e.g., cn for classnames)
├── public                  # Static assets (images, fonts, etc.)
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

- **`src/app`**: Contains all the routes, pages, and layouts for the Next.js application. `page.tsx` is the home page, and `layout.tsx` is the main layout that wraps all pages.
- **`src/components`**: This is where all the React components live.
  - **`layout`**: Components that define the overall structure of the site, like the header and footer.
  - **`sections`**: Each major part of the homepage (Hero, About, Services, etc.) is its own component in this directory.
  - **`ui`**: Reusable, atomic UI components provided by Shadcn/ui.
- **`src/lib`**: Contains helper functions and utilities. `utils.ts` includes a function for merging Tailwind CSS classes.

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or later) and npm installed.

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory in your terminal.
3.  Install the necessary dependencies using npm:

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading enabled. Open your browser and navigate to [http://localhost:9002](http://localhost:9002) (or the port specified in your terminal) to see the application.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Creates a production-ready build of the application.
- `npm run start`: Starts the production server (requires a build to be created first).
- `npm run lint`: Lints the code to check for errors and style issues.
