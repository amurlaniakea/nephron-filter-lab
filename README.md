<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Nephron-Filter-Lab

**MagoPredator** **SPAIN**

![Nephron-Filter-Lab Screenshot](assets/images/screenshot.png)

Simulación interactiva ligera y sin dependencias externas de la **dinámica del filtrado glomerular (TFG / GFR)** en la nefrona, gobernada por las **fuerzas de Starling** y evaluada línea a línea en JavaScript puro.

Autor: Pedro Sordo Martínez `<amurlaniakea@gmail.com>`
Licencia: `AGPL-3.0-or-later`

## Qué simula y enfoque didáctico

- **Barrera de filtración glomerular:** paso de eritrocitos, proteínas plasmáticas, glucosa, agua e iones a través del capilar glomerular hacia el espacio de Bowman.
- **Ecuaciones de Starling en vivo:** cálculo explícito de `deltaP`, `deltaPi`, presión neta de filtración (`NFP`) y tasa de filtración glomerular (`GFR`) actualizando cada línea en tiempo real al mover los controles.
- **Escenarios fisiológicos y patológicos:** estado fisiológico normal, hipertensión glomerular, síndrome nefrótico y caída de presión neta / hipofiltración.

Ejecución local de pruebas y servidor estático:
- Pruebas unitarias: `node --test tests/*.test.js`
- Servidor local: `python3 -m http.server 8000`

## Desarrollo y despliegue

- Trabajo mediante ramas y parches numerados bajo `AGPL-3.0-or-later`.
- Despliegue automático en GitHub Pages tras pasar las pruebas en Node 22.

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)