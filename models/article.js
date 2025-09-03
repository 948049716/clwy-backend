'use strict';
const { Model } = require('sequelize');
const moment = require('moment');
moment.locale('zh-cn');
module.exports = (sequelize, DataTypes) => {
  class Article extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Article.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: '标题必填',
          },
          notEmpty: {
            msg: '标题不能为空',
          },
          len: {
            args: [2, 45],
            msg: '标题长度在2-45个字符之间',
          },
        },
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notNull: {
            msg: '内容必填',
          },
          notEmpty: {
            msg: '内容不能为空',
          },
          len: {
            args: [2, 500],
            msg: '标题长度在2-500个字符之间',
          },
        },
      },
      createdAt: {
        type: DataTypes.DATE,
        get() {
          return moment(this.getDataValue('createdAt')).format('LL');
        },
      },
      updatedAt: {
        type: DataTypes.DATE,
        get() {
          return moment(this.getDataValue('updatedAt')).format('LL');
        },
      },
      deletedAt: {
        type: DataTypes.DATE,
      },
    },
    {
      sequelize,
      /**软删除生效 */
      paranoid: true,
      modelName: 'Article',
    }
  );
  return Article;
};
