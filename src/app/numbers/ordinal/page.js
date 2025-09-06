"use client";

import Header from "../../header/page";
import styles from "./page.module.css";

let select = 1;

let str_1;
   
let str_2;

let str_3;
   
let str_4;

let key = 0;

let max;

let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 
               11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 
               21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 
               31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 
               41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 
               51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 
               61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 
               71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 
               81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 
               91, 92, 93, 94, 95, 96, 97, 98, 99]

let numbers_modified;

let sound = true;
let number = false;

export default function Ordinal() {

   // =====================================================================================================================

   function btn_choosing_a_category(a) {

      if ( a == 1 ) { btn_0_10.style.backgroundColor = '#AAE8F6'; } else { btn_0_10.style.backgroundColor = '#D7E5FF'; }

      if ( a == 2 ) { btn_10_20.style.backgroundColor = '#AAE8F6'; } else { btn_10_20.style.backgroundColor = '#D7E5FF'; }

      if ( a == 3 ) { btn_0_100.style.backgroundColor = '#AAE8F6'; } else { btn_0_100.style.backgroundColor = '#D7E5FF'; }

      if ( a == 4 ) { btn_0_1_000.style.backgroundColor = '#AAE8F6'; } else { btn_0_1_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 5 ) { btn_0_10_000.style.backgroundColor = '#AAE8F6'; } else { btn_0_10_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 6 ) { btn_0_100_000.style.backgroundColor = '#AAE8F6'; } else { btn_0_100_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 7 ) { btn_0_1_000_000.style.backgroundColor = '#AAE8F6'; } else { btn_0_1_000_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 8 ) { btn_1_000_000_1_000_000_000.style.backgroundColor = '#AAE8F6'; } else { btn_1_000_000_1_000_000_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 9 ) { btn_1_000_000_000_1_000_000_000_000.style.backgroundColor = '#AAE8F6'; } else { btn_1_000_000_000_1_000_000_000_000.style.backgroundColor = '#D7E5FF'; }

      select = a;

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

   function btn_repeat_sound() {

      let audio = document.getElementsByTagName('audio');
   
      audio[0].play();
        
      for (let i = 0; i < audio.length; i++) {
   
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
   
      if ( select == 1 || select == 2 || select == 3 ) {
   
         if ( select == 1 ) { max = 9; numbers_modified = numbers.slice(0, 10); }
      
         if ( select == 2 ) { max = 9; numbers_modified = numbers.slice(10, 20); }
      
         if ( select == 3 ) { max = 99; numbers_modified = numbers; }
   
         numbers_modified.sort( () => Math.random() - 0.5 );
      
         let num = String( numbers_modified[key] );
   
         completion_audio( num );

         let compiled_number = splitting_numbers( num );
   
         main_word.innerHTML = compiled_number;
   
      } else if ( select == 4 || select == 5 || select == 6 || select == 7 || select == 8 || select == 9 ) {
   
         if ( select == 4 ) { key = String( Number( String( Math.random() ).slice(2, 5) ) ); }
      
         // if (select == 5) { key = String( Number( String( Math.random() ).slice(2, 6) ) ); }

         if ( select == 5 ) { key = '4000'; }
      
         if ( select == 6 ) { key = String( Number( String( Math.random() ).slice(2, 7) ) ); }
      
         if ( select == 7 ) { key = String( Number( String( Math.random() ).slice(2, 8) ) ); }

         // if (select == 7) { key = '4000001'; }
      
         if ( select == 8 ) { key = String( Number( String( Math.random() ).slice(2, 11) ) ); }
      
         if ( select == 9 ) { key = String( Number( String( Math.random() ).slice(2, 14) ) ); }
   
         completion_audio( key );
      
         let compiled_number = splitting_numbers( key );
   
         main_word.innerHTML = compiled_number;
   
      }

      if ( sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'none'; } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; }     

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
   
      if ( select == 1 || select == 2 || select == 3 ) {
   
         if ( key >= max ) {
   
            let last_value = numbers_modified[key];
   
            key = 0;

            do {

               numbers_modified.sort( () => Math.random() - 0.5 );

            } while (numbers_modified[0] == last_value);

            console.log(numbers_modified);
   
         } else {
   
            key += 1;
   
         }
   
         let num = String( numbers_modified[key] );
   
         completion_audio(num);

         let compiled_number = splitting_numbers(num);
   
         main_word.innerHTML = compiled_number;
      
      } else if ( select == 4 || select == 5 || select == 6 || select == 7 || select == 8 || select == 9 ) {
   
         if ( select == 4 ) { key = String( Number( String( Math.random() ).slice(2, 5) ) ); }
      
         if ( select == 5 ) { key = String( Number( String( Math.random() ).slice(2, 6) ) ); }
      
         if ( select == 6 ) { key = String( Number( String( Math.random() ).slice(2, 7) ) ); }
      
         if ( select == 7 ) { key = String( Number( String( Math.random() ).slice(2, 8) ) ); }
      
         if ( select == 8 ) { key = String( Number( String( Math.random() ).slice(2, 11) ) ); }

         // if (select == 8) { key = '124000001'; }
      
         if ( select == 9 ) { key = String( Number( String( Math.random() ).slice(2, 14) ) ); }

         // if (select == 9) { key = '1000000000'; }
   
         completion_audio( key );
      
         let compiled_number = splitting_numbers( key );
   
         main_word.innerHTML = compiled_number;
   
      }

      if ( number ) { main_word.style.display = 'block'; } else { main_word.style.display = 'none'; }
   
   }

   // =====================================================================================================================
   
   function splitting_numbers(str) {
   
      let new_str;
   
      if ( str.length == 1 || str.length == 2 || str.length == 3 ) { new_str = str; }
   
      if ( str.length == 4 ) { new_str = str.slice(0, 1) + ' ' + str.slice(1, 4); }
   
      if ( str.length == 5 ) { new_str = str.slice(0, 2) + ' ' + str.slice(2, 5); }
   
      if ( str.length == 6 ) { new_str = str.slice(0, 3) + ' ' + str.slice(3, 6); }
   
      if ( str.length == 7 ) { new_str = str.slice(0, 1) + ' ' + str.slice(1, 4) + ' ' + str.slice(4, 7); }
   
      if ( str.length == 8 ) { new_str = str.slice(0, 2) + ' ' + str.slice(2, 5) + ' ' + str.slice(5, 8); }
   
      if ( str.length == 9 ) { new_str = str.slice(0, 3) + ' ' + str.slice(3, 6) + ' ' + str.slice(6, 9); }
   
      if ( str.length == 10 ) { new_str = str.slice(0, 1) + ' ' + str.slice(1, 4) + ' ' + str.slice(4, 7) + ' ' + str.slice(7, 10); }
   
      if ( str.length == 11 ) { new_str = str.slice(0, 2) + ' ' + str.slice(2, 5) + ' ' + str.slice(5, 8) + ' ' + str.slice(8, 11); }
   
      if ( str.length == 12 ) { new_str = str.slice(0, 3) + ' ' + str.slice(3, 6) + ' ' + str.slice(6, 9) + ' ' + str.slice(9, 12); }


      if ( new_str == 0 ) {  

      } else if ( new_str[new_str.length - 1] == 1 ) { new_str += ' st'; 

      } else if ( new_str[new_str.length - 1] == 2 ) { new_str += ' nd'; 

      } else if ( new_str[new_str.length - 1] == 3 ) { new_str += ' rd'; 

      } else { new_str += ' th'; }
   
      return new_str;
   
   }

   // =====================================================================================================================
   
   function completion_audio( str ) {
   
      document.getElementById('player_1').src = '';
      document.getElementById('player_2').src = '';
      document.getElementById('player_3').src = '';
      document.getElementById('player_4').src = '';
   
      if ( str.length == 1 || str.length == 2 || str.length == 3 ) { 
   
         document.getElementById('player_1').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str + '.mp3';
   
      }

      if ( str.length == 4 || str.length == 5 || str.length == 6 ) {

         if ( str.length == 4 ) { 

            str_1 = str.slice(0, 1); 
            
            str_2 = Number( str.slice(1, 4) ); 
         
         }
      
         if ( str.length == 5 ) { 
            
            str_1 = str.slice(0, 2); 
            
            str_2 = Number( str.slice(2, 5) ); 
         
         }
      
         if ( str.length == 6 ) { 
            
            str_1 = str.slice(0, 3); 
            
            str_2 = Number( str.slice(3, 6) ); 
         
         }

         if ( str_2 == 0 ) {
   
            document.getElementById('player_1').src = '/sounds/numbers/oridinal/thousand/' + str_1 + '.mp3';

         } else {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/thousand/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_2 + '.mp3';

         }

      }

      if ( str.length == 7 || str.length == 8 || str.length == 9 ) { 

         if ( str.length == 7 ) { 
            
            str_1 = str.slice(0, 1); 
            
            str_2 = Number( str.slice(1, 4) ); 
            
            str_3 = Number( str.slice(4, 7) ); 
         
         }
      
         if ( str.length == 8 ) { 
            
            str_1 = str.slice(0, 2); 
            
            str_2 = Number( str.slice(2, 5) ); 
            
            str_3 = Number( str.slice(5, 8) ); 
         
         }
      
         if ( str.length == 9 ) { 
            
            str_1 = str.slice(0, 3); 
            
            str_2 = Number( str.slice(3, 6) ); 
            
            str_3 = Number( str.slice(6, 9) ); 
         
         }

         if ( str_2 == 0 && str_3 == 0 ) {
   
            document.getElementById('player_1').src = '/sounds/numbers/oridinal/million/' + str_1 + '.mp3';

         } else if ( str_2 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/million/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_3 + '.mp3';

         } else if ( str_3 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/million/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/oridinal/thousand/' + str_2 + '.mp3';

         } else {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/million/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/quantitative/thousand/' + str_2 + '.mp3';
      
            document.getElementById('player_3').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_3 + '.mp3';

         }

      }

      if ( str.length == 10 || str.length == 11 || str.length == 12 ) { 

         if ( str.length == 10 ) { 
   
            str_1 = str.slice(0, 1);
      
            str_2 = Number( str.slice(1, 4) );
      
            str_3 = Number( str.slice(4, 7) );
      
            str_4 = Number( str.slice(7, 10) );
   
         }
      
         if ( str.length == 11 ) { 
      
            str_1 = str.slice(0, 2);
      
            str_2 = Number( str.slice(2, 5) );
      
            str_3 = Number( str.slice(5, 8) );
      
            str_4 = Number( str.slice(8, 11) );
         
         }
      
         if ( str.length == 12 ) { 
      
            str_1 = str.slice(0, 3);
      
            str_2 = Number( str.slice(3, 6) );
      
            str_3 = Number( str.slice(6, 9) );
      
            str_4 = Number( str.slice(9, 12) );
         
         }

         if ( str_2 == 0 && str_3 == 0 && str_4 == 0 ) {
      
            document.getElementById('player_1').src = '/sounds/numbers/oridinal/billion/' + str_1 + '.mp3';

         } else if ( str_3 == 0 && str_4 == 0 ) {
   
            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';

            document.getElementById('player_2').src = '/sounds/numbers/oridinal/million/' + str_2 + '.mp3';

         } else if ( str_2 == 0 && str_4 == 0 ) {
   
            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';

            document.getElementById('player_2').src = '/sounds/numbers/oridinal/thousand/' + str_3 + '.mp3';

         } else if ( str_2 == 0 && str_3 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_4 + '.mp3';

         } else if ( str_2 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/quantitative/thousand/' + str_3 + '.mp3';

            document.getElementById('player_3').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_4 + '.mp3';

         } else if ( str_3 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/quantitative/million/' + str_2 + '.mp3';

            document.getElementById('player_3').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_4 + '.mp3';

         } else if ( str_4 == 0 ) {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/quantitative/million/' + str_2 + '.mp3';

            document.getElementById('player_3').src = '/sounds/numbers/oridinal/thousand/' + str_3 + '.mp3';

         } else {

            document.getElementById('player_1').src = '/sounds/numbers/quantitative/billion/' + str_1 + '.mp3';
   
            document.getElementById('player_2').src = '/sounds/numbers/quantitative/million/' + str_2 + '.mp3';
      
            document.getElementById('player_3').src = '/sounds/numbers/quantitative/thousand/' + str_3 + '.mp3';
      
            document.getElementById('player_4').src = '/sounds/numbers/oridinal/up_to_a_thousand/' + str_4 + '.mp3';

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

         <div id="section_1" className={ styles.section_1 }>

            <p className={ styles.title }>Выберите категорию чисел</p>

            <div className={ styles.two_colom }>

               <div>

                  <div id='btn_0_10' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => { btn_choosing_a_category( 1 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 10</p>

                  </div>

                  <div id='btn_10_20' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 2 ) } }>

                     <p className={ styles.category_button_title }>от 10 - до 20</p>

                  </div>

                  <div id='btn_0_100' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 3 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 100</p>

                  </div>

                  <div id='btn_0_1_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 4 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 1 000</p>

                  </div>

                  <div id='btn_0_10_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 5 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 10 000</p>

                  </div>

               </div>

               <div>

                  <div id='btn_0_100_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 6 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 100 000</p>

                  </div>

                  <div id='btn_0_1_000_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 7 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 1 000 000</p>

                  </div>

                  <div id='btn_1_000_000_1_000_000_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 8 ) } }>

                     <p className={ styles.category_button_title }>от 0 <br /> до 1 000 000 000</p>

                  </div>

                  <div id='btn_1_000_000_000_1_000_000_000_000' className={ styles.category_button } onClick={ () => { btn_choosing_a_category( 9 ) } }>

                     <p className={ styles.category_button_title }>от 0 <br />до 1 000 000 000 000 000</p>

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
         <audio id="player_3" className={ styles.player_general } src={null} />
         <audio id="player_4" className={ styles.player_general } src={null} />
      
      </div>

   );

}







