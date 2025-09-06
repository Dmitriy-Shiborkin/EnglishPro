"use client";

import Header from "../../header/page";
import styles from "./page.module.css";

let select = 1;
let select_num_ex;

let zero_before_point = 0;
let zero_after_point = 1;

let key_1;
let key_2;

let sound = true;
let number = false;

export default function Decimal() {

   // =====================================================================================================================

   function btn_number_before_the_dot(a) {

      if ( a == 1 ) { btn_0_10.style.backgroundColor = '#AAE8F6'; } else { btn_0_10.style.backgroundColor = '#D7E5FF'; }

      if ( a == 2 ) { btn_0_100.style.backgroundColor = '#AAE8F6'; } else { btn_0_100.style.backgroundColor = '#D7E5FF'; }

      if ( a == 3 ) { btn_0_1_000.style.backgroundColor = '#AAE8F6'; } else { btn_0_1_000.style.backgroundColor = '#D7E5FF'; }

      if ( a == 4 ) { btn_0.style.backgroundColor = '#AAE8F6'; } else { btn_0.style.backgroundColor = '#D7E5FF'; }

      if ( a == 4 ) {

         show_options.style.display = 'block';

         btn_zero_before_point.style.backgroundColor = '#AAE8F6';
         btn_nought_before_point.style.backgroundColor = '#D7E5FF';
         btn_do_not_pronounce_0.style.backgroundColor = '#D7E5FF';

         zero_before_point = 1;

      } else {

         show_options.style.display = 'none';

         zero_before_point = 0;

      }

      select = a;

   }

   // =====================================================================================================================

   function btn_how_to_read_a_zero_before_a_dot(a) { 

      if ( a == 1 ) { btn_zero_before_point.style.backgroundColor = '#AAE8F6'; zero_before_point = 1; } else { btn_zero_before_point.style.backgroundColor = '#D7E5FF'; }

      if ( a == 2 ) { btn_nought_before_point.style.backgroundColor = '#AAE8F6'; zero_before_point = 2; } else { btn_nought_before_point.style.backgroundColor = '#D7E5FF'; }

      if ( a == 3 ) { btn_do_not_pronounce_0.style.backgroundColor = '#AAE8F6'; zero_before_point = 3; } else { btn_do_not_pronounce_0.style.backgroundColor = '#D7E5FF'; }

      zero_before_point = a;

   }

   // =====================================================================================================================

   function btn_how_to_read_a_zero_after_a_dot(a) {

      if ( a == 1 ) { btn_zero_after_point.style.backgroundColor = '#AAE8F6'; } else { btn_zero_after_point.style.backgroundColor = '#D7E5FF'; }

      if ( a == 2 ) { btn_nought_after_point.style.backgroundColor = '#AAE8F6'; } else { btn_nought_after_point.style.backgroundColor = '#D7E5FF'; }

      if ( a == 3 ) { btn_oh_after_point.style.backgroundColor = '#AAE8F6'; } else { btn_oh_after_point.style.backgroundColor = '#D7E5FF'; }

      zero_after_point = a;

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

      if ( number) { btn_mode_number_id.style.backgroundColor = '#D7E5FF'; } else { btn_mode_number_id.style.backgroundColor = '#AAE8F6'; }

      number = !number; 
   
   }

   // =====================================================================================================================

   function btn_begin() {

      section_1.style.display = 'none';
   
      section_2.style.display = 'block';

      select_num_ex = select_num.value;

      if ( sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'none';  } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; }     

      if ( number ) { 
         
         main_word.style.display = 'block '; 
         btn_turning_numbers_on_and_off_id.style.textDecoration = 'none';

      } else { 
         
         main_word.style.display = 'none'; 
         btn_turning_numbers_on_and_off_id.style.textDecoration = 'line-through';
      }
   
      btn_next();

   }

   // =====================================================================================================================

   function btn_next() {

      if ( select == 1 ) { key_1 = String( Number( String( Math.random() ).slice(2, 3) ) ); }
   
      if ( select == 2 ) { key_1 = String( Number( String( Math.random() ).slice(2, 4) ) ); }
   
      if ( select == 3 ) { key_1 = String( Number( String( Math.random() ).slice(2, 5) ) ); }

      if ( select == 4 ) { key_1 = 0; }


      if ( select_num_ex == 1 ) { key_2 = String( Math.random() ).slice(2, 3); }
   
      if ( select_num_ex == 2 ) { key_2 = String( Math.random() ).slice(2, 4); }
   
      if ( select_num_ex == 3 ) { key_2 = String( Math.random() ).slice(2, 5); }

      if ( select_num_ex == 4 ) { key_2 = String( Math.random() ).slice(2, 6); }

      if ( select_num_ex == 5 ) { key_2 = String( Math.random() ).slice(2, 7); }

      if ( select_num_ex == 6 ) { key_2 = String( Math.random() ).slice(2, 8); }

      if ( select_num_ex == 7 ) { key_2 = String( Math.random() ).slice(2, 9); }

      if ( select_num_ex == 8 ) { key_2 = String( Math.random() ).slice(2, 10); }

      if ( select_num_ex == 9 ) { key_2 = String( Math.random() ).slice(2, 11); }

      completion_audio(key_1, key_2);

      main_word.innerHTML = key_1 + '.' + key_2;

      if ( number ) { main_word.style.display = 'block'; } else { main_word.style.display = 'none'; }

   }

   // =====================================================================================================================

   function completion_audio(key_1, key_2) {

      let j;
   
      document.getElementById('player_1').src = '';
      document.getElementById('player_2').src = '';
      document.getElementById('player_3').src = '';
      document.getElementById('player_4').src = '';
      document.getElementById('player_5').src = '';
      document.getElementById('player_6').src = '';
      document.getElementById('player_7').src = '';
      document.getElementById('player_8').src = '';
      document.getElementById('player_9').src = '';
      document.getElementById('player_10').src = '';
      document.getElementById('player_11').src = '';
      document.getElementById('player_12').src = '';
      document.getElementById('player_13').src = '';

      if ( zero_before_point == 0 ) {

         document.getElementById('player_1').src = '/sounds/numbers/quantitative/up_to_a_thousand/' + key_1 + '.mp3';

         document.getElementById('player_2').src = '/sounds/numbers/decimal/point.mp3';

         j = 3;

      } else if ( zero_before_point == 1 ) {

         document.getElementById('player_1').src = '/sounds/numbers/decimal/0.mp3';

         document.getElementById('player_2').src = '/sounds/numbers/decimal/point.mp3';

         j = 3;

      } else if ( zero_before_point == 2 ) {

         document.getElementById('player_1').src = '/sounds/numbers/decimal/nought.mp3';

         document.getElementById('player_2').src = '/sounds/numbers/decimal/point.mp3';

         j = 3;

      } else if ( zero_before_point == 3 ) {

         document.getElementById('player_1').src = '/sounds/numbers/decimal/point.mp3';

         j = 2;

      }

      let key_2_arr = key_2.split('');

      for (let i = 0; i < key_2_arr.length; i++) {

         if ( key_2_arr[i] == 0 && zero_after_point == 1 ) {

            document.getElementById('player_' + (i + j)).src = '/sounds/numbers/decimal/0.mp3';

         } else if ( key_2_arr[i] == 0 && zero_after_point == 2 ) { 

            document.getElementById('player_' + (i + j)).src = '/sounds/numbers/decimal/nought.mp3';

         } else if ( key_2_arr[i] == 0 && zero_after_point == 3 ) {

            document.getElementById('player_' + (i + j)).src = '/sounds/numbers/decimal/oh.mp3';

         } else {

            document.getElementById('player_' + (i + j)).src = '/sounds/numbers/quantitative/up_to_a_thousand/' + key_2_arr[i] + '.mp3';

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

                  <p className={ styles.p_number_of_characters_before_the_point }>Количество знаков до точки</p>

                  <div id='btn_0_10' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => { btn_number_before_the_dot( 1 ) } }>

                     <p className={ styles.category_button_title}>от 0 - до 10</p>

                  </div>

                  <div id='btn_0_100' className={ styles.category_button } onClick={ () => { btn_number_before_the_dot( 2 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 100</p>

                  </div>

                  <div id='btn_0_1_000' className={ styles.category_button } onClick={ () => { btn_number_before_the_dot( 3 ) } }>

                     <p className={ styles.category_button_title }>от 0 - до 1 000</p>

                  </div>

                  <div id='btn_0' className={ styles.category_button } onClick={ () => { btn_number_before_the_dot( 4 ) } }>

                     <p className={ styles.category_button_title }>0</p>

                  </div>

                  <div id="show_options" className={ styles.show_options }>

                     <p className={ styles.how_to_pronounce_zero_to_a_dot }> Как произносить 0 до точки</p>

                     <div id='btn_zero_before_point' className={ styles.category_button } onClick={ () => { btn_how_to_read_a_zero_before_a_dot( 1 ) } }>

                        <p className={ styles.category_button_title }>zero</p>

                     </div>

                     <div id='btn_nought_before_point' className={ styles.category_button } onClick={ () => { btn_how_to_read_a_zero_before_a_dot( 2 ) } }>

                        <p className={ styles.category_button_title }>nought</p>

                     </div>

                     <div id='btn_do_not_pronounce_0' className={ styles.category_button } onClick={ () => { btn_how_to_read_a_zero_before_a_dot( 3 ) } }>

                        <p className={ styles.category_button_title }>не произносить</p>

                     </div>

                  </div>

               </div>

               <div>

                  <p className={ styles.p_number_of_characters_after_the_point }>Количество знаков после точки</p>

                  <p className={ styles.p_enter_a_number_from_1_to_10 }>Введите число от 1 до 10</p>

                  <select id="select_num" className={ styles.select_num }>

                     <option value="1">1</option>
                     <option value="2">2</option>
                     <option value="3">3</option>
                     <option value="4">4</option>
                     <option value="5">5</option>
                     <option value="6">6</option>
                     <option value="7">7</option>
                     <option value="8">8</option>
                     <option value="9">9</option>

                  </select>   

                  {/* <input className={ styles.i_input} /> */}

                  <p className={ styles.how_to_pronounce_zero_after_a_dot }>Как произносить 0 после точки</p>

                  <div id='btn_zero_after_point' className={`${ styles.category_button } ${ styles.selected_category_button }`} onClick={ () => { btn_how_to_read_a_zero_after_a_dot( 1 ) } }>

                     <p className={ styles.category_button_title }>zero</p>

                  </div>

                  <div id='btn_nought_after_point' className={ styles.category_button } onClick={ () => { btn_how_to_read_a_zero_after_a_dot( 2 ) } }>

                     <p className={ styles.category_button_title }>nought</p>

                  </div>

                  <div id='btn_oh_after_point' className={ styles.category_button } onClick={ () => { btn_how_to_read_a_zero_after_a_dot( 3 ) } }>

                     <p className={ styles.category_button_title }>oh</p>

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
         <audio id="player_5" className={ styles.player_general } src={null} />
         <audio id="player_6" className={ styles.player_general } src={null} />
         <audio id="player_7" className={ styles.player_general } src={null} />
         <audio id="player_8" className={ styles.player_general } src={null} />
         <audio id="player_9" className={ styles.player_general } src={null} />
         <audio id="player_10" className={ styles.player_general } src={null} />
         <audio id="player_11" className={ styles.player_general } src={null} />
         <audio id="player_12" className={ styles.player_general } src={null} />
         <audio id="player_13" className={ styles.player_general } src={null} />

      </div>

   );

}




















