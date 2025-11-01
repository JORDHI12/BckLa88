const axios = require('axios');
const { SPINGATE_API_URL, SPINGATE_CONFIG } = require('../config/spingateConfig');

async function startGame(req, res) {
    const { userId, gameId } = req.body;

    try {
        const response = await axios.post(`${SPINGATE_API_URL}/game/start`, {
            user_id: userId,
            game_id: gameId
        }, {
            auth: {
                username: SPINGATE_CONFIG.api_login,
                password: SPINGATE_CONFIG.api_password
            }
        });

        res.json({ gameUrl: response.data.game_url });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { startGame };
