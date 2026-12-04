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

        if (error.code === 'NOT_IMPLEMENTED') {
            return res.status(501).json({
                message: error.message
            });
        }

        console.error(error);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = {
    health,
    createExecution
};
