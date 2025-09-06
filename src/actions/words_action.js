'use server';

import { data_base_connection } from '../data_base/data_base_connection';
import { words_model } from '../data_base/models'; 

import { cookies } from 'next/headers';
import { getCookie, hasCookie } from 'cookies-next/server';

import Decryptor_cookie from './decryptor_cookie';

export async function Get_all_words_action() {

   let get_cookies_user_words = await getCookie('user_words', { cookies });

   let decrypted_data = await Decryptor_cookie( get_cookies_user_words );

   let table_name_cookies = decrypted_data + '_words';

   try {

      // проверка подключения к базе данных
      data_base_connection.authenticate()
         .then(() => {
            console.log('Connected successfully');
         })
         .catch((err) => {
            console.log('Error' + err);
         })

      const table_name = table_name_cookies;

      const users_words_table = data_base_connection.define(table_name, words_model, { timestamps: false, tableName: table_name } );  

      let res_arr = [];

      await users_words_table.findAll().then(result => {

         result.forEach(item => {

            res_arr.push({word: item.word, f1: item.f1, f2: item.f2})

         });

      })

      console.log(res_arr)

      return res_arr;

   } catch(error) {

      console.log(error);

      return {error: error.message}

   }

}
















export async function Change_word_flags_action( data, flag_1, flag_2 ) {

   let get_cookies_user_words = await getCookie('user_words', { cookies });

   let decrypted_data = await Decryptor_cookie( get_cookies_user_words );

   let table_name_cookies = decrypted_data + '_words';

   try {

      data_base_connection.authenticate()
      .then(() => {
         console.log('Connected successfully');
      })
      .catch((err) => {
         console.log('Error' + err);
      })

      const table_name = table_name_cookies;
      
      // создание шаблона таблицы пользователя
      const users_words_table = data_base_connection.define(table_name, words_model, { timestamps: false, tableName: table_name } );  

      for (let i = 0; i < data.length; i++) {

         let word = data[i]['w'];

         let result = await users_words_table.findOne({ 

            where: {
               word: word,
            }

         });

         if ( result === null ) {

            await users_words_table.create( { word: word, f1: flag_1, f2: flag_2 } );
         
         } else {

            result.update( { f1: flag_1, f2: flag_2 } );  

            await result.save();

         }

      }



      return 'Вы изменили флаги';

   } catch(error) {

      console.log(error);

      return {error: error.message}

   }

}

































































