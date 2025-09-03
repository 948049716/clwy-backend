const express = require('express');
const router = express.Router();
const { initOrderStream, broadcastOrderCount } = require('../../streams/count-order');
/**
 * SSE 统计每个月订单数量
 * GET /admin/charts/stream_order
 */
router.get('/stream_order', async (req, res) => {
    try {
        initOrderStream(res, req);
        await broadcastOrderCount();
    } catch (error) {
        failure({ res, error });
    }
});


module.exports = router;