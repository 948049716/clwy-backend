const scheduleOrderCheck = require('./check-order');
const logger = require('../utils/logger');
const checkMembership = require('./check-membership');

/**
 * 初始化所有定时任务
 */
function initScheduleTasks() {
    try {
        // 启动订单超时检查任务
        scheduleOrderCheck();
        //检查会员任务
        checkMembership()
    } catch (error) {
        logger.error('定时任务启动失败：', error);
    }
}

module.exports = initScheduleTasks;
