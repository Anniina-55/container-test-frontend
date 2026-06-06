## Simple frontend React app for containerization testing 

This is a simple React application that fetches quotes from a backend API and displays them in the UI.

### Features
- Fetches quotes from a backend REST API
- Displays random quotes

### Prerequisites
Before running this project, make sure you have installed:
- Node.js (>= 18)
- npm (or yarn)
- A running backend API that provides quotes

### Installation and configuration

Clone the repository:
```bash
git clone https://github.com/Anniina-55/container-test-frontend.git
cd container-test-frontend
npm install
```
Create .env file in the project root with VITE_API_URL (your backend API endpoint) 

### Overview
<img width="700" height="auto" alt="app-UI" src="https://github.com/user-attachments/assets/956fddf9-73ea-4e10-a9f1-9641e5fbd924" />


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
