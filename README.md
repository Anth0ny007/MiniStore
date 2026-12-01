# MiniStore

MiniStore es una tienda virtual académica desarrollada utilizando la metodología Scrum, tecnologías web y servicios de computación en la nube.

## Objetivo

Desarrollar una aplicación web funcional que permita consultar productos, administrar un carrito de compras y simular pedidos, aplicando buenas prácticas de desarrollo, control de versiones, pruebas y despliegue continuo.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js 22
- Express
- LocalStorage
- Git
- GitHub
- GitHub Projects
- GitHub Actions (pendiente de configuración)
- Azure App Service (pendiente de despliegue)

## Funcionalidades

- Página principal responsive.
- Catálogo dinámico de productos.
- Filtrado por categorías.
- Carrito de compras.
- Gestión de cantidades.
- Cálculo automático de subtotales y total.
- Persistencia del carrito mediante LocalStorage.
- Formulario de pedidos.
- API REST para la simulación de pedidos.
- Validaciones en frontend y backend.

## Requisitos

- Node.js 22.
- npm.
- Git.

## Instalación

1. Clonar el repositorio.
2. Acceder a la carpeta MiniStore.
3. Ejecutar `npm ci`.
4. Ejecutar `npm start`.
5. Abrir http://localhost:3000.

## Comandos disponibles

| Comando | Descripción |
|---|---|
| npm ci | Instalar las dependencias desde package-lock.json. |
| npm start | Iniciar el servidor. |
| npm run dev | Ejecutar el servidor en modo desarrollo. |
| npm test | Ejecutar las pruebas automatizadas. |

## Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/health | Consultar el estado de la aplicación. |
| POST | /api/orders | Procesar un pedido simulado. |

## Estrategia de ramas

| Rama | Ambiente |
|---|---|
| develop | Desarrollo (Dev). |
| qa | Control de calidad (QA). |
| main | Producción (Pro). |
| feature/* | Desarrollo de funcionalidades. |

Los cambios se integran mediante Pull Requests.

## Ambientes de despliegue

| Ambiente | App Service previsto | URL |
|---|---|---|
| Dev | MiniStore-Dev | Pendiente |
| QA | MiniStore-QA | Pendiente |
| Pro | MiniStore-Pro | Pendiente |

## Metodología Scrum

El proyecto se organiza mediante historias de usuario, tareas técnicas, criterios de aceptación y un tablero Scrum administrado con GitHub Projects.

## Pruebas

El proyecto incluye diez pruebas automatizadas para verificar la disponibilidad de la aplicación, el procesamiento de pedidos, el cálculo de precios y las validaciones del servidor.

## Alcance académico

MiniStore no utiliza una base de datos, no procesa pagos reales y no realiza envíos de productos. Todos los pedidos son simulados.

## Institución

Instituto Tecnológico de las Américas (ITLA).

Proyecto académico de Desarrollo de Software.