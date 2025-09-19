# UX Portfolio - Rashmi Kumari

This project is a personal portfolio website for Rashmi Kumari, a UX Designer and Researcher. It is built with React and custom CSS.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm installed on your machine. You can download them from [https://nodejs.org/](https://nodejs.org/).

### Installing

1.  Clone the repository to your local machine:
    ```sh
    git clone <your-repository-url>
    ```
2.  Navigate into the project directory:
    ```sh
    cd rashmi-resume
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```

### Running the Application Locally

To view the application in a development environment, run the following command:

```sh
npm start
```

This will open the application in your default browser at `http://localhost:3000`. The page will reload if you make edits.

## Deployment to Netlify with Git

This guide will walk you through deploying this site to Netlify by connecting it to a GitHub repository.

### Step 1: Create a GitHub Repository

1.  Go to [GitHub](https://github.com) and create a new repository. You can name it whatever you like (e.g., `rashmi-portfolio`).
2.  **Do not** initialize the new repository with a `README.md`, `.gitignore`, or license, as this project already contains these files.

### Step 2: Push Your Local Project to GitHub

1.  Initialize a Git repository in your local project folder if you haven't already:
    ```sh
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  Add the remote URL of the GitHub repository you just created:
    ```sh
    git remote add origin <your-repository-url.git>
    ```
    (Replace `<your-repository-url.git>` with the actual URL from your GitHub repository page).

3.  Push your local repository to GitHub:
    ```sh
    git push -u origin main
    ```
    *(Note: Your default branch might be `master` instead of `main`)*

### Step 3: Deploy on Netlify

1.  **Log in to Netlify:** Go to [app.netlify.com](https://app.netlify.com) and log in with your account (GitHub is a good option).

2.  **Import Your Project:**
    *   Click the **"Add new site"** button and select **"Import an existing project"**.
    *   Choose **"GitHub"** as your provider and authorize Netlify to access your repositories.
    *   Search for and select the repository you just pushed (`rashmi-portfolio`).

3.  **Configure Build Settings:**
    *   Netlify will automatically detect the `netlify.toml` file in your repository and configure the build settings for you.
    *   The settings should be:
        *   **Build command:** `npm run build`
        *   **Publish directory:** `build`
    *   You shouldn't need to change anything.

4.  **Deploy:**
    *   Click the **"Deploy site"** button.

Netlify will now pull your code from GitHub, run the build command, and deploy the contents of the `build` directory. Once the deployment is complete, you will be provided with a live URL for your new website.
