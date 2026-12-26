# Portfolio thumbnail provenance

All 17 cards now reference checked-in local 16:10 WebP assets.  Existing five images from PR #16 remain byte-for-byte unchanged. The three source-repository captures use actual local UI, not mockups. Public captures were taken on December 25, 2026 (America/Tijuana), without signing in or submitting any request, with no private data or photographs of identifiable people.

| Project | Asset (in public/projects) | Source and label |
| --- | --- | --- |
| eLigue | eligue.webp | Retained public landing capture from PR #16 |
| Connectados | connectados.webp | Original project-specific illustration. The public domain did not load; no invented UI. |
| MCP AutoCAD | autocad-plan.webp | Retained example drawing from the public project repository, PR #16 |
| ActiveCollab MCP | activecollab.webp | Actual signed-out local landing at the checked-out public repository head; public example tasks and a reserved `example.invalid` connector URL. “Captura local.” |
| MCP Host | mcp-host.webp | Actual local host UI, no configured remote account, no external tools invoked. “Captura local.” |
| 4n4 Cloud | 4n4-cloud.webp | Actual signed-out local landing, only synthetic auth configuration, no account created. “Captura local.” |
| Mensajería Pro | mensajeria-pro.webp | Public landing at https://mensajeriapro.vercel.app/ with explicitly illustrative message. |
| CONCAAM | concaam.webp | Public https://www.concaam.org/codigo-de-etica, avoiding homepage event photographs. |
| QommAdd | qommadd.webp | Public https://www.qommadd.com/ at 960×600, declined optional location and avoided event photographs. |
| Area 51 PV | area51.webp | Public login, empty fields with default example placeholders; crop centered around login screen. |
| Fistor Sport | fistor.webp | Retained public capture from PR #16 |
| Clínica Dental Luz | dental-luz.webp | Public https://clinicadentalluz.vercel.app/Citas/reservaciones with an empty search form; crop excludes loading header. No lookup, ID submission or patient session. |
| Nelson Bar | nelson.webp | Retained public capture from PR #16 |
| Herramientas IA Lab | ialab.webp | Retained public capture from PR #16 |
| IBFK | ibfk.webp | Public https://www.ibfk.edu.mx/, school exterior with no people visible. |
| Custos Dei | custos-dei.webp | Public https://www.custosdei.edu.mx/, only the school exterior and public headline. |
| CEIST | ceist.webp | Public https://www.ceist.edu.mx/ at 768×480; compact layout avoids event photographs. |

For the local previews only, Next's developer indicator was disabled and ActiveCollab/4n4's original public font families were loaded locally to avoid intermittent font CDN errors. No changes to those source repositories were published. The project URLs and their individual link-availability settings remain as they were in main; this PR only completes the thumbnail gallery. Mensajería Pro's public landing responded successfully during capture, but link-availability is deliberately not changed within this focused PR.

Each added image has descriptive alternative text. Badges discriminate between public and local captures, repository artwork and original illustration. The established project-specific fallback remains available if a deployed image request fails.
