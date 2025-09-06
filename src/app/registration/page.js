"use client";

import { useState } from "react";

import Header from "../header/page";
import Spiner from "../spiner/page";

import Link from "next/link";
import styles from "./page.module.css";

import { redirect } from 'next/navigation';

import Registration_action from '../../actions/registration_action';




export default function Registration() {

   const [spiner, set_spiner] = useState(false);

   const [name , set_name] = useState('');
   const [email , set_email] = useState('');
   const [password , set_password] = useState('');

   const register = async () => {

      set_spiner(true);

      let res = await Registration_action({name: name, email: email, password: password})

      console.log(res)


      set_spiner(false);

      // if (password.length < 5) {

      //    respons_title.innerHTML = 'введите пароль от 5 до 10 символов';

      // } else {

      //    set_spiner(true);

      //    const response = await fetch('/api/registration', {
      //       method: 'POST',
      //       body: JSON.stringify({name: name, email: email, password: password}),
      //       headers: {'Content-Type': 'application/json'}
      //    });

      //    const data = await response.json();

      //    if (data.status == 'Такое имя и email уже заняты') {

      //       respons_title.innerHTML = 'Такие имя и email уже заняты';

      //    } else if (data.status == 'Такое имя уже занято') {

      //       respons_title.innerHTML = 'Такое имя уже занято';

      //    } else if (data.status == 'Такой email уже занят') {

      //       respons_title.innerHTML = 'Такой email уже занят';

      //    } else {

      //       alert('Вы успешно зарегестрировались');

      //       redirect('/login');

      //    }

      //    set_spiner(false);

      // }

   }

   // =======================================================================================

   return (

      <div id="wrapper">

         <Header />

         {spiner && <Spiner />}

         <div id="content">

            <p className={ styles.entrance }>Регистрация</p>

            <p id="respons_title" className={ styles.title }></p>

            <p className={ styles.title }>Введите имя</p>

            <div className={ styles.input_div }>

               <input className={ styles.input } 
                      type="text" value={name} 
                      onChange={e => set_name(e.target.value)} />

            </div>

            <p className={ styles.title }>Введите email</p>

            <div className={ styles.input_div }>

               <input className={ styles.input } 
                      type="text" value={email} 
                      onChange={e => set_email(e.target.value)} />

            </div>

            <p className={ styles.title }>Введите пароль</p>

            <div className={ styles.input_div }>
      
               <input className={ styles.input } 
                      type="text" value={password} 
                      onChange={e => set_password(e.target.value)} />

            </div>

            <div className={ styles.btn_register_div }>

               <button className={ styles.btn_register } onClick={ register }>Зарегистрироваться</button>

            </div>

            <Link id='btn_link' href="/login">

               <div className={ styles.btn_link_div }>

                  <p className={ styles.btn_link_p }>Вход</p>

               </div>

            </Link>   
            
         </div>
      
      </div>

   );

}























