// 'use server';

import { JSEncrypt } from 'jsencrypt';

export default function Decryptor_cookie( get_cookies_user_words ) {

   const decryptor = new JSEncrypt();

   const private_key = process.env.PRIVATE_KEY;

   decryptor.setPrivateKey( private_key );

   const decrypted_data = decryptor.decrypt( get_cookies_user_words );

   return decrypted_data;

}











