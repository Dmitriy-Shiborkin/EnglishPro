"use client";

import Header from "../../header/page";
import styles from "./page.module.css";

import { array_of_fractional_without_integers, array_of_fractional_with_integers } from "../../../../public/array_of_fractional";

let select = 'without_integers';

let key = 0;

let sound = true;
let number = false;

export default function Fractional() {

   // =====================================================================================================================

   function btn_without_integers_d() {

      btn_with_integers.style.backgroundColor = '#D7E5FF';
      btn_without_integers.style.backgroundColor = '#AAE8F6';

      select = 'without_integers';

   }

   function btn_with_integers_d() {

      btn_with_integers.style.backgroundColor = '#AAE8F6';
      btn_without_integers.style.backgroundColor = '#D7E5FF';

      select = 'with_integers';

   }

   // =====================================================================================================================

   function btn_turning_sound_on_and_off () { 

      if ( sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through';  } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'none'; }     
 
      sound = !sound; 
   
   }

   function btn_turning_numbers_on_and_off () {

      if ( number ) { 
         
         main_word.style.display = 'none'; 
         
         btn_turning_numbers_on_and_off_id.style.textDecoration = 'line-through';

      } else { 
         
         main_word.style.display = 'block'; 

         btn_turning_numbers_on_and_off_id.style.textDecoration = 'none';
      
      }

      number = !number;

   }

   // =====================================================================================================================
   
   function btn_repeat_sound() { player_1.play(); } 

   function btn_repeat_number() { main_word.style.display = 'block'; }

   // =====================================================================================================================

   function btn_mode_sound() { 

      if ( sound ) { btn_mode_sound_id.style.backgroundColor = '#D7E5FF'; } else { btn_mode_sound_id.style.backgroundColor = '#AAE8F6'; }
      
      sound = !sound; 

   }

   function btn_mode_number() { 

      if ( number ) { btn_mode_number_id.style.backgroundColor = '#D7E5FF'; } else { btn_mode_number_id.style.backgroundColor = '#AAE8F6'; }

      number = !number; 
   
   }

   // =====================================================================================================================

   function btn_begin() {

      section_1.style.display = 'none';
   
      section_2.style.display = 'block';
   
      if ( select == 'without_integers' ) {

         array_of_fractional_without_integers.sort( () => Math.random() - 0.5 );

         main_word.innerHTML = array_of_fractional_without_integers[key][0];
   
         document.getElementById('player_1').src = '/sounds/numbers/fractional/without integers/' + array_of_fractional_without_integers[key][1] + '.mp3';

      } else {

         array_of_fractional_with_integers.sort( () => Math.random() - 0.5 );

         main_word.innerHTML = array_of_fractional_with_integers[key][0];
   
         document.getElementById('player_1').src = '/sounds/numbers/fractional/with integers/' + array_of_fractional_with_integers[key][1] + '.mp3';

      }

      if ( sound ) { 

         btn_turning_sound_on_and_off_id.style.textDecoration = 'none';

         player_1.play(); 

      } else { 
         
         btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; 
      
      }     

      if ( number ) { 
         
         main_word.style.display = 'block '; 
         btn_turning_numbers_on_and_off_id.style.textDecoration = 'none';

      } else { 
         
         main_word.style.display = 'none'; 
         btn_turning_numbers_on_and_off_id.style.textDecoration = 'line-through';
      }
   
   }

   // =====================================================================================================================
   
   function btn_next() {

      key += 1;
   
      if ( select == 'without_integers' ) {

         if ( key >= array_of_fractional_without_integers.length ) {

            array_of_fractional_without_integers.sort( () => Math.random() - 0.5 );

            key = 0;

         }

         main_word.innerHTML = array_of_fractional_without_integers[key][0];
   
         document.getElementById('player_1').src = '/sounds/numbers/fractional/without integers/' + array_of_fractional_without_integers[key][1] + '.mp3';

      } else {

         if ( key >= array_of_fractional_with_integers.length ) {

            array_of_fractional_with_integers.sort( () => .5 - Math.random() );

            key = 0;

         }

         main_word.innerHTML = array_of_fractional_with_integers[key][0];
   
         document.getElementById('player_1').src = '/sounds/numbers/fractional/with integers/' + array_of_fractional_with_integers[key][1] + '.mp3';

      }

      if ( number ) { main_word.style.display = 'block'; } else { main_word.style.display = 'none'; }

      if ( sound ) { player_1.play(); }
   
   }

   // =====================================================================================================================

   return (

      <div id="wrapper">

         <Header />

         <div id="section_1" className={ styles.section_1 }>

          <p className={ styles.title }>Выберите категорию чисел</p>

            <div id='btn_without_integers' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ btn_without_integers_d }>

               <p className={ styles.category_button_title }>Без целых чисел</p>

            </div>

            <div id='btn_with_integers' className={ styles.category_button } onClick={ btn_with_integers_d }>

               <p className={ styles.category_button_title }>С целыми числами</p>

            </div>

            <p className={ styles.p_select_sound_mode_or_word_mode }>Выберите режим</p>

            <div>

               <button id="btn_mode_sound_id" className={`${ styles.btn_mode_sound } ${ styles.selected_category_button }`} onClick={ btn_mode_sound }>звук</button>  

               <button id="btn_mode_number_id" className={ styles.btn_mode_number } onClick={ btn_mode_number }>число</button>

            </div>

            <button className={ styles.btn_begin } onClick={ btn_begin }>Начать</button>

         </div>

         <div id="section_2" className={ styles.section_2 }>

            <div className={ styles.btn_top_section }>

               <button id="btn_turning_sound_on_and_off_id" className={ styles.btn_sound } onClick={ btn_turning_sound_on_and_off }>звук</button>

               <button id="btn_turning_numbers_on_and_off_id" className={ styles.btn_number } onClick={ btn_turning_numbers_on_and_off }>число</button>

            </div>  

            <div className={ styles.card }>

               <p id="main_word" className={ styles.main_word }></p>

            </div>     

            <div className={ styles.btn_bottom_section }>

               <div className={ styles.btn_div_repeat_sound }>

                  <button className={ styles.btn_repeat_sound } onClick={ btn_repeat_sound }>звук</button>

               </div>

               <div className={ styles.btn_div_next }>

                  <button className={ styles.btn_next } onClick={ btn_next }>Дальше</button>

               </div>

               <div className={ styles.btn_div_repeat_number }>

                  <button className={ styles.btn_repeat_number } onClick={ btn_repeat_number }>число</button>

               </div>

            </div>

         </div>

         <audio id="player_1" className={ styles.player_general } src={null} />

      </div>

   );

}









