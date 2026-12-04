# Portfolio — GitHub Pages

GitHub Pages builds this portfolio with Jekyll. All projects live in `_projects` and appear in Selected work. The seven migrated case studies keep their original HTML URLs through their `permalink` fields. New projects build to `/projects/<slug>/`.

## Preview
With Ruby and the `github-pages` gem installed, run `jekyll serve` from the repository root. Open the local address shown by Jekyll and visit `/design-system.html` for the component examples.

## Publish
Set **Settings → Pages → Source** to **GitHub Actions** if it is not already selected. The Pages workflow builds and publishes on pushes to `main`, including saves made by Sveltia.

## Author projects

Open `/admin/` and select **Projects**. **Content** is the opening Markdown body. Add and reorder items under **Content Modules** to control the rest of the page. Use **Homepage Filters** to include the project when a visitor selects a category. Every entry appears under **All work**. **Tags** appear on the project page.

Expand **Case Study Details** to edit a migrated project's cover artwork, intro, facts, and next-project link. **Homepage Order** places numbered projects first, starting at 1. Projects with no number follow them.

The editor supports rich text in **Content**, **Rich Text**, and **Callout**. Its built-in preview uses the portfolio stylesheet on Sveltia's field markup. To view the full Jekyll layout, build the site or open the published project. Use a direct MP4 or WebM file URL or upload the file when adding a **Video** module. Add WebVTT captions for videos with speech.

## Add a module

Add its fields to the `modules.types` list in `admin/config.yml`, create the matching `_includes/components/<type>.html` include, and add the type to `_includes/modules.html`. Add sample data in `_data/design_system.yml` and component styles in `components.css`.

## Define site styles

Open `/design-system.html` for the named elements, current values, and component examples. In Sveltia, open **Design System → Site Styles** to edit shared colors, typography, spacing, and layout. The editor saves to `_data/site_styles.yml`, which you can also edit directly. Jekyll turns those settings into CSS variables in `style-tokens.css`.

Element-specific rules live in `style.css` and `components.css`. To change a single project's typographic cover colors, open that project's **Case Study Details → Typographic Cover**.

## Before publishing
- Replace the draft contact text in the footer of every HTML page with actual email and LinkedIn links.
- Review case-study claims and remove draft notices after verification.
- Replace typographic project covers with approved project images if desired. For example, replace an art div with `<img src="assets/project.jpg" alt="Description of the actual project" style="width:100%;display:block">`.
- Add a final resume.pdf and change the profile link if desired.
- Add real journal articles and optional social preview metadata.
- Google Fonts is optional; local system fallbacks work offline.
