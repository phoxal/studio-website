# Phoxal Studio website

This repository hosts the Phoxal Studio product homepage and downloads at [studio.phoxal.com](https://studio.phoxal.com/).
The pages use HTML, CSS, the Phoxal Kinetic wordmark and self-hosted Inter.
The Inter license is included in `assets/inter-OFL.txt`.

## Preview

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.
Review the homepage and download page at desktop and mobile widths.

Use full-window screenshots from the current public Studio version and Projects from [Phoxal Examples](https://github.com/phoxal/examples).
Capture Component Design, System Assembly, Library, Develop, a running simulation and Scenario results.
Use one screenshot in the first viewport below the homepage introduction and caption the remaining examples where they explain the workflow.

## Deployment

GitHub Pages publishes the static files using `.github/workflows/pages.yml`.
The workflow also refreshes download metadata on a schedule and can be dispatched immediately after a Studio release.
It selects the latest published eligible release by publication time, including V1 alpha releases, and only displays the Apple silicon archive when GitHub includes a SHA-256 digest.
GitHub supplies the version, publication date, size, checksum and versioned download and release-note URLs.
The placeholder `download/release.json` in git represents a local preview with no released build.
The workflow writes the live value into the deployment artifact.

Select **GitHub Actions** as the Pages source, configure `studio.phoxal.com` as the Pages custom domain and enable HTTPS once GitHub validates DNS.
Cloudflare maps `studio` to `phoxal.github.io`.
