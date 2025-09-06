'use client';

import { useState, useEffect } from "react";

import Image from 'next/image';
import logo_sound from '../../../../public/set_up_png/sound.png';
import logo_word from '../../../../public/set_up_png/word.png';

import Header from "../../header/page";
import Spiner from "../../spiner/page";

import styles from "./page.module.css";

import { array_of_words } from "../../../../public/array_of_words";

import { Get_all_words_action, Change_word_flags_action } from "../../../actions/words_action";
import Сheck_cookie_action from "../../../actions/check_cookie_action";

let array_of_words_modified = [];
let array_of_words_modified_2 = [];
let array_of_words_modified_3 = [];

let value_sound = true;
let value_change_language = true;
let value_number = false;
let value_word = false;
let value_how_to_read = false;
let value_part_of_speech = false;

let value_btn_translation = false;

let array_of_index = [];

let key = 0;

let cookies_existence = false;

export default function Lists() {

   const [ select, set_select ] = useState( 1 );

   const [ settings, set_settings ] = useState( true );

   const [ spiner, set_spiner ] = useState( true );

   const [ data_array_for_dictionary, set_data_array_for_dictionary ] = useState( '' );

   const cookie = async () => {

      cookies_existence = await Сheck_cookie_action();

      if ( cookies_existence ) {

         let ls = localStorage.getItem( 'settings' )
         let ls_settings = JSON.parse( ls );

         set_settings( ls_settings );

         if ( ls_settings.value_sound == 'true' ) { value_sound = true; } else { value_sound = false; }

         if ( ls_settings.value_change_language == 'true' ) { value_change_language = true; } else { value_change_language = false; }

         if ( ls_settings.value_number == 'true' ) { value_number = true; } else { value_number = false; }

         if ( ls_settings.value_word == 'true' ) { value_word = true; } else { value_word = false; }

         if ( ls_settings.value_how_to_read == 'true' ) { value_how_to_read = true; } else { value_how_to_read = false; }

         if ( ls_settings.value_part_of_speech == 'true' ) { value_part_of_speech = true; } else { value_part_of_speech = false; }

         s3_p_main_word.style.fontFamily = ls_settings.font_1;
         s3_p_how_to_read.style.fontFamily = ls_settings.font_2;
         s3_p_part_of_speech.style.fontFamily = ls_settings.font_2;
         s3_p_number.style.fontFamily = ls_settings.font_2;

      }

      set_spiner( false );

   }

   useEffect (() => {

      cookie();

   }, []); 

   function change_option( a ) {

      if ( a == 1 ) {

         let value = document.getElementById( 'select_num_1' ).value;

         document.getElementById( 'select_num_1' ).style.backgroundColor = settings[ 'f1_color_list_' + value ];

      } 

      if ( a == 2 ) {

         let value = document.getElementById( 'select_num_2' ).value;

         document.getElementById( 'select_num_2' ).style.backgroundColor = settings[ 'f2_color_list_' + value ];

      } 

   }


   function ds_change_option_for_one( a, index ) {

      if ( a == 1 ) {

         let value = document.getElementById( 'ds_select_num_1_install_for_one_' + index ).value;

         document.getElementById( 'ds_select_num_1_install_for_one_' + index ).style.backgroundColor = settings[ 'f1_color_list_' + value ];

      } 

      if ( a == 2 ) {

         let value = document.getElementById( 'ds_select_num_2_install_for_one_' + index ).value;

         document.getElementById( 'ds_select_num_2_install_for_one_' + index ).style.backgroundColor = settings[ 'f2_color_list_' + value ];

      } 

   }

   function ds_change_option_for_all( a ) {

      if ( a == 1 ) {

         let value = document.getElementById( 'ds_select_num_1_install_for_all' ).value;

         document.getElementById( 'ds_select_num_1_install_for_all' ).style.backgroundColor = settings[ 'f1_color_list_' + value ];

      } 

      if ( a == 2 ) {

         let value = document.getElementById( 'ds_select_num_2_install_for_all' ).value;

         document.getElementById( 'ds_select_num_2_install_for_all' ).style.backgroundColor = settings[ 'f2_color_list_' + value ];
         
      } 

   }


   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================

   function s1_btn_choosing_a_category( a ) {

      if ( a == 1 ) { s1_select_know_div.style.outline = '6px solid black'; } else { s1_select_know_div.style.outline = '1px solid black'; }

      if ( a == 2 ) { s1_select_dont_know_div.style.outline = '6px solid black'; } else { s1_select_dont_know_div.style.outline = '1px solid black'; }

      if ( a == 3 ) { s1_select_learn_div.style.outline = '6px solid black'; } else { s1_select_learn_div.style.outline = '1px solid black'; }

      if ( a == 4 ) { s1_select_will_learn_div.style.outline = '6px solid black'; } else { s1_select_will_learn_div.style.outline = '1px solid black'; }

      if ( a == 5 ) { s1_select_repeat_div.style.outline = '6px solid black'; } else { s1_select_repeat_div.style.outline = '1px solid black'; }

      if ( a == 6 ) { s1_select_list_1_div.style.outline = '6px solid black'; } else { s1_select_list_1_div.style.outline = '1px solid black'; }

      if ( a == 7 ) { s1_select_list_2_div.style.outline = '6px solid black'; } else { s1_select_list_2_div.style.outline = '1px solid black'; }

      if ( a == 8 ) { s1_select_list_3_div.style.outline = '6px solid black'; } else { s1_select_list_3_div.style.outline = '1px solid black'; }

      if ( a == 9 ) { s1_select_list_4_div.style.outline = '6px solid black'; } else { s1_select_list_4_div.style.outline = '1px solid black'; }

      if ( a == 10 ) { s1_select_list_5_div.style.outline = '6px solid black'; } else { s1_select_list_5_div.style.outline = '1px solid black'; }

      set_select( a );

   }

   const s1_btn_to_section_2 = async () => {

      section_1.style.display = 'none';

      section_2.style.display = 'block';

      // передаём переменным начальнное состояние
      array_of_words_modified = [];
      array_of_words_modified_2 = [];
      array_of_words_modified_3 = [];

      key = 0;
      // передаём переменным начальнное состояние

      if ( cookies_existence ) {

         set_spiner( true );

         const data = await Get_all_words_action();

         const response = data;

         set_spiner( false );

         // перезаписываем флаги из базы данных
         for ( let i = 0; i < response.length; i++ ) {

            for ( let j in array_of_words ) {

               for ( let k = 0; k < array_of_words[ j ].length; k++ ) {

                  if ( array_of_words[ j ][ k ][ 'w' ] == response[ i ][ 'word' ] ) {

                     array_of_words[ j ][ k ][ 'f1' ] = response[ i ][ 'f1' ];

                     array_of_words[ j ][ k ][ 'f2' ] = response[ i ][ 'f2' ];
      
                     continue;
      
                  }

               }

            }

         }


      }

      // убираем один слой вложенности массивов и отделение слов чертой
      for ( let key in array_of_words ) {

         for ( let i = 0; i < array_of_words[key].length; i++ ) {

            if ( array_of_words[ key ][ i ][ 'w' ] != '---------------------------------------------') {

               array_of_words_modified.push(array_of_words[ key ][ i ]);

            }

         }
      
      }

      // фильтруем массив по выбранной категории
      for ( let i = 0; i < array_of_words_modified.length; i++ ) {

         if ( array_of_words_modified[ i ][ 'f1' ] == select ) {

            array_of_words_modified_2.push( array_of_words_modified[ i ] );

         }

      }

      s2_p_title_enter_the_numbers.innerHTML = 'до ' + ( array_of_words_modified_2.length + 1 );

      if ( value_sound ) { s2_btn_mode_sound.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_sound.style.backgroundColor = '#D7E5FF'; }

      if ( value_change_language ) { s2_btn_change_language.innerHTML = 'Eng'; } else { s2_btn_change_language.innerHTML = 'Rus'; }

      if ( value_number ) { s2_btn_number.style.backgroundColor = '#AAE8F6'; } else { s2_btn_number.style.backgroundColor = '#D7E5FF'; }

      if ( value_word ) { s2_btn_mode_word.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_word.style.backgroundColor = '#D7E5FF'; }

      if ( value_how_to_read ) { s2_btn_mode_how_to_read.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_how_to_read.style.backgroundColor = '#D7E5FF'; }
         
      if ( value_part_of_speech ) { s2_btn_mode_part_of_speech.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_part_of_speech.style.backgroundColor = '#D7E5FF'; }

   }

   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================
   // ================================================== section 1 ========================================================









   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================

   function s2_btn_modes( a ) { 

      if ( a == 'sound' ) { 

         value_sound = !value_sound;

         if ( value_sound ) { s2_btn_mode_sound.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_sound.style.backgroundColor = '#D7E5FF'; }

      } else if ( a == 'change_language' ) { 

         value_change_language = !value_change_language;

         if ( value_change_language ) { s2_btn_change_language.innerHTML = 'Eng'; } else { s2_btn_change_language.innerHTML = 'Rus'; }

      } else if ( a == 'number' ) { 

         value_number = !value_number;

         if ( value_number ) { s2_btn_number.style.backgroundColor = '#AAE8F6'; } else { s2_btn_number.style.backgroundColor = '#D7E5FF'; }

      } else if ( a == 'word' ) { 

         value_word = !value_word;

         if ( value_word ) { s2_btn_mode_word.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_word.style.backgroundColor = '#D7E5FF'; }

      } else if ( a == 'how_to_read' ) { 

         value_how_to_read = !value_how_to_read;

         if ( value_how_to_read ) { s2_btn_mode_how_to_read.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_how_to_read.style.backgroundColor = '#D7E5FF'; }
         
      } else if ( a == 'part_of_speech' ) { 

         value_part_of_speech = !value_part_of_speech;

         if ( value_part_of_speech ) { s2_btn_mode_part_of_speech.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_part_of_speech.style.backgroundColor = '#D7E5FF'; }

      }

   }

   function s2_btn_to_section_3() {

      section_2.style.display = 'none';

      section_3.style.display = 'block';

      for (let i = select_1.value; i < select_2.value; i++) {

         array_of_words_modified_3.push( array_of_words_modified_2[ i ] );
            
      }

      array_of_words_modified_3.sort( () => Math.random() - 0.5 );

      s3_p_main_word.innerHTML = array_of_words_modified_3[ key ][ 'w' ];

      s3_p_how_to_read.innerHTML = array_of_words_modified_3[ key ][ 'h' ];

      let part_of_speech = array_of_words_modified_3[ key ][ 'p1' ];

      if ( 'p2' in array_of_words_modified_3[ key ] ) { part_of_speech = array_of_words_modified_3[ key ][ 'p1' ] + '<br/>' + array_of_words_modified_3[ key ][ 'p2' ]; }

      if ( 'p3' in array_of_words_modified_3[ key ] ) { part_of_speech = array_of_words_modified_3[ key ][ 'p1' ] + '<br/>' + array_of_words_modified_3[ key ][ 'p2' ]+ '<br/>' + array_of_words_modified_3[ key ][ 'p3' ]; }

      s3_p_part_of_speech.innerHTML = part_of_speech;

      value_btn_translation = false;

      if ( value_sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'none'; } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; }     

      if ( value_change_language ) { s3_btn_change_language_id.innerHTML = 'Eng'; } else { s3_btn_change_language_id.innerHTML = 'Rus'; }

      if ( value_number ) { s3_p_number.style.display = 'block'; } else { s3_p_number.style.display = 'none'; }
 
      if ( value_word ) { s3_p_main_word.style.display = 'block'; btn_turning_word_on_and_off_id.style.textDecoration = 'none'; } else { s3_p_main_word.style.display = 'none'; btn_turning_word_on_and_off_id.style.textDecoration = 'line-through'; }

      if ( value_how_to_read ) { s3_p_how_to_read.style.display = 'block'; } else { s3_p_how_to_read.style.display = 'none'; }

      if ( value_part_of_speech ) { s3_p_part_of_speech.style.display = 'block'; } else { s3_p_part_of_speech.style.display = 'none'; } 

      s3_p_number.innerHTML = '1 / ' + array_of_words_modified_3.length;



      select_num_1.style.backgroundColor = settings[ 'f1_color_list_' + array_of_words_modified_3[ key ][ 'f1' ] ]; 

      select_num_1.value = array_of_words_modified_3[ key ][ 'f1' ];

      select_num_2.style.backgroundColor = settings[ 'f2_color_list_' + array_of_words_modified_3[ key ][ 'f2' ] ]; 

      select_num_2.value = array_of_words_modified_3[ key ][ 'f2' ];



      // озвучка =====================================================

      if ( value_change_language ) {

         document.getElementById( 'player_1' ).src = '/sounds/words/eng/' + array_of_words_modified_3[ key ][ 'w' ] + '.mp3';

      } else {

         let rus_word;

         let t1_modified;
         let t2_modified;
         let t3_modified;

         let t1 = array_of_words_modified_3[ key ][ 't1' ]; 

         t1_modified = t1.replaceAll(' / ', ' ');

         rus_word = t1_modified;     

         if ( 't2' in array_of_words_modified_3[ key ] ) {

            let t2 = array_of_words_modified_3[ key ][ 't2' ];

            t2_modified = t2.replaceAll( ' / ', ' ' );

            rus_word = t1_modified + ' ' + t2_modified;

         }

         if ( 't3' in array_of_words_modified_3[ key ] ) {

            let t3 = array_of_words_modified_3[ key ][ 't3' ];

            t3_modified = t3.replaceAll( ' / ', ' ' );

            rus_word = t1_modified + ' ' + t2_modified + ' ' + t3_modified;

         }

         document.getElementById( 'player_1' ).src = '/sounds/words/rus/' + rus_word + '.mp3';
            
      }

      if ( value_sound ) {

         let audio = document.getElementsByTagName( 'audio' );
   
         audio[ 0 ].play();
           
         for (let i = 0; i < audio.length; i++) {
      
            audio[ i ].addEventListener( 'ended', function() {
      
                  audio[ i + 1 ].play();
      
            });
      
         }  

      }

      // озвучка =====================================================

   }

   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================
   // ================================================== section 2 ========================================================









   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================

   function s3_btn_modes( a ) { 

      if ( a == 'sound' ) {

         value_sound= !value_sound;

         if ( value_sound ) { btn_turning_sound_on_and_off_id.style.textDecoration = 'none';  } else { btn_turning_sound_on_and_off_id.style.textDecoration = 'line-through'; }     
   
      } else if ( a == 'change_language' ) {

         value_change_language = !value_change_language;

         if ( value_change_language ) { s3_btn_change_language_id.innerHTML = 'Eng'; } else { s3_btn_change_language_id.innerHTML = 'Rus'; }


      } else if ( a == 'number' ) {

         value_number = !value_number;

         if ( value_number ) { s3_p_number.style.display = 'block'; } else { s3_p_number.style.display = 'none'; }

      } else if ( a == 'word' ) {

         value_word = !value_word;

         if ( value_word ) { 

            s3_p_main_word.style.display = 'block'; 

            btn_turning_word_on_and_off_id.style.textDecoration = 'none';
            
         } else { 
            
            s3_p_main_word.style.display = 'none'; 
            
            btn_turning_word_on_and_off_id.style.textDecoration = 'line-through';
         
         }

      } else if ( a == 'how_to_read' ) {

         value_how_to_read = !value_how_to_read;

         if ( value_how_to_read ) { s3_p_how_to_read.style.display = 'block'; } else { s3_p_how_to_read.style.display = 'none'; }
      
      } else if ( a == 'part_of_speech' ) {

         value_part_of_speech= !value_part_of_speech;

         if ( value_part_of_speech ) { s3_p_part_of_speech.style.display = 'block'; } else { s3_p_part_of_speech.style.display = 'none'; }
      
      }

   }

   function s3_btn_repeat_sound( sound ) {

      document.getElementById( 'player_1' ).src = '/sounds/words/eng/' + sound + '.mp3';

      player_1.play();

   } 

   function s3_btn_repeat_word() {

      s3_p_main_word.style.display = 'block'; 

   }

   function s3_btn_dictionary() {

      s3_main_section.style.display = 'none';

      s3_dictionary_section.style.display = 'block';

      s3_ds_div_btn_back_2.style.display = 'grid';

      let group_of_words = [];

      let key_of_arr = array_of_words_modified_3[ key ][ 'l' ] [ 0 ];

      for ( let i = 0; i < array_of_words[ key_of_arr ].length; i++ ) {

         if ( array_of_words[ key_of_arr ][ i ][ 'w' ] != '---------------------------------------------' && 
              array_of_words[ key_of_arr ]?.[ i + 1 ]?.[ 'w' ] != '---------------------------------------------' ) {

            group_of_words.push( array_of_words[ key_of_arr ][ i ] );

            group_of_words.push( {w: '1'} );

         } 

      }

      set_data_array_for_dictionary( group_of_words.map( ( item, index ) => {

         if ( item[ 'w' ] == 1 ) {

            return (
         
               <div key={ index }>                    

                  <div className={ styles.s3_ds_horizontal_line } />
      
               </div>
      
            )

         } else {

            array_of_index.push( index );

            let t1 = item[ 't1' ];

            let t1_modified;
            let t2_modified;
            let t3_modified;

            let translation_1;
            let translation_2;
            let translation_3;

            t1_modified = t1.replaceAll( ' / ', '\n' );

            translation_1 = t1_modified;

            if ( 't2' in item ) {

               let t2 = item[ 't2' ];

               t2_modified = t2.replaceAll( ' / ', '\n' );
   
               translation_2 = t2_modified;

            }

            if ( 't3' in item ) {

               let t3 = item[ 't3' ];

               t3_modified = t3.replaceAll( ' / ', '\n' );
   
               translation_3 = t3_modified;

            }

            return (
         
               <div key={ index }>

                  <div className={ styles.s3_ds_div_1 }>

                     <p className={ styles.s3_ds_main_word }>{ item[ 'w' ] }</p>

                     <p className={ styles.s3_ds_how_to_read }>{ item[ 'h' ] }</p>

                     <Image 
                        className={ styles.s3_ds_btn_repeat_sound }
                        src={ logo_sound } 
                        alt="Sound" 
                        onClick={ () => s3_btn_repeat_sound( item[ 'w' ] ) }/>
                                                
                  </div>

                  <div className={ styles.s3_ds_div_2 }>

                     <pre className={ styles.s3_ds_translation }>{ translation_1 }</pre>

                     <p className={ styles.s3_ds_part_of_speech }>{ item[ 'p1' ] }</p>

                  </div>

                  {'t2' in item ? (

                     <div className={ styles.s3_ds_div_2 }>

                        <pre className={ styles.s3_ds_translation }>{ translation_2 }</pre>

                        <p className={ styles.s3_ds_part_of_speech }>{ item[ 'p2' ] }</p>

                     </div>

                  ) : null}

                  {'t3' in item ? (

                     <div className={ styles.s3_ds_div_2 }>

                        <pre className={ styles.s3_ds_translation }>{ translation_3 }</pre>

                        <p className={ styles.s3_ds_part_of_speech }>{ item[ 'p3' ] }</p>

                     </div>

                  ) : null}

                  <div className={ styles.s3_ds_div_3 }>
         
                     <select style={ { background: `${ settings[ 'f1_color_list_' + item[ 'f1' ] ] }` } } 
                             id={ 'ds_select_num_1_install_for_one_' + index } 
                             className={ styles.s3_ds_select_num } 
                             onChange={ () => ds_change_option_for_one( 1, index ) }>

                        <option selected={ item[ 'f1' ] == 1 && "selected" } style={ { background: `${ settings.f1_color_list_1 }` } } value="1">{ cookies_existence ? settings.f1_title_list_1 : 'Знаю' }</option>
                        <option selected={ item[ 'f1' ] == 2 && "selected" } style={ { background: `${ settings.f1_color_list_2 }` } } value="2">{ cookies_existence ? settings.f1_title_list_2 : 'Не знаю' }</option>
                        <option selected={ item[ 'f1' ] == 3 && "selected" } style={ { background: `${ settings.f1_color_list_3 }` } } value="3">{ cookies_existence ? settings.f1_title_list_3 : 'Учу' }</option>
                        <option selected={ item[ 'f1' ] == 4 && "selected" } style={ { background: `${ settings.f1_color_list_4 }` } } value="4">{ cookies_existence ? settings.f1_title_list_4 : 'Буду учить' }</option>
                        <option selected={ item[ 'f1' ] == 5 && "selected" } style={ { background: `${ settings.f1_color_list_5 }` } } value="5">{ cookies_existence ? settings.f1_title_list_5 : 'Повторить' }</option>
                        <option selected={ item[ 'f1' ] == 6 && "selected" } style={ { background: `${ settings.f1_color_list_6 }` } } value="6">{ cookies_existence ? settings.f1_title_list_6 : 'Список 1' }</option>
                        <option selected={ item[ 'f1' ] == 7 && "selected" } style={ { background: `${ settings.f1_color_list_7 }` } } value="7">{ cookies_existence ? settings.f1_title_list_7 : 'Список 2' }</option>
                        <option selected={ item[ 'f1' ] == 8 && "selected" } style={ { background: `${ settings.f1_color_list_8 }` } } value="8">{ cookies_existence ? settings.f1_title_list_8 : 'Список 3' }</option>
                        <option selected={ item[ 'f1' ] == 9 && "selected" } style={ { background: `${ settings.f1_color_list_9 }` } } value="9">{ cookies_existence ? settings.f1_title_list_9 : 'Список 4' }</option>
                        <option selected={ item[ 'f1' ] == 10 && "selected" } style={ { background: `${ settings.f1_color_list_10 }` } } value="10">{ cookies_existence ? settings.f1_title_list_10 : 'Список 5' }</option>

                     </select>

                     <select style={ { background: `${ settings[ 'f2_color_list_' + item[ 'f2' ] ] }` } } 
                             id={ 'ds_select_num_2_install_for_one_' + index } 
                             className={ styles.s3_ds_select_num } 
                             onChange={ () => ds_change_option_for_one( 2, index ) }>

                        <option selected={ item[ 'f2' ] == 1 && "selected" } style={ { background: `${settings.f2_color_list_1}` } } value="1">{ cookies_existence ? settings.f2_title_list_1 : 'Знаю' }</option>
                        <option selected={ item[ 'f2' ] == 2 && "selected" } style={ { background: `${settings.f2_color_list_2}` } } value="2">{ cookies_existence ? settings.f2_title_list_2 : 'Не знаю' }</option>
                        <option selected={ item[ 'f2' ] == 3 && "selected" } style={ { background: `${settings.f2_color_list_3}` } } value="3">{ cookies_existence ? settings.f2_title_list_3 : 'Учу' }</option>
                        <option selected={ item[ 'f2' ] == 4 && "selected" } style={ { background: `${settings.f2_color_list_4}` } } value="4">{ cookies_existence ? settings.f2_title_list_4 : 'Буду учить' }</option>
                        <option selected={ item[ 'f2' ] == 5 && "selected" } style={ { background: `${settings.f2_color_list_5}` } } value="5">{ cookies_existence ? settings.f2_title_list_5 : 'Повторить' }</option>
                        <option selected={ item[ 'f2' ] == 6 && "selected" } style={ { background: `${settings.f2_color_list_6}` } } value="6">{ cookies_existence ? settings.f2_title_list_6 : 'Список 1' }</option>
                        <option selected={ item[ 'f2' ] == 7 && "selected" } style={ { background: `${settings.f2_color_list_7}` } } value="7">{ cookies_existence ? settings.f2_title_list_7 : 'Список 2' }</option>
                        <option selected={ item[ 'f2' ] == 8 && "selected" } style={ { background: `${settings.f2_color_list_8}` } } value="8">{ cookies_existence ? settings.f2_title_list_8 : 'Список 3' }</option>
                        <option selected={ item[ 'f2' ] == 9 && "selected" } style={ { background: `${settings.f2_color_list_9}` } } value="9">{ cookies_existence ? settings.f2_title_list_9 : 'Список 4' }</option>
                        <option selected={ item[ 'f2' ] == 10 && "selected" } style={ { background: `${settings.f2_color_list_10}` } } value="10">{ cookies_existence ? settings.f2_title_list_10 : 'Список 5' }</option>

                     </select>   

                     <button className={ styles.s3_ds_dictionary_btn_install_for_one } 
                             onClick={ () => s3_dictionary_btn_install_for_one( item, index ) }>Сохранить                           
                     </button>

                  </div>

               </div>
      
            )

         }

      }))
         
   }

   function s3_btn_back() {

      s3_main_section.style.display = 'block';

      s3_dictionary_section.style.display = 'none'; 

      s3_ds_div_btn_back_2.style.display = 'none';

      set_data_array_for_dictionary('');

   }

   function s3_btn_next() {

      if ( key >= array_of_words_modified_3.length - 1 ) {

         key = 0;

         array_of_words_modified_3.sort( () => Math.random() - 0.5 );

      } else {

         key += 1;

      }

      s3_p_main_word.innerHTML = array_of_words_modified_3[ key ][ 'w' ];

      s3_p_how_to_read.innerHTML = array_of_words_modified_3[ key ][ 'h' ];

      let part_of_speech = array_of_words_modified_3[ key ][ 'p1' ];

      if ( 'p2' in array_of_words_modified_3[ key ] ) { part_of_speech = array_of_words_modified_3[ key ][ 'p1' ] + '<br/>' + array_of_words_modified_3[ key ][ 'p2' ]; }

      if ( 'p3' in array_of_words_modified_3[ key ] ) { part_of_speech = array_of_words_modified_3[ key ][ 'p1' ] + '<br/>' + array_of_words_modified_3[ key ][ 'p2' ]+ '<br/>' + array_of_words_modified_3[ key ][ 'p3' ]; }

      s3_p_part_of_speech.innerHTML = part_of_speech;

      value_btn_translation = false;

      if ( value_word ) { s3_p_main_word.style.display = 'block'; } else { s3_p_main_word.style.display = 'none'; }

      s3_p_number.innerHTML = key + 1 + ' / ' + array_of_words_modified_3.length;














      select_num_1.style.backgroundColor = settings[ 'f1_color_list_' + array_of_words_modified_3[ key ][ 'f1' ] ]; 

      select_num_1.value = array_of_words_modified_3[ key ][ 'f1' ];

      select_num_2.style.backgroundColor = settings[ 'f2_color_list_' + array_of_words_modified_3[ key ][ 'f2' ] ]; 

      select_num_2.value = array_of_words_modified_3[ key ][ 'f2' ];




      // озвучка =====================================================

      if ( value_change_language ) {

         document.getElementById('player_1').src = '/sounds/words/eng/' + array_of_words_modified_3[ key ][ 'w' ] + '.mp3';

      } else {

         let rus_word;

         let t1_modified;
         let t2_modified;
         let t3_modified;

         let t1 = array_of_words_modified_3[ key ][ 't1' ]; 

         t1_modified = t1.replaceAll( ' / ', ' ' );

         rus_word = t1_modified;     

         if ( 't2' in array_of_words_modified_3[ key ] ) {

            let t2 = array_of_words_modified_3[ key ][ 't2' ];

            t2_modified = t2.replaceAll( ' / ', ' ' );

            rus_word = t1_modified + ' ' + t2_modified;

         }

         if ( 't3' in array_of_words_modified_3[ key ]) {

            let t3 = array_of_words_modified_3[ key ][ 't3' ];

            t3_modified = t3.replaceAll( ' / ', ' ' );

            rus_word = t1_modified + ' ' + t2_modified + ' ' + t3_modified;

         }

         document.getElementById( 'player_1' ).src = '/sounds/words/rus/' + rus_word + '.mp3';
            
      }

      if ( value_sound ) {

         let audio = document.getElementsByTagName( 'audio' );
   
         audio[ 0 ].play();
           
         for ( let i = 0; i < audio.length; i++ ) {
      
            audio[ i ].addEventListener( 'ended', function() {
      
                  audio[ i + 1 ].play();
      
            });
      
         }  

      }

      // озвучка =====================================================

   }

   function s3_btn_translation() {

      value_btn_translation = !value_btn_translation;

      if ( value_btn_translation ) { 

         let translation;

         let t1_modified;
         let t2_modified;
         let t3_modified;

         let t1 = array_of_words_modified_3[ key ][ 't1' ]; 

         t1_modified = t1.replaceAll( ' / ', '<br/>' );

         translation = t1_modified;

         if ( 't2' in array_of_words_modified_3[ key ] ) {

            let t2 = array_of_words_modified_3[ key ][ 't2' ];

            t2_modified = t2.replaceAll( ' / ', '<br/>' );

            translation = t1_modified + '<br/><br/>' + t2_modified;

         }

         if ( 't3' in array_of_words_modified_3[ key ] ) {

            let t3 = array_of_words_modified_3[ key ] [ 't3' ];

            t3_modified = t3.replaceAll( ' / ', '<br/>' );;

            translation = t1_modified + '<br/><br/>' + t2_modified + '<br/><br/>' + t3_modified;

         }

         s3_p_main_word.innerHTML = translation;
         
      } else { 

         s3_p_main_word.innerHTML = array_of_words_modified_3[ key ][ 'w' ]; 
      
      }
   
      s3_p_main_word.style.display = 'block';

   }

   const s3_main_card_btn_install_for_one = async () => {

      if ( cookies_existence ) {

         let arr = array_of_words_modified_3[ key ][ 'l' ][ 0 ] ;

         let position = array_of_words_modified_3[ key ][ 'l' ][ 1 ];

         let word = array_of_words_modified_3[ key ];

         let flag_1 = select_num_1.value;

         let flag_2 = select_num_2.value;

         let res = await Change_word_flags_action( [ word ], flag_1, flag_2 );

         console.log(res);

         // перезаписываем значения в массивах чтобы видеть изменения
         array_of_words[ arr ][ position ][ 'f1' ] = flag_1;
         array_of_words[ arr ][ position ][' f2' ] = flag_2;

         array_of_words_modified_3[ key ][ 'f1'] = flag_1;
         array_of_words_modified_3[ key ][ 'f2' ] = flag_2;

      } else {

         alert('Вы должны зарегестрироваться чтобы пользоваться этой функцией')

      }

   }

   async function s3_dictionary_btn_install_for_one( item, index ) {

      if ( cookies_existence ) {

         let flag_1 = document.getElementById( 'ds_select_num_1_install_for_one_' + index ).value;
         let flag_2 = document.getElementById( 'ds_select_num_2_install_for_one_' + index ).value;

         let res = await Change_word_flags_action( [ item ], flag_1, flag_2 );

         // записываем в array_of_words

         array_of_words[ item[ 'l' ][ 0 ] ][ item[ 'l' ][ 1 ] ][ 'f1' ] = flag_1;
         array_of_words[ item[ 'l' ][ 0 ] ][ item[ 'l' ][ 1 ] ][ 'f2' ] = flag_1;

         if ( item[ 'w' ] == array_of_words_modified_3[ key ][ 'w' ] ) {

            // меняем цвет блока флага в главной карточке
            select_num_1.value = flag_1;
            select_num_1.style.backgroundColor = settings[ 'f1_color_list_' + flag_1 ];

            select_num_2.value = flag_2;
            select_num_2.style.backgroundColor = settings[ 'f2_color_list_' + flag_2 ];

         }
      
      } else {

         alert('Войдите в свой аккаунт чтобы пользоваться данной функцией')

      }

   }

   async function s3_dictionary_btn_install_for_everyone() {

      let key_of_arr = array_of_words_modified_3[ key ][ 'l' ][ 0 ];
      let arr_of_words = array_of_words[ key_of_arr ];

      let flag_1 = ds_select_num_1_install_for_all.value;
      let flag_2 = ds_select_num_2_install_for_all.value;

      let res = await Change_word_flags_action( arr_of_words, flag_1, flag_2 );

      for (let i = 0; i < array_of_words[ key_of_arr ].length; i++) {

         if ( array_of_words[ key_of_arr ][ i ][ 'w' ] != "---------------------------------------------" ) {

            array_of_words[ key_of_arr ][ i ][ 'f1' ] = flag_1;
            array_of_words[ key_of_arr ][ i ][ 'f2' ] = flag_2;
               
         }

      }

      // меняем цвет блока флага в словаре
      for ( let i = 0; i < array_of_index.length; i++ ) {

         document.getElementById( 'ds_select_num_1_install_for_one_' + array_of_index[ i ] ).value = flag_1;
         document.getElementById( 'ds_select_num_1_install_for_one_' + array_of_index[ i ] ).style.backgroundColor = settings[ 'f1_color_list_' + flag_1 ];

         document.getElementById( 'ds_select_num_2_install_for_one_' + array_of_index[ i ] ).value = flag_2;
         document.getElementById( 'ds_select_num_2_install_for_one_' + array_of_index[ i ] ).style.backgroundColor = settings[ 'f2_color_list_' + flag_2 ];

      }

      // меняем цвет блока флага в главной карточке
      select_num_1.value = flag_1;
      select_num_1.style.backgroundColor = settings[ 'f1_color_list_' + flag_1 ];

      select_num_2.value = flag_2;
      select_num_2.style.backgroundColor = settings[ 'f2_color_list_' + flag_2 ];


   }

   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================
   // ================================================== section 3 ========================================================

   return (

      <div id="wrapper">

         <Header />

         {spiner && <Spiner />}









         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}

         <div id="section_1">

            <p className={ styles.s1_p_title }>Выберите категорию слов</p>

            <div className={ styles.s1_two_columns }>

               <div className={ styles.s1_column_1 }>

                  <div id='s1_select_know_div' 
                       className={ `${ styles.s1_category_button } ${ styles.s1_selected_category_button }` } 
                       style={ { background: `${ settings.f1_color_list_1 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 1 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_1 : 'Знаю' }</p>

                  </div>

                  <div id='s1_select_dont_know_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_2 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 2 ) }>
                       
                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_2 : 'Не знаю' }</p>

                  </div>

                  <div id='s1_select_learn_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_3 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 3 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_3 : 'Учу' }</p>

                  </div>

                  <div id='s1_select_will_learn_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_4 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 4 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_4 : 'Буду учить' }</p>

                  </div>

                  <div id='s1_select_repeat_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_5 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 5 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_5 : 'Повторить' }</p>

                  </div>

               </div>

               <div className={ styles.s1_column_2 }>

                  <div id='s1_select_list_1_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_6 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 6 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_6 : 'Список 1' }</p>

                  </div>

                  <div id='s1_select_list_2_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_7 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 7 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_7 : 'Список 2' }</p>

                  </div>

                  <div id='s1_select_list_3_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_8 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 8 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_8 : 'Список 3' }</p>

                  </div>

                  <div id='s1_select_list_4_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_9 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 9 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_9 : 'Список 4' }</p>

                  </div>

                  <div id='s1_select_list_5_div' 
                       className={ styles.s1_category_button } 
                       style={ { background: `${ settings.f1_color_list_10 }` } }
                       onClick={ () => s1_btn_choosing_a_category( 10 ) }>

                     <p className={ styles.s1_title_list }>{ cookies_existence ? settings.f1_title_list_10 : 'Список 5' }</p>

                  </div>

               </div>

            </div>

            <div className={ styles.s1_btn_to_section_2_div }>

               <button className={ styles.s1_btn_to_section_2 } onClick={ s1_btn_to_section_2 }>Далее</button>

            </div>



         </div>

         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}
         {/* ================================================== section 1 ======================================================== */}









         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}

         <div id="section_2" className={ styles.section_2 }>

            <p className={ styles.s2_p_title }>Введите числа</p>

            <div>

               <p className={ styles.s2_p_title_enter_the_numbers }> от 1</p>

               <input id="select_1" value={ 1 } className={ styles.s2_input } />

               <p id="s2_p_title_enter_the_numbers" className={ styles.s2_p_title_enter_the_numbers } />

               <input id="select_2" className={ styles.s2_input } />

            </div>

            <p className={ styles.s2_p_select_sound_mode_or_word_mode }>Выберите режимы</p>

            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>   

               <button id="s2_btn_mode_sound" className={ styles.s2_btn_mode_sound } onClick={ () => s2_btn_modes( 'sound' ) }>звук</button>  

               <button id="s2_btn_change_language" className={ styles.s2_btn_change_language } onClick={ () => s2_btn_modes( 'change_language' ) }>Eng</button>

            </div> 

            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>

               <button id="s2_btn_number" className={ styles.s2_btn_number } onClick={ () => s2_btn_modes( 'number' ) }>№</button>

               <button id="s2_btn_mode_word" className={ styles.s2_btn_mode_word } onClick={ () => s2_btn_modes( 'word' ) }>слово</button>

            </div>

            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>

               <button id="s2_btn_mode_how_to_read" className={ styles.s2_btn_how_to_read } onClick={ () => s2_btn_modes( 'how_to_read' ) }>Как читается</button>  

               <button id="s2_btn_mode_part_of_speech" className={ styles.s2_btn_part_of_speech } onClick={ () => s2_btn_modes( 'part_of_speech' ) }>Часть речи</button>

            </div>

            <div className={ styles.s2_btn_to_section_3_div }>

               <button className={ styles.s2_btn_to_section_3 } onClick={ s2_btn_to_section_3 }>Начать</button>

            </div>

         </div>

         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}
         {/* ================================================== section 2 ======================================================== */}









         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}

         <div id="section_3" className={ styles.section_3 }>

            <div id="s3_main_section" >

               <div className={ styles.s3_btn_top_section }>

                  <button id="btn_turning_sound_on_and_off_id" className={ styles.s3_btn_sound } onClick={ () => s3_btn_modes( 'sound' ) }>звук</button>

                  <button id="btn_turning_word_on_and_off_id" className={ styles.s3_btn_word } onClick={ () => s3_btn_modes( 'word' ) }>слово</button>

                  <button id="s3_btn_change_language_id" className={ styles.s3_btn_change_language } onClick={ () => s3_btn_modes( 'change_language' ) }>Eng</button>

                  <div></div>

                  <button className={ styles.s3_btn_number} onClick={ () => s3_btn_modes( 'number' ) }>№</button>

               </div>  

               <div id="s3_card" className={ styles.s3_card }>

                  <p id="s3_p_how_to_read" className={ styles.s3_p_how_to_read }></p> 

                  <p id="s3_p_main_word" className={ styles.s3_p_main_word }></p>

                  <p id="s3_p_part_of_speech" className={ styles.s3_p_part_of_speech }></p>

                  <p id="s3_p_number" className={ styles.s3_p_number }></p> 
                  
               </div>     

               <div className={ styles.s3_btn_bottom_section_1 }>

                  <button className={ styles.s3_btn_how_to_read } onClick={ () => s3_btn_modes( 'how_to_read' ) }>Как читается</button>

                  <div className={ styles.s3_btn_bottom_section_1_center_wrapper }>

                     <div className={ styles.s3_btn_bottom_section_1_center_div }>

                        <Image 
                           className={ styles.s3_btn_repeat_sound }
                           src={ logo_sound } 
                           alt="Sound" 
                           onClick={ () => s3_btn_repeat_sound( array_of_words_modified_3[ key ][ 'w' ] ) }/>

                        <Image 
                           className={ styles.s3_btn_repeat_word }
                           src={ logo_word } 
                           alt="Word" 
                           onClick={ s3_btn_repeat_word } />

                     </div>

                  </div>

                  <button className={ styles.s3_btn_part_of_speech } onClick={ () => s3_btn_modes( 'part_of_speech' ) }>Часть речи</button>

               </div>

               <div className={ styles.s3_btn_bottom_section_2_wrapper }>

                  <select id="select_num_1" className={ styles.s3_select_num } onChange={ () => change_option( 1 ) }>

                     <option style={ { background: `${ settings.f1_color_list_1 }` } } value="1">{ cookies_existence ? settings.f1_title_list_1 : 'Знаю' }</option>
                     <option style={ { background: `${ settings.f1_color_list_2 }` } } value="2">{ cookies_existence ? settings.f1_title_list_2 : 'Не знаю' }</option>
                     <option style={ { background: `${ settings.f1_color_list_3 }` } } value="3">{ cookies_existence ? settings.f1_title_list_3 : 'Учу' }</option>
                     <option style={ { background: `${ settings.f1_color_list_4 }` } } value="4">{ cookies_existence ? settings.f1_title_list_4 : 'Буду учить' }</option>
                     <option style={ { background: `${ settings.f1_color_list_5 }` } } value="5">{ cookies_existence ? settings.f1_title_list_5 : 'Повторить' }</option>
                     <option style={ { background: `${ settings.f1_color_list_6 }` } } value="6">{ cookies_existence ? settings.f1_title_list_6 : 'Список 1' }</option>
                     <option style={ { background: `${ settings.f1_color_list_7 }` } } value="7">{ cookies_existence ? settings.f1_title_list_7 : 'Список 2' }</option>
                     <option style={ { background: `${ settings.f1_color_list_8 }` } } value="8">{ cookies_existence ? settings.f1_title_list_8 : 'Список 3' }</option>
                     <option style={ { background: `${ settings.f1_color_list_9 }` } } value="9">{ cookies_existence ? settings.f1_title_list_9 : 'Список 4' }</option>
                     <option style={ { background: `${ settings.f1_color_list_10 }` } } value="10">{ cookies_existence ? settings.f1_title_list_10 : 'Список 5' }</option>

                  </select>   

                  <select id="select_num_2" className={ styles.s3_select_num } onChange={ () => change_option( 2 ) }>

                     <option style={ { background: `${ settings.f2_color_list_1 }` } } value="1">{ cookies_existence ? settings.f2_title_list_1 : 'Знаю' }</option>
                     <option style={ { background: `${ settings.f2_color_list_2 }` } } value="2">{ cookies_existence ? settings.f2_title_list_2 : 'Не знаю' }</option>
                     <option style={ { background: `${ settings.f2_color_list_3 }` } } value="3">{ cookies_existence ? settings.f2_title_list_3 : 'Учу' }</option>
                     <option style={ { background: `${ settings.f2_color_list_4 }` } } value="4">{ cookies_existence ? settings.f2_title_list_4 : 'Буду учить' }</option>
                     <option style={ { background: `${ settings.f2_color_list_5 }` } } value="5">{ cookies_existence ? settings.f2_title_list_5 : 'Повторить' }</option>
                     <option style={ { background: `${ settings.f2_color_list_6 }` } } value="6">{ cookies_existence ? settings.f2_title_list_6 : 'Список 1' }</option>
                     <option style={ { background: `${ settings.f2_color_list_7 }` } } value="7">{ cookies_existence ? settings.f2_title_list_7 : 'Список 2' }</option>
                     <option style={ { background: `${ settings.f2_color_list_8 }` } } value="8">{ cookies_existence ? settings.f2_title_list_8 : 'Список 3' }</option>
                     <option style={ { background: `${ settings.f2_color_list_9 }` } } value="9">{ cookies_existence ? settings.f2_title_list_9 : 'Список 4' }</option>
                     <option style={ { background: `${ settings.f2_color_list_10 }` } } value="10">{ cookies_existence ? settings.f2_title_list_10 : 'Список 5' }</option>

                  </select>   

                  <button className={ styles.s3_btn_select_num } onClick={ s3_main_card_btn_install_for_one }>Сохранить</button>

               </div>

               <div className={ styles.s3_btn_bottom_section_3_wrapper }>

                  <button className={ styles.s3_btn_dictionary } onClick={ s3_btn_dictionary }>Словарь</button>

                  <button className={ styles.s3_btn_next } onClick={ s3_btn_next }>Дальше</button>

                  <button className={ styles.s3_btn_translation } onClick={ s3_btn_translation }>Перевод</button>

               </div>

            </div> 









            <div id="s3_dictionary_section" className={ styles.s3_dictionary_section }>

               <div className={ styles.s3_dictionary_section_card }>

                  <p className={ styles.s3_ds_p_install_for_everyone }>Установить для всех</p>

                  <div className={ styles.s3_ds_div_install_for_everyone }>

                     <select style={ { background: `${ settings.f1_color_list_1 }` } }
                             id='ds_select_num_1_install_for_all' 
                             className={ styles.s3_ds_select_num } 
                             onChange={ () => ds_change_option_for_all( 1 ) }>

                        <option style={ { background: `${ settings.f1_color_list_1 }` } } value="1">{ cookies_existence ? settings.f1_title_list_1 : 'Знаю' }</option>
                        <option style={ { background: `${ settings.f1_color_list_2 }` } } value="2">{ cookies_existence ? settings.f1_title_list_2 : 'Не знаю' }</option>
                        <option style={ { background: `${ settings.f1_color_list_3 }` } } value="3">{ cookies_existence ? settings.f1_title_list_3 : 'Учу' }</option>
                        <option style={ { background: `${ settings.f1_color_list_4 }` } } value="4">{ cookies_existence ? settings.f1_title_list_4 : 'Буду учить' }</option>
                        <option style={ { background: `${ settings.f1_color_list_5 }` } } value="5">{ cookies_existence ? settings.f1_title_list_5 : 'Повторить' }</option>
                        <option style={ { background: `${ settings.f1_color_list_6 }` } } value="6">{ cookies_existence ? settings.f1_title_list_6 : 'Список 1' }</option>
                        <option style={ { background: `${ settings.f1_color_list_7 }` } } value="7">{ cookies_existence ? settings.f1_title_list_7 : 'Список 2' }</option>
                        <option style={ { background: `${ settings.f1_color_list_8 }` } } value="8">{ cookies_existence ? settings.f1_title_list_8 : 'Список 3' }</option>
                        <option style={ { background: `${ settings.f1_color_list_9 }` } } value="9">{ cookies_existence ? settings.f1_title_list_9 : 'Список 4' }</option>
                        <option style={ { background: `${ settings.f1_color_list_10 }` } } value="10">{ cookies_existence ? settings.f1_title_list_10 : 'Список 5' }</option>

                     </select>

                     <select style={ { background: `${ settings.f2_color_list_1 }` } }
                             id='ds_select_num_2_install_for_all'
                             className={ styles.s3_ds_select_num } 
                             onChange={ () => ds_change_option_for_all( 2 ) }>

                        <option style={ { background: `${ settings.f2_color_list_1 }` } } value="1">{ cookies_existence ? settings.f2_title_list_1 : 'Знаю' }</option>
                        <option style={ { background: `${ settings.f2_color_list_2 }` } } value="2">{ cookies_existence ? settings.f2_title_list_2 : 'Не знаю' }</option>
                        <option style={ { background: `${ settings.f2_color_list_3 }` } } value="3">{ cookies_existence ? settings.f2_title_list_3 : 'Учу' }</option>
                        <option style={ { background: `${ settings.f2_color_list_4 }` } } value="4">{ cookies_existence ? settings.f2_title_list_4 : 'Буду учить' }</option>
                        <option style={ { background: `${ settings.f2_color_list_5 }` } } value="5">{ cookies_existence ? settings.f2_title_list_5 : 'Повторить' }</option>
                        <option style={ { background: `${ settings.f2_color_list_6 }` } } value="6">{ cookies_existence ? settings.f2_title_list_6 : 'Список 1' }</option>
                        <option style={ { background: `${ settings.f2_color_list_7 }` } } value="7">{ cookies_existence ? settings.f2_title_list_7 : 'Список 2' }</option>
                        <option style={ { background: `${ settings.f2_color_list_8 }` } } value="8">{ cookies_existence ? settings.f2_title_list_8 : 'Список 3' }</option>
                        <option style={ { background: `${ settings.f2_color_list_9 }` } } value="9">{ cookies_existence ? settings.f2_title_list_9 : 'Список 4' }</option>
                        <option style={ { background: `${ settings.f2_color_list_10 }` } } value="10">{ cookies_existence ? settings.f2_title_list_10 : 'Список 5' }</option>

                     </select>   

                     <button className={ styles.s3_ds_dictionary_btn_install_for_one } 
                             onClick={ s3_dictionary_btn_install_for_everyone }>Сохранить                           
                     </button>

                  </div>

                  <hr/>

                  {data_array_for_dictionary}

               </div> 

            </div>

            <audio id="player_1" className={ styles.player_general } src={ null } />
            <audio id="player_2" className={ styles.player_general } src={ null } />
            <audio id="player_3" className={ styles.player_general } src={ null } />
            <audio id="player_4" className={ styles.player_general } src={ null } />

            <div id="s3_ds_div_btn_back_2" className={ styles.s3_ds_div_btn_back_2 }>

               <button className={ styles.s3_ds_btn_back } onClick={ s3_btn_back }>Назад</button>

            </div>

         </div>

         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         {/* ================================================== section 3 ======================================================== */}
         
      </div>

   );
   
}







































