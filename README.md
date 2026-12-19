# Proyecto Integrador – Grupo 18

# Tyta

### Tranqui, yo te aviso.

**Materia:** Metodología de Sistemas II  
**Integrantes:**

- Priscila Arrimada
- Tomás Astudillo
- Valentina Guerrieri

## Descripción del proyecto

Tyta es una herramienta de apoyo pensada para ayudar a personas y familias a organizar las distintas responsabilidades de la vida cotidiana.

La aplicación busca centralizar documentación, vencimientos, trámites, controles y otras cuestiones importantes para el usuario. Su objetivo no es solamente ayudar a recordar qué hay que hacer, sino también facilitar la organización y anticipación de las distintas actividades.

A partir de determinados datos proporcionados por el usuario, Tyta podrá sugerir cuestiones que podría ser conveniente revisar según su situación. Estas sugerencias buscan orientar y facilitar el acceso a información relevante, sin determinar qué debe hacer una persona.

Además, el usuario podrá crear sus propios recordatorios y planificaciones para cualquier aspecto de su vida cotidiana, aunque no esté relacionado con una obligación civil.

Cuando se trate de trámites u otras gestiones, la aplicación buscará ofrecer explicaciones sencillas de los pasos a seguir y facilitar el acceso a las fuentes oficiales correspondientes.

> **Tyta: Tranqui, yo te aviso.**

## Objetivos

- Centralizar responsabilidades y actividades cotidianas.
- Facilitar la creación y administración de recordatorios y vencimientos.
- Permitir organizar objetivos mediante planificaciones y tareas.
- Ayudar a anticipar actividades que requieren varios pasos.
- Facilitar el acceso a información y fuentes confiables.
- Ofrecer una experiencia sencilla e intuitiva.

## Alcance del proyecto

La propuesta contempla tres conceptos principales:

- **Recordatorios:** permiten registrar algo que el usuario no quiere olvidar.
- **Vencimientos:** representan fechas límite que requieren atención.
- **Planificaciones:** permiten organizar un objetivo que necesita varios pasos o actividades.

Una planificación podrá generar tareas, recordatorios y vencimientos asociados.

El proyecto busca evolucionar progresivamente desde la organización personal hacia funcionalidades de planificación guiada, consulta de información externa y organización compartida.

## Estado de desarrollo

Actualmente, el proyecto cuenta con una primera versión funcional para la gestión de planificaciones.

Entre los avances realizados se encuentran:

- Implementación del modelo de dominio `Planning` y del patrón Builder.
- Persistencia de datos mediante PostgreSQL y Docker.
- Implementación del repositorio, los servicios y las rutas del backend.
- Interfaz para crear, consultar y editar planificaciones.
- Selector de categorías.
- Validaciones de formularios y mensajes de error.
- Calendario para visualizar las fechas objetivo.
- Diseño adaptable a distintos tamaños de pantalla.
- Integración entre frontend y backend.
- Pruebas automatizadas y revisión de calidad del código.

La gestión independiente de tareas, recordatorios y vencimientos se contempla para futuras etapas del desarrollo.

## Tecnologías

| Área | Tecnología |

| Frontend | React, TypeScript, Vite y CSS |
| Backend | Node.js, Express y TypeScript |
| Base de datos | PostgreSQL 16 |
| Entorno de base de datos | Docker Compose |
| Migraciones | node-pg-migrate |
| Gestor de paquetes | pnpm |
| Testing backend | Vitest y Supertest |
| Testing frontend | Vitest y Testing Library |
| Calidad del código frontend | Oxlint |
| Control de versiones | Git y GitHub |

## Estructura del proyecto

ProyectoIntegradorGrupo18/
├── backend/
│ ├── src/
│ │ ├── domain/
│ │ ├── infrastructure/
│ │ ├── migrations/
│ │ ├── repositories/
│ │ ├── routes/
│ │ ├── services/
│ │ ├── app.ts
│ │ └── server.ts
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── PlanningForm.tsx
│ │ │ ├── PlanningForm.test.tsx
│ │ │ ├── PlanningList.tsx
│ │ │ └── PlanningCalendar.tsx
│ │ ├── services/
│ │ │ ├── planningApi.ts
│ │ │ └── planningApi.test.ts
│ │ ├── types/
│ │ │ └── planning.ts
│ │ ├── utils/
│ │ │ ├── validatePlanning.ts
│ │ │ └── validatePlanning.test.ts
│ │ ├── App.tsx
│ │ ├── App.css
│ │ └── index.css
│ ├── vite.config.ts
│ └── package.json
│
├── docs/
│ └── decisiones-diseño.md
├── compose.yaml
└── README.md

## Instalación y ejecución

Esta guía explica cómo preparar el entorno de desarrollo desde cero para instalar y ejecutar Tyta.

### Requisitos previos

**1. Requisitos previos**

Antes de comenzar, es necesario instalar las siguientes herramientas:

_Git_

Permite descargar el repositorio del proyecto.

Descargar desde: https://git-scm.com/downloads

Ejecutar el instalador correspondiente al sistema operativo.

_Node.js_

Es el entorno necesario para ejecutar el backend y frontend.

Se recomienda utilizar Node.js 22.23.3, versión utilizada durante el desarrollo del proyecto.
 No obstante, no es obligatoria, ya que actualmente no se han detectado incompatibilidades con versiones más recientes de Node.js.

Sitio oficial: https://nodejs.org/en/download

Durante la instalación se incluye npm, que utilizaremos para instalar pnpm.

_pnpm_

Es el administrador de paquetes utilizado por el proyecto.

_Docker_

Permite ejecutar PostgreSQL mediante contenedores, sin necesidad de instalar PostgreSQL directamente.

Windows / macOS: https://www.docker.com/products/docker-desktop/

En Linux, instalar Docker Engine y Docker Compose siguiendo la documentación oficial: https://docs.docker.com/engine/install/

**2. Instalación de pnpm**

Una vez instalado Node.js, abrir una terminal y ejecutar:

**Nota para usuarios de Windows:**

En algunas instalaciones de Windows, PowerShell tiene una política de ejecución predeterminada que impide ejecutar scripts `.ps1`.
 Por este motivo, al intentar utilizar los comandos `npm` o `pnpm` desde PowerShell o la terminal integrada de Visual Studio Code, 
 puede aparecer un error indicando que la ejecución de scripts está deshabilitada.

Para solucionarlo, existen dos alternativas:

**Alternativa 1: Sin modificar la configuración de Windows**

Utilizar los ejecutables `.cmd`:

```powershell
npm.cmd install -g pnpm@11.5.1
pnpm.cmd -v
```

**Alternativa 2: Modificar la política de ejecución para el usuario actual**

Abrir PowerShell y ejecutar:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Confirmar el cambio cuando se solicite y reiniciar la terminal.

Luego, se podrán utilizar normalmente los comandos `npm` y `pnpm`.

**Linux / macOS (Terminal):**

npm install -g pnpm@11.5.1

Para comprobar que las instalaciones se realizaron correctamente:

node -v
npm -v
pnpm -v

La versión de pnpm debería ser 11.5.1 y la de Node.js 22.23.3(en caso de haber instalado la version que utilizamos originalmente en la app).

**3. Descargar el proyecto**

Abrir una terminal en la ubicación donde se desea guardar el proyecto y ejecutar:

git clone https://github.com/priarrimada4/ProyectoIntegradorGrupo18.git

Ingresar a la carpeta del proyecto:

cd ProyectoIntegradorGrupo18

**4. Configuración de variables de entorno**

Crear un archivo llamado .env en la raíz del proyecto, al mismo nivel que las carpetas backend y frontend.

Este archivo contiene los datos necesarios para establecer la conexión con PostgreSQL.

Ejemplo de configuración:

## Variables POSTGRES

# Configuración de Docker / PostgreSQL

POSTGRES_DB=tyta
POSTGRES_USER=tyta_user
POSTGRES_PASSWORD=CAMBIAR_POR_UNA_CONTRASENA_SEGURA

# Configuración de conexión del backend

PGHOST=127.0.0.1
PGPORT=5433
PGDATABASE=tyta
PGUSER=tyta_user
PGPASSWORD=CAMBIAR_POR_UNA_CONTRASENA_SEGURA

Las variables POSTGRES se utilizan para configurar el contenedor de PostgreSQL mediante Docker Compose. Las variables PG son utilizadas por el backend para establecer la conexión con la base de datos y ejecutar las pruebas de integración.La configuracion del backend también es necesaria para los tests que comprueban la conexión e interactúan con PostgreSQL.

**Importante:**

Reemplazar CAMBIAR_POR_UNA_CONTRASENA_SEGURA por una contraseña propia.

La contraseña utilizada en POSTGRES_PASSWORD y PGPASSWORD debe ser la misma.

Los valores de usuario, contraseña, base de datos y puerto deben coincidir con la configuración de docker-compose.yml.

El archivo .env está excluido del repositorio mediante .gitignore, por lo que cada integrante debe crearlo localmente.

No compartir ni subir credenciales reales a GitHub.

**5. Base de datos**

Iniciar Docker Desktop y esperar a que esté funcionando.

Desde la raíz del proyecto, ejecutar:

docker compose up -d

Este comando crea e inicia el contenedor de PostgreSQL. inicia el contenedor en segundo plano. 
Eso no garantiza que PostgreSQL ya esté listo para recibir conexiones cuando se ejecuten las migraciones.

para asegurarnos utilizaria la comprobación:

docker compose exec postgres pg_isready -U tyta_user -d tyta

Si responde que acepta conexiones, podemos continuar con las migraciones.

Docker Compose reconoce automáticamente compose.yaml.

Para comprobar su estado:

docker compose ps

**6. Backend**

Abrir una terminal, ingresar a la carpeta backend e instalar las dependencias:

cd backend
pnpm install --frozen-lockfile

Ejecutar las migraciones para crear las tablas de la base de datos:

pnpm exec node-pg-migrate up --migrations-dir src/migrations --envPath ../.env

Iniciar el servidor:

pnpm dev

En caso de incompatibilidad con la sintaxis de TypeScript en el modo strip-types, ejecutar:

node --experimental-transform-types src/server.ts

El backend estará disponible en:

http://localhost:3000

**7. Frontend**

Abrir una segunda terminal e ingresar a la carpeta frontend:`

cd frontend
pnpm install --frozen-lockfile

Iniciar la aplicación:

pnpm dev

El frontend estará disponible normalmente en:

http://localhost:5173

**8. Ejecución del proyecto**

Para utilizar todas las funcionalidades de Tyta es necesario mantener en funcionamiento:

Docker y el contenedor de PostgreSQL.

El servidor backend.

La aplicación frontend.

La comunicación entre frontend y backend se realiza mediante un proxy configurado en Vite para el entorno de desarrollo local.

Una vez iniciados los servicios, ingresar desde el navegador a:

http://localhost:5173

## Pruebas automatizadas y calidad del código

### Backend

Desde la carpeta `backend`:

```bash
pnpm test
```

### Frontend

Desde la carpeta `frontend`:

```bash
pnpm test
```

Se implementaron 18 pruebas automatizadas, distribuidas de la siguiente manera:

| Archivo                  | Cantidad de pruebas |
| ------------------------ | ------------------: |
| validatePlanning.test.ts |                  10 |
| PlanningForm.test.tsx    |                   3 |
| planningApi.test.ts      |                   5 |
| Total                    |                  18 |

Las pruebas contemplan casos normales, casos límite y situaciones de error.

Para analizar la calidad del código del frontend:

```bash
pnpm lint
```

Para verificar TypeScript y compilar la aplicación:

```bash
pnpm build
```

Las pruebas automatizadas del frontend pueden ejecutarse sin iniciar el backend ni la base de datos, ya que las solicitudes HTTP se simulan durante las pruebas del servicio.
