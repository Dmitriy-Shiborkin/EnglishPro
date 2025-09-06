'use server';

import { data_base_connection } from '../data_base/data_base_connection'
import { users_model, settings_model } from '../data_base/models'

import { cookies } from 'next/headers';
import { setCookie } from 'cookies-next/server';

import { JSEncrypt } from 'jsencrypt';
import bcrypt from 'bcryptjs';


export default async function Login_action(data) {

   try {

      // получение переданных параметров
      const email = data.email;
      const password = data.password;

      data_base_connection.authenticate()
      .then(() => {
         console.log('Connected successfully');
      })
      .catch((err) => {
         console.log('Error' + err);
      })

      // создание шаблона таблицы
      const users_table = data_base_connection.define('users', users_model, { timestamps: false, tableName: 'users' });

      // проверка наличии пользователя в таблице
      let result = await users_table.findOne({

         where: {
            email: email,
         }

      });

      if ( result === null ) {

         // пользователь не найден в таблице
         return { status: 'Вы неправельно ввели логин или пароль' };
      
      } else {

         // сравнение паролей из формы и из базы данных
         const check_password = await bcrypt.compare(password, result.password);

         if ( check_password ) {

            let name_user = result.name.toLowerCase();

            // шифрование данных
            const encryptor = new JSEncrypt();
            const public_key = process.env.PUBLIC_KEY;
            encryptor.setPublicKey(public_key);
            const encrypted_data = encryptor.encrypt(name_user)

            await setCookie('user_words', encrypted_data, { cookies, maxAge: 60 * 60 * 24, 
                                                                     httpOnly: true, 
                                                                     secure: true,
                                                                     path: '/' }); // 60 * 60 * 24

            let name_settings = result.name.toLowerCase() + '_settings';

            const settings_table = data_base_connection.define(name_settings, settings_model, { timestamps: false, tableName: name_settings });

            let obj = {}

            await settings_table.findAll().then(result => {

               result.forEach(item => {

                  obj[item.property] = item.value;

               });

            })

            let settings = await JSON.stringify(obj);

            return { status: 'Вы успешно вошли', settings: settings };

         } else {

            return { status: 'Вы ввели неправельный пароль' };

         }

      }

   } catch(error) {

      console.log(error);

      return { error: error.message} 

   }

}




























































