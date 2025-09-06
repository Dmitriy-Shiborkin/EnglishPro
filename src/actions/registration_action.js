'use server';

import { data_base_connection } from '../data_base/data_base_connection';
import { users_model, settings_model, words_model } from '../data_base/models'

import bcrypt from 'bcryptjs';

export default async function Registration_action(data) {

   try {

      // получение переданных параметров
      const name = data.name;
      const email = data.email;
      const password = data.password;


      // проверка подключения к базе данных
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
      let find_name = await users_table.findOne({

         where: {
            name: name,
         }

      });

      let find_email = await users_table.findOne({

         where: {
            email: email,
         }

      });

      // Создать проверку паролей
      // if (password !== confirmPassword) {
      //    return 'пароль не совпадают'
      // }

      // if (password.length < 6) {
      //    return 'Пароль должен быть больше 6 символов'
      // }

      if ( find_name != null && find_email != null ) {

         return 'Такое имя и email уже заняты';

      } else if ( find_name != null ) {

         return 'Такое имя уже занято';

      } else if ( find_email != null ) {

         return 'Такой email уже занят';

      } else {


         const hashedPassword = await bcrypt.hashSync(password, 10);

         // let hash_password = bcrypt.hash(password, 10, (err, hash) => {

         //    if (err) throw err;

         //    console.log(hash); // Хешированный пароль

         // });

         console.log(hashedPassword)

         


         // хэширование паролей
         // async function saltAndHashPassword(password) {

         //    const saltRounds = 10

         //    return await bcryptjs.hash(password, saltRounds);
         // }

         // const hash_password = await saltAndHashPassword(password);

         // запис пользователя в таблицу users
         await users_table.create( { name: name, email: email, password: hashedPassword } );

         const table_user_words = name + '_words';

         // создание шаблона таблицы пользователя
         data_base_connection.define(table_user_words, words_model, { timestamps: false, tableName: table_user_words });  

         const table_user_settings = name + '_settings';

         // создание шаблона таблицы пользователя
         const users_settings = data_base_connection.define(table_user_settings, settings_model, { timestamps: false, tableName: table_user_settings });

         // запись таблиц пользователя в базу данных
         await data_base_connection.sync();

         await users_settings.create( { property: 'font_1', value: 'Times New Roman' } ); 
         await users_settings.create( { property: 'font_2', value: 'Times New Roman' } ); 

         await users_settings.create( { property: 'f1_title_list_1', value: 'Знаю' } ); 
         await users_settings.create( { property: 'f1_color_list_1', value: 'hsl(0, 100%, 50%)' } ); 

         await users_settings.create( { property: 'f1_title_list_2', value: 'Не знаю' } ); 
         await users_settings.create( { property: 'f1_color_list_2', value: 'hsl(0, 100%, 50%)' } ); 

         await users_settings.create( { property: 'f1_title_list_3', value: 'Учу' } ); 
         await users_settings.create( { property: 'f1_color_list_3', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_4', value: 'Буду учить' } ); 
         await users_settings.create( { property: 'f1_color_list_4', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_5', value: 'Повторить' } ); 
         await users_settings.create( { property: 'f1_color_list_5', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_6', value: 'Список 1' } ); 
         await users_settings.create( { property: 'f1_color_list_6', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_7', value: 'Список 2' } ); 
         await users_settings.create( { property: 'f1_color_list_7', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_8', value: 'Список 3' } ); 
         await users_settings.create( { property: 'f1_color_list_8', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_9', value: 'Список 4' } ); 
         await users_settings.create( { property: 'f1_color_list_9', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f1_title_list_10', value: 'Список 5' } ); 
         await users_settings.create( { property: 'f1_color_list_10', value: 'hsl(0, 100%, 50%)' } );




         await users_settings.create( { property: 'value_sound', value: 'true' } ); 
         await users_settings.create( { property: 'value_change_language', value: 'true' } ); 
         await users_settings.create( { property: 'value_number', value: 'false' } ); 
         await users_settings.create( { property: 'value_word', value: 'false' } ); 
         await users_settings.create( { property: 'value_how_to_read', value: 'false' } ); 
         await users_settings.create( { property: 'value_part_of_speech', value: 'false' } ); 




         await users_settings.create( { property: 'f2_title_list_1', value: 'Знаю' } ); 
         await users_settings.create( { property: 'f2_color_list_1', value: 'hsl(0, 100%, 50%)' } ); 

         await users_settings.create( { property: 'f2_title_list_2', value: 'Не знаю' } ); 
         await users_settings.create( { property: 'f2_color_list_2', value: 'hsl(0, 100%, 50%)' } ); 

         await users_settings.create( { property: 'f2_title_list_3', value: 'Учу' } ); 
         await users_settings.create( { property: 'f2_color_list_3', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_4', value: 'Буду учить' } ); 
         await users_settings.create( { property: 'f2_color_list_4', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_5', value: 'Повторить' } ); 
         await users_settings.create( { property: 'f2_color_list_5', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_6', value: 'Список 1' } ); 
         await users_settings.create( { property: 'f2_color_list_6', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_7', value: 'Список 2' } ); 
         await users_settings.create( { property: 'f2_color_list_7', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_8', value: 'Список 3' } ); 
         await users_settings.create( { property: 'f2_color_list_8', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_9', value: 'Список 4' } ); 
         await users_settings.create( { property: 'f2_color_list_9', value: 'hsl(0, 100%, 50%)' } );

         await users_settings.create( { property: 'f2_title_list_10', value: 'Список 5' } ); 
         await users_settings.create( { property: 'f2_color_list_10', value: 'hsl(0, 100%, 50%)' } );

         let status = 'Пользователь создан'

         return status;
      
      } 

   } catch(error) {

      console.log(error);

      return { error: error.message }

   }

}













































