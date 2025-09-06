const { Sequelize } = require('sequelize');

export const data_base_connection = new Sequelize({ 
   host: process.env.DATABASE_HOST,
   username: process.env.DATABASE_USER_NAME,
   password: process.env.DATABASE_PASSWORD,
   database: process.env.DATABASE_NAME,
   dialect: 'mysql',
   dialectModule: require('mysql2'),
});






// export const data_base = new Sequelize({ 
//    host: 'localhost',
//    username: 'root',
//    password: '',
//    database: 'db_01',
//    dialect: 'mysql',
//    dialectModule: require('mysql2'),
// });

// DATABASE_HOST = 'localhost'
// DATABASE_USER = 'root'
// DATABASE_PASSWORD = ''
// DATABASE_NAME = 'db_01'
// DATABASE_PORT = '3000'
