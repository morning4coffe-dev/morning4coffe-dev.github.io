# Morning4coffe website

Static GitHub Pages site for Morning4coffe and its applications.

Published routes:

- <https://morning4coffe-dev.github.io/>
- <https://morning4coffe-dev.github.io/fluestic/>
- <https://morning4coffe-dev.github.io/storylines/>
- <https://morning4coffe-dev.github.io/recurrents/>
- <https://morning4coffe-dev.github.io/qr-bulk-studio/privacy/>
- <https://morning4coffe-dev.github.io/qr-bulk-studio/support/>

The site intentionally has no build step, runtime API calls, analytics, or
third-party UI dependencies. GitHub Pages serves the committed HTML, CSS, and
local artwork directly from the repository root.

Typography uses Segoe UI where available, with native system-font fallbacks.
The shared Morning4coffe header and main-site favicon use the GitHub profile
picture saved as `assets/avatar.png`; product pages retain their own app favicons.
The profile picture is served locally, not fetched from GitHub at runtime.

The shared stylesheet gives cards, document panels, screenshot frames, and
captions the same thin border, surface colors, and corner radius. Keep new
surfaces flat and in normal layout flow; interactive states use color and border
changes rather than decorative circles, shadows, rotation, or hover movement.

Panel grids use font-relative minimum widths so larger text can reflow into
fewer columns. Accent text, primary controls, and navigation use contrast-safe
colors in both themes. Preserve the sticky-header scroll offset; in short viewports,
the header scrolls normally so it does not cover the content.

Footer social icons are from [Bootstrap Icons](https://icons.getbootstrap.com/),
stored locally in `assets/social-icons.svg` under the
[MIT license](assets/bootstrap-icons-LICENSE.txt). Icon-only links retain
accessible labels and visible keyboard focus.

## Local preview

From the repository root, run:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. Changes to HTML, CSS, and images appear on refresh;
no build or deployment is needed.
