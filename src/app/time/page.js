"use client"

import React, { useState } from "react"
import Link from "next/link";
import Header from "../header/page";
import styles from "./page.module.css";

export default function Time() {

   const [href, set_href] = useState('/time/past_to')

   function btn_select_category(a) {

      if ( a == 1 ) { btn_past_to_after_before_till_of.style.backgroundColor = '#AAE8F6' } else { btn_past_to_after_before_till_of.style.backgroundColor = '#D7E5FF'}
      if ( a == 2 ) { btn_digital_time.style.backgroundColor = '#AAE8F6' } else { btn_digital_time.style.backgroundColor = '#D7E5FF'}
      if ( a == 3 ) { btn_military_time.style.backgroundColor = '#AAE8F6' } else { btn_military_time.style.backgroundColor = '#D7E5FF'}

      if ( a == 1 ) { set_href('/time/past_to'); } 
      if ( a == 2 ) { set_href('/time/digital_time'); }
      if ( a == 3 ) { set_href('/time/military_time'); } 

   } 

   return (

      <div id="wrapper">

         <Header />

         <div id="content">

            <div id='btn_past_to_after_before_till_of' className={`${ styles.select } ${ styles.select_background }`} onClick={ () => btn_select_category( 1 ) }>

               <p className={ styles.select_p }>past - to <br/> after - before / till / of</p>

            </div>

            <div id='btn_digital_time' className={ styles.select } onClick={ () => btn_select_category( 2 ) }>

               <p className={ styles.select_p }>digital time</p>

            </div>

            <div id='btn_military_time' className={ styles.select } onClick={ () => btn_select_category( 3 ) }>

               <p className={ styles.select_p }>military time</p>

            </div>

            <Link id='btn_link' href={href}>

               <div className={ styles.btn_link_div }>

                  <p className={ styles.select_p }>Далее</p>

               </div>

            </Link>   
                  
         </div>
                 
      </div>

   );

}










