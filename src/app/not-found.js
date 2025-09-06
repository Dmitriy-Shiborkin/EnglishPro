"use client";

import Link from "next/link";

export default function NotFound() {
   
   return (

      <div id="wrapper">

         <p>404</p>

         <br/>

         <p>Страница не найдена</p>

         <Link href='/'>Вернуться на главную</Link>

      </div>

   );

 }