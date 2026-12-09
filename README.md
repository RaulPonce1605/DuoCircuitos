# DuoCircuitos

App de aprendizaje gamificado de circuitos eléctricos para web, iOS y Android: un camino de lecciones cortas con ejercicios teóricos y de cálculo, tutor con IA, EXP, rachas y ligas.

La guía completa del producto, el stack y las reglas está en [`CLAUDE.md`](CLAUDE.md). Las decisiones de diseño, con sus alternativas, están en [`docs/bitacora-decisiones.md`](docs/bitacora-decisiones.md).

## Rediseño DuoCircuitos (en curso)

| Parte | Estado |
|---|---|
| Bitácora de decisiones y tareas en `task.md` | Hecho |
| Identidad: nombre, logo, paleta y mascota | Hecho: logo SVG, paleta violeta y ámbar, robot Volti y 4 personajes ([tokens](docs/diseno/tokens.md)) |
| Fórmulas y animaciones | Hecho: `Formula` y `RichText` (fracciones apiladas, subíndices, unidades) y entradas, pulso y barra de progreso animados |
| Test de nivel (backend) | Hecho: `GET/POST /placement` ubica al alumno ([diseño](docs/diseno/onboarding.md)) |
| Diagramas y pasos en cálculos | Hecho: `diagrama` y `pasos` en ejercicios numéricos ([formato](contenido/README.md)) |
| Onboarding en la app | Hecho: bienvenida con Volti, "sé poco / algo / mucho" y test de nivel (`/bienvenida`) |
| Temario en tres secciones con diagramas | Hecho: 16 unidades y 34 lecciones (CD básica, CD análisis, RC/RL y CA), diagrama y pasos en cada cálculo ([camino](contenido/camino.yaml)) |
| Superusuario de demo | Hecho: `uv run python -m app.seed_superuser` crea una cuenta con todo el camino desbloqueado y energía infinita (datos en `backend/.env`) |
| Retroalimentación paso a paso | Hecho: al Comprobar se ven los pasos con fórmulas, Volti celebra o se pone triste, mensajes de ánimo y el diagrama del circuito en cada cálculo |
| Pantalla "Aprende" | Hecho: antes de cada una de las 34 lecciones, tarjetas con concepto, fórmula, dibujo y ejemplo resuelto (`aprende` en el [formato](contenido/README.md)); se reabren con el ícono del libro y no gastan energía |
| Unidad 1 desde los apuntes | Hecho: resistencias y fuentes, Ley de Ohm y potencia; ejercicios de concepto primero y de cálculo al final en todas las lecciones |
| Ejemplos resueltos paso a paso | Hecho: 32 ejemplos, al menos dos por unidad, que se reproducen como timelapse (de la Ley de Ohm a la potencia en CA), con circuito iluminado, tabla de R, V, I y P, notas como τ o el factor de potencia, y gráfica ([formato](contenido/README.md)) |

## Organización del repo

| Carpeta | Qué contiene | Guía |
|---|---|---|
| `app/` | App Expo (React Native + Expo Router, TypeScript) | [`app/CLAUDE.md`](app/CLAUDE.md) |
| `backend/` | API FastAPI + PostgreSQL | [`backend/CLAUDE.md`](backend/CLAUDE.md) |
| `contenido/` | Temario: lecciones y ejercicios en Markdown | [`contenido/README.md`](contenido/README.md) |
| `docs/referencias/` | Capturas de referencia (solo local, no se versionan) | — |

## Flujo de trabajo

1. Actualiza `main`: `git switch main && git pull`.
2. Crea tu rama: `git switch -c feature/<descripcion-corta>`.
3. Commits convencionales: `feat(backend): ...`, `fix(app): ...`, `feat(contenido): ...`.
4. Pasa lint y pruebas del módulo.
5. Sube la rama y abre un PR a `main`. Otro integrante lo revisa y lo aprueba.

Nunca se hace commit directo a `main`.

## Despliegue en Azure

| Parte | Servicio de Azure | Costo aproximado |
|---|---|---|
| Base de datos | PostgreSQL Flexible Server (B1ms; si la suscripción no lo permite, B2s), 32 GB, East US 2 | $12 a $30 USD al mes |
| Backend | Container Apps (imagen de `backend/Dockerfile`: migraciones, temario y API) | $0 a $5 USD al mes |
| Imágenes | Container Registry Basic | unos $5 USD al mes |
| App web | Static Web Apps, plan Free | $0 |

Todo queda en el grupo de recursos `duocircuitos-rg`. Azure cobra por hora: un día cuesta alrededor de $1 USD.

Despliegue actual: app web en https://brave-beach-0aad2d70f.6.azurestaticapps.net y API en https://duocircuitos-api.mangohill-90e63eb0.eastus2.azurecontainerapps.io (docs en `/docs`).

1. Instala Azure CLI (`winget install -e --id Microsoft.AzureCLI`), abre Docker Desktop e inicia sesión con `az login`.
2. Desde la raíz del repo: `powershell -ExecutionPolicy Bypass -File infra/azure/deploy.ps1`
3. Al final imprime la URL de la app web y de la API.

- La contraseña de la base y el `JWT_SECRET` se generan solos y se guardan en `infra/azure/.env` (no se versiona) y como secretos del Container App. Nunca en el repo.
- Tutor y asesor con IA (opcional): agrega `LLM_PROVIDER`, `LLM_MODEL` y `LLM_API_KEY` a `infra/azure/.env` antes de correr el script; la llave se guarda como secreto del Container App.
- Usuario demo con todo desbloqueado (opcional): agrega `SUPERUSER_EMAIL` y `SUPERUSER_PASSWORD` a `infra/azure/.env` y vuelve a correr el script; el backend lo crea al arrancar.
- El script se puede volver a correr para publicar cambios: reutiliza los mismos recursos.
- La app en el celular (Expo Go) usa la API desplegada con `EXPO_PUBLIC_API_URL=<URL de la API>` en `app/.env`.
- Para dejar de pagar: `az group delete -n duocircuitos-rg --yes`

## Instalación del entorno

### 1. Qué hay que instalar

Cada integrante necesita 6 herramientas. Python 3.12 no se instala por separado: lo instala uv.

| Herramienta | Versión mínima | Para qué sirve |
|---|---|---|
| Git | 2.40 | Control de versiones, ramas `feature/*` y PRs |
| GitHub CLI (`gh`) | 2.40 | Clonar, abrir y revisar PRs desde la terminal |
| Node.js (LTS) | 20 | Correr Expo y la app (incluye `npm`) |
| uv | 0.5 | Manejar Python 3.12 y las dependencias del backend |
| Docker Desktop | 4.30 (Compose v2) | Levantar PostgreSQL y el backend con `docker compose` |
| VS Code | reciente | Editor del equipo, con Claude Code |

Para probar en el teléfono: la app **Expo Go** (App Store / Google Play). Los emuladores (Android Studio, Xcode) son opcionales.

### 2. Requisitos del sistema

| Sistema | Versión | Requisito extra |
|---|---|---|
| Windows | 10 22H2 u 11, 64 bits | WSL 2 y virtualización activada en BIOS (para Docker) |
| macOS | 13 Ventura o superior | Homebrew instalado |
| Linux | Ubuntu 22.04+ o equivalente | `curl` y permisos de `sudo` |

Mínimo 8 GB de RAM y 15 GB libres: Docker y el bundler de Expo consumen bastante.

Antes de instalar, revisa qué tienes ya. Si una herramienta responde con una versión igual o mayor a la mínima, sáltate su paso:

```
git --version
gh --version
node --version
npm --version
uv --version
docker --version
docker compose version
code --version
```

### 3. Instalación paso a paso

Instala solo lo que te falte. Al terminar, **cierra y vuelve a abrir la terminal** para que se actualice el PATH.

#### Windows (PowerShell)

1. Activa WSL 2 (requerido por Docker). Abre PowerShell **como administrador**, ejecuta esto y reinicia:

   ```
   wsl --install
   ```

2. Instala las herramientas con winget (PowerShell normal):

   ```
   winget install -e --id Git.Git
   winget install -e --id GitHub.cli
   winget install -e --id OpenJS.NodeJS.LTS
   winget install -e --id astral-sh.uv
   winget install -e --id Docker.DockerDesktop
   winget install -e --id Microsoft.VisualStudioCode
   ```

3. Abre Docker Desktop una vez, acepta los términos y espera a que diga *Engine running*.

#### macOS (Terminal)

```
brew install git gh node uv
brew install --cask docker visual-studio-code
```

Abre Docker Desktop una vez desde Aplicaciones y espera a que arranque.

#### Linux (Ubuntu / Debian)

```
sudo apt update && sudo apt install -y git gh
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
curl -LsSf https://astral.sh/uv/install.sh | sh
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

Cierra sesión y vuelve a entrar para usar `docker` sin `sudo`. VS Code se instala desde [code.visualstudio.com](https://code.visualstudio.com/).

#### Todos los sistemas: Python, Git y GitHub

```
uv python install 3.12
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
gh auth login
```

En `gh auth login` elige *GitHub.com*, *HTTPS* y *Login with a web browser*. El correo de Git debe ser el mismo de tu cuenta de GitHub para que tus commits aparezcan a tu nombre.

### 4. VS Code y Claude Code

```
code --install-extension anthropic.claude-code
code --install-extension ms-python.python
code --install-extension charliermarsh.ruff
code --install-extension ms-python.mypy-type-checker
code --install-extension dbaeumer.vscode-eslint
code --install-extension expo.vscode-expo-tools
code --install-extension ms-azuretools.vscode-docker
code --install-extension redhat.vscode-yaml
```

| Extensión | Para qué |
|---|---|
| Claude Code | Programar con Claude guiado por los `CLAUDE.md` |
| Python, Ruff, Mypy | Backend: autocompletado, lint y tipos |
| ESLint, Expo Tools | App: lint y autocompletado de `app.json` |
| Docker | Ver y controlar los contenedores |
| YAML | Validar `camino.yaml` y el frontmatter de lecciones |

Si también quieres Claude Code en la terminal:

- Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`
- macOS / Linux: `curl -fsSL https://claude.ai/install.sh | bash`

Abre **la carpeta raíz** `proyectofinalcircuitos` en VS Code (no `app/` ni `backend/` sueltas). Así Claude lee el `CLAUDE.md` raíz y el del módulo en el que trabajes, y aplica los permisos de `.claude/settings.json`. Pídele las tareas usando los checklists de cada módulo ("nuevo endpoint", "nueva pantalla", "nuevo tipo de ejercicio", "nueva lección de contenido").

### 5. Preparar el proyecto

Los pasos 3 a 5 funcionan cuando ya existan `backend/pyproject.toml`, `app/package.json` y `docker-compose.yml`. Hoy el repo solo tiene la estructura y las guías.

1. Clona el repo ([github.com/RaulPonce1605/DuoCircuitos](https://github.com/RaulPonce1605/DuoCircuitos)) en una carpeta llamada `proyectofinalcircuitos` y entra a ella:

   ```
   gh repo clone RaulPonce1605/DuoCircuitos proyectofinalcircuitos
   cd proyectofinalcircuitos
   ```

2. Crea tu `.env` a partir del ejemplo y pide los valores secretos al equipo (nunca por el repo):

   ```
   cp backend/.env.example backend/.env
   ```

   En PowerShell: `Copy-Item backend/.env.example backend/.env`

3. Base de datos y backend:

   ```
   docker compose up -d db
   cd backend
   uv sync
   uv run alembic upgrade head
   uv run fastapi dev app/main.py
   ```

4. App (en otra terminal):

   ```
   cd app
   npm install
   npx expo start
   ```

   Presiona `w` para abrir en el navegador o escanea el QR con Expo Go. El teléfono y la computadora deben estar en la misma red Wi-Fi.

5. Todo con Docker (alternativa al paso 3): `docker compose up -d`

6. Demo con todo desbloqueado: llena `SUPERUSER_EMAIL` y `SUPERUSER_PASSWORD` en `backend/.env` (nunca en el repo) y, con la base migrada, ejecuta en `backend/`:

   ```
   uv run python -m app.content_import
   uv run python -m app.seed_superuser
   ```

   Inicia sesión con ese correo: el camino completo está disponible, la energía no baja y no pide el test de nivel. El comando se puede repetir; si cambias la contraseña en `.env`, la actualiza.

### 6. Verificación

- [ ] `uv python find 3.12` devuelve una ruta
- [ ] `docker run --rm hello-world` imprime *Hello from Docker!*
- [ ] `gh auth status` dice *Logged in*
- [ ] `node --version` es 20 o mayor
- [ ] VS Code abre la carpeta raíz y Claude Code responde

### 7. Problemas comunes

| Síntoma | Solución |
|---|---|
| `uv` o `node` *no se reconoce como comando* | Cierra y abre la terminal (o VS Code completo) para recargar el PATH |
| Docker: *WSL 2 installation is incomplete* | `wsl --update` como administrador y reinicia |
| Docker: *virtualization not enabled* | Activa VT-x / AMD-V (SVM) en la BIOS |
| PowerShell: *la ejecución de scripts está deshabilitada* | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Expo Go no conecta con la PC | Misma Wi-Fi; si no, `npx expo start --tunnel` |
| Puerto 5432 ocupado | Hay otro PostgreSQL corriendo: deténlo o cambia el puerto en `docker-compose.yml` |
| Commits sin tu foto en GitHub | El `user.email` de Git no coincide con tu cuenta de GitHub |
