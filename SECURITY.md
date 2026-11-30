# Security Policy

## Supported versions

Only the latest release on `main` is supported with security updates.

## Reporting a vulnerability

Please do not open a public issue. Email **muhammedfaizankhan525@gmail.com** with:

- a description of the issue and its impact
- steps to reproduce
- the browser and OS you used

You can expect an acknowledgement within a few days. Please give us reasonable time to ship a fix before any public disclosure.

## What Medigyo stores

Medigyo is a client-only app. Medicine lists, family member names and scan history are kept in `localStorage` on the user's device. There is no account, backend or analytics, and no medicine data is ever uploaded.

Nearby-pharmacy lookup is the only outbound network call (OpenStreetMap Overpass / Nominatim) and it sends only the user's approximate coordinates, never medicine data.

If you find a way to leak stored medicine data off the device, that is treated as a high-severity issue.

## Scope

In scope:

- data exfiltration from `localStorage`
- injection through OCR text, typed medicine names or translation strings
- service-worker cache poisoning
- dependency vulnerabilities with a practical exploit path

Out of scope:

- medical inaccuracy reports (open a regular issue instead)
- missing headers that have no practical impact
- reports generated only by an automated scanner
