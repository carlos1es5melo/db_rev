const { Sequelize } = require('sequelize')

const db = new Sequelize('veiculo_db','root','senai', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db


