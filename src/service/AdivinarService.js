const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

const registrarPartida = (jugador) => {
    if (!jugador || jugador.trim() === "") {
        throw { status: 400, message: "El nombre del jugador es obligatorio" };
    }

    const nuevoId = partidas.length > 0 ? partidas[partidas.length - 1].id + 1 : 1;
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nuevoId,
        jugador: jugador.trim(),
        numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    return nuevaPartida;
};

const obtenerPartidas = () => {
    return partidas;
};

const adivinarNumero = (id, numero) => {
    const partida = partidas.find(p => p.id === parseInt(id));

    if (!partida) {
        throw { status: 404, message: "Partida no encontrada" };
    }

    if (partida.estado === "FINALIZADA") {
        throw { status: 400, message: "No se puede jugar en una partida finalizada" };
    }

    if (typeof numero !== "number" || numero < 1 || numero > 10) {
        throw { status: 400, message: "Debes enviar un número válido entre 1 y 10" };
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return {
            mensaje: "El número secreto es mayor",
            partida
        };
    }

    if (numero > partida.numeroSecreto) {
        return {
            mensaje: "El número secreto es menor",
            partida
        };
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return {
        mensaje: "¡Felicidades! Has adivinado el número secreto",
        partida
    };
};

export default {
    registrarPartida,
    obtenerPartidas,
    adivinarNumero
};