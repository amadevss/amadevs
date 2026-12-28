## Regla de oro: el VPS no compila

- Este repo se publica como imagen: la compila GitHub Actions, la guarda en ghcr.io y Coolify solo la descarga. No crear en Coolify apps que compilen desde el repositorio.
- GitHub Actions gratis da 2,000 minutos al mes para todos los repos privados juntos: compilar solo al llegar a main (o a mano), cancelar corridas viejas, usar caché y no compilar por cambios de documentación.
