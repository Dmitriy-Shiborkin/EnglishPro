"use client";

import { useState, useEffect } from "react"

import Header from "../header/page";
import Spiner from "../spiner/page";

import styles from "./page.module.css";

import { redirect } from 'next/navigation';

import Logout_action from "../../actions/logout_action";

export default function Profile() {

   const [spiner, set_spiner] = useState(true);

   // =======================================================================================


   async function del() {

      const session = await Logout_action()
   
      console.log(session)

      localStorage.clear();

      console.log('вы успешно удалили файлы cookies')

      redirect('/login');

   }

   // const { isAuth, session, status, setAuthState } = useAuthStore() 

   const [user_name , set_user_name] = useState('');


   useEffect (() => {


      // // if (!cookie) { redirect('/login'); }



      // let get_cookies_user_words = getCookie('user_words');
      // let capital_letter = get_cookies_user_words[0].toUpperCase() + get_cookies_user_words.slice(1);
      // set_user_name(capital_letter);

      set_spiner(false)

   }, []) ; // нельзя удалять массив а то будет ошибка

   // =======================================================================================

   return (

      <div id="wrapper">

         <Header />

         {spiner && <Spiner />}

         <div id="content">

            <p className={ styles.entrance }>Профиль</p>

            <p className={ styles.user_name_title }>Здравствуйте {user_name}</p>

            <button className={ styles.btn_link } onClick={ del }>Выход</button>

         </div>
      
      </div>

   );

}




