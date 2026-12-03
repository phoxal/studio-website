# Phoxal Studio website

This repository hosts the Phoxal Studio product homepage and downloads at [studio.phoxal.com](https://studio.phoxal.com/).
The pages use HTML, CSS, the Phoxal Kinetic wordmark and self-hosted Inter.
The Inter license is included in `assets/inter-OFL.txt`.

## Preview

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.
Review the homepage and download page at desktop and mobile widths.

The homepage shows six full-window captures from the `v1.0.0-alpha.1` Studio build.
Robot V1 illustrates System Assembly, Library and Develop, while Controlled Rover illustrates interactive simulation and Scenario results.
The STEP round-trip qualification plate illustrates Component Design and the CAD Timeline.
Refresh the captures from tagged builds using the same workflows. [Robot V1](https://github.com/phoxal/library/tree/v0.1.0/systems/robots/robot-v1) · [Controlled Rover](https://github.com/phoxal/examples/tree/main/robotics/controlled-rover)

## Deployment

GitHub Pages publishes the static files using `.github/workflows/pages.yml`.
The workflow also refreshes download metadata on a schedule and can be dispatched immediately after a Studio release.
It selects the latest published eligible release by publication time, including V1 alpha releases, and only displays the Apple silicon archive when GitHub includes a SHA-256 digest.
GitHub supplies the version, publication date, size, checksum and versioned download and release-note URLs.
The placeholder `download/release.json` in git represents a local preview with no released build.
The workflow writes the live value into the deployment artifact.

Select **GitHub Actions** as the Pages source, configure `studio.phoxal.com` as the Pages custom domain and enable HTTPS once GitHub validates DNS.
Cloudflare maps `studio` to `phoxal.github.io`.
