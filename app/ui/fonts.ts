import { Inter } from 'next/font/google';
import { Lusitana } from 'next/font/google';


export const inter = Inter({ subsets: ['latin'] });
/* Imports the primary font from Google Fonts, and loads the latin subset in a variable called inter to then be used in the app */
export const lusitana = Lusitana({ weight: ['400', '700'], subsets: ['latin'] });
/* Adding Secondary to be used from Google Fonts, loadsd latin subsets with 2 weights, 400 and 700, in a variable called lusitana to then be used in the app */