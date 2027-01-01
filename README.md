# Portfolio Site

Version one of my portfolio site (WIP)

## Hosting

- The app is hosted on [Netlify](https://brave-rosalind-838590.netlify.app/)

## Run the app

- git clone `develop` branch
- cd into the portfolio directory
- use Node 22.12+ or 24+
- run `yarn` and `yarn start` to install all packages and run the app.

## Releasing

Pull requests collect in `develop` without changing the live site. To publish them all at once, open **Actions > Release** on GitHub, choose **Run workflow** and keep the branch set to `develop`. Pick patch for fixes, minor for new features, or major for big or breaking changes; the first release is `v1.0.0`. It runs the checks, moves `main` up to `develop` and lists what went out. Netlify then publishes `main`.

## The old site

The header links to the site's design from before the December 2026 redesign. It
lives in `public/classic` as finished files and is not rebuilt with the app, so
changes to the wording here do not reach it. It was built from commit `8884dbf`
with Node 16 and `PUBLIC_URL=/classic`, after adding the link back, hiding it
from search engines, compressing its images, sharing `/Resume.pdf` and updating
its wording to match this site.
