const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('node_fulltask', 'root', '1234', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

let connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('ket noi thanh cong');
    } catch (error) {
        console.error('khong ket duoc', error);
    }
};

module.exports = connectDB;