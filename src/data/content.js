// src/data/content.js

// 1. IMPORT DULU GAMBARNYA DI SINI
// Pastikan nama file sesuai dengan yang kamu upload di folder src/assets/images\
import memory1 from '../assets/images/kenangan1.webp';
import memory2 from '../assets/images/kenangan2.webp';
import memory3 from '../assets/images/kenangan3.webp';
import memory4 from '../assets/images/kenangan4.webp';

export const content = {
  couple: {
    boy: "Dittskie", 
    girl: "Bellaa"   
  },

  startDate: "2024-09-24", 

  hero: {
    title: "Happy Valentine's Day",
    subtitle: "Untuk wanita tercantik di hidupku",
    // Opsional: Kalau mau ganti background hero pakai foto sendiri juga bisa
    // image: heroImage 
  },

  // ... (Bagian funnyMoments, quiz, secretNotes, reasons biarkan saja seperti sebelumnya) ...
  funnyMoments: [
    { text: "Waktu netflix & chill kamuu lucuu bangett, sipaling hororr dehhh", icon: "movie" },
    { text: "Pas kitaa lagi naik motorr, kamu pelukk akuu, rasanyaa ARGHHH", icon: "map" },
    { text: "Kebiasaan kamu kalo pesen mam, kamu lebih tertarik menu yang aku pesenn", icon: "food" },
    { text: "Muka bantal kamu pas bangunn tidurr teruss dikirim ke akuu", icon: "camera" },
    { text: "Kamu seringg banget joget velocityy, kayak tiba-tiba ajaa gituu", icon: "music" },
    { text: "Pas kitaa eyecontactt, aku ngeliatt kamu happy, rasanyaa ikut happyy jugaak", icon: "eye" },
  ],

  quiz: [
    {
      question: "Dimana tempat pertama kali kita ketemu?",
      options: ["Tomoro", "Marugame", "Di luar angkasa", "McD/KFC"],
      answer: 0,
      feedback: "Yess! Tomoroo kalaa ituuu (masih canggung bejir) 😋"
    },
    {
      question: "Apa warna kesukaan aku?",
      options: ["Biru", "Hitam", "Pink", "Ungu"],
      answer: 1,
      feedback: "Yapss betul! Gelap kayak masa depan tanpamu... canda dehh 😜"
    },
    {
      question: "Siapa yang biasanya ngambek duluan?",
      options: ["Aku", "Kamu", "Kita sama-sama batu", "Gak pernah ngambek dong"],
      answer: 1, 
      feedback: "Hahaha ngaku aja deh!, tapi jujurr kamu lucu bejir kalo ngambekk 😝"
    }
  ],

  secretNotes: [
    { id: 1, text: "I love the way you smile", x: 15, y: 25 },
    { id: 2, text: "I love you more than anything", x: 85, y: 20 },
    { id: 3, text: "You are my home", x: 50, y: 50 },
    { id: 4, text: "Hug me please?", x: 20, y: 75 },
    { id: 5, text: "Forever & Always", x: 75, y: 65 },
    { id: 6, text: "You're my everything", x: 40, y: 85 },
  ],

  reasons: [
    "Senyum kamu yang selalu bikin aku tenang",
    "Cara kamu ketawa yang nular banget",
    "Muka kamu kalo lagi cemberut lucu banget",
    "Kamu yang ngertiin apapun kondisi aku",
    "Mata kamu yang cantik banget",
    "Because you make me a better person",
  ],

  bucketList: [
    { text: "Ramen Date", done: true },
    { text: "Liburan Bareng (yang jauh)", done: false },
    { text: "Nonton Konser Bareng", done: false },
    { text: "Omakase Date", done: true },
    { text: "Menua Bersama", done: false },
  ],

  // 2. GUNAKAN VARIABEL IMPORT TADI DI SINI
  memories: [
    {
      type: "image",
      url: memory1, // Pakai variabel yang kita import di atas
      caption: "Photobox 📸🎞️",
      desc: "Salah satuu tempat photobox favorit kitaa"
    },
    {
      type: "image",
      url: memory2,
      caption: "Ramen Date 🎐🍜🍛🥢",
      desc: "Disini kamu lebih suka menu yang aku pesen WKWKWKWKW"
    },
    {
      type: "image",
      url: memory3,
      caption: "Coffee Date ☕",
      desc: "Ingett inii gakk? 407 Coffeeshop dekett rumahh kamuu "
    },
    {
      type: "image",
      url: memory4,
      caption: "Random Selfie 📸",
      desc: "Ini waktuu kitaa diforee, lagi banyakk bangett yang diomonginn"
    },
  ],
  
  timeline: [
    { date: "2023-01-15", title: "Pertama Bertemu", desc: "Hari dimana aku melihat senyummu pertama kali." },
    { date: "2023-02-14", title: "Jadian", desc: "Momen spesial kita resmi bersama." },
    { date: "2023-12-31", title: "Tahun Baru Bersama", desc: "Menutup tahun dengan harapan baru." },
    { date: "2024-02-14", title: "Hari Ini", desc: "Merayakan cinta kita lagi." }
  ],

  letter: {
    text: "Dear Bella,\n\nEntah harus mulai dari mana, tapi aku cuma mau bilang kalau aku beruntung banget punya kamu. Setiap hari sama kamu rasanya kayak petualangan baru yang nggak mau aku akhiri.\n\nMakasih ya udah sabar sama aku, udah selalu ada buat aku, dan udah jadi alasan aku senyum setiap hari. Kamu itu rumah buat aku.\n\nJangan pernah lupa kalau aku sayang banget sama kamu, hari ini, besok, dan selamanya.\n\nHappy Valentine's Day, Cantik! ❤️"
  },
};