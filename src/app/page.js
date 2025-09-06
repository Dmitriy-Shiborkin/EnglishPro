"use client";

import { useState, useEffect } from "react"

import Header from "./header/page";

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Menu() {

   // =======================================================================================

  return (

      <div id="wrapper">  

         <Header />

         <div className={ styles.container }>

            <div className={ styles.item }>

               <Link href='/words'>

                  <Image className={ styles.image } src='/menu_tiles/words.png' alt='' width={200} height={200}/>  {/* Слова */}

               </Link>

            </div>   

            <div className={ styles.item }>   

               <Link href='/numbers'>

                  <Image className={ styles.image } src='/menu_tiles/numbers.png' alt='' width={200} height={200}/> {/* Числа */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/time'>

                  <Image className={ styles.image } src='/menu_tiles/time.png' alt='' width={200} height={200}/> {/* Время */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/grammar'>

                  <Image className={ styles.image } src='/menu_tiles/grammar.png' alt='' width={200} height={200}/> {/* Грамматика */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/player'>

                  <Image className={ styles.image } src='/menu_tiles/player.png' alt='' width={200} height={200}/> {/* Плеер */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/writing_words'>

                  <Image className={ styles.image } src='/menu_tiles/writing_words.png' alt='' width={200} height={200}/> {/* Написание слов */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/dictionary'>

                  <Image className={ styles.image } src='/menu_tiles/dictionary.png' alt='' width={200} height={200}/> {/* Словарь */}

               </Link>

            </div>

            <div className={ styles.item }>

               <Link href='/books'>

                  <Image className={ styles.image } src='/menu_tiles/books.png' alt='' width={200} height={200}/> {/* Книги */}

               </Link>

            </div>

         </div>

      </div>

   );

}



