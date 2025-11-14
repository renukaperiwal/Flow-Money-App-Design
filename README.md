
  # Flow Money App Design

  This is a code bundle for Flow Money App Design. The original project is available at https://www.figma.com/design/3VQMwbKBxLNqFvSN8AMIzd/Flow-Money-App-Design.

  ## Prerequisites

  Before running this application, make sure you have the following installed:

  - **Node.js** (version 18.x or higher) - [Download here](https://nodejs.org/)
  - **npm** (comes with Node.js) or **yarn** or **pnpm**

  To check if you have Node.js installed, run:
  ```bash
  node --version
  npm --version
  ```

  ## Installation

  1. **Clone or navigate to the project directory:**
     ```bash
     cd "Flow Money App Design"
     ```

  2. **Install dependencies:**
     ```bash
     npm install
     ```
     
     This will install all the required packages listed in `package.json`, including React, Vite, TypeScript, and all UI components.

  3. **If you encounter any dependency issues**, try:
     ```bash
     npm install --legacy-peer-deps
     ```

  ## Running the Application

  ### Development Mode

  Start the development server:
  ```bash
  npm run dev
  ```

  The application will be available at:
  - **Local**: `http://localhost:3000`
  - The browser should open automatically (as configured in `vite.config.ts`)

  The development server includes hot module replacement (HMR), so any changes you make will be reflected immediately in the browser.

  ### Building for Production

  To create a production build:
  ```bash
  npm run build
  ```

  The built files will be in the `build` directory. You can then deploy these files to any static hosting service.

  ## Project Structure

  ```
  Flow Money App Design/
  ├── src/
  │   ├── components/      # React components
  │   ├── styles/          # Global styles
  │   ├── App.tsx          # Main application component
  │   └── main.tsx         # Application entry point
  ├── index.html           # HTML template
  ├── vite.config.ts       # Vite configuration
  └── package.json         # Dependencies and scripts
  ```

  ## Technologies Used

  - **React 18** - UI library
  - **Vite** - Build tool and development server
  - **TypeScript** - Type-safe JavaScript
  - **Tailwind CSS v4** - Utility-first CSS framework
  - **Radix UI** - Unstyled, accessible UI components
  - **Recharts** - Charting library
  - **React Hook Form** - Form management

  ## Troubleshooting

  ### Port Already in Use

  If port 3000 is already in use, Vite will automatically try the next available port. You can also specify a different port by modifying `vite.config.ts`.

  ### Missing Dependencies

  If you encounter errors about missing modules:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

  ### TypeScript Errors

  If you see TypeScript errors, make sure you have the latest TypeScript types installed. The project includes `@types/node` in devDependencies.

  ## Support

  For issues or questions, please refer to the original Figma design: https://www.figma.com/design/3VQMwbKBxLNqFvSN8AMIzd/Flow-Money-App-Design.
  