"use client";

import { useState, useEffect } from "react";

import Header from "../header/page";
import Spiner from "../spiner/page";

import styles from "./page.module.css";

import { redirect } from 'next/navigation';

import Settings_action from '../../actions/settings_action';

let settings = '';
let modified_settings = [];

let value_sound = true;
let value_change_language = true;
let value_number = false;
let value_word = false;
let value_how_to_read = false;
let value_part_of_speech = false;

// let cookie = false;

export default function Settings() {

   const [ visibility , set_visibility ] = useState( false );

   const [ spiner, set_spiner ] = useState( false );

   // =======================================================================================

   const [ category_of_words_p_into_settings_state , set_category_of_words_p_into_settings_state ] = useState( '' );
   const [ selected_list , set_selected_list ] = useState( '' );
   const [ modified_color , set_modified_color ] = useState( '' );

   const [ modified_font , set_modified_font ] = useState( '' );
   const [ selected_font , set_selected_font ] = useState( '' );

   const [ selected_flag , set_selected_flag ] = useState( '' );

   // =======================================================================================

   useEffect ( () => {

      let ls = localStorage.getItem( 'settings' )
      settings = JSON.parse( ls );

      if ( settings.value_sound == 'true' ) { 

         s2_btn_mode_sound.style.backgroundColor = '#AAE8F6'; 

         value_sound = true;

      } else { 

         s2_btn_mode_sound.style.backgroundColor = '#D7E5FF'; 

         value_sound = false;

      }

      if ( settings.value_change_language == 'true' ) { 
         
         s2_btn_change_language.innerHTML = 'Eng'; 

         value_change_language = true;
      
      } else { 
         
         s2_btn_change_language.innerHTML = 'Rus'; 

         value_change_language = false;
      
      }

      if ( settings.value_number == 'true' ) { 

         s2_btn_number.style.backgroundColor = '#AAE8F6'; 

         value_number = true;

      } else { 
         
         s2_btn_number.style.backgroundColor = '#D7E5FF'; 

         value_number = false;
      
      }

      if ( settings.value_word == 'true' ) { 
         
         s2_btn_mode_word.style.backgroundColor = '#AAE8F6'; 

         value_word = true;
      
      } else { 
         
         s2_btn_mode_word.style.backgroundColor = '#D7E5FF'; 

         value_word = false;
      
      }

      if ( settings.value_how_to_read == 'true' ) { 
         
         s2_btn_mode_how_to_read.style.backgroundColor = '#AAE8F6'; 

         value_how_to_read = true;
      
      } else { 
         
         s2_btn_mode_how_to_read.style.backgroundColor = '#D7E5FF';     

         value_how_to_read = false;

      }

      if ( settings.value_part_of_speech == 'true' ) { 
         
         s2_btn_mode_part_of_speech.style.backgroundColor = '#AAE8F6'; 

         value_part_of_speech = true;
      
      } else { 
         
         s2_btn_mode_part_of_speech.style.backgroundColor = '#D7E5FF'; 

         value_part_of_speech = false;
      
      }

      set_visibility( true );

   }, []);

   // =======================================================================================

   const change_settings = async () => {

      set_spiner(true);

      let res = await Settings_action( modified_settings );

      if ( res.status == 'Вы изменили настройи local storage' ) {

         localStorage.setItem( 'settings', res.settings );

      } else {

         // email_error.innerHTML = res.status;

      }

      set_spiner( false );
      
   }

   // =======================================================================================

   function settings_list( title, color, number_of_list, flag ) {

      content.style.display = 'none';

      list_edit_section.style.display = 'block';

      category_of_words_div_into_settings.style.backgroundColor = color;

      set_modified_color( color );

      set_category_of_words_p_into_settings_state( title );

      set_selected_list( number_of_list );

      set_selected_flag( flag );

   }

   function change_color_list( color ) {

      category_of_words_div_into_settings.style.backgroundColor = color;

      set_modified_color( color );

   }

   function settings_list_back() {

      content.style.display = 'block';

      list_edit_section.style.display = 'none';

      modified_settings.push( { property: 'f' + selected_flag + '_title_list_' + selected_list, value: category_of_words_p_into_settings_state } );
      modified_settings.push( { property: 'f' + selected_flag + '_color_list_' + selected_list, value: modified_color } );

      document.getElementById( 'f' + selected_flag + '_p_list_' + selected_list ).innerHTML = category_of_words_p_into_settings_state;
      document.getElementById( 'f' + selected_flag + '_div_list_' + selected_list ).style.backgroundColor = modified_color;

   }

   // =======================================================================================

   function settings_font( font, number_of_font ) {

      content.style.display = 'none';

      font_edit_section.style.display = 'block';

      fss_main_font_div_p.style.fontFamily = font;

      set_modified_font( font );

      set_selected_font( number_of_font )

   }

   function change_font( font ) {

      fss_main_font_div_p.style.fontFamily = font;

      set_modified_font( font );

   }

   function settings_font_back() {

      content.style.display = 'block';

      font_edit_section.style.display = 'none';

      modified_settings.push( { property: 'font_' + selected_font, value: modified_font } );

      document.getElementById( 'font_' + selected_font + '_p' ).style.fontFamily = modified_font;

   }
      
   // =======================================================================================

      function btn_modes( a ) { 

      if ( a == 'sound' ) { 

         value_sound = !value_sound;

         if ( value_sound ) { s2_btn_mode_sound.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_sound.style.backgroundColor = '#D7E5FF'; }

         modified_settings.push( { property: 'value_sound', value: String( value_sound ) } );

      } else if ( a == 'change_language' ) { 

         value_change_language = !value_change_language;

         if ( value_change_language ) { s2_btn_change_language.innerHTML = 'Eng'; } else { s2_btn_change_language.innerHTML = 'Rus'; }

         modified_settings.push( { property: 'value_change_language', value: String( value_change_language ) } );

      } else if ( a == 'number' ) { 

         value_number = !value_number;

         if ( value_number ) { s2_btn_number.style.backgroundColor = '#AAE8F6'; } else { s2_btn_number.style.backgroundColor = '#D7E5FF'; }

         modified_settings.push( { property: 'value_number', value: String( value_number ) } );

      } else if ( a == 'word' ) { 

         value_word = !value_word;

         if ( value_word ) { s2_btn_mode_word.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_word.style.backgroundColor = '#D7E5FF'; }

         modified_settings.push( { property: 'value_word', value: String( value_word ) } );

      } else if ( a == 'how_to_read' ) { 

         value_how_to_read = !value_how_to_read;

         if ( value_how_to_read ) { s2_btn_mode_how_to_read.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_how_to_read.style.backgroundColor = '#D7E5FF'; }
         
         modified_settings.push( { property: 'value_how_to_read', value: String( value_how_to_read ) } );

      } else if ( a == 'part_of_speech' ) { 

         value_part_of_speech = !value_part_of_speech;

         if ( value_part_of_speech ) { s2_btn_mode_part_of_speech.style.backgroundColor = '#AAE8F6'; } else { s2_btn_mode_part_of_speech.style.backgroundColor = '#D7E5FF'; }

         modified_settings.push( { property: 'value_part_of_speech', value: String( value_part_of_speech ) } );

      }

   }

   // =======================================================================================

   return (

      <div id="wrapper">

         <Header />

         {spiner && <Spiner />}

         <div id="content">

            <p className={ styles.main_title }>Шрифты</p>

            <div className={ styles.font_row }>

               <div className={ styles.font_row_1 }>

                  <p className={ styles.font_title }>- слова <br />- перевод</p>

                  <div className={ styles.font_flex }>

                     <div className={ styles.font_1 } >

                        <p id="font_1_p" style={ { fontFamily: `${ settings.font_1 }` } }>word</p> 

                     </div>

                     <div className={ styles.font_settings_1 } 
                          onClick={ () => settings_font( settings.font_1, 1 ) }></div>

                  </div>

               </div>

               <div>

                  <p className={ styles.font_title }>- как читается <br />- часть речи <br />- количество</p>

                  <div className={ styles.font_flex }>

                     <div className={ styles.font_2 }>

                        <p id="font_2_p" style={ { fontFamily: `${ settings.font_2 }` } }>word</p>

                     </div>

                     <div className={ styles.font_settings_1 } 
                          onClick={ () => settings_font( settings.font_2, 2 ) }></div>

                  </div>

               </div>

            </div>

            <p className={ styles.main_title }>Списки слов и плеера</p>

            <div className={ styles.list_rows_flex }>

               <div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_1" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_1 }` } }>

                        <p id="f1_p_list_1" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_1 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_1, settings.f1_color_list_1, 1, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_2" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_2 }` } }>

                        <p id="f1_p_list_2" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_2 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_2, settings.f1_color_list_2, 2, 1 ) }>
                        
                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_3" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_3 }` } }>

                        <p id="f1_p_list_3" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_3 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_3, settings.f1_color_list_3, 3, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_4" 
                          className={ styles.category_of_words_div} 
                          style={ { backgroundColor: `${ settings.f1_color_list_4 }` } }>

                        <p id="f1_p_list_4" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_4 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_4, settings.f1_color_list_4, 4, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_5" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_5 }` } }>

                        <p id="f1_p_list_5" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_5 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_5, settings.f1_color_list_5, 5, 1 ) }>

                     </div>

                  </div>

               </div>

               <div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_6" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_6 }` } }>

                        <p id="f1_p_list_6" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_6 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_6, settings.f1_color_list_6, 6, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_7" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_7 }` } }>

                        <p id="f1_p_list_7" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_7 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_7, settings.f1_color_list_7, 7, 1 ) }>
                        
                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_8" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_8 }` } }>

                        <p id="f1_p_list_8" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_8 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_8, settings.f1_color_list_8, 8, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_9" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${settings.f1_color_list_9 }` } }>

                        <p id="f1_p_list_9" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_9 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_9, settings.f1_color_list_9, 9, 1 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f1_div_list_10" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f1_color_list_10 }` } }>

                        <p id="f1_p_list_10" className={ styles.category_of_words_div_p }>{ settings.f1_title_list_10 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f1_title_list_10, settings.f1_color_list_10, 10, 1 ) }>

                     </div>

                  </div>

               </div>
                  
            </div>

            <p className={ styles.s2_p_select_sound_mode_or_word_mode }>Выберите режимы</p>
            
            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>   

               <button id="s2_btn_mode_sound" 
                       className={`${ styles.s2_btn_mode_sound } ${ styles.s2_selected_category_button }`} 
                       onClick={ () => btn_modes( 'sound' ) }>звук</button>  

               <button id="s2_btn_change_language" 
                       className={ styles.s2_btn_change_language } 
                       onClick={ () => btn_modes( 'change_language' ) }>Eng</button>

            </div> 

            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>

               <button id="s2_btn_number" 
                       className={ styles.s2_btn_number } 
                       onClick={ () => btn_modes( 'number' ) }>№</button>

               <button id="s2_btn_mode_word" 
                       className={ styles.s2_btn_mode_word } 
                       onClick={ () => btn_modes( 'word' ) }>слово</button>

            </div>

            <div className={ styles.s2_div_select_sound_mode_or_word_mode }>

               <button id="s2_btn_mode_how_to_read" 
                       className={ styles.s2_btn_how_to_read } 
                       onClick={ () => btn_modes( 'how_to_read' ) }>Как читается</button>  

               <button id="s2_btn_mode_part_of_speech" 
                       className={ styles.s2_btn_part_of_speech } 
                       onClick={ () => btn_modes( 'part_of_speech' ) }>Часть речи</button>

            </div>

            <p className={ styles.main_title }>Списки написания слов</p>

            <div className={ styles.list_rows_flex }>

               <div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_1" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_1 }` } }>

                        <p id="f2_p_list_1" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_1 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_1, settings.f2_color_list_1, 1, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_2" 
                          className={ styles.category_of_words_div} 
                          style={ { backgroundColor: `${ settings.f2_color_list_2 }` } }>

                        <p id="f2_p_list_2" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_2 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_2, settings.f2_color_list_2, 2, 2 ) }>
                        
                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_3" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_3 }` } }>

                        <p id="f2_p_list_3" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_3 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_3, settings.f2_color_list_3, 3, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_4" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${settings.f2_color_list_4 }` }}>

                        <p id="f2_p_list_4" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_4 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_4, settings.f2_color_list_4, 4, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_5" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_5 }` } }>

                        <p id="f2_p_list_5" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_5 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_5, settings.f2_color_list_5, 5, 2 ) }>

                     </div>

                  </div>

               </div>

               <div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_6" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_6 }` } }>

                        <p id="f2_p_list_6" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_6 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_6, settings.f2_color_list_6, 6, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_7" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_7 }` } }>

                        <p id="f2_p_list_7" className={ styles.category_of_words_div_p}>{ settings.f2_title_list_7 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_7, settings.f2_color_list_7, 7, 2 ) }>
                        
                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_8" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_8 }` } }>

                        <p id="f2_p_list_8" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_8 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_8, settings.f2_color_list_8, 8, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_9" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_9 }` } }>

                        <p id="f2_p_list_9" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_9 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_9, settings.f2_color_list_9, 9, 2 ) }>

                     </div>

                  </div>

                  <div className={ styles.category_of_words }>

                     <div id="f2_div_list_10" 
                          className={ styles.category_of_words_div } 
                          style={ { backgroundColor: `${ settings.f2_color_list_10 }` } }>

                        <p id="f2_p_list_10" className={ styles.category_of_words_div_p }>{ settings.f2_title_list_10 }</p>

                     </div>

                     <div className={ styles.category_of_words_div_color_general }
                          onClick={ () => settings_list( settings.f2_title_list_10, settings.f2_color_list_10, 10, 2 ) }>

                     </div>

                  </div>

               </div>
                  
            </div>

            
            <div className={ styles.btn_save_settings_div }>

               <button className={ styles.btn_save_settings } onClick={ change_settings }>Сохранить настройки</button>

            </div>
            
         </div>

         <div id="list_edit_section" className={ styles.list_edit_section }>

            <br />
            <br />

            <button className={ styles.btn_settings_list_back } onClick={ settings_list_back }>Назад</button>

            <br />
            <br />

            <div id="category_of_words_div_into_settings" className={ styles.category_of_words_div }>

               <p id="category_of_words_p_into_settings" className={ styles.category_of_words_p_into_settings }>{category_of_words_p_into_settings_state}</p>

            </div>

            <br />
            <br />

            <input type="text" 
                   value={ category_of_words_p_into_settings_state } 
                   className={ styles.category_of_words_input } 
                   onChange={ e => set_category_of_words_p_into_settings_state( e.target.value )} />


            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main } ${ styles.div_font_1 }` } onClick={ () => change_color_list( 'hsl(0, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_2 }` } onClick={ () => change_color_list( 'hsl(0, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_3 }` } onClick={ () => change_color_list( 'hsl(30, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_4 }` } onClick={ () => change_color_list( 'hsl(30, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_5 }` } onClick={ () => change_color_list( 'hsl(60, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_6 }` } onClick={ () => change_color_list( 'hsl(60, 100%, 80%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>              
               <div className={ `${ styles.div_font_main } ${ styles.div_font_7 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_8 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_9 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_10 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_11 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_12 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 80%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main } ${ styles.div_font_13 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_14 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_15 }` } onClick={ () => change_color_list( 'hsl(210, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_16 }` } onClick={ () => change_color_list( 'hsl(210, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_17 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_18 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 70%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main } ${ styles.div_font_19 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_20 }` } onClick={ () => change_color_list( 'hsl(90, 100%, 90%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_21 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_22 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_23 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 70%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_24 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 80%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main } ${ styles.div_font_25 }` } onClick={ () => change_color_list( 'hsl(120, 100%, 90%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_26 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_27 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_28 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 70%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_29 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_30 }` } onClick={ () => change_color_list( 'hsl(180, 100%, 90%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main} ${ styles.div_font_31 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main} ${ styles.div_font_32 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main} ${ styles.div_font_33 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 70%)' ) } />
               <div className={ `${ styles.div_font_main} ${ styles.div_font_34 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main} ${ styles.div_font_35 }` } onClick={ () => change_color_list( 'hsl(190, 100%, 90%)' ) } />
               <div className={ `${ styles.div_font_main} ${ styles.div_font_36 }` } onClick={ () => change_color_list( 'hsl(210, 100%, 47%)' ) } />
            </div>

            <div className={ styles.div_font_flex }>
               <div className={ `${ styles.div_font_main } ${ styles.div_font_37 }` } onClick={ () => change_color_list( 'hsl(220, 100%, 60%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_38 }` } onClick={ () => change_color_list( 'hsl(230, 100%, 70%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_39 }` } onClick={ () => change_color_list( 'hsl(240, 100%, 80%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_40 }` } onClick={ () => change_color_list( 'hsl(250, 100%, 90%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_41 }` } onClick={ () => change_color_list( 'hsl(300, 100%, 50%)' ) } />
               <div className={ `${ styles.div_font_main } ${ styles.div_font_42 }` } onClick={ () => change_color_list( 'hsl(300, 100%, 60%)' ) } />
            </div>

         </div>

         <div id="font_edit_section" className={ styles.list_edit_section }>

            <br />
            <br />

            <button className={ styles.btn_settings_font_back } onClick={ settings_font_back }>Назад</button>

            <br />
            <br />

            <div className={ styles.fss_main_font_div }>

               <p id="fss_main_font_div_p" className={ styles.fss_main_font_div_p }>word</p>

            </div>
         
            <div className={ styles.fss_item_wraper }>

               <div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_1' ) }>

                        <p className={ styles.fss_item_p_font_1 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_2' ) }>

                        <p className={ styles.fss_item_p_font_2 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_3' ) }>

                        <p className={ styles.fss_item_p_font_3 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_4' ) }>

                        <p className={ styles.fss_item_p_font_4 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_5' ) }>

                        <p className={ styles.fss_item_p_font_5 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_6' ) }>

                        <p className={ styles.fss_item_p_font_6 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_7' ) }>

                        <p className={ styles.fss_item_p_font_7 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_8' ) }>

                        <p className={ styles.fss_item_p_font_8 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_9' ) }>

                        <p className={ styles.fss_item_p_font_9 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_10' ) }>

                        <p className={ styles.fss_item_p_font_10 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_11' ) }>

                        <p className={ styles.fss_item_p_font_11 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_12' ) }>

                        <p className={ styles.fss_item_p_font_12 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_13' ) }>

                        <p className={ styles.fss_item_p_font_13 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_14' ) }>

                        <p className={ styles.fss_item_p_font_14 }>word</p>

                     </div>

                  </div>
                  
               </div>

               <div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_15' ) }>

                        <p className={ styles.fss_item_p_font_15 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_16' ) }>

                        <p className={ styles.fss_item_p_font_16 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_17' ) }>

                        <p className={ styles.fss_item_p_font_17 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_18' ) }>

                        <p className={ styles.fss_item_p_font_18 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_19' ) }>

                        <p className={ styles.fss_item_p_font_19 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_20' ) }>

                        <p className={ styles.fss_item_p_font_20 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_21' ) }>

                        <p className={ styles.fss_item_p_font_21 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_22' ) }>

                        <p className={ styles.fss_item_p_font_22 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_23' ) }>

                        <p className={ styles.fss_item_p_font_23 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_24' ) }>

                        <p className={ styles.fss_item_p_font_24 }>word</p>

                     </div>

                  </div>

                  <div className={ styles.fss_item_div }>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_25' ) }>

                        <p className={ styles.fss_item_p_font_25 }>word</p>

                     </div>

                     <div className={ styles.fss_item } onClick={ () => change_font( 'font_26' ) }>

                        <p className={ styles.fss_item_p_font_26 }>word</p>

                     </div>

                  </div>

               </div>

            </div>

         </div>
      
      </div>

   );

}




