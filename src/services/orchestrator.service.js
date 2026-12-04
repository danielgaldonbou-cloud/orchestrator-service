const crypto = require('crypto');

// Tiempo máximo de espera para cada llamada (milisegundos)
const TIMEOUT_MS = 10000;

// Hacer un POST con JSON a otro microservicio
async function postJson(url, body) {

    let response;

    try {
        response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(TIMEOUT_MS)
        });
    } catch (err) {
        // El servicio ha tardado demasiado en responder
        if (err.name === 'TimeoutError') {
            const error = new Error(`Timeout llamando a ${url}`);
            error.status = 504;
            throw error;
        }
        // El servicio no responde (apagado, nombre incorrecto...)
        const error = new Error(`No se puede conectar con ${url}`);
        error.status = 502;
        throw error;
    }

    // El servicio ha respondido con un error
    if (!response.ok) {
        const error = new Error(`${url} ha respondido ${response.status}`);
        error.status = 502;
        throw error;
    }

    return await response.json();
}

async function execute() {

    // Identificador para seguir esta ejecución en los logs de los servicios
    const correlationId = crypto.randomUUID();

    // TODO 1: Pedir una muestra nueva a acquisition-service.
    const sample = await postJson(process.env.ACQUISITION_URL, {});
    console.log('Muestra recibida:', sample);

    // TODO 2: Pedir la predicción a prediction-service.
    const prediction = await postJson(process.env.PREDICTION_URL, {
        features: sample.features,
        meta: {
            dataId: sample.dataId,
            source: 'orchestrator',
            correlationId: correlationId
        }
    });
    console.log('Predicción recibida:', prediction);

    // TODO 3: Devolver la respuesta compacta para el frontend.
    return {
        dataId: sample.dataId,
        predictionId: prediction.predictionId,
        prediction: prediction.prediction,
        timestamp: prediction.timestamp
    };
}

module.exports = {
    execute
};
