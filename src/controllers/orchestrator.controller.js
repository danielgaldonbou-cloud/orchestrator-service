const orchestratorService = require(
    '../services/orchestrator.service'
);

function health(req, res) {

    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

async function createExecution(req, res) {

    try {

        // Ejecutar el flujo completo
        const result = await orchestratorService.execute();

        res.status(200).json(result);

    } catch (error) {

        console.error(error);

        // 502 o 504 si ha fallado acquisition o prediction
        if (error.status === 502 || error.status === 504) {
            return res.status(error.status).json({
                message: error.message
            });
        }

        // 500 si el error es del propio orquestador
        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = {
    health,
    createExecution
};
