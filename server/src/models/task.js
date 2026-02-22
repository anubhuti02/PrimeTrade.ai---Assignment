const { DataTypes, Model } = require('sequelize')
const { sequelize } = require('../db')
const { User } = require('./user')

class Task extends Model {}

Task.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    completed: { type: DataTypes.BOOLEAN, defaultValue: false }
  },
  {
    sequelize,
    modelName: 'Task',
    tableName: 'tasks'
  }
)

User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' })
Task.belongsTo(User, { foreignKey: 'userId' })

module.exports = { Task }

