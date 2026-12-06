# Histon Massage & Holistic Care website

A plain HTML/CSS website. There's nothing to install or build: GitHub Pages serves these files exactly as they are.

## Putting it live (replacing the current site)

1. Open the repository that currently runs histonmassage.co.uk on GitHub.
2. Delete the old files (`index.html`, `about.html`, `contact.html`, `faq.html`, old images and stylesheets). **Keep the existing `CNAME` file if there is one.** This folder also includes a `CNAME` containing `histonmassage.co.uk`, so either one works.
3. Click **Add file → Upload files** and drag in everything from this folder, including the `assets` and `blog` folders. (On a Mac, press Cmd+Shift+. in Finder to see the hidden `.nojekyll` file. It's optional, but it helps.)
4. Commit the changes. The new site appears at https://histonmassage.co.uk within a few minutes.
5. In the repository's **Settings → Pages**, check that the custom domain still shows `histonmassage.co.uk` and that **Enforce HTTPS** is ticked.

The old page addresses (`about.html`, `contact.html`, `faq.html`) still exist, so any old links keep working.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Treatments ("How I can help") |
| `neck-and-shoulder.html` | Neck and shoulder problems |
| `persistent-pain.html` | Persistent pain and complex problems |
| `runners.html` | Massage for runners |
| `how-it-works.html` | How treatment works |
| `about.html` | About Jan, including qualifications |
| `blog.html` and `blog/` | Blog list and posts |
| `faq.html` | FAQ |
| `contact.html` | Contact and booking |
| `privacy.html` | Privacy notice |
| `404.html` | "Page not found" page |

## Editing text

Open any `.html` file on GitHub, click the pencil icon, change the words between the tags, and commit. Avoid changing anything inside `< >` brackets unless you're sure.

The phone number and email address appear at the bottom of every page. If they change, use the search in GitHub (or a text editor's "find and replace across files") to update every page.

## Adding a blog post

1. Copy `blog/_post-template.html` to a new file, e.g. `blog/my-new-post.html`. Use lowercase letters and hyphens only.
2. Change the title, date and text. Put a photo in `assets/img/` and change the image line to use it.
3. Add the post to `blog.html` by copying one of the existing `<article class="post-row">…</article>` blocks and editing it.
4. Optionally add it to `sitemap.xml`.

## Photos

All photos are in `assets/img/`, resized and stripped of location data. To swap a photo, upload a new one with the **same file name**. Keep photos under about 1400 pixels wide so pages load quickly.

## Fonts

Fraunces and Karla are hosted inside the site (`assets/fonts/`) under the SIL Open Font License, so no visitor data goes to Google.

## Search engines and AI assistants

These files help Google, Bing and AI assistants (ChatGPT, Claude, Perplexity, Gemini) understand the business and its local area:

- `robots.txt` explicitly allows search engines and AI search crawlers, and points to the sitemap.
- `sitemap.xml` lists every page.
- `llms.txt` is a plain summary of the business for AI tools. Update it if treatments, contact details or the area change.
- Each page carries hidden structured data (schema.org): the business with its local area and treatments, Jan's profile, the FAQ, the specialist services and the blog posts.

What makes the biggest difference for local and AI search happens off the website:

1. **Google Business Profile.** Create or claim it, add this website, choose categories such as Massage therapist and Sports massage therapist, add photos, and ask happy clients for reviews.
2. **Bing Places for Business.** ChatGPT's search relies heavily on Bing, so claim the listing there too.
3. **Google Search Console and Bing Webmaster Tools.** Add histonmassage.co.uk and submit `https://histonmassage.co.uk/sitemap.xml`.
4. **Keep details identical everywhere.** Use the same name, area, phone number and website on Google, Bing, Facebook, Instagram and any professional directories.
