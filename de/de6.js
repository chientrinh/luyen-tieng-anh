// Đề Tiếng Anh 6 (Part II-IV, câu 11-40), chép từ ảnh chụp trong de_lop_6/
// a = vị trí đáp án đúng trong o (đếm từ 0). [x] = phần gạch chân.
// id = số câu trên giấy. Câu 36 là bài viết đoạn văn (câu 36-40 trên giấy). Câu 41-50 là phần nghe soạn thêm từ hai bài đọc.
// Đáp án được giải lại, không chép theo hình khoanh. Câu 12 đề in bị lỗi (xem why).
window.EXAM = {
  title: 'Đề ôn Tiếng Anh 6 · Ha Long Bay & Tet',
  audio: 'de/de6-nghe.mp3',
  keepNumbers: true,
  lines: [
    {"p": "halong", "s": 0.4, "e": 4.51, "t": "Ha Long Bay is in Quang Ninh Province, in the north of Viet Nam."},
    {"p": "halong", "s": 5.11, "e": 9.78, "t": "It is one of the most famous natural wonders in our country."},
    {"p": "halong", "s": 10.38, "e": 15.38, "t": "The bay has thousands of large and small islands made of limestone."},
    {"p": "halong", "s": 15.98, "e": 22.08, "t": "Visitors can take a boat trip around the islands and explore amazing caves like Sung Sot Cave."},
    {"p": "halong", "s": 22.68, "e": 27.99, "t": "The water is very clear and blue, so tourists often go swimming and kayaking there."},
    {"p": "halong", "s": 28.59, "e": 33.74, "t": "You should bring suncream, a hat, and a camera when you visit Ha Long Bay."},
    {"p": "halong", "s": 34.34, "e": 37.92, "t": "Seafood here is also delicious and fresh."},
    {"p": "halong", "s": 38.52, "e": 44.33, "t": "Every year, millions of people from Viet Nam and around the world come to enjoy its beauty."},
    {"p": "tet", "s": 45.83, "e": 50.89, "t": "Vietnamese people celebrate Tet in late January or early February."},
    {"p": "tet", "s": 51.49, "e": 58.3, "t": "Before Tet, people clean and decorate their houses with peach blossoms in the north or apricot blossoms in the south."},
    {"p": "tet", "s": 58.9, "e": 64.21, "t": "They also go to flower markets and buy special food like banh chung and sweets."},
    {"p": "tet", "s": 64.81, "e": 70.64, "t": "On New Year's Eve, families gather for a big dinner and watch colourful fireworks at midnight."},
    {"p": "tet", "s": 71.24, "e": 77.82, "t": "During the first three days of Tet, children wear new clothes and receive lucky money in red envelopes from adults."},
    {"p": "tet", "s": 78.42, "e": 83.61, "t": "People visit their grandparents, teachers, and friends to wish them health and happiness."},
    {"p": "tet", "s": 84.21, "e": 90.43, "t": "Children should not break things or sweep the floor during Tet because people think it brings bad luck."}
  ], // do not edit: written by the audio build
  groups: [
    { name: 'Phát âm', head: 'Choose the word whose underlined part is pronounced differently from the others.', qs: [
      { id: 11, q: 'Phần gạch chân nào đọc khác?', o: ['ch[ea]p', 'p[ea]ceful', 'b[ea]ch', 'h[i]ll'], a: 3, hint: 'Ba từ có âm "i" kéo dài. Từ nào đọc "i" ngắn?', why: 'hill đọc /ɪ/ (ngắn), ba từ còn lại đọc /iː/ (dài).' },
      { id: 12, q: 'Phần gạch chân nào đọc khác?', o: ['[t]emple', 'ca[th]edral', 's[t]atue', 'mo[d]ern'], a: 1, hint: 'Đặt lưỡi giữa hai hàm răng khi đọc "th". Từ nào có âm đó?', why: 'cathedral đọc /θ/, temple và statue đọc /t/. Lưu ý: đề in gạch chân chữ "d" của modern (đọc /d/) nên câu này bị lỗi đề, đáp án chọn theo ý ra đề là cathedral.' },
      { id: 13, q: 'Phần gạch chân nào đọc khác?', o: ['[k]itchen', '[k]ayak', '[k]now', '[k]ind'], a: 2, hint: 'Có một từ chữ "k" không được đọc.', why: 'know có "k" câm, ba từ còn lại đọc /k/.' }
    ] },
    { name: 'Từ vựng - Ngữ pháp - Giao tiếp', head: 'Choose the best answer A, B, C or D.', qs: [
      { id: 14, q: 'Mai is very ______. She always helps her friends with their homework.', o: ['shy', 'helpful', 'boring', 'noisy'], a: 1, hint: 'Bạn ấy luôn "help" bạn bè.', why: 'helpful = hay giúp đỡ.' },
      { id: 15, q: 'Look! The children ______ their house with colourful flowers for Tet.', o: ['decorate', 'decorates', 'are decorating', 'is decorating'], a: 2, hint: '"Look!" là việc đang xảy ra. "children" là số ít hay số nhiều?', why: 'Hiện tại tiếp diễn, children là số nhiều: are decorating.' },
      { id: 16, q: 'Phong ______ video games at the moment; he is studying for his English test.', o: ["isn't playing", "aren't playing", "doesn't play", "don't play"], a: 0, hint: '"at the moment" = ngay lúc này. Phong là một người.', why: "Hiện tại tiếp diễn phủ định, chủ ngữ số ít: isn't playing." },
      { id: 17, q: 'Da Nang is famous for its long sandy ______ and clean streets.', o: ['mountains', 'forests', 'beaches', 'deserts'], a: 2, hint: '"sandy" = có cát. Ở đâu có cát dài?', why: 'sandy beaches = bãi biển cát.' },
      { id: 18, q: 'My new neighbour speaks very ______ so the baby can sleep well.', o: ['quiet', 'quietly', 'quietness', 'quieter'], a: 1, hint: 'Từ bổ nghĩa cho động từ "speaks" thường có đuôi gì?', why: 'Trạng từ bổ nghĩa cho động từ: speaks very quietly.' },
      { id: 19, q: 'Minh: "Excuse me, could you tell me the way to the post office, please?" - Hoa: "______. Go straight ahead and turn left at the traffic lights."', o: ["You're welcome", 'Certainly', 'Thank you very much', 'Never mind'], a: 1, hint: 'Hoa đồng ý chỉ đường rồi mới chỉ.', why: 'Certainly = được chứ. "You\'re welcome" chỉ dùng để đáp lại lời cảm ơn.' },
      { id: 20, q: 'Nam: "I\'m sorry I\'m late for our group meeting, Lan." - Lan: "______. We just started two minutes ago."', o: ["That's all right", 'Thanks a lot', 'Good idea', 'Yes, please'], a: 0, hint: 'Đáp lại lời xin lỗi.', why: "That's all right = không sao đâu." }
    ] },
    { name: 'Đọc hiểu: Ha Long Bay (True / False)', head: 'Read the passage and decide whether the statements are TRUE or FALSE.',
      passage: 'Ha Long Bay is in Quang Ninh Province, in the north of Viet Nam. It is one of the most famous natural wonders in our country. The bay has thousands of large and small islands made of limestone. Visitors can take a boat trip around the islands and explore amazing caves like Sung Sot Cave. The water is very clear and blue, so tourists often go swimming and kayaking there. You should bring suncream, a hat, and a camera when you visit Ha Long Bay. Seafood here is also delicious and fresh. Every year, millions of people from Viet Nam and around the world come to enjoy its beauty.', qs: [
      { id: 21, q: 'Ha Long Bay is located in Quang Ninh Province in the north of Viet Nam.', o: ['True', 'False'], a: 0, fixo: true, hint: 'Xem câu đầu tiên.', why: 'True. "Ha Long Bay is in Quang Ninh Province, in the north of Viet Nam."' },
      { id: 22, q: 'Tourists cannot visit any caves when they take a boat trip around the islands.', o: ['True', 'False'], a: 1, fixo: true, hint: 'Tìm từ "caves". Chú ý chữ "cannot".', why: 'False. Du khách "explore amazing caves like Sung Sot Cave".' },
      { id: 23, q: 'People often go swimming and kayaking in Ha Long Bay because the water is clear and blue.', o: ['True', 'False'], a: 0, fixo: true, hint: 'Tìm câu có "swimming and kayaking".', why: 'True. "The water is very clear and blue, so tourists often go swimming and kayaking there."' },
      { id: 24, q: 'Visitors do not need to bring suncream or a hat when visiting Ha Long Bay.', o: ['True', 'False'], a: 1, fixo: true, hint: 'Tìm câu có "You should bring".', why: 'False. "You should bring suncream, a hat, and a camera".' },
      { id: 25, q: 'Ha Long Bay attracts millions of domestic and international tourists every year.', o: ['True', 'False'], a: 0, fixo: true, hint: '"domestic" = trong nước, "international" = nước ngoài. Xem câu cuối.', why: 'True. "millions of people from Viet Nam and around the world come".' }
    ] },
    { name: 'Đọc hiểu: Tet in Viet Nam', head: 'Read the passage and choose the correct answer.',
      passage: "Vietnamese people celebrate Tet in late January or early February. Before Tet, people clean and decorate their houses with peach blossoms in the north or apricot blossoms in the south. They also go to flower markets and buy special food like banh chung and sweets. On New Year's Eve, families gather for a big dinner and watch colourful fireworks at midnight. During the first three days of Tet, children wear new clothes and receive lucky money in red envelopes from adults. People visit their grandparents, teachers, and friends to wish them health and happiness. Children should not break things or sweep the floor during Tet because people think it brings bad luck.", qs: [
      { id: 26, q: 'When do Vietnamese people celebrate Tet?', o: ['In early January', 'In late January or early February', 'In late February or early March', 'In December'], a: 1, hint: 'Xem câu đầu tiên.', why: '"celebrate Tet in late January or early February".' },
      { id: 27, q: 'What do people in the south of Viet Nam use to decorate their houses before Tet?', o: ['Peach blossoms', 'Red envelopes', 'Apricot blossoms', 'Banh chung'], a: 2, hint: 'Miền Bắc và miền Nam dùng hoa khác nhau. Đề hỏi "south".', why: '"apricot blossoms in the south" (hoa mai).' },
      { id: 28, q: 'How do children receive lucky money during Tet?', o: ['In red envelopes from adults', 'By cleaning and decorating the house', 'At the flower markets', 'By sweeping the floor'], a: 0, hint: 'Tìm "lucky money".', why: '"receive lucky money in red envelopes from adults".' },
      { id: 29, q: 'What does the word "it" in the last sentence refer to?', o: ['Good luck', 'Sweeping the floor or breaking things during Tet', 'Visiting grandparents and teachers', 'Watching colourful fireworks'], a: 1, hint: 'Việc gì mang lại "bad luck"?', why: '"it" thay cho việc quét nhà hoặc làm vỡ đồ.' },
      { id: 30, q: 'Why should children NOT break things or sweep the floor during Tet?', o: ['Because they have to wear new clothes.', 'Because families are having a big dinner.', 'Because people believe it brings bad luck.', 'Because adults are visiting their friends.'], a: 2, hint: 'Xem phần sau chữ "because" ở câu cuối.', why: '"because people think it brings bad luck".' }
    ] },
    { name: 'Câu đồng nghĩa', head: 'Choose the sentence that is closest in meaning to the original sentence.', qs: [
      { id: 31, q: 'Ha Noi is noisier than my hometown.', o: ['My hometown is noisier than Ha Noi.', 'My hometown is more peaceful than Ha Noi.', 'My hometown is as noisy as Ha Noi.', 'Ha Noi is quieter than my hometown.'], a: 1, hint: 'Hà Nội ồn hơn, vậy quê mình thế nào?', why: 'noisier ↔ more peaceful (đổi chỗ hai nơi).' },
      { id: 32, q: 'The post office is behind the cinema.', o: ['The cinema is in front of the post office.', 'The cinema is next to the post office.', 'The cinema is between the post office.', 'The cinema is opposite the post office.'], a: 0, hint: 'Bưu điện ở phía SAU rạp phim, vậy rạp phim ở phía nào?', why: 'behind ↔ in front of. (next to = bên cạnh)' },
      { id: 33, q: 'Mount Everest is higher than any other mountain in the world.', o: ['No mountain in the world is higher than Mount Everest.', 'Mount Everest is lower than other mountains in the world.', 'Other mountains in the world are as high as Mount Everest.', 'Mount Everest is not a high mountain in the world.'], a: 0, hint: 'Everest cao hơn mọi núi khác, tức là không núi nào…', why: 'higher than any other = không núi nào cao hơn.' },
      { id: 34, q: "You shouldn't make noise in the library.", o: ['You must make noise in the library.', "Don't make noise in the library.", "Let's make noise in the library.", 'You can make noise in the library.'], a: 1, hint: '"shouldn\'t" = không nên. Câu nào cũng bảo không làm?', why: "shouldn't make noise = Don't make noise." },
      { id: 35, q: 'My school has thirty classrooms and a large library.', o: ['There is thirty classrooms and a large library in my school.', 'There are a large library and thirty classrooms in my school.', 'There are thirty classrooms and a large library in my school.', 'There have thirty classrooms and a large library in my school.'], a: 2, hint: '"has" đổi thành "There is/are". Danh từ đứng ngay sau là số mấy?', why: 'thirty classrooms là số nhiều và đứng đầu nên dùng There are.' }
    ] },
    { name: 'Viết đoạn văn (câu 36-40)', head: 'Write a paragraph (40-60 words) about your neighbourhood. Phần này không tính vào điểm, bố mẹ đọc và chấm.', fixed: true, qs: [
      { id: 36, type: 'essay', q: 'Where is your neighbourhood? What are the streets and the air like? What places are there (park, supermarket, school, etc.)? What are the people like? Why do you like or dislike it?',
        show: 'I live in a small neighbourhood near the centre of my town. The streets are wide and clean, and the air is fresh. There is a park, a supermarket and a school near my house. The people here are friendly and helpful. I like my neighbourhood because it is peaceful and convenient.',
        hint: 'Trả lời lần lượt 5 câu hỏi, mỗi câu hỏi một câu văn. Ví dụ mở đầu: "I live in …", "The streets are …", "There is …", "The people are …", "I like it because …".',
        why: 'Kiểm tra: đủ 5 ý, dài 40-60 từ, viết về khu phố của mình (không chép bài đọc), câu nào cũng có động từ, viết hoa đầu câu và có dấu chấm.' }
    ] },
    { name: 'Nghe 1: Ha Long Bay', head: 'Phần soạn thêm từ bài đọc. Listen and choose the correct answer. You will listen twice.', listen: 'halong', qs: [
      { id: 41, q: 'Which province is Ha Long Bay in?', o: ['Quang Binh', 'Quang Ninh', 'Quang Nam'], a: 1, lines: [0], hint: 'Nghe câu đầu tiên.', why: '"Ha Long Bay is in Quang Ninh Province".' },
      { id: 42, q: 'What are the islands made of?', o: ['Sand', 'Wood', 'Limestone'], a: 2, lines: [2], hint: 'Nghe sau "made of".', why: '"islands made of limestone" (đá vôi).' },
      { id: 43, q: 'What is the name of the cave?', o: ['Sung Sot Cave', 'Phong Nha Cave', 'Son Doong Cave'], a: 0, lines: [3], hint: 'Nghe sau "caves like".', why: '"amazing caves like Sung Sot Cave".' },
      { id: 44, q: 'What should you bring to Ha Long Bay?', o: ['An umbrella, a coat and a map', 'Suncream, a hat and a camera', 'A tent, a bike and a ball'], a: 1, lines: [5], hint: 'Nghe sau "You should bring".', why: '"bring suncream, a hat, and a camera".' },
      { id: 45, q: 'What is the seafood like?', o: ['Delicious and fresh', 'Expensive and spicy', 'Cheap and salty'], a: 0, lines: [6], hint: 'Nghe câu có "Seafood".', why: '"Seafood here is also delicious and fresh."' }
    ] },
    { name: 'Nghe 2: Tet in Viet Nam', head: 'Phần soạn thêm từ bài đọc. Listen and choose the correct answer. You will listen twice.', listen: 'tet', qs: [
      { id: 46, q: 'What do people in the north decorate their houses with?', o: ['Apricot blossoms', 'Peach blossoms', 'Roses'], a: 1, lines: [1], hint: 'Nghe từ đứng trước "in the north".', why: '"peach blossoms in the north" (hoa đào).' },
      { id: 47, q: 'Where do people go before Tet?', o: ['To flower markets', 'To the beach', 'To museums'], a: 0, lines: [2], hint: 'Nghe sau "go to".', why: '"They also go to flower markets".' },
      { id: 48, q: 'When do families watch fireworks?', o: ['In the morning', 'At noon', 'At midnight'], a: 2, lines: [3], hint: 'Nghe cuối câu có "fireworks".', why: '"watch colourful fireworks at midnight".' },
      { id: 49, q: 'What do children wear during the first three days of Tet?', o: ['School uniforms', 'New clothes', 'Old clothes'], a: 1, lines: [4], hint: 'Nghe sau "children wear".', why: '"children wear new clothes".' },
      { id: 50, q: 'What do people wish their grandparents, teachers and friends?', o: ['Health and happiness', 'Money and luck', 'Good marks'], a: 0, lines: [5], hint: 'Nghe sau "to wish them".', why: '"wish them health and happiness".' }
    ] }
  ]
};
