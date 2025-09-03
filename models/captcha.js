'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Captcha extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Captcha.init(
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false,
        notNull: { msg: 'captchaId 必须填写。' },
      },
      text: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Captcha',
    }
  );
  return Captcha;
};
