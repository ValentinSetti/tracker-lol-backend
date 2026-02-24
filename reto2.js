const axios = require('axios');
require('dotenv').config();
const apiKey = process.env.RIOT_API_KEY;

async function buscarMiKDA() {
    try {
        // Usamos la misma partida y tu PUUID real
        const idPartida = "LA2_1572773205";
        const miPuuid = "7TLK4dp1G2rMIt3A6B8EM2yJvTuR_vlt2KtY_XixuIOVT5GUp5HfNM0IbBj_2LR0f1Ji-GEi6tc3Zw";

        console.log(`Buscando a Guillote en la partida ${idPartida}...`);

        const respuesta = await axios.get(
            `https://americas.api.riotgames.com/lol/match/v5/matches/${idPartida}`, 
            { headers: { 'X-Riot-Token': apiKey } }
        );

        // 1. Abrimos la caja principal y sacamos la lista de los 10 jugadores
        const los10Jugadores = respuesta.data.info.participants;

        // 2. El Reto: Usar el sabueso .find()
        // La lógica es: "Revisá cada 'jugador', y traeme aquel cuyo 'jugador.puuid' sea igual a 'miPuuid'"
        // En JavaScript, para comparar si dos cosas son exactamente iguales se usa el triple igual (===)
        const misDatos = los10Jugadores.find(jugador => jugador.puuid === miPuuid);

        // 3. El Reto Final: Extraer el KDA
        // Ahora que "misDatos" tiene tu caja personal, sacá tus stats.
        // Riot las llama: kills, deaths y assists
        const asesinatos = misDatos.kills;
        const muertes = misDatos.deaths;
        const asistencias = misDatos.assists;

        console.log("¡Te encontré en la partida!");
        console.log(`Tu KDA fue: ${asesinatos} / ${muertes} / ${asistencias}`);

    } catch (error) {
        console.error("Algo falló:", error.response ? error.response.status : error.message);
    }
}

buscarMiKDA();