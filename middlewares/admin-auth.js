const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { UnauthorizedError } = require('../utils/errors');
const { success, failure } = require('../utils/responses');

module.exports = async (req, res, next) => {
    try {
        const { token } = req.headers
        console.log(token, '====');

        if (!token) {
            throw new UnauthorizedError('当前接口需要登录')
        }
        const decoded = jwt.verify(token, process.env.SECRET)
        //从token中解析出用户id
        const { userId } = decoded
        const user = await User.findByPk(userId)
        if (!user) {
            throw new UnauthorizedError('用户不存在')
        }
        // 验证当前用户是否是管理员
        if (user.role !== 100) {
            throw new UnauthorizedError('您没有权限使用当前接口。')
        }
        // 如果通过验证，将 user 对象挂载到 req 上，方便后续中间件或路由使用
        req.user = user;
        next()

    } catch (error) {
        failure({ res, error, message: '请先登录', code: 401 });
    }
};
