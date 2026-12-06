# AlcaNox — Digital Forensics

Carpeta independiente y bilingüe para el subdominio de investigación forense digital. La página en español está en `index.html`; la versión en inglés está en `en/index.html`. Ambas comparten la identidad negra de AlcaNox, la lupa matemática animada y el pie de página original.

## Vista local

Desde esta carpeta:

```powershell
py -m http.server 4175
```

Luego abrir `http://127.0.0.1:4175/` para español o `http://127.0.0.1:4175/en/` para inglés.

## Publicación del subdominio

Subir el contenido de esta carpeta directamente al directorio público del subdominio. La página no necesita compilación ni dependencias externas.

El subdominio previsto es `https://forense.alcanox.com/`. Antes de publicarlo, crear el subdominio y confirmar que las páginas de contacto en español e inglés apuntan a sus rutas correctas de AlcaNox.

## Contenido

- `index.html`: página en español.
- `en/index.html`: página en inglés.
- `styles.css`: composición original del hero y responsive.
- `script.js`: menú móvil y revelado progresivo.
- `assets/`: logo y fuentes locales usadas por la página.
- `.htaccess`: ajustes básicos para Apache.
