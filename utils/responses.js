
/**自定义404类 */



const success = ({ res, data = {}, message = '请求成功', code = 200 }) => {
    res.status(code).json({ data: data, message: message, status: true })
}
const failure = ({ res, error, data = {}, message = '服务器错误', code = 500 }) => {

    if (error.name === 'SequelizeValidationError') {
        error.message = error.errors.map(e => e.message)
        code = 400
        message = '请求参数有误'
    }

    if (error.name === 'NotFoundError') {
        code = 404
        message = '请求资源不存在'
    }
    if (error.name === 'BadRequestError') {
        code = 400
        message = '请求参数有误'
    }
    if (error.name === 'UnauthorizedError') {
        code = 401
        message = '认证失败'
    }
    if (error.name === 'TokenExpiredError') {
        code = 401
        message = 'token过期'
    }
    if (error.name === 'JsonWebTokenError') {
        code = 401
        message = 'token无效'
    }
    res.status(code).json({ data, status: false, error: [error.message], message })
}

module.exports = {
    success,
    failure

}