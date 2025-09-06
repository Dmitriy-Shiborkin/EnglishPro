"use client";

import { useEffect, useState } from "react";

import { usePathname } from 'next/navigation';

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

import Сheck_cookie_action from "../../actions/check_cookie_action";


let cookies_existence = false;

export default function Header() {

   const [visibility , set_visibility] = useState( false );

   const path_name = usePathname(); 

   const cookie = async () => {

      cookies_existence = await Сheck_cookie_action();

   }

   useEffect (() => {

      cookie();

      set_visibility( true );

   }, []);

  return (

      <div className={ styles.wrapper_header }>   

         <Link id="menu" href='/' className={ `${ styles.link } ${ styles.link_menu } ${ path_name == '/' && styles.link_red }` }>Меню</Link>

         {visibility && cookies_existence && <div className={ styles.menu_icon_div }>
            
            <Link href='/'>

               <Image className={ styles.menu_icon } src='/icons/menu.png' alt='' width={200} height={200}/>

            </Link>

         </div>}

         {visibility && cookies_existence && <div className={ styles.settings_profile_div }>

            <Link id="settings" href='/settings' className={ `${ styles.link_settings } ${ path_name == '/settings' && styles.link_red }` }>Настройки</Link>

            <Link id="profile" href='/profile' className={ `${ styles.link } ${ path_name == '/profile' && styles.link_red }` }>Профиль</Link>

         </div>}

         {visibility && cookies_existence && <div className={ styles.settings_profile_icons_div }>

            <Link id="settings" href='/settings'>

               <Image className={ styles.settings_circle } src='/icons/settings.png' alt='' width={200} height={200}/>

            </Link>

            <Link id="profile" href='/profile'>

               <Image className={ styles.profile_circle } src='/icons/profile.png' alt='' width={200} height={200}/>
               
            </Link>

         </div>}

         {visibility && !cookies_existence && <Link href='/login' className={ `${ styles.link } ${ path_name == '/login' && styles.link_red }` }>Вход / Регистрация</Link>}

      </div>

   );

}

