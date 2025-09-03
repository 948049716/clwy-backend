const express = require('express');
const router = express.Router();
const { success, failure } = require('../../utils/responses')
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

/**
 * 统计初始订单数量
 * GET /admin/charts/order
 */
router.get('/order', async (req, res) => {
    try {
        // 读取初始统计数据，并返回
        const [results] = await sequelize.query(
            "SELECT DATE_FORMAT(`createdAt`, '%Y-%m') AS `month`, COUNT(*) AS `value` FROM `Orders` GROUP BY `month` ORDER BY `month` ASC"
        );

        const data = {
            months: [],
            values: [],
        };

        results.forEach((item) => {
            data.months.push(item.month);
            data.values.push(item.value);
        });
        success({ data, res })
    } catch (error) {
        failure({ res, error });
    }
});


module.exports = router;