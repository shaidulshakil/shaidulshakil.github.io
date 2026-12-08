# Shaidul Shakil — Executive Portfolio

A responsive, static, navy-and-gold portfolio built for free GitHub Pages hosting. No paid domain, web hosting, framework, build tool, or account integration required.

## Files
- `index.html`: portfolio content and metadata
- `styles.css`: visual design, responsive layouts, and print styles
- `script.js`: navigation, animations, share-link button, and optional contact links
- `assets/favicon.svg`: site icon

## Publish free on GitHub Pages

1. Create a free account at https://github.com/ (if you don't have one).
2. Create a **public** repository named `YOURUSERNAME.github.io` (replace `YOURUSERNAME` with your exact GitHub username). If that name is already occupied or you prefer another repository name, create a regular public repository such as `portfolio` instead.
3. In the repository, choose **Add file → Upload files**. Upload `index.html`, `styles.css`, `script.js`, and the entire `assets` folder, preserving the file structure. Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Visit `https://YOURUSERNAME.github.io/` (or `https://YOURUSERNAME.github.io/portfolio/` if using a repository named `portfolio`). Check the Pages settings if publication is not immediately visible.
6. The site is public: anyone with the link can view it, and public repository source files can be viewed too.

GitHub Pages features, limitations, and interface may change; see https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site for official instructions.

## Add personal contact links (recommended before sharing broadly)

Open `script.js` and edit:

```js
const CONTACT = {
  email: 'your-personal-email@example.com',
  linkedin: 'https://www.linkedin.com/in/your-public-profile/'
};
```

**Do not enter an email or public profile you do not want indexed by search engines.** Leaving either field empty simply hides its button. Both are empty by default to avoid publishing your employer email or guessing a personal profile URL. The Share and Print buttons work without them.

## Personalization and review

- Review every statement in `index.html` before publishing, particularly job titles, career highlights, and achievements.
- Verify whether public references to **TP Flex**, your internal SME scope, and the two client conversions are acceptable under your employer's confidentiality policies. They are described in general terms and contain no client names, financial metrics, or proprietary implementation details.
- The site intentionally uses **no invented figures, testimonials, certifications, awards, or client logos**.
- No photo is required. The hero uses a monogram design.
- There is no downloadable CV yet because no final approved résumé file was supplied. You can add a link to a file in `assets/` after review.
- The typography loads Google Fonts online; browsers fall back to system fonts if unavailable.
- For a future custom domain, you can add one in GitHub Pages settings. You do **not** need a domain for the current version.

## Local preview

Double-click `index.html` to open it in your browser. For a more realistic local test, from this folder run `python -m http.server 8000` and visit http://localhost:8000/.

## Free static hosting considerations

GitHub Pages serves static websites. A dynamic contact form or database would need a separate service. This portfolio intentionally has no trackers, analytics, user data collection, or third-party form submissions.
