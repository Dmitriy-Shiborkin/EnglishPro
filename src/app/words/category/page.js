"use client"
import React, { useState } from "react"
import { setCookie, deleteCookie, getCookie, hasCookie } from 'cookies-next';

import Link from "next/link";
import styles from "./page.module.css";

export default function Category() {

   // =======================================================================================

   let exists = hasCookie('user_words');

   const [val_cookies , set_val_cookies] = useState(exists);

   // =======================================================================================

  return (

      <div id="wrapper">

         <div>   

            <Link href='/' id={styles.link}>Меню</Link>

            {val_cookies ? <Link href='/profile' id={styles.link}>Профиль</Link> : <Link href='/login' id={styles.link}>Вход / Регистрация</Link>}

         </div>

         <div id="content">

            <p>Категории</p>   

         </div>
      
      </div>

   );

}



