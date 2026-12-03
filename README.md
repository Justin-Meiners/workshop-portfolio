# Basic portfolio

```sh
npm install
npm run dev
```

Edit the hardcoded text and props in `src/App.tsx`. Replace bracketed placeholders, project URLs, and the email address with your own information.

- `src/components/` contains Navbar, ProjectCard, ExperienceCard, and SkillCard.
- `src/index.css` contains the basic page defaults.
- `src/App.css` contains the page and component styles. All cards share the `.card` class for the raised appearance.

Projects use separate `<ProjectCard />` calls with explicit props. To add a project, copy a call in App and change its props. Experiences use the `experiences` array of objects in App and `.map()` to create an ExperienceCard for each role. Add an object to that array to add a role. SkillCard maps its `skills` array into list items. ExperienceCard does the same with its `bulletPoints` array. Add or remove strings in App to change the number of entries. There are no data files, themes, or layout components.

`npm run build` checks and builds the portfolio. `npm run lint` checks the code.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Commit and push the workflow and source files to `main`. The workflow builds the portfolio and deploys `dist`; publishing the source folder directly will leave the page blank.

The Vite base path is `/workshop-portfolio/`, matching this repository's Pages address. Update it if you rename the repository.
