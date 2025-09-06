import { DataTypes } from 'sequelize';

export const users_model = {

   id: {
      type: DataTypes.INTEGER(11),
      primaryKey : true
   },

   name: {
      type: DataTypes.TEXT
   },

   email: {
      type: DataTypes.TEXT
   },

   password: {
      type: DataTypes.INTEGER(10)
   }

}

export const settings_model = {

   id: {
      type: DataTypes.INTEGER(11),
      autoIncrement: true,
      primaryKey : true
   },

   property: {
      type: DataTypes.TEXT
   },

   value: {
      type: DataTypes.TEXT
   },

}

export const words_model = {

   id: {
      type: DataTypes.INTEGER(11),
      autoIncrement: true,
      primaryKey : true
   },

   word: {
      type: DataTypes.TEXT
   },

   f1: {
      type: DataTypes.TINYINT(4)
   },

   f2: {
      type: DataTypes.TINYINT(4)
   },

}  

































































