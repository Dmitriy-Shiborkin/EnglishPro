"use client"

import Header from "../../header/page";
import styles from "./page.module.css";

import { array_of_time_past_to } from "../../../../public/array_of_time.js";

let key = 0;

let after_an_hour;
let up_to_an_hour;

let value_without_specifying = true;
let value_approximately = false;
let value_about = false;
let value_аround = false;
let value_nearly = false;
let value_almost = false;
let value_sharp = false;
let value_exactly = false;
let value_precisely = false;

let value_arr = [];
let value_arr_key = 0;

let value_past_to = true;
let value_after_before = false;
let value_after_till = false;
let value_after_of = false;

let value_arr_1 = [];
let value_arr_1_key = 0;

let sound = true;
let number = false;
let voiceover = true;

export default function Past_to() {

   // =====================================================================================================================

   function btn_choosing_categories_after_and_before(a) {  

      if ( a == 1 ) { 

         if ( value_past_to ) { btn_past_to.style.backgroundColor = '#D7E5FF'; } else { btn_past_to.style.backgroundColor = '#AAE8F6'; }

         value_past_to = !value_past_to;

      } else if ( a == 2 ) { 

         if ( value_after_before ) { btn_after_before.style.backgroundColor = '#D7E5FF'; } else { btn_after_before.style.backgroundColor = '#AAE8F6'; }

         value_after_before = !value_after_before;

      } else if ( a == 3 ) { 

         if ( value_after_till ) { btn_after_till.style.backgroundColor = '#D7E5FF'; } else { btn_after_till.style.backgroundColor = '#AAE8F6'; }

         value_after_till = !value_after_till;

      } else if ( a == 4 ) { 

         if ( value_after_of ) { btn_after_of.style.backgroundColor = '#D7E5FF'; } else { btn_after_of.style.backgroundColor = '#AAE8F6'; }

         value_after_of = !value_after_of;

      }

   }

   function btn_selection_of_refinement_categories(a) {

      if ( a == 1 ) { 
         
         if ( value_without_specifying ) { btn_without_specifying.style.backgroundColor = '#D7E5FF'; } else { btn_without_specifying.style.backgroundColor = '#AAE8F6'; }

         value_without_specifying = !value_without_specifying;

         btn_approximately.style.backgroundColor = '#D7E5FF';
         btn_about.style.backgroundColor = '#D7E5FF';
         btn_аround.style.backgroundColor = '#D7E5FF';
         btn_nearly.style.backgroundColor = '#D7E5FF'
         btn_almost.style.backgroundColor = '#D7E5FF';
         btn_sharp.style.backgroundColor = '#D7E5FF';
         btn_exactly.style.backgroundColor = '#D7E5FF';
         btn_precisely.style.backgroundColor = '#D7E5FF';

         value_approximately = false;
         value_about = false;
         value_аround = false;
         value_nearly = false;
         value_almost = false;
         value_sharp = false;
         value_exactly = false;
         value_precisely = false;

      } else if ( a == 2 ) { 
         
         if ( value_approximately ) { btn_approximately.style.backgroundColor = '#D7E5FF'; } else { btn_approximately.style.backgroundColor = '#AAE8F6'; }

         value_approximately = !value_approximately;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 3 ) { 
         
         if ( value_about ) { btn_about.style.backgroundColor = '#D7E5FF'; } else { btn_about.style.backgroundColor = '#AAE8F6'; }

         value_about = !value_about;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 4 ) { 
         
         if ( value_аround ) { btn_аround.style.backgroundColor = '#D7E5FF'; } else { btn_аround.style.backgroundColor = '#AAE8F6'; }

         value_аround = !value_аround;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 5 ) { 
         
         if ( value_nearly ) { btn_nearly.style.backgroundColor = '#D7E5FF'; } else { btn_nearly.style.backgroundColor = '#AAE8F6'; }

         value_nearly = !value_nearly;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 6 ) { 
         
         if ( value_almost ) { btn_almost.style.backgroundColor = '#D7E5FF'; } else { btn_almost.style.backgroundColor = '#AAE8F6'; }

         value_almost = !value_almost;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 7 ) { 
         
         if ( value_sharp ) { btn_sharp.style.backgroundColor = '#D7E5FF'; } else { btn_sharp.style.backgroundColor = '#AAE8F6'; }

         value_sharp = !value_sharp;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 8 ) { 
         
         if ( value_exactly ) { btn_exactly.style.backgroundColor = '#D7E5FF'; } else { btn_exactly.style.backgroundColor = '#AAE8F6'; }

         value_exactly = !value_exactly;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      } else if ( a == 9 ) { 
         
         if ( value_precisely ) { btn_precisely.style.backgroundColor = '#D7E5FF'; } else { btn_precisely.style.backgroundColor = '#AAE8F6'; }

         value_precisely = !value_precisely;

         btn_without_specifying.style.backgroundColor = '#D7E5FF';
         value_without_specifying = false;

      }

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

      if ( value_past_to ) { value_arr_1.push( ['past', 'to'] ); }
      if ( value_after_before ) { value_arr_1.push( ['after', 'before'] ); }
      if ( value_after_till ) { value_arr_1.push( ['after', 'till'] ); }
      if ( value_after_of ) { value_arr_1.push( ['after', 'of'] ); }

      if ( value_without_specifying != true ) {

         if ( value_approximately ) { value_arr.push('approximately'); }
         if ( value_about ) { value_arr.push('about'); }
         if ( value_аround ) { value_arr.push('аround'); }
         if ( value_nearly ) { value_arr.push('nearly'); }
         if ( value_almost ) { value_arr.push('almost'); }
         if ( value_sharp ) { value_arr.push('sharp'); }
         if ( value_exactly ) { value_arr.push('exactly'); }
         if ( value_precisely ) { value_arr.push('precisely'); }

      }

      array_of_time_past_to.sort( () => Math.random() - 0.5 );

      value_arr.sort( () => Math.random() - 0.5 );

      value_arr_1.sort( () => Math.random() - 0.5 );

      main_word.innerHTML = array_of_time_past_to[key][0];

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
   
      if ( key >= array_of_time_past_to.length ) {

         key = 0;

         array_of_time_past_to.sort( () => Math.random() - 0.5 );

      } else {

         key += 1;

      }

      if ( value_arr_1.length > 1 ) {

         if ( value_arr_1_key >= value_arr_1.length - 1 ) {

            value_arr_1_key = 0;
   
            value_arr_1.sort( () => Math.random() - 0.5 );
   
         } else {
   
            value_arr_1_key += 1;
   
         }

      }

      if ( value_arr_key >= value_arr.length - 1 ) {

         value_arr_key = 0;

         value_arr.sort( () => Math.random() - 0.5 );

      } else {

         value_arr_key += 1;

      }

      main_word.innerHTML = array_of_time_past_to[key][0];

      completion_audio();

      if ( number ) { main_word.style.display = 'block'; } else { main_word.style.display = 'none'; }
      
   }

   // =====================================================================================================================
   
   function completion_audio() {

      document.getElementById('player_1').src = '';
      document.getElementById('player_2').src = '';

      after_an_hour = value_arr_1[value_arr_1_key][0];
      up_to_an_hour = value_arr_1[value_arr_1_key][1];

      let time_array = array_of_time_past_to[key][0].split(' ');

      if ( value_arr.length == 0 ) {

         if ( time_array[2] == 0 ) {

            document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + array_of_time_past_to[key][1] + '.mp3';
   
         } else {
   
            document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + array_of_time_past_to[key][1] + '.mp3';
   
            if ( time_array[2] < 31 ) {
   
               document.getElementById('player_2').src = '/sounds/time/past_to/' + after_an_hour + ' ' + array_of_time_past_to[key][2] + '.mp3';
   
            } else {
   
               document.getElementById('player_2').src = '/sounds/time/past_to/' + up_to_an_hour + ' ' + array_of_time_past_to[key][2] + '.mp3';
   
            }
   
         }

      } else {

         if ( value_arr[value_arr_key] == 'sharp' ) {

            if ( time_array[2] == 0 ) {

               document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + array_of_time_past_to[key][1] + ' ' + value_arr[value_arr_key] + '.mp3';
      
            } else {
      
               document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + array_of_time_past_to[key][1] + '.mp3';
      
               if ( time_array[2] < 31 ) {
      
                  document.getElementById('player_2').src = '/sounds/time/past_to/' + after_an_hour + ' ' + array_of_time_past_to[key][2] + ' ' + value_arr[value_arr_key] + '.mp3';
      
               } else {
      
                  document.getElementById('player_2').src = '/sounds/time/past_to/' + up_to_an_hour + ' ' + array_of_time_past_to[key][2] + ' ' + value_arr[value_arr_key] + '.mp3';
      
               }
      
            }

         } else {

            if ( time_array[2] == 0 ) {

               document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + value_arr[value_arr_key] + ' ' + array_of_time_past_to[key][1] + '.mp3';
      
            } else {
      
               document.getElementById('player_1').src = `/sounds/time/past_to/it's ` + value_arr[value_arr_key] + ' ' + array_of_time_past_to[key][1] + '.mp3';
      
               if ( time_array[2] < 31 ) {
      
                  document.getElementById('player_2').src = '/sounds/time/past_to/' + after_an_hour + ' ' + array_of_time_past_to[key][2] + '.mp3';
      
               } else {
      
                  document.getElementById('player_2').src = '/sounds/time/past_to/' + up_to_an_hour + ' ' + array_of_time_past_to[key][2] + '.mp3';
      
               }
      
            }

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

            <div className={ styles.two_colom }>

               <div>

                  <p className={ styles.title }>Выберите одну или<br/>несколько категорий</p>
               
                  <div id='btn_past_to' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => { btn_choosing_categories_after_and_before(1) } }>

                     <p className={ styles.category_button_title }>past - to</p>

                  </div>

                  <div id='btn_after_before' className={ styles.category_button } onClick={ () => { btn_choosing_categories_after_and_before(2) } }>

                     <p className={ styles.category_button_title }>after - before</p>

                  </div>

                  <div id='btn_after_till' className={ styles.category_button } onClick={ () => { btn_choosing_categories_after_and_before(3) } }>

                     <p className={ styles.category_button_title }>after - till</p>

                  </div>

                  <div id='btn_after_of' className={ styles.category_button } onClick={ () => { btn_choosing_categories_after_and_before(4) } }>

                     <p className={ styles.category_button_title }>after - of</p>

                  </div>

               </div>

               <div>

                  <p className={ styles.title }>Выберите одну или<br/>несколько категорий</p>

                  <div id='btn_without_specifying' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => { btn_selection_of_refinement_categories(1) } }>

                     <p className={ styles.category_button_title }>без уточнения</p>

                  </div>

                  <div id='btn_approximately' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(2) } }>

                     <p className={ styles.category_button_title }>approximately (приблизительно)</p>

                  </div>

                  <div id='btn_about' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(3) } }>

                     <p className={ styles.category_button_title }>about (около)</p>

                  </div>

                  <div id='btn_аround' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(4) } }>

                     <p className={ styles.category_button_title }>аround (около)</p>

                  </div>

                  <div id='btn_nearly' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(5) } }>

                     <p className={ styles.category_button_title }>nearly (около)</p>

                  </div>

                  <div id='btn_almost' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(6) } }>

                     <p className={ styles.category_button_title }>almost (почти)</p>

                  </div>

                  <div id='btn_sharp' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(7) } }>

                     <p className={ styles.category_button_title }>sharp (ровно)</p>

                  </div>

                  <div id='btn_exactly' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(8) } }>

                     <p className={ styles.category_button_title }>exactly (ровно)</p>

                  </div>

                  <div id='btn_precisely' className={ styles.category_button } onClick={ () => { btn_selection_of_refinement_categories(9) } }>

                     <p className={ styles.category_button_title }>precisely (ровно)</p>

                  </div>

               </div>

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







