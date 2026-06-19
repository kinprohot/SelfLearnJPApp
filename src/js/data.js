/* ==========================================================================
   NIHONGO WRITE - DATA STORAGE
   ========================================================================== */

export const CHARACTER_DATA = {
  hiragana: [
    {
      char: "あ",
      romaji: "a",
      meaning: "Phát âm giống chữ 'a' trong tiếng Việt (như trong 'ba')",
      type: "Hiragana",
      strokes: [
        {
          path: "M 25 35 Q 50 33 75 30",
          label: { x: 18, y: 35, text: "1", angle: -5 }
        },
        {
          path: "M 50 15 Q 48 50 45 80",
          label: { x: 50, y: 10, text: "2", angle: 90 }
        },
        {
          path: "M 42 45 C 10 70 30 90 52 85 C 75 80 82 52 52 52 C 32 52 30 68 38 72",
          label: { x: 34, y: 44, text: "3", angle: 135 }
        }
      ],
      examples: [
        { jp: "あさ (asa)", en: "Buổi sáng" },
        { jp: "あめ (ame)", en: "Cơn mưa / Kẹo" }
      ]
    },
    {
      char: "い",
      romaji: "i",
      meaning: "Phát âm giống chữ 'i' trong tiếng Việt (như trong 'đi')",
      type: "Hiragana",
      strokes: [
        {
          path: "M 30 25 C 22 55 28 80 38 75 C 42 73 44 63 38 55",
          label: { x: 20, y: 25, text: "1", angle: 100 }
        },
        {
          path: "M 70 30 C 72 45 70 62 64 68",
          label: { x: 80, y: 30, text: "2", angle: 110 }
        }
      ],
      examples: [
        { jp: "いぬ (inu)", en: "Con chó" },
        { jp: "いち (ichi)", en: "Số một" }
      ]
    },
    {
      char: "う",
      romaji: "u",
      meaning: "Phát âm lai giữa chữ 'u' và 'ư' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 40 20 Q 55 18 68 25",
          label: { x: 32, y: 20, text: "1", angle: 30 }
        },
        {
          path: "M 30 45 C 65 42 75 75 42 85",
          label: { x: 22, y: 45, text: "2", angle: 90 }
        }
      ],
      examples: [
        { jp: "うmi (umi)", en: "Biển" },
        { jp: "うta (uta)", en: "Bài hát" }
      ]
    },
    {
      char: "え",
      romaji: "e",
      meaning: "Phát âm giống chữ 'ê' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 40 18 Q 55 20 62 25",
          label: { x: 32, y: 18, text: "1", angle: 30 }
        },
        {
          path: "M 32 45 L 68 45 L 32 80 C 52 75 60 62 76 80",
          label: { x: 22, y: 45, text: "2", angle: 45 }
        }
      ],
      examples: [
        { jp: "えき (eki)", en: "Nhà ga" },
        { jp: "えんぴつ (enpitsu)", en: "Bút chì" }
      ]
    },
    {
      char: "お",
      romaji: "o",
      meaning: "Phát âm giống chữ 'ô' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 25 35 L 75 35",
          label: { x: 18, y: 35, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 62 C 50 82 28 82 28 62 C 28 45 55 42 75 65",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 72 25 Q 76 35 80 42",
          label: { x: 80, y: 20, text: "3", angle: 45 }
        }
      ],
      examples: [
        { jp: "お茶 (ocha)", en: "Trà xanh" },
        { jp: "おいしい (oishii)", en: "Ngon miệng" }
      ]
    }
  ],
  katakana: [
    {
      char: "ア",
      romaji: "a",
      meaning: "Phát âm 'a' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 25 30 L 75 30 L 60 55",
          label: { x: 16, y: 30, text: "1", angle: 0 }
        },
        {
          path: "M 48 48 C 42 65 30 80 18 85",
          label: { x: 56, y: 48, text: "2", angle: 120 }
        }
      ],
      examples: [
        { jp: "アメリカ (amerika)", en: "Nước Mỹ" },
        { jp: "アイス (aisu)", en: "Kem (Ice cream)" }
      ]
    },
    {
      char: "イ",
      romaji: "i",
      meaning: "Phát âm 'i' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 70 20 C 55 40 40 60 25 75",
          label: { x: 76, y: 18, text: "1", angle: 135 }
        },
        {
          path: "M 47 42 L 47 85",
          label: { x: 47, y: 35, text: "2", angle: 90 }
        }
      ],
      examples: [
        { jp: "イギリス (igirisu)", en: "Nước Anh" },
        { jp: "インク (inku)", en: "Mực viết" }
      ]
    },
    {
      char: "ウ",
      romaji: "u",
      meaning: "Phát âm 'u' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 50 15 L 50 30",
          label: { x: 50, y: 8, text: "1", angle: 90 }
        },
        {
          path: "M 25 38 L 35 38",
          label: { x: 18, y: 38, text: "2", angle: 90 }
        },
        {
          path: "M 25 38 L 75 38 L 60 85",
          label: { x: 20, y: 48, text: "3", angle: 0 }
        }
      ],
      examples: [
        { jp: "ウサギ (usagi)", en: "Con thỏ" },
        { jp: "ウイスキー (uisukii)", en: "Rượu Whisky" }
      ]
    },
    {
      char: "エ",
      romaji: "e",
      meaning: "Phát âm 'e' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 30 25 L 70 25",
          label: { x: 22, y: 25, text: "1", angle: 0 }
        },
        {
          path: "M 50 25 L 50 75",
          label: { x: 43, y: 45, text: "2", angle: 90 }
        },
        {
          path: "M 20 75 L 80 75",
          label: { x: 12, y: 75, text: "3", angle: 0 }
        }
      ],
      examples: [
        { jp: "エアコン (eakon)", en: "Máy điều hòa" },
        { jp: "エレベーター (erebeetaa)", en: "Thang máy" }
      ]
    },
    {
      char: "オ",
      romaji: "o",
      meaning: "Phát âm 'o' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 20 35 L 80 35",
          label: { x: 12, y: 35, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 75 C 50 82 45 82 40 82",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 35 50 C 25 65 15 75 10 80",
          label: { x: 38, y: 44, text: "3", angle: 135 }
        }
      ],
      examples: [
        { jp: "オレンジ (orenji)", en: "Quả cam / Màu cam" },
        { jp: "オフィス (ofisu)", en: "Văn phòng" }
      ]
    }
  ],
  kanji: [
    {
      char: "寺",
      romaji: "tera / ji",
      meaning: "Ngôi chùa (Chữ Tự). Xuất hiện trong 'Otera' (Chùa) hoặc 'Jiin' (Tự viện)",
      type: "Kanji",
      strokes: [
        {
          path: "M 30 28 L 70 28",
          label: { x: 22, y: 28, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 40",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 20 40 L 80 40",
          label: { x: 12, y: 40, text: "3", angle: 0 }
        },
        {
          path: "M 25 55 L 75 55",
          label: { x: 17, y: 55, text: "4", angle: 0 }
        },
        {
          path: "M 52 40 L 52 80 C 52 88 47 88 40 85",
          label: { x: 60, y: 46, text: "5", angle: 90 }
        },
        {
          path: "M 33 67 C 35 69 38 72 40 75",
          label: { x: 26, y: 65, text: "6", angle: 45 }
        }
      ],
      examples: [
        { jp: "お寺 (otera)", en: "Ngôi chùa" },
        { jp: "東大寺 (toudaiji)", en: "Chùa Todai-ji (Nara)" }
      ]
    },
    {
      char: "川",
      romaji: "kawa / sen",
      meaning: "Con sông (Chữ Xuyên). Ví dụ: 'Kawa' (Sông) hoặc 'Kagawa' (Tỉnh Kagawa)",
      type: "Kanji",
      strokes: [
        {
          path: "M 30 20 C 30 45 28 65 20 80",
          label: { x: 30, y: 12, text: "1", angle: 110 }
        },
        {
          path: "M 50 25 L 50 75",
          label: { x: 50, y: 18, text: "2", angle: 90 }
        },
        {
          path: "M 70 20 L 70 85",
          label: { x: 70, y: 12, text: "3", angle: 90 }
        }
      ],
      examples: [
        { jp: "川 (kawa)", en: "Con sông" },
        { jp: "川上 (kawakami)", en: "Thượng nguồn sông" }
      ]
    },
    {
      char: "山",
      romaji: "yama / san",
      meaning: "Ngọn núi (Chữ Sơn). Ví dụ: 'Yama' (Núi) hoặc 'Fujisan' (Núi Phú Sĩ)",
      type: "Kanji",
      strokes: [
        {
          path: "M 50 15 L 50 85",
          label: { x: 50, y: 8, text: "1", angle: 90 }
        },
        {
          path: "M 25 45 L 25 80 L 75 80",
          label: { x: 17, y: 45, text: "2", angle: 90 }
        },
        {
          path: "M 75 45 L 75 80",
          label: { x: 83, y: 45, text: "3", angle: 90 }
        }
      ],
      examples: [
        { jp: "山 (yama)", en: "Ngọn núi" },
        { jp: "富士山 (fujisan)", en: "Núi Phú Sĩ" }
      ]
    },
    {
      char: "木",
      romaji: "ki / moku",
      meaning: "Cái cây (Chữ Mộc). Ví dụ: 'Ki' (Cây) hoặc 'Mokuyoubi' (Thứ Năm)",
      type: "Kanji",
      strokes: [
        {
          path: "M 20 38 L 80 38",
          label: { x: 12, y: 38, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 85",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 50 38 C 45 52 30 70 15 80",
          label: { x: 42, y: 48, text: "3", angle: 135 }
        },
        {
          path: "M 50 38 C 55 52 70 70 85 80",
          label: { x: 58, y: 48, text: "4", angle: 45 }
        }
      ],
      examples: [
        { jp: "木 (ki)", en: "Cây cối" },
        { jp: "木曜日 (mokuyoubi)", en: "Thứ Năm" }
      ]
    }
  ]
};
