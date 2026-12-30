import type { Metadata } from 'next';
import '@/modules/binary-language-hub/styles.css';
import { BinaryLanguageHubApp } from '@/modules/binary-language-hub';
export const metadata: Metadata = { title: 'Binary Language Hub', description: 'Decode binary, practise computing concepts, and learn through interactive lessons and quizzes inside SANDY DIGITAL HUB.' };
export default function BinaryLanguageHubPage(){ return <BinaryLanguageHubApp/>; }
