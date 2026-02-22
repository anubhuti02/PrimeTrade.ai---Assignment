const { Sequelize } = require('sequelize')

const {
  DB_DIALECT = 'sqlite',
  DATABASE_URL,
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  NODE_ENV
} = process.env

let sequelize

if (DB_DIALECT === 'postgres') {
  if (DATABASE_URL) {
    sequelize = new Sequelize(DATABASE_URL, {
      dialect: 'postgres',
      logging: false
    })
  } else {
    sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
      host: DB_HOST || 'localhost',
      port: DB_PORT ? Number(DB_PORT) : 5432,
      dialect: 'postgres',
      logging: false
    })
  }
} else if (DB_DIALECT === 'mysql') {
  sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST || 'localhost',
    port: DB_PORT ? Number(DB_PORT) : 3306,
    dialect: 'mysql',
    logging: false
  })
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: NODE_ENV === 'test' ? ':memory:' : 'dev.sqlite',
    logging: false
  })
}

module.exports = { sequelize }

