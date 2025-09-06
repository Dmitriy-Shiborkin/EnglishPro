"use client";

import { useState } from "react";

import Header from "../header/page";

import Link from "next/link";
import styles from "./page.module.css";

export default function Words() {

   // =======================================================================================

   const [href, set_href] = useState( '/words/lists' );
   
   function btn_choosing_a_category( a ) {

      if ( a == 1 ) { btn_lists.style.backgroundColor = '#AAE8F6'; } else { btn_lists.style.backgroundColor = '#D7E5FF'; }
      if ( a == 1 ) { set_href('/words/lists'); } 

      if ( a == 2 ) { btn_categories.style.backgroundColor = '#AAE8F6'; } else { btn_categories.style.backgroundColor = '#D7E5FF'; }
      if ( a == 2 ) { set_href('/words/category'); }

      if ( a == 3 ) { btn_all_words.style.backgroundColor = '#AAE8F6'; } else { btn_all_words.style.backgroundColor = '#D7E5FF'; }
      if ( a == 3 ) { set_href('/words/all_words'); } 

   }

   // =====================================================================================================================

   return (

      <div id="wrapper">

         <Header />

         {/* <div className={ styles.div_center }>

            <div> */}

               <p className={ styles.title }>Выберите категорию слов</p>

                  <div id='btn_lists' 
                     className={ `${ styles.category_button } ${ styles.selected_category_button }` } 
                     onClick={ () => btn_choosing_a_category( 1 ) }>

                     <p className={ styles.category_button_title }>По спискам</p>

                  </div>

                  <div id='btn_categories' 
                     className={ styles.category_button } 
                     onClick={ () => btn_choosing_a_category( 2 ) }>

                     <p className={ styles.category_button_title }>По разделам</p>

                  </div>

                  <div id='btn_all_words' 
                     className={ styles.category_button } 
                     onClick={ () => btn_choosing_a_category( 3 ) }>

                     <p className={ styles.category_button_title }>Все слова</p>

                  {/* </div>

            </div> */}

         </div>

         <Link id='btn_link' href={href}>

            <div className={ styles.btn_link_div }>

               <p className={ styles.btn_link_p }>Далее</p>

            </div>

         </Link>   
               
      </div>
                 
   );

}





