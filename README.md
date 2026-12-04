# Phoxal Studio website

The static site at [studio.phoxal.com](https://studio.phoxal.com/) presents Phoxal Studio and its Apple silicon downloads.
It uses HTML, CSS, and self-hosted Inter with its [font license](assets/inter-OFL.txt).

## Preview locally

~~~sh
python3 -m http.server 8000
~~~

Open [the homepage](http://localhost:8000/) and [the download page](http://localhost:8000/download/) from the repository root.
Review the layouts at desktop and mobile widths.
Replace screenshots with full-window captures from a tagged Studio build using the [Robot V1](https://github.com/phoxal/library/tree/v0.1.0/systems/robots/robot-v1) and [Controlled Rover](https://github.com/phoxal/examples/tree/main/robotics/controlled-rover) workflows as applicable.

## Publish and refresh downloads

[The Pages workflow](.github/workflows/pages.yml) publishes the static site and refreshes the download metadata on a schedule or by manual dispatch after a release.
It selects the latest eligible published Studio release, including alpha releases, and exposes the archive when GitHub supplies its SHA-256 digest.
The checked-in [release metadata](download/release.json) represents a local preview with no released build.
The workflow writes the live value in the Pages artifact.

GitHub Pages uses GitHub Actions as its source and `studio.phoxal.com` as the HTTPS custom domain.
Cloudflare maps `studio` to `phoxal.github.io`.
