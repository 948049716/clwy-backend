const express = require('express');
const { Op } = require("sequelize")
const { User } = require('../../models')
const router = express.Router();
const { usersFilterBody } = require('../../utils/filter-req');
const { NotFoundError, success, failure } = require('../../utils/response');
// const isPasswordValid = bcrypt.compareSync("123123", "加密后的密码");

// if (isPasswordValid) {
//     // ...
// }

const getList = async (req) => {
    const { id } = req.params
    const users = await User.findByPk(id)
    if (!users) {
        throw new NotFoundError(`ID：${id}不存在`)
    }
    return users

}
router.get('/', async (req, res) => {
    try {

        let { email, username, nickname, role, currentPage, pageSize } = req.query
        pageSize = Math.abs(Number(pageSize || 10))
        currentPage = Math.abs(Number(currentPage || 1))
        const condition = {
            // order: [['id', 'DESC']],
            limit: pageSize,
            offset: (currentPage - 1) * pageSize
        }

        if (email) {
            condition.where = {
                email: {
                    [Op.eq]: email
                }
            };
        }

        if (username) {
            condition.where = {
                username: {
                    [Op.eq]: username
                }
            };
        }

        if (nickname) {
            condition.where = {
                nickname: {
                    [Op.like]: `%${nickname}%`
                }
            };
        }

        if (role) {
            condition.where = {
                role: {
                    [Op.eq]: role
                }
            };
        }


        const { count, rows } = await User.findAndCountAll(condition);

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
        const category = await getList(req)
        success({ res, data: category })

    } catch (error) {
        failure({ res, error })

    }

})
router.post('/', async (req, res) => {
    try {

        const body = usersFilterBody(req.body)

        await User.create(body)
        //200状态么和201不同， 201表示请求成功并且创建新的资源 更专业
        success({ res, code: 201, message: '创建成功' })

    } catch (error) {
        failure({ res, error, message: '创建失败' })

    }
})
// router.delete('/:id', async (req, res) => {
//     try {
//         const category = await getList(req)
//         //删除
//         await category.destroy()
//         success({ res, message: '删除成功' })

//     } catch (error) {
//         failure({ res, error, message: '删除失败' })
//     }
// })

router.put('/:id', async (req, res) => {
    try {
        const users = await getList(req)
        const body = usersFilterBody(req.body)
        await users.update(body)
        success({ res, message: '更新成功' })
    } catch (error) {
        failure({ res, error })
    }

}
)

module.exports = router;