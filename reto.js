const axios = require('axios');
require('dotenv').config();
const apiKey = process.env.RIOT_API_KEY;

async function verDetallePartida() {
    try {
        // 1. Elegimos UNA de las partidas de tu lista anterior (copié la primera de tu captura)
        const idPartida = "LA2_1572773205";

        console.log(`Abriendo la caja negra de la partida ${idPartida}...`);

        // 2. El Reto: Inyectar el idPartida en la URL
        const respuesta = await axios.get(
            `https://americas.api.riotgames.com/lol/match/v5/matches/${idPartida}`, 
            {
                headers: {
                    'X-Riot-Token': apiKey
                }
            }
        );

        // 3. El Reto de Navegación JSON: 
        // Riot guarda los detalles en respuesta.data.info
        // Extraé el modo de juego (gameMode) y la duración (gameDuration)
        const modoJuego = respuesta.data.info.gameMode;
        const duracionSegundos = respuesta.data.info.gameDuration;
        const rank = respuesta.data.info.queueId;
        console.log("¡Datos extraídos con éxito!");
        console.log(`Modo de juego: ${modoJuego}`);
        console.log(`Duración: ${duracionSegundos} segundos`);
        console.log(`Modo de juego: ${rank}`);

    } catch (error) {
        console.error("Algo falló:", error.response ? error.response.status : error.message);
    }
}

verDetallePartida();