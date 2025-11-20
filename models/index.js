const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'aman.sqlite'),
  logging: false,
});

const Klient = require('./klient')(sequelize);
const Bron = require('./bron')(sequelize);

Klient.hasMany(Bron, { foreignKey: 'klientId' });
Bron.belongsTo(Klient, { foreignKey: 'klientId' });

module.exports = {
  sequelize,
  Klient,
  Bron,
};
