import express from "express";
import cors from "cors";
import adivinarService from "./service/AdivinarService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post('/partidas', (req, res) => {
    try {
        const { jugador } = req.body;
        const nuevaPartida = adivinarService.registrarPartida(jugador);
        res.status(201).json(nuevaPartida);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message });
    }
});

app.get('/partidas', (req, res) => {
    const lista = adivinarService.obtenerPartidas();
    res.status(200).json(lista);
});

app.post('/partidas/:id/adivinar', (req, res) => {
    try {
        const { id } = req.params;
        const { numero } = req.body;
        const resultado = adivinarService.adivinarNumero(id, numero);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message });
    }
});

export default app;