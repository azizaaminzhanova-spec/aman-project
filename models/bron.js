// models/bron.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Bron', {
    qyzmet: {               // услуга
      type: DataTypes.STRING,
      allowNull: false
    },
    sana: {                 // дата события
      type: DataTypes.STRING,
      allowNull: true
    },
    suraq: {                // комментарий / вопросы
      type: DataTypes.TEXT,
      allowNull: true
    },
    fayl: {                 // путь к файлу (фото/видео)
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'жаңа'  // "new" на казахском
    }
  }, {
    tableName: 'bronlar'
  });
};
