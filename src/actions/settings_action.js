'use server';

import { data_base_connection } from '../data_base/data_base_connection'
import { settings_model } from '../data_base/models'

import { cookies } from 'next/headers';
import { deleteCookie, getCookie, setCookie, hasCookie, getCookies } from 'cookies-next/server';

import Decryptor_cookie from './decryptor_cookie';

export default async function Settings_action(data) {

   console.log(data)

   let get_cookies_user_words = await getCookie('user_words', { cookies });

   let decrypted_data = await Decryptor_cookie( get_cookies_user_words );

   let name_table_user_settings = decrypted_data + '_settings';

   try {

      // проверка подключения к базе данных
      data_base_connection.authenticate()
      .then(() => {
         console.log('Connected successfully');
      })
      .catch((err) => {
         console.log('Error' + err);
      })

      const table_user_settings = name_table_user_settings;

      // создание шаблона таблицы пользователя
      const users_settings = data_base_connection.define(table_user_settings, settings_model, { timestamps: false, tableName: table_user_settings });

      for (const item of data) {

         let result = await users_settings.findOne( { where: { property: item.property } } );

         await result.update( { value: item.value } ); 

         await result.save();

      }




      // let result = await users_settings.findOne( { where: { property: 'font_1' } } );
      // await result.update( { value: data.font_1 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'font_2' } } );
      // await result.update( { value: data.font_2 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_1' } } );
      // await result.update( { value: data.f1_title_list_1 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_1' } } );
      // await result.update( { value: data.f1_color_list_1 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_2' } } );
      // await result.update( { value: data.f1_title_list_2 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_2' } } );
      // await result.update( { value: data.f1_color_list_2 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_3' } } );
      // await result.update( { value: data.f1_title_list_3 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_3' } } );
      // await result.update( { value: data.f1_color_list_3 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_4' } } );
      // await result.update( { value: data.f1_title_list_4 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_4' } } );
      // await result.update( { value: data.f1_color_list_4 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_5' } } );
      // await result.update( { value: data.f1_title_list_5 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_5' } } );
      // await result.update( { value: data.f1_color_list_5 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_6' } } );
      // await result.update( { value: data.f1_title_list_6 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_6' } } );
      // await result.update( { value: data.f1_color_list_6 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_7' } } );
      // await result.update( { value: data.f1_title_list_7 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_7' } } );
      // await result.update( { value: data.f1_color_list_7 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_8' } } );
      // await result.update( { value: data.f1_title_list_8 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_8' } } );
      // await result.update( { value: data.f1_color_list_8 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_9' } } );
      // await result.update( { value: data.f1_title_list_9 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_9' } } );
      // await result.update( { value: data.f1_color_list_9 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_title_list_10' } } );
      // await result.update( { value: data.f1_title_list_10 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f1_color_list_10' } } );
      // await result.update( { value: data.f1_color_list_10 } ); 
      // await result.save();




      // result = await users_settings.findOne( { where: { property: 'f2_title_list_1' } } );
      // await result.update( { value: data.f2_title_list_1 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_1' } } );
      // await result.update( { value: data.f2_color_list_1 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_2' } } );
      // await result.update( { value: data.f2_title_list_2 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_2' } } );
      // await result.update( { value: data.f2_color_list_2 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_3' } } );
      // await result.update( { value: data.f2_title_list_3 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_3' } } );
      // await result.update( { value: data.f2_color_list_3 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_4' } } );
      // await result.update( { value: data.f2_title_list_4 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_4' } } );
      // await result.update( { value: data.f2_color_list_4 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_5' } } );
      // await result.update( { value: data.f2_title_list_5 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_5' } } );
      // await result.update( { value: data.f2_color_list_5 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_6' } } );
      // await result.update( { value: data.f2_title_list_6 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_6' } } );
      // await result.update( { value: data.f2_color_list_6 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_7' } } );
      // await result.update( { value: data.f2_title_list_7 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_7' } } );
      // await result.update( { value: data.f2_color_list_7 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_8' } } );
      // await result.update( { value: data.f2_title_list_8 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_8' } } );
      // await result.update( { value: data.f2_color_list_8 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_9' } } );
      // await result.update( { value: data.f2_title_list_9 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_9' } } );
      // await result.update( { value: data.f2_color_list_9 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_title_list_10' } } );
      // await result.update( { value: data.f2_title_list_10 } ); 
      // await result.save();

      // result = await users_settings.findOne( { where: { property: 'f2_color_list_10' } } );
      // await result.update( { value: data.f2_color_list_10 } ); 
      // await result.save();

      let obj = {}

      await users_settings.findAll().then(result => {

         result.forEach(item => {

            obj[item.property] = item.value;

         });

      })

      let settings = await JSON.stringify(obj);

      return { status: 'Вы изменили настройи local storage', settings: settings }
      
   } catch(error) {

      console.log(error);

      return {error: error.message}

   }

}













































