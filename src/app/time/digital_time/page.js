"use client";

import Header from "../../header/page";
import styles from "./page.module.css";

import { array_of_time_digital_time } from "../../../../public/array_of_time.js";

let key = 0;

let sound = true;
let number = false;
let voiceover = true;

export default function Digital_time() {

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

   function btn_turning_voiceover_on_and_off() { 
      
      if ( voiceover ) { 

         btn_turning_voiceover_on_and_off_id.innerHTML = 'Eng';

      } else { 

         btn_turning_voiceover_on_and_off_id.innerHTML = 'Rus';
      
      }
      
      voiceover = !voiceover; 

   }

   // =====================================================================================================================

   function btn_repeat_sound() {

      let audio = document.getElementsByTagName('audio');
   
      audio[0].play();
        
      for (let i = 0; i < audio.length - 1 ; i++) {
   
         audio[i].addEventListener('ended', function() {
   
               audio[i + 1].play();
   
         });
   
      }  

   } 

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

      array_of_time_digital_time.sort( () => Math.random() - 0.5 );

      main_word.innerHTML = array_of_time_digital_time[key][0];

      completion_audio();

      if ( sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'none';  } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; }     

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
   
      if ( key >= array_of_time_digital_time.length ) {

         key = 0;

         array_of_time_digital_time.sort( () => Math.random() - 0.5 );

      } else {

         key += 1;

      }

      main_word.innerHTML = array_of_time_digital_time[key][0];

      completion_audio();

      if ( number ) { main_word.style.display = 'block'; } else { main_word.style.display = 'none'; }
      
   }

   // =====================================================================================================================
   
   function completion_audio() {

      document.getElementById('player_1').src = '';
      document.getElementById('player_2').src = '';

      let time_array = array_of_time_digital_time[key][0].split(' ');

      if ( voiceover ) {

         if ( time_array[2] == 0 ) {

            document.getElementById('player_1').src = '/sounds/time/digital_time/eng/' + array_of_time_digital_time[key][1] + '.mp3';
   
         } else {
   
            document.getElementById('player_1').src = '/sounds/time/digital_time/eng/' + array_of_time_digital_time[key][1] + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/time/digital_time/eng/' + array_of_time_digital_time[key][2] + '.mp3';
   
         }

      } else {

         if ( time_array[2] == 0 ) {

            document.getElementById('player_1').src = '/sounds/time/digital_time/rus/' + array_of_time_digital_time[key][2] + '.mp3';
   
         } else {
   
            document.getElementById('player_1').src = '/sounds/time/digital_time/rus/' + array_of_time_digital_time[key][3] + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/time/digital_time/rus/' + array_of_time_digital_time[key][4] + '.mp3';
   
         }

      }

      if ( sound ) {

         let audio = document.getElementsByTagName('audio');
   
         audio[0].play();
           
         for (let i = 0; i < audio.length - 1 ; i++) {
      
            audio[i].addEventListener('ended', function() {
      
                  audio[i + 1].play();
      
            });
      
         }  

      }
   
   }

   // =====================================================================================================================

   return (

      <div id="wrapper">

         <Header />

         <div id="section_1" className={ styles.section_1 }>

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

            <button id="btn_turning_voiceover_on_and_off_id" className={ styles.btn_voiceover } onClick={ btn_turning_voiceover_on_and_off }>Eng</button>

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
         <audio id="player_2" className={ styles.player_general } src={null} />
      
      </div>

   );

}







