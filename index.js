const express = require('express');
const cors = require('cors');
const axios = require('axios'); 
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('¡El servidor del LoL Tracker está vivo, Guillote!');
});


app.get('/api/jugador/:nombre/:tag', async (req, res) => {
    try {
        const { nombre, tag } = req.params;
        const apiKey = process.env.RIOT_API_KEY;

        console.log(`\n--- NUEVA BÚSQUEDA: ${nombre} #${tag} ---`);

       
        const usuario = await axios.get(
            `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${nombre}/${tag}`,
            { headers: { 'X-Riot-Token': apiKey } }
        );
        const miPuuid = usuario.data.puuid;
       

        
        const perfil = await axios.get (
            `https://la2.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${miPuuid}`,
            { headers: { 'X-Riot-Token': apiKey } }
        );
        const userLevel = perfil.data.summonerLevel;
        const userPic = perfil.data.profileIconId; 
       

        
        const rank = await axios.get (
            `https://la2.api.riotgames.com/lol/league/v4/entries/by-puuid/${miPuuid}`,
            { headers: { 'X-Riot-Token': apiKey } }
        );
       

        
        const soloQ = rank.data.find(cola => cola.queueType === "RANKED_SOLO_5x5");

       
        const userData = {
            userTier: soloQ ? soloQ.tier : "UNRANKED",
            userRank: soloQ ? soloQ.rank : "",
            userLps:  soloQ ? soloQ.leaguePoints : 0,
            userWins: soloQ ? soloQ.wins : 0,
            userLosses: soloQ ? soloQ.losses : 0,
            userLevel: userLevel,
            userPic: userPic,
            userId: miPuuid 
        }
        res.json(userData);

    } catch (error) {
        res.status(500).json({ error: 'Hubo un problema al buscar al jugador.' });
    }
});


app.get('/api/historial/:nombre/:tag', async (req, res) => {
    try{
        const {nombre , tag } = req.params;
        const apiKey = process.env.RIOT_API_KEY;

        const respuesta = await axios.get(
            `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${nombre}/${tag}`,
            {
                headers: {
                    'X-Riot-Token': apiKey 
                }
            }
        )

        const miPuuid = respuesta.data.puuid;
        const variableInicio = req.query.inicio || 0; 
        const variableCantidad = req.query.cantidad || 10;

        const historialCompleto = await axios.get(
            `https://americas.api.riotgames.com/lol/match/v5/matches/by-puuid/${miPuuid}/ids?start=${variableInicio}&count=${variableCantidad}`,
            {
                headers: {
                    'X-Riot-Token': apiKey 
                }
            }            
        )

        const historial = historialCompleto.data;

       const  historialRevisado = [];

        for(const partida of historial){

            const detallePartida = await axios.get(
            `https://americas.api.riotgames.com/lol/match/v5/matches/${partida}`, 
            { headers: { 'X-Riot-Token': apiKey } }
            );
            
            const duracionEnSegundos = detallePartida.data.info.gameDuration;
            const tipoDeCola = detallePartida.data.info.queueId;
            const minutos = Math.floor(duracionEnSegundos / 60);
            const segundos = duracionEnSegundos % 60;
            const segundosFormateados = String(segundos).padStart(2, '0');
            const duracionReal = `${minutos}:${segundosFormateados}`;

            const diccionarioColas = {
               420: "Clasificatoria Solo/Dúo",
               400: "Normal Reclutamiento",
               430: "Normal Selección Oculta",
               440: "Clasificatoria Flexible",
               450: "ARAM",
               700: "Clash"
            }

            const colaTraducida = diccionarioColas[tipoDeCola] || "Otro Modo";


            const jugadores = detallePartida.data.info.participants;
            const miJugador = jugadores.find(jugador => jugador.puuid == miPuuid)

            const jugadoresInfo = jugadores.map( (jugadorActual) => {

                const jugadorItem = [
                    jugadorActual.item0,
                    jugadorActual.item1,
                    jugadorActual.item2,
                    jugadorActual.item3,
                    jugadorActual.item4,
                    jugadorActual.item5,
                    jugadorActual.item6
                ]
                
                const jugadoresFiltrado = {
                    nombre: jugadorActual.riotIdGameName, 
                    tag: jugadorActual.riotIdTagline,     
                    equipo: jugadorActual.teamId,         
                    campeon: jugadorActual.championName,
                    estado: jugadorActual.win,
                    k: jugadorActual.kills,
                    d: jugadorActual.deaths,
                    a: jugadorActual.assists,
                    items: jugadorItem
                };
                return jugadoresFiltrado;
            });

            let kRed = 0;
            let dRed = 0;
            let aRed = 0;
            let kBlue = 0;
            let dBlue = 0;
            let aBlue = 0;

            jugadoresInfo.forEach((actualPlayer) => {
                
                
                if (actualPlayer.equipo === 100) {
                    kBlue += actualPlayer.k; 
                    dBlue += actualPlayer.d;
                    aBlue += actualPlayer.a;
                } else {
                    kRed += actualPlayer.k;
                    dRed += actualPlayer.d;
                    aRed += actualPlayer.a;
                }
            });

            const resumenPartida = {
                duracion: duracionReal,
                cola: colaTraducida,
                campeon: miJugador.championName,
                estado: miJugador.win,
                k: miJugador.kills,
                d: miJugador.deaths,
                a: miJugador.assists,
                jugadoresPartida: jugadoresInfo,
                killsRed: kRed,
                deathRed:  dRed,
                assistsRed: aRed,
                killsBlue: kBlue,
                deathsBlue: dBlue,
                assistsBlue: aBlue
            }

            historialRevisado.push(resumenPartida);
        }

        res.json(historialRevisado);


    }catch(error){
        console.error("Error consultando a Riot:", error.response?.data || error.message);
        res.status(500).json({ error: 'Hubo un problema al buscar al jugador.' });
    }

});



app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});