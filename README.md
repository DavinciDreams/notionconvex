# Basic Notion Clone Setup
  
This is a project built with [Chef](https://chef.convex.dev) using [Convex](https://convex.dev) as its backend.
  
This project is connected to the Convex deployment named [`gallant-mouse-210`](https://dashboard.convex.dev/d/gallant-mouse-210).
  
## Project structure

The frontend code is in the `src` directory and is built with [Vite](https://vitejs.dev/) and uses the [Novel](https://novel.sh/) editor.

The backend code is in the `convex` directory.

`npm run dev` will start the frontend and backend servers.

### New Features

- Integrated Novel editor for a Notion-like writing experience
- Enhanced document creation and management

## App authentication

Chef apps use [Convex Auth](https://auth.convex.dev/) with Anonymous auth for easy sign in. You may wish to change this before deploying your app.

## Developing and deploying your app

Check out the [Convex docs](https://docs.convex.dev/) for more information on how to develop with Convex.
* If you're new to Convex, the [Overview](https://docs.convex.dev/understanding/) is a good place to start
* Check out the [Hosting and Deployment](https://docs.convex.dev/production/) docs for how to deploy your app
* Read the [Best Practices](https://docs.convex.dev/understanding/best-practices/) guide for tips on how to improve you app further

## HTTP API

User-defined http routes are defined in the `convex/router.ts` file. We split these routes into a separate file from `convex/http.ts` to allow us to prevent the LLM from modifying the authentication routes.
