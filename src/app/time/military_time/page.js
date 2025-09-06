"use client"

import { useState } from "react";

import Header from "../../header/page";
import styles from "./page.module.css";

import { array_of_time_past_to } from "../../../../public/array_of_time.js";

let key = 0;

export default function Military_time() {

   const [sound, set_sound] = useState(true);
   const [number, set_number] = useState(true);

   // =====================================================================================================================

   function btn_sound_fun() { 

      set_sound(!sound);
   
   }

   // =====================================================================================================================

   function btn_number_fun() {

      if ( number ) {

         main_word.style.display = 'none';

      } else {

         main_word.style.display = 'block';

      }

      set_number(!number);

   }

   // =====================================================================================================================

   function btn_repeat_sound_fun() {

      let audio = document.getElementsByTagName('audio');
   
      audio[0].play();
        
      for (let i = 0; i < audio.length; i++) {
   
         audio[i].addEventListener('ended', function() {
   
               audio[i + 1].play();
   
         });
   
      }  

   } 

   // =====================================================================================================================

   function begin() {

      section_1.style.display = 'none';
   
      section_2.style.display = 'block';
   
      if ( select == 1 || select == 2 || select == 3 || select == 4 || select == 5 ) {
   
         array_of_time_past_to.sort( () => Math.random() - 0.5 );
      
         main_word.innerHTML = array_of_time_past_to[key][1];
   
         completion_audio();
   
      }
   
   }

   // =====================================================================================================================
   
   function next() {
   
      if ( select == 1 || select == 2 || select == 3 || select == 4 || select == 5 ) {
   
         if ( key >= array_of_time_past_to.length ) {
   
            key = 0;
   
            array_of_time_past_to.sort( () => Math.random() - 0.5 );
   
         } else {
   
            key += 1;
   
         }
   
         completion_audio();
   
         main_word.innerHTML = array_of_time_past_to[key][1];
      
      }
   
   }

   // =====================================================================================================================
   
   function completion_audio() {

      document.getElementById('player_1').src = '';
      document.getElementById('player_2').src = '';
      document.getElementById('player_3').src = '';
      document.getElementById('player_4').src = '';

      let after_an_hour;

      let up_to_an_hour;

      if ( select == 1 || select == 2 || select == 3 || select == 4 ) {

         if ( select == 1 ) { after_an_hour = 'past'; up_to_an_hour = 'to'; }

         if ( select == 2 ) { after_an_hour = 'after'; up_to_an_hour = 'before'; }

         if ( select == 3 ) { after_an_hour = 'after'; up_to_an_hour = 'till'; }

         if ( select == 4 ) { after_an_hour = 'after'; up_to_an_hour = 'of'; }

         

         let time_array = array_of_time_past_to[key][1].split(' ');

         if ( time_array[2] == 0 ) {

            document.getElementById('player_1').src = '/sounds/time/its ' + array_of_time_past_to[key][2] + '.mp3';

         } else {

            document.getElementById('player_1').src = '/sounds/time/its ' + array_of_time_past_to[key][2] + '.mp3';

            if ( time_array[2] < 31 ) {
   
               document.getElementById('player_2').src = '/sounds/time/' + after_an_hour + ' ' + array_of_time_past_to[key][3] + '.mp3';
   
            } else {
   
               document.getElementById('player_2').src = '/sounds/time/' + up_to_an_hour + ' ' + array_of_time_past_to[key][3] + '.mp3';
   
            }

         }

      } else if ( select == 5 ) {

         let time_array = array_of_time_past_to[key][1].split(' ');

         if ( time_array[2] == 0 ) {

            document.getElementById('player_1').src = '/sounds/time/its ' + array_of_time_past_to[key][2] + '.mp3';

         } else {

            document.getElementById('player_1').src = '/sounds/time/its ' + array_of_time_past_to[key][4] + '.mp3';

            document.getElementById('player_2').src = '/sounds/time/' + array_of_time_past_to[key][5] + '.mp3';

         }

      }

      if ( sound ) {

         let audio = document.getElementsByTagName('audio');
   
         audio[0].play();
           
         for (let i = 0; i < audio.length; i++) {
      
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

         military_time

         <div className={ styles.content }>

            <div id="section_1" className={ styles.section_1 }>

               <button className={ styles.btn_begin } onClick={ begin }>Начать</button>

            </div>

            <div id="section_2" className={ styles.section_2 }>

               <div className={ styles.btn_top_section }>

                  <button className={ styles.btn_sound } onClick={ btn_sound_fun }>{sound ? 'звук' : <s>звук</s>}</button>

                  <button className={ styles.btn_number } onClick={ btn_number_fun }>{number ? 'число' : <s>число</s>}</button>

               </div>  

               <div className={ styles.card }>

                  <p id="main_word" className={ styles.main_word }></p>

               </div>     

               <div className={ styles.btn_bottom_section }>

                  <div className={ styles.btn_div_repeat_sound }>

                     <button className={ styles.btn_repeat_sound } onClick={ btn_repeat_sound_fun }>звук</button>

                  </div>

                  <div className={ styles.btn_div_next }>

                     <button className={ styles.btn_general } onClick={ next }>Дальше</button>

                  </div>

               </div>

            </div>

         </div>

         <audio id="player_1" className={ styles.player_general } src={null} />
         <audio id="player_2" className={ styles.player_general } src={null} />
         <audio id="player_3" className={ styles.player_general } src={null} />
         <audio id="player_4" className={ styles.player_general } src={null} />
      
      </div>

   );

}















// className={`${ styles.btn_general} ${ styles.btn_sound_off}`}











