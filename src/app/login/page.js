
"use client";

import { useState } from "react";

import Header from "../header/page";
import Spiner from "../spiner/page";

import Link from "next/link";
import styles from "./page.module.css";

import { redirect } from 'next/navigation';

import Login_action from '../../actions/login_action';


export default function Login() {

   // =======================================================================================

   const [spiner, set_spiner] = useState(false);

   const [email , set_email] = useState('');
   const [password , set_password] = useState('');


   let correct_email;
   let correct_password;

   const login_qw = async () => {

      set_spiner(true);

      let res = await Login_action({ email: email, password: password })

      if ( res.status == 'Вы успешно вошли' ) {

         localStorage.setItem('settings', res.settings)


         // location.replace('/profile')

         // // window.location.href = '/profile'

         // // window.location.redirect('/profile');

         redirect('/profile');

      } else {

         email_error.innerHTML = res.status;

         set_spiner(false);

      }

   }

   // =======================================================================================

   return (

      <div id="wrapper">

         <Header />

         {spiner && <Spiner />}

         <div id="content">

            <p className={ styles.entrance }>Вход</p>

            <p className={ styles.title }>Введите email</p>

            <p id="email_error" className={ styles.title }></p>

            <div className={ styles.input_div }>

               <input className={ styles.input } 
                      type="email"
                      required
                      value={email} 
                      onChange={e => set_email(e.target.value)} 
                      title="Please provide only a Best Startup Ever corporate email address"/>

            </div>

            <p className={ styles.title }>Введите пароль</p>

            <p id="password_error" className={ styles.title }></p>

            <div className={ styles.input_div }>
      
               <input className={ styles.input } 
                      type="number" 
                      value={password} 
                      onChange={ e => set_password( e.target.value ) } />

            </div>

            <div className={ styles.btn_login_div }>

               <button className={ styles.btn_login } onClick={ login_qw }>Войти</button>

            </div>

            <Link id='btn_link' href="/registration">

               <div className={ styles.btn_link_div }>

                  <p className={ styles.btn_link_p }>Регистрация</p>

               </div>

            </Link>   
            
         </div>
      
      </div>

   );

}

