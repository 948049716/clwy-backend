const express = require('express');
const { Op } = require("sequelize")
const { Article } = require('../../models')
const router = express.Router();
const { articleFilterBody } = require('../../utils/filter-req');
const { success, failure } = require('../../utils/responses');
const { NotFoundError } = require('../../utils/errors');
const getArticle = async (req) => {
    const { id } = req.params
    const article = await Article.findByPk(id)
    if (!article) {
        throw new NotFoundError(`ID：${id}文章不存在`)
    }
    return article

}
router.get('/', async (req, res) => {
    try {

        let { title, currentPage, pageSize } = req.query
        pageSize = Math.abs(Number(pageSize || 10))
        currentPage = Math.abs(Number(currentPage || 1))
        const condition = {
            // order: [['id', 'DESC']],
            limit: pageSize,
            offset: (currentPage - 1) * pageSize
        }

        if (title) {
            condition.where = {
                title: {
                    [Op.like]: `%${title}%`

                }
            }
        }

        const { count, rows } = await Article.findAndCountAll(condition);

        const data = {
            data: rows, pagination: {
                total: count,
                currentPage,
                pageSize
            }
        }
        success({
            res,
            data
        })

    } catch (error) {
        // 返回错误信息
        failure({ res, error })

    }

})

router.get('/:id', async (req, res) => {
    try {
        const article = await getArticle(req)
        success({ res, data: article })

    } catch (error) {
        failure({ res, error })

    }

})
router.post('/', async (req, res) => {
    try {

        const body = articleFilterBody(req.body)
        const article = await Article.create(body)
        //200状态么和201不同， 201表示请求成功并且创建新的资源 更专业
        success({ res, code: 201, message: '创建成功' })

    } catch (error) {
        failure({ res, error, message: '创建文章失败' })

    }
})
router.delete('/:id', async (req, res) => {
    try {
        const article = await getArticle(req)
        //删除
        await article.destroy()
        success({ res, message: '删除成功' })

    } catch (error) {
        failure({ res, error, message: '删除文章失败' })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const article = await getArticle(req)
        const body = articleFilterBody(req.body)
        await article.update(body)
        success({ res, message: '更新成功' })
    } catch (error) {
        failure({ res, error })
    }

}
)

module.exports = router;