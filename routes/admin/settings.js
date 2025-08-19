const express = require('express');
const { Op } = require("sequelize")
const { Setting } = require('../../models')
const router = express.Router();
const { success, failure } = require('../../utils/responses');
const { settingsFilterBody } = require('../../utils/filter-req');
const { NotFoundError } = require('../../utils/errors');
const getList = async () => {
    const setting = await Setting.findOne()
    if (!setting) {
        throw new NotFoundError('初始系统设置未找到，请运行种子文件。')
    }
    return setting

}
router.get('/', async (req, res) => {
    try {
        const settings = await Setting.findAll();
        success({
            res,
            data: settings
        })

    } catch (error) {
        // 返回错误信息
        failure({ res, error })
    }
})





router.put('/', async (req, res) => {
    try {
        const setting = await getList()
        const body = settingsFilterBody(req.body)
        body.updatedAt = new Date()

        await setting.update(body)
        success({ res, message: '更新成功' })
    } catch (error) {
        failure({ res, error })
    }

}
)

module.exports = router;