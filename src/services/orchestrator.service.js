async function execute() {

    // TODO 1: Pedir una muestra nueva a acquisition-service.

    // TODO 2: Pedir la predicción a prediction-service.

    // TODO 3: Devolver la respuesta compacta para el frontend.

    const error = new Error(
        'Orchestrator service is not implemented'
    );

    error.code = 'NOT_IMPLEMENTED';

    throw error;
}

module.exports = {
    execute
};
