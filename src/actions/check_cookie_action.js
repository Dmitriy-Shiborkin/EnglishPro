'use server';

import { cookies } from 'next/headers';
import { deleteCookie, getCookie, setCookie, hasCookie, getCookies } from 'cookies-next/server';

export default async function Сheck_cookie_action() {

   let check_cookie =  await hasCookie('user_words', { cookies });

   return check_cookie;

}




























































