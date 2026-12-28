# Dr.nat.techn. Timothy OMARA — Personal academic website

This is a static, responsive website. No paid hosting, build process, database,
account integration, or external JavaScript library is required.

## Review privately first

On Windows, extract the ZIP to a regular folder, then double-click index.html.
The navigation and publications search work locally. Do not put the files in a
public GitHub repository until you approve the content for public release.

## Prepare your website

1. Review the biographical details, grant information in
   content.js. The bibliography contains all 52 journal publications and 4 book chapters listed in the submitted CV; selected conference and award highlights are displayed.
2. Your supplied portrait is included as assets/portrait.webp.
3. A public-facing CV is included as assets/cv.pdf; the personal phone number, date of birth, personal email and referee contact information have been removed.
4. The institutional email is included. Never add private mobile numbers, student IDs or unpublished confidential material.
5. Verify that every listed item can be shared publicly. Review the website again.
   The grant and event dates were supplied by you; institutional profile, public
   scholarly links, and selected publication links were checked against
   publicly accessible sources.

## Deploy on GitHub Pages for free (only when ready to go public)

1. Create or sign in to https://github.com/. Choose a username (for example,
   timothyomara, if available).
2. Create a new PUBLIC repository named exactly USERNAME.github.io, using your
   chosen username in place of USERNAME. On GitHub Free the source repository
   needs to be public for GitHub Pages.
3. Open the extracted folder. Upload its contents (index.html, content.js, publications.js,
   app.js, style.css, assets folder and .nojekyll) directly to the repository
   root, not inside an extra directory. README.md is optional.
   Use Add file > Upload files, then Commit changes. If your file manager hides
   .nojekyll, create a blank .nojekyll file from Add file > Create new file.
4. Open repository Settings > Pages. Under Build and deployment, choose
   Deploy from a branch. Select main and /(root), then Save.
5. Wait for GitHub to report the deployment URL on the Pages settings screen.
   Your address should be https://USERNAME.github.io/. No custom domain is
   needed. Ensure HTTPS is enforced when the option is available.
6. Verify the site on desktop and mobile. Public repositories and Pages make
   the uploaded content public; do not upload anything private.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Maintain your website

You can edit content.js from the GitHub website: open the file, click the pencil
icon, make the change, then Commit changes. Pages rebuilds automatically.
To add a publication, edit publications.js; for other profile content edit content.js. Copy an existing object in
the relevant list, paste it in the list, change its text and retain commas
between objects. New publication categories are picked up automatically.
For a correct news order, place newer items first. Empty optional URL fields
hide their link buttons. Avoid smart quotes around JavaScript strings.

For changes to photos or CV, upload the replacement to assets/ (or use a new
filename and change the corresponding content.js path).
For design changes, edit style.css. app.js handles content display, publication
filters and responsive navigation; typically you won't need to edit it.
The main HTML defines sections. If a new section is needed, ask for assistance.

## Sources used

- Makerere University, College of Natural Sciences staff profile:
  https://cns.mak.ac.ug/member/mr-omara-timothy/
- African Scientists Directory (academic links):
  https://africanscientists.africa/business-directory/omara/
- OeAD APPEAR doctoral project news:
  https://oead.at/de/kooperationen/internationale-hochschulkooperationen/austrian-partnership-programme-in-higher-education-research-for-development-appear/news/article/2025/05/phd-research-on-microplastics-in-lake-victoria-fish
- PubMed / publisher links for 2026 papers: DOI links in publications.js
- Other milestones: user's supplied information.

The site has no analytics or tracking scripts and no submission form.

## Featured paper figures

The two featured studies include their original Figure 2, extracted without
alteration from the supplied published PDFs. Both are credited to Omara et al.
(2026) under the Creative Commons Attribution 4.0 licence, with the DOI in each
card. The other selected papers remain in the complete 56-entry bibliography.
Images are stored locally in assets/ and can be updated in publications.js.
The website corrects the fish article volume to 198 and the Ankole cattle article
volume to 149 according to the publishers; the public-facing PDF retains the
supplied CV bibliography wording.
