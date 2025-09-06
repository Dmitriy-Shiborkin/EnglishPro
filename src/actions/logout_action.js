'use server';

import { cookies } from 'next/headers';
import { deleteCookie, hasCookie } from 'cookies-next/server';

export default async function Logout_action() {

   await deleteCookie('user_words', { cookies });

   let state_cookie =  await hasCookie('user_words', { cookies });

   return state_cookie;

}




























































