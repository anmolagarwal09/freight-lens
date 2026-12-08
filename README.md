# Freight Lens

Shipping reliability analysis and Tableau dashboard. A project by Anmol Agarwal.

## Problem

Shipping records made it difficult to compare delays across destinations and services.

## What I did

Analyzed 28,965 completed or closed orders across 154 countries and built destination, service, and monthly trend views.

## Result

57.4% of retained orders exceeded scheduled shipping time. This identifies patterns, not the causes of delays.

## Explore

[View the project](https://anmol-agarwal.com/projects/freight-dashboard.html) · [Portfolio](https://anmol-agarwal.com/)

## Tools and methods

Tableau; data preparation; JavaScript preview.

## Files

- [Global_Freight_Shock_Dashboard.twbx](deliverables/Global_Freight_Shock_Dashboard.twbx)

## Open the dashboard

Open the `.twbx` workbook in a compatible Tableau application. For the existing browser preview, serve this repository root and open `/preview/freight-dashboard.html`:

```sh
python3 -m http.server 8000
```

The CSV has order IDs, countries, shipping modes, dates, status, and transit/delay measures. It excludes customer names, contact information, addresses, and payment details. The raw-data cleaning script has not been located; the cleaned dataset and existing preview are included without inventing a reconstruction. Confirm original dataset redistribution terms before making this repository public.
