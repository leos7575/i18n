# Implementación de múltiples idiomas (i18n) en Ionic y Angular

Proyecto de práctica para la materia **Frameworks para el Desarrollo de Software**.

La aplicación demuestra cómo implementar internacionalización (**i18n**) en una aplicación creada con **Ionic v8**, **Angular**, **componentes Standalone** y **ngx-translate**. Permite cambiar el idioma de la interfaz en tiempo real entre **Español** e **Inglés** usando archivos JSON.

---

## Requisitos previos

Antes de ejecutar el proyecto, se recomienda tener instalado:

- **Node.js**
- **npm**
- **Git**
- **Ionic CLI**

Para instalar Ionic CLI globalmente:

```bash
npm install -g @ionic/cli
```

Para verificar instalaciones:

```bash
node -v
npm -v
ionic -v
git --version
```

---

## Cómo clonar el proyecto desde GitHub

```bash
git clone URL_DEL_REPOSITORIO
cd NOMBRE_DEL_PROYECTO
```

Ejemplo:

```bash
git clone https://github.com/usuario/i18n-ionic-angular.git
cd i18n-ionic-angular
```

---

## Instalar dependencias del proyecto

Después de clonar el repositorio, instala todas las dependencias:

```bash
npm install
```

---

## Librerías instaladas para i18n

Este proyecto usa las siguientes librerías para la traducción dinámica:

```bash
npm install @ngx-translate/core @ngx-translate/http-loader
```

Estas librerías permiten:

- Usar el pipe `translate`.
- Cambiar el idioma en tiempo real.
- Cargar archivos JSON desde `src/assets/i18n/`.
- Manejar diccionarios separados para cada idioma.

---

## Comandos usados para crear el proyecto desde cero

Estos comandos se usaron para crear e inicializar el proyecto:

```bash
npm install -g @ionic/cli
ionic start i18n blank --type angular
cd i18n
npm install @ngx-translate/core @ngx-translate/http-loader
ionic serve
```

> Nota: si solo estás clonando el repositorio desde GitHub, no necesitas ejecutar `ionic start`, porque el proyecto ya existe. Solo debes usar `npm install` y después `ionic serve`.

---

## Ejecutar el proyecto

Para levantar la aplicación en modo desarrollo:

```bash
ionic serve
```

Normalmente se abrirá en el navegador en:

```text
http://localhost:8100
```

---

## Estructura principal del proyecto

```text
src/
├── app/
│   ├── home/
│   │   ├── home.page.html
│   │   ├── home.page.scss
│   │   └── home.page.ts
│   ├── app.component.html
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/
│   └── i18n/
│       ├── es.json
│       └── en.json
└── main.ts
```

---

## Archivos importantes

| Archivo | Descripción |
|---|---|
| `src/main.ts` | Configura Ionic, Angular Router, HttpClient y ngx-translate. |
| `src/assets/i18n/es.json` | Diccionario de traducciones en Español. |
| `src/assets/i18n/en.json` | Diccionario de traducciones en Inglés. |
| `src/app/home/home.page.ts` | Define los idiomas disponibles y el método para cambiar idioma. |
| `src/app/home/home.page.html` | Muestra la interfaz usando el pipe `translate`, `@for` y `@if`. |
| `src/app/home/home.page.scss` | Contiene los estilos visuales de la página. |

---

## Funcionalidades implementadas

- Cambio de idioma en tiempo real.
- Traducciones cargadas desde archivos JSON.
- Uso de `@ngx-translate/core`.
- Uso de `@ngx-translate/http-loader`.
- Uso de componentes Standalone.
- Uso de sintaxis moderna de Angular:
  - `@for`
  - `@if`
- No se utiliza `IonicModule`.
- No se utilizan `*ngIf` ni `*ngFor`.
- No hay texto visible quemado directamente en el HTML.

---

## Comandos útiles

Instalar dependencias:

```bash
npm install
```

Instalar librerías de traducción:

```bash
npm install @ngx-translate/core @ngx-translate/http-loader
```

Ejecutar el proyecto:

```bash
ionic serve
```

Compilar el proyecto:

```bash
ionic build
```

Limpiar e instalar de nuevo dependencias si hay errores:

```bash
rm -rf node_modules package-lock.json
npm install
```

En Windows PowerShell, el equivalente sería:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

---

## Cómo cambiar o agregar traducciones

Los textos se modifican en los archivos:

```text
src/assets/i18n/es.json
src/assets/i18n/en.json
```

Ejemplo de clave de traducción:

```json
{
  "HOME": {
    "TITLE": "Implementación de múltiples idiomas"
  }
}
```

En el HTML se usa así:

```html
{{ 'HOME.TITLE' | translate }}
```

---

## Autor

**Leonardo Delgado Esparza**

---

## Materia

**Frameworks para el Desarrollo de Software**

---

## Tema

**Implementación de múltiples idiomas (i18n) en arquitecturas modernas**
