"use client";

import { useState } from "react";
import Link from "next/link";

import Header from "../header/page";
import styles from "./page.module.css";

export default function Numbers() {

   // =====================================================================================================================

   const [href, set_href] = useState('/numbers/quantitative');

   function btn_choosing_a_category(a) {

      if ( a == 1) { btn_quantitative.style.backgroundColor = '#AAE8F6'; } else { btn_quantitative.style.backgroundColor = '#D7E5FF'; }
      if ( a == 2) { btn_ordinal.style.backgroundColor = '#AAE8F6'; } else { btn_ordinal.style.backgroundColor = '#D7E5FF'; }
      if ( a == 3) { btn_decimal.style.backgroundColor = '#AAE8F6'; } else { btn_decimal.style.backgroundColor = '#D7E5FF'; }
      if ( a == 4) { btn_fractional.style.backgroundColor = '#AAE8F6'; } else { btn_fractional.style.backgroundColor = '#D7E5FF'; }

      if ( a == 1 ) { set_href( '/numbers/quantitative' ); } 
      if ( a == 2 ) { set_href( '/numbers/ordinal' ); }
      if ( a == 3 ) { set_href( '/numbers/decimal' ); } 
      if ( a == 4 ) { set_href( '/numbers/fractional' ); } 

   }

   // =====================================================================================================================

   return (

      <div id="wrapper">

         <Header />

         <div id="content">

            <p className={ styles.title }>Выберите категорию чисел</p>

            <div id='btn_quantitative' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => btn_choosing_a_category( 1 ) }>

               <p className={ styles.category_button_title }>Количественные</p>

            </div>

            <div id='btn_ordinal' className={ styles.category_button } onClick={ () => btn_choosing_a_category( 2 ) }>

               <p className={ styles.category_button_title }>Порядковые</p>

            </div>

            <div id='btn_decimal' className={ styles.category_button } onClick={ () => btn_choosing_a_category( 3 ) }>

               <p className={ styles.category_button_title }>Десятичные</p>

            </div>

            <div id='btn_fractional' className={ styles.category_button } onClick={ () => btn_choosing_a_category( 4 ) }>

               <p className={ styles.category_button_title }>Дробные</p>

            </div>

            <Link id='btn_link' href={href}>

               <div className={ styles.btn_link_div }>

                  <p className={ styles.btn_link_p }>Далее</p>

               </div>

            </Link>   
                  
         </div>
                 
      </div>

   );

}



