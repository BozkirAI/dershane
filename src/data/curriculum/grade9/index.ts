import type { SubjectCurriculum } from '../../../types/curriculum';
import { grade9Matematik } from './matematik';
import { grade9Fizik } from './fizik';
import { grade9Kimya } from './kimya';
import { grade9Biyoloji } from './biyoloji';
import { grade9Edebiyat } from './edebiyat';
import { grade9Tarih } from './tarih';
import { grade9Cografya } from './cografya';
import { grade9Ingilizce } from './ingilizce';
import { grade9DinKulturu } from './dinKulturu';

export {
  grade9Matematik,
  grade9Fizik,
  grade9Kimya,
  grade9Biyoloji,
  grade9Edebiyat,
  grade9Tarih,
  grade9Cografya,
  grade9Ingilizce,
  grade9DinKulturu,
};

export const grade9Curriculum: SubjectCurriculum[] = [
  grade9Matematik,
  grade9Fizik,
  grade9Kimya,
  grade9Biyoloji,
  grade9Edebiyat,
  grade9Tarih,
  grade9Cografya,
  grade9Ingilizce,
  grade9DinKulturu,
];
