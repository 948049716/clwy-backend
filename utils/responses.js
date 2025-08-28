
/**自定义404类 */
const createError = require('http-errors');
const multer = require('multer');

const success = ({ res, data = {}, message = '请求成功', code = 200 }) => {
    res.status(code).json({ data: data, message: message, status: true })
}
const failure = ({ res, error, data = {}, message = '服务器错误', code = 500 }) => {

    if (error.name === 'SequelizeValidationError') {
        message = error.errors.map(e => e.message)
        code = 400

    } else if (error instanceof createError.HttpError) {  // http-errors 库创建的错误
        code = error.status;
        message = error.message;
    } else if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            statusCode = 413;
            message = '文件大小超出限制。';
        } else {
            statusCode = 400;
            message = error.message;
        }
    }
    // if (error.name === 'NotFound') {
    //     code = 404
    //     message = '请求资源不存在'
    // }
    // if (error.name === 'BadRequest') {
    //     code = 400
    //     message = '请求参数有误'
    // }
    // if (error.name === 'Unauthorized') {
    //     code = 401
    //     message = '认证失败'
    // }
    // if (error.name === 'TokenExpiredError') {
    //     code = 401
    //     message = 'token过期'
    // }
    // if (error.name === 'JsonWebTokenError') {
    //     code = 401
    //     message = 'token无效'
    // }
    res.status(code).json({ data, status: false, errors: error.name, message: Array.isArray(message) ? message : [message] })
}

module.exports = {
    success,
    failure

}