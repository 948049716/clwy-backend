const express = require('express');
const router = express.Router();
const { success, failure } = require('../utils/responses');
const { singleFileUpload } = require('../utils/aliyun');

/**
 * 阿里云 OSS 客户端上传
 * POST /uploads/aliyun
 */
router.post('/aliyun', function (req, res) {


    try {
        singleFileUpload(req, res, function (error) {
            if (error) {
                console.log(error, '===========');

                return failure({ res, error });
            }

            if (!req.file) {

                return failure({ res, error: new BadRequest('请选择要上传的文件。') });
            }

            success({ res, message: '上传成功。', data: { file: req.file } });
        });
    } catch (error) {
        failure({ res, error });
    }
})
module.exports = router;
