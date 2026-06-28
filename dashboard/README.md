# AutOps Dashboard Prototype

This is a dependency-free static dashboard surface for early visual direction and pixel testing.

Run locally:

```text
python3 -m http.server 4173 --directory dashboard
```

Open:

```text
http://localhost:4173
```

## Pixel Test

Current checked screenshots:

```text
artifacts/pixel-test/dashboard-desktop-1440x900-v2.png
artifacts/pixel-test/dashboard-mobile-390x844-v2.png
```

Checked dimensions:

- Desktop: `1440x900`
- Mobile: `390x844`

The current pass confirms:

- No document-level horizontal overflow.
- No impossible section overlaps.
- Nonblank render.
- Mobile content fits after responsive table/topology fixes.

The mobile nav intentionally scrolls horizontally inside its own rail.
