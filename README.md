# Games Project

A video game discovery app that lets you browse the RAWG catalog, search for games by title, and narrow results by genre or platform.

I built this project during an online React course to practice building a frontend with TypeScript and working with data from an external API. The project is incomplete. The current version covers catalog browsing, search, and filtering.

## Features

- Search by title, filter by platform, and sort results by criteria such as release date or average rating.
- Browse genres from the sidebar on larger screens.
- View cover art, supported platforms, and Metacritic scores in a responsive game grid.
- Switch between light and dark themes. The game grid shows skeleton cards while results load.

## Tech stack

React, TypeScript, Vite, Chakra UI, Axios, and the RAWG API.

## Run locally

You'll need Node.js, npm, and a RAWG API key.

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env` in the project root and add your key as `VITE_RAWG_API_KEY=your_key_here`. In PowerShell, use `Copy-Item .env.example .env` if you haven't created the file yet.
3. Run `npm run dev` and open the local URL printed by Vite. Restart the dev server after changing `.env`.

Git ignores `.env`. Vite exposes `VITE_*` values to the browser. Keeping the key private in a public deployment requires routing RAWG requests through a backend.

## Credits

Game data and cover art are provided by [RAWG](https://rawg.io/).
