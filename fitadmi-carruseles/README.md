# FitAdmi — Generador de Carruseles de Instagram (4:5)

Proyecto aislado para diseñar y exportar múltiples carruseles de Instagram (`1080×1350px`) sin mezclar dependencias de Playwright con el código de producción de FitAdmi.

## Estructura

```text
fitadmi-carruseles/
├── assets/                 # Logos oficiales de FitAdmi
├── shared/                 # styles.css compartido (tokens, grillas, márgenes seguros >= 80px)
├── carruseles/
│   ├── carrusel-01/
│   │   ├── slides/         # Placas HTML (01-portada.html ... 09-cta.html)
│   │   └── export/         # PNGs exportados automáticamente
│   └── carrusel-02/        # Próximos carruseles...
├── export.mjs
└── package.json
```

## Cómo exportar

Exportar un carrusel específico (alta resolución `2x`):
```powershell
npm run export -- carrusel-01
```

Exportar todos los carruseles dentro de `carruseles/`:
```powershell
npm run export:all
```

Exportar a resolución exacta `1080×1350` (`1x`):
```powershell
npm run export -- carrusel-01 --scale=1
```

## Cómo agregar un nuevo carrusel

1. Creá una carpeta nueva, por ejemplo `carruseles/carrusel-02/slides/`.
2. Enlazá los estilos compartidos y logos con rutas relativas:
   - `../../../shared/styles.css`
   - `../../../assets/logotipo.png` (tema Grafito `#121417`)
   - `../../../assets/logotipotemaclaro.png` (tema Claro `#F8F9FA`)
3. Corré `npm run export -- carrusel-02` para generar los PNGs en `carruseles/carrusel-02/export/`.
