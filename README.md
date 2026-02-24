# 🎮 LoL Tracker (Backend)

¡Hola! Bienvenido al "motor" de mi LoL Tracker. 

Este es un proyecto personal que armé para entender cómo funciona realmente internet por atrás y cómo se comunican las aplicaciones con bases de datos gigantes, en este caso, los servidores oficiales de Riot Games. 

En lugar de depender de páginas como OP.GG, decidí construir mi propia API desde cero para buscar jugadores, ver sus rangos y analizar su historial de partidas.

## 🛠️ ¿Qué tecnologías usé?

Para construir este servidor utilicé:
* **Node.js & Express:** Para levantar el servidor y crear las rutas de la API.
* **Axios:** Para hacer las peticiones HTTP a los servidores de Riot Games de forma asíncrona.
* **CORS:** Para permitir que mi Frontend en React pueda comunicarse con este Backend sin que el navegador lo bloquee.
* **Dotenv:** Para manejar variables de entorno y mantener mi API Key de Riot 100% segura y fuera de GitHub.

## 🚀 ¿Qué hace exactamente esta API?

El servidor tiene dos rutas principales que hacen todo el trabajo sucio:

1. `/api/jugador/:nombre/:tag`
   * Convierte el Riot ID del jugador en un **PUUID universal**.
   * Viaja a los servidores de la región y trae el nivel y la foto de perfil.
   * Consulta la API de Ligas, filtra para encontrar las colas de **Solo/Dúo** y devuelve el Rango (Ej: Platino I), los LP y calcula el Winrate actual.

2. `/api/historial/:nombre/:tag?inicio=0&cantidad=10`
   * Trae el historial de partidas del jugador usando **paginación dinámica** (Query Params) para no sobrecargar el servidor de Riot.
   * Entra a cada partida individualmente, extrae a los 10 jugadores, sus ítems, KDA, duración de la partida y qué equipo ganó.
   * Calcula el score global de la partida (Asesinatos totales del equipo Rojo vs Azul).


## 💻 ¿Querés correrlo en tu máquina?

Si querés probar este backend localmente, seguí estos pasos: 

1. Cloná este repositorio:
   ```bash
   git clone [https://github.com/ValentinSetti/tracker-lol-backend.git](https://github.com/ValentinSetti/tracker-lol-backend.git)
2. Instalá las dependencias:
   ```bash
    npm install
4. El paso de Seguridad: Vas a notar que falta un archivo. Creá un archivo llamado .env en la raíz del proyecto y agregá tu propia llave de Riot Games así:
   ```bash
    RIOT_API_KEY=tu_llave_de_desarrollador_aca
6. Prendé el servidor:
   ```bash
    node index.js

El servidor va a arrancar en http://localhost:3000 y ya va a estar listo para recibir peticiones.

para conseguir la key de riot tenes que ingresar a este link: https://developer.riotgames.com/
