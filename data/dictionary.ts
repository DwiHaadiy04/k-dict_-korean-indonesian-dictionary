
import { Word, Category } from '../types';

export const DICTIONARY_DATA: Word[] = [
  // Greetings
  { id: '1', hangul: '안녕하세요', romanization: 'Annyeong-haseyo', meaning: 'Halo / Apa kabar', category: Category.GREETINGS, exampleHangul: '안녕하세요, 만나서 반가워요.', exampleMeaning: 'Halo, senang bertemu denganmu.' },
  { id: '2', hangul: '감사합니다', romanization: 'Gamsa-hamnida', meaning: 'Terima kasih', category: Category.GREETINGS },
  { id: '3', hangul: '죄송합니다', romanization: 'Joesong-hamnida', meaning: 'Mohon maaf', category: Category.GREETINGS },
  { id: '21', hangul: '잘 자요', romanization: 'Jal jayo', meaning: 'Selamat tidur', category: Category.GREETINGS },
  { id: '24', hangul: '실례합니다', romanization: 'Sillyehamnida', meaning: 'Permisi', category: Category.GREETINGS },
  
  // Emotions
  { id: '4', hangul: '사랑해', romanization: 'Saranghae', meaning: 'Aku mencintaimu', category: Category.EMOTIONS },
  { id: '11', hangul: '행복해', romanization: 'Haengbok-hae', meaning: 'Bahagia', category: Category.EMOTIONS },
  { id: '12', hangul: '슬퍼요', romanization: 'Seulpeoyo', meaning: 'Sedih', category: Category.EMOTIONS },
  { id: '25', hangul: '화나요', romanization: 'Hwanayo', meaning: 'Marah', category: Category.EMOTIONS },
  { id: '26', hangul: '놀랐어요', romanization: 'Nollasseoyo', meaning: 'Terkejut', category: Category.EMOTIONS },

  // Food
  { id: '5', hangul: '비빔밥', romanization: 'Bibimbap', meaning: 'Nasi campur Korea', category: Category.FOOD },
  { id: '6', hangul: '김치', romanization: 'Kimchi', meaning: 'Kimchi (sawi asin pedas)', category: Category.FOOD },
  { id: '9', hangul: '물', romanization: 'Mul', meaning: 'Air', category: Category.FOOD },
  { id: '17', hangul: '밥', romanization: 'Bap', meaning: 'Nasi / Makanan', category: Category.FOOD },
  { id: '18', hangul: '우유', romanization: 'Uyu', meaning: 'Susu', category: Category.FOOD },
  { id: '27', hangul: '라면', romanization: 'Ramyeon', meaning: 'Mie instan', category: Category.FOOD },
  { id: '28', hangul: '고기', romanization: 'Gogi', meaning: 'Daging', category: Category.FOOD },

  // Places
  { id: '7', hangul: '학교', romanization: 'Hakgyo', meaning: 'Sekolah', category: Category.PLACES },
  { id: '10', hangul: '집', romanization: 'Jip', meaning: 'Rumah', category: Category.PLACES },
  { id: '13', hangul: '공원', romanization: 'Gong-won', meaning: 'Taman', category: Category.PLACES },
  { id: '19', hangul: '병원', romanization: 'Byeong-won', meaning: 'Rumah Sakit', category: Category.PLACES },
  { id: '29', hangul: '시장', romanization: 'Sijang', meaning: 'Pasar', category: Category.PLACES },
  { id: '30', hangul: '도서관', romanization: 'Doseogwan', meaning: 'Perpustakaan', category: Category.PLACES },

  // Daily
  { id: '8', hangul: '친구', romanization: 'Chingu', meaning: 'Teman', category: Category.DAILY },
  { id: '20', hangul: '선생님', romanization: 'Seonsaeng-nim', meaning: 'Guru', category: Category.DAILY },
  { id: '22', hangul: '아니요', romanization: 'Aniyo', meaning: 'Tidak', category: Category.DAILY },
  { id: '23', hangul: '네', romanization: 'Ne', meaning: 'Ya', category: Category.DAILY },
  { id: '31', hangul: '책', romanization: 'Chaek', meaning: 'Buku', category: Category.DAILY },
  { id: '32', hangul: '컴퓨터', romanization: 'Keompyuteo', meaning: 'Komputer', category: Category.DAILY },

  // Numbers
  { id: '14', hangul: '하나', romanization: 'Hana', meaning: 'Satu', category: Category.NUMBERS },
  { id: '15', hangul: '둘', romanization: 'Dul', meaning: 'Dua', category: Category.NUMBERS },
  { id: '16', hangul: '셋', romanization: 'Set', meaning: 'Tiga', category: Category.NUMBERS },
  { id: '33', hangul: '넷', romanization: 'Net', meaning: 'Empat', category: Category.NUMBERS },
  { id: '34', hangul: '다섯', romanization: 'Dasot', meaning: 'Lima', category: Category.NUMBERS },

  // Verbs
  { id: '35', hangul: '가다', romanization: 'Gada', meaning: 'Pergi', category: Category.VERBS },
  { id: '36', hangul: '오다', romanization: 'Oda', meaning: 'Datang', category: Category.VERBS },
  { id: '37', hangul: '먹다', romanization: 'Meokda', meaning: 'Makan', category: Category.VERBS },
  { id: '38', hangul: '마시다', romanization: 'Masida', meaning: 'Minum', category: Category.VERBS },
  { id: '39', hangul: '자다', romanization: 'Jada', meaning: 'Tidur', category: Category.VERBS },
  { id: '40', hangul: '공부하다', romanization: 'Gongbu-hada', meaning: 'Belajar', category: Category.VERBS },

  // Adjectives
  { id: '41', hangul: '크다', romanization: 'Keuda', meaning: 'Besar', category: Category.ADJECTIVES },
  { id: '42', hangul: '작다', romanization: 'Jakda', meaning: 'Kecil', category: Category.ADJECTIVES },
  { id: '43', hangul: '예쁘다', romanization: 'Yeoppuda', meaning: 'Cantik', category: Category.ADJECTIVES },
  { id: '44', hangul: '멋있다', romanization: 'Meoshitta', meaning: 'Keren / Tampan', category: Category.ADJECTIVES },
  { id: '45', hangul: '비싸다', romanization: 'Bissada', meaning: 'Mahal', category: Category.ADJECTIVES },
  { id: '46', hangul: '싸다', romanization: 'Ssada', meaning: 'Murah', category: Category.ADJECTIVES },

  // Weather
  { id: '47', hangul: '날씨', romanization: 'Nalssi', meaning: 'Cuaca', category: Category.WEATHER },
  { id: '48', hangul: '비', romanization: 'Bi', meaning: 'Hujan', category: Category.WEATHER },
  { id: '49', hangul: '눈', romanization: 'Nun', meaning: 'Salju', category: Category.WEATHER },
  { id: '50', hangul: '태양', romanization: 'Taeyang', meaning: 'Matahari', category: Category.WEATHER },

  // Family
  { id: '51', hangul: '아빠', romanization: 'Appa', meaning: 'Ayah', category: Category.FAMILY },
  { id: '52', hangul: '엄마', romanization: 'Eomma', meaning: 'Ibu', category: Category.FAMILY },
  { id: '53', hangul: '오빠', romanization: 'Oppa', meaning: 'Kakak laki-laki (untuk pr)', category: Category.FAMILY },
  { id: '54', hangul: '언니', romanization: 'Eonni', meaning: 'Kakak perempuan (untuk pr)', category: Category.FAMILY },
  { id: '55', hangul: '동생', romanization: 'Dongsaeng', meaning: 'Adik', category: Category.FAMILY },
];
