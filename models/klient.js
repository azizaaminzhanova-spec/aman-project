// models/klient.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Klient', {
    // Kazakh-style names where possible
    aty: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    telefon: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
    }
  }, {
    tableName: 'klientter'
  });
};
