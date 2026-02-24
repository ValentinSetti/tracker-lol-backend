const axios = require('axios');
require('dotenv').config();
const apiKey = process.env.RIOT_API_KEY;

async function historialCompleto() {
    try {
        const miPuuid = "7TLK4dp1G2rMIt3A6B8EM2yJvTuR_vlt2KtY_XixuIOVT5GUp5HfNM0IbBj_2LR0f1Ji-GEi6tc3Zw";
        
        // Esta es la lista de tus 5 partidas (las que sacamos en el Reto 3)
        const misPartidas = [
            'LA2_1572773205',
            'LA2_1572769484',
            'LA2_1572766765',
            'LA2_1572766218',
            'LA2_1572655699'
        ];

        console.log("Analizando tus últimas 5 partidas...\n");

        // 1. El Bucle: Le decimos a Node "Por cada idPartida adentro de la lista misPartidas, hacé lo siguiente:"
        for (const idPartida of misPartidas) {

            // 2. Inyectamos la variable del bucle en la URL para ir a buscar esa partida específica
            const respuesta = await axios.get(
                `https://americas.api.riotgames.com/lol/match/v5/matches/${idPartida}`, 
                { headers: { 'X-Riot-Token': apiKey } }
            );

            const los10Jugadores = respuesta.data.info.participants;

            // 3. El Sabueso: Buscate a vos mismo usando tu PUUID (como hicimos recién)
            const misDatos = los10Jugadores.find(jugador => jugador.puuid === miPuuid);

            // 4. Extracción de datos nuevos: Sacá la victoria (win) y el campeón (championName)
            const victoria = misDatos.win;
            const campeon = misDatos.championName;
            
            // 5. Extracción clásica de KDA
            const k = misDatos.kills;
            const d = misDatos.deaths;
            const a = misDatos.assists;

            // Lógica visual: Si victoria es true, pone un círculo verde, si no, rojo
            const resultado = victoria ? "🟢 VICTORIA" : "🔴 DERROTA";
            
            // Imprimimos la línea del historial
            console.log(`${resultado} con ${campeon} | KDA: ${k}/${d}/${a}`);
        }

        console.log("\n¡Historial cargado con éxito!");

    } catch (error) {
        console.error("Algo falló en el bucle:", error.message);
    }
}

historialCompleto();