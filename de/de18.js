// Đề 18 - Ôn tập cuối học kỳ I, Tiếng Anh 6 (2026-2027)
// a = vị trí đáp án đúng trong o (đếm từ 0). [x] = phần gạch chân. {13} = chỗ trống của câu 13.
window.EXAM = {
  title: 'Đề 18 · Ôn tập cuối học kỳ I · Tiếng Anh 6',
  audio: 'de/de18-nghe.mp3',
  lines: [
    { s: 0.4, e: 3.56, t: 'Hello. My name is Peter.' },
    { s: 4.16, e: 8.57, t: 'I live in a lovely city with my family.' },
    { s: 9.17, e: 13.99, t: 'There is a public library near my house.' },
    { s: 14.59, e: 18.04, t: 'I can borrow good books there.' },
    { s: 18.64, e: 24.16, t: 'My wife always buys fancy clothes at the shopping mall.' },
    { s: 24.76, e: 31.53, t: 'My children love the zoo, because they can see many different animals there.' },
    { s: 32.13, e: 38.96, t: 'At weekends, we sometimes visit a museum, or walk in the park together.' },
    { s: 39.56, e: 45.88, t: 'I love my city, because there are many interesting places to visit.' }
  ],
  groups: [
    { name: 'Nghe', head: 'Listen and choose the correct answer. You will listen twice.', listen: true, fixed: true, qs: [
      { id: 1, q: 'What can the man borrow at the public library?', o: ['newspapers', 'books', 'magazines', 'comics'], a: 1, lines: [2, 3],
        hint: 'Nghe đoạn nói về "public library". Sau từ "borrow" (mượn) là gì?', why: 'Bài nghe: "I can borrow good books there."' },
      { id: 2, q: "What does the speaker's wife always do at the shopping mall?", o: ['Borrow good books.', 'Visit museums.', 'Buy fancy clothes.', 'Enjoy nice pictures.'], a: 2, lines: [4],
        hint: 'Chú ý câu bắt đầu bằng "My wife always…"', why: '"My wife always buys fancy clothes at the shopping mall." (luôn mua quần áo đẹp)' },
      { id: 3, q: 'Who loves the zoo?', o: ['His friend', 'His wife', 'The painter', 'His children'], a: 3, lines: [5],
        hint: 'Nghe xem ai đứng ngay trước "love the zoo".', why: '"My children love the zoo." → his children (các con của ông ấy).' },
      { id: 4, q: 'Why does the man love his city?', o: ['Because it is very quiet.', 'Because there are many interesting places.', 'Because he can live near his friends.', 'Because it has a large shopping mall.'], a: 1, lines: [7],
        hint: 'Lý do nằm ở câu cuối, sau từ "because".', why: '"I love my city because there are many interesting places to visit."' }
    ] },
    { name: 'Từ vựng - Ngữ pháp', head: 'Choose the correct answer.', qs: [
      { id: 5, q: "Look in the backpack! There isn't ______ suncream left for our trip to the beach tomorrow.", o: ['a', 'an', 'some', 'any'], a: 3,
        hint: '"Suncream" không đếm được, và câu này là câu phủ định (isn\'t).', why: 'Câu phủ định + danh từ không đếm được → any.' },
      { id: 6, q: 'Ha Long Bay is famous for its thousands of limestone ______ in the sea.', o: ['islands', 'deserts', 'waterfalls', 'forests'], a: 0,
        hint: 'Ở vịnh Hạ Long, cái gì bằng đá vôi nhô lên giữa biển?', why: 'limestone islands = các đảo đá vôi. deserts: sa mạc, waterfalls: thác, forests: rừng.' },
      { id: 7, q: 'The local open-air market is always ______ than the modern shopping mall nearby.', o: ['noisier', 'noisy', 'most noisy', 'noisyier'], a: 0,
        hint: 'Có "than" là so sánh hơn. Tính từ tận cùng bằng -y thì đổi thế nào?', why: 'noisy → noisier (đổi y thành i rồi thêm -er).' },
      { id: 8, q: 'Look! Anna ______ with her new friend in the school playground right now.', o: ['talks', 'talk', 'is talking', 'are talking'], a: 2,
        hint: '"Look!" và "right now": việc đang xảy ra. Anna là một người.', why: 'Hiện tại tiếp diễn: Anna + is + talking.' },
      { id: 9, q: 'You ______ a warm coat because it is very cold in Sa Pa.', o: ['must bring', "mustn't bring", 'must bringing', "mustn't to bring"], a: 0,
        hint: 'Trời lạnh thì nên làm hay cấm làm? Sau "must" là động từ dạng gì?', why: 'must + động từ nguyên mẫu (không "to"): phải làm gì.' },
      { id: 10, q: '"Could you tell me the way to the nearest post office, please?" - "______"', o: ['Yes, it is much more expensive than the market.', 'Go straight ahead, then turn left at the first traffic lights.', 'I am going to the post office with my best friend now.', 'It is very quiet and peaceful in the morning.'], a: 1,
        hint: 'Người ta đang hỏi đường. Câu nào chỉ đường?', why: 'Đi thẳng rồi rẽ trái ở đèn giao thông đầu tiên.' }
    ] },
    { name: 'Phát âm', head: 'Choose the word whose underlined part is pronounced differently.', qs: [
      { id: 11, q: 'Phần gạch chân nào đọc khác?', o: ['deser[t]', 'moun[t]ain', 'crea[t]ive', 'na[t]ure'], a: 3,
        hint: 'Đọc to bốn từ, nghe kỹ âm của chữ "t". Để ý đuôi "-ture".', why: 'nature đọc /ˈneɪtʃə/ (âm "ch"), ba từ còn lại đọc /t/.' },
      { id: 12, q: 'Phần gạch chân nào đọc khác?', o: ['[e]xciting', '[e]xpensive', 'd[e]licious', 'conv[e]nient'], a: 3,
        hint: 'Chữ "e" đọc ngắn "i" hay kéo dài "i:"?', why: 'convenient /kənˈviːniənt/ đọc /iː/, ba từ còn lại đọc /ɪ/.' }
    ] },
    { name: 'Điền vào thông báo', head: 'Read the announcement and choose the best option for each blank.', fixed: true,
      passage: '<b>NEIGHBOURHOOD CLEAN-UP DAY</b>\nDear neighbours,\nLet\'s join our monthly Clean-up Day this Sunday at 7:30 a.m.! Some streets in our area look quite {13} with plastic bags and fallen leaves. Together, we can make our neighbourhood much {14} than before. Please bring gloves and rubbish bags, and remember that you {15} leave rubbish on the pavements. At every Clean-up Day, our local youth club {16} free water and snacks for all volunteers at the community centre. See you there!', qs: [
      { id: 13, o: ['quiet', 'polluted', 'crowded', 'peaceful'], a: 1, hint: 'Đường phố đầy túi ni lông và lá rụng thì trông thế nào?', why: 'polluted = bị ô nhiễm.' },
      { id: 14, o: ['clean', 'cleaner', 'more cleanest', 'cleanest'], a: 1, hint: 'Phía sau có "than before".', why: 'So sánh hơn của tính từ ngắn: clean → cleaner.' },
      { id: 15, o: ['must', 'can', "mustn't", 'should'], a: 2, hint: 'Vứt rác ra vỉa hè có được phép không?', why: "mustn't = không được phép." },
      { id: 16, o: ['provides', 'to provide', 'providing', 'will providing'], a: 0, hint: '"At every Clean-up Day": việc lặp đi lặp lại. Chủ ngữ là một câu lạc bộ.', why: 'Hiện tại đơn, chủ ngữ số ít → provides.' }
    ] },
    { name: 'Sắp xếp câu', head: 'Put the sentences in the correct order, then choose the ending.', fixed: true,
      passage: 'a. First, the streets here are very wide and clean with many green trees.\nb. I really love living in my new neighbourhood in Da Nang.\nc. Second, the local people are friendly, and the seafood is delicious.', qs: [
      { id: 17, q: 'Put the sentences (a-c) in the correct order to make a coherent text.', o: ['b - a - c', 'a - c - b', 'c - b - a', 'b - c - a'], a: 0,
        hint: 'Tìm câu nêu chủ đề trước, rồi đến "First", "Second".', why: 'b là câu chủ đề, a bắt đầu bằng First, c bắt đầu bằng Second.' },
      { id: 18, q: 'Choose the sentence that can end this text most appropriately.', o: ['However, the air is too polluted to go outside.', 'Therefore, I think it is a great place to live.', 'Nobody wants to visit this boring town anymore.', 'The traffic jams here make me feel very angry.'], a: 1,
        hint: 'Cả đoạn đang khen hay chê?', why: 'Đoạn văn khen nơi ở, nên kết bằng: vì vậy đây là nơi đáng sống.' }
    ] },
    { name: 'Điền vào đoạn văn', head: 'Read the passage and choose the best option for each blank.', fixed: true,
      passage: 'My best friend is Nam, and he is a very {19} boy who always loves helping others. On weekends, we often help old people in our town. At the moment, we {20} an old woman carry her heavy bags across the street. She smiles happily and thanks us for our help. Doing a good deed makes our day much {21} than usual. I feel very lucky to have a {22} friend like Nam.', qs: [
      { id: 19, o: ['shy', 'kind', 'hard-working', 'serious'], a: 1, hint: 'Người luôn thích giúp đỡ người khác là người thế nào?', why: 'kind = tốt bụng.' },
      { id: 20, o: ['help', 'helps', 'are helping', 'is helping'], a: 2, hint: '"At the moment" + chủ ngữ "we".', why: 'Hiện tại tiếp diễn: we are helping.' },
      { id: 21, o: ['good', 'better', 'gooder', 'more good'], a: 1, hint: '"good" có dạng so sánh hơn bất quy tắc.', why: 'good → better.' },
      { id: 22, o: ['wonderful', 'talkative', 'careless', 'unfriendly'], a: 0, hint: 'Cần một từ khen bạn.', why: 'wonderful = tuyệt vời.' }
    ] },
    { name: 'Biển báo', head: 'Read the sign or notice and answer.', qs: [
      { id: 23, q: 'What does this sign in the national park mean?', img: 'de/de18-cau23.png', alt: 'DO NOT FEED THE WILD ANIMALS', o: ['You must give food to the animals here.', "You mustn't give any food to the wild animals.", 'You can bring your pets into the forest.', 'You should buy food for the animals at the gate.'], a: 1,
        hint: '"feed" nghĩa là cho ăn. "Do not" là được hay không được?', why: "Do not feed = mustn't give food: không được cho thú hoang ăn." },
      { id: 24, q: 'What does this notice say?', img: 'de/de18-cau24.png', alt: 'NOTICE: The school art club meets in Room 204 every Friday at 4:30 PM. Bring your own coloured pencils!', o: ['Students have to buy pencils at the art club.', 'The art club meets every morning at 4:30.', 'Members must bring their coloured pencils to the club.', 'Room 204 is closed for the art club on Fridays.'], a: 2,
        hint: 'Đọc kỹ dòng cuối: "Bring your own…"', why: 'Bring your own coloured pencils = mang theo bút chì màu của mình.' }
    ] },
    { name: 'Câu từ gợi ý', head: 'Choose the sentence that is made from the given cues.', qs: [
      { id: 25, q: 'Life / countryside / peaceful / than / life / city.', o: ['Life in the countryside is more peaceful than life in the city.', 'Life in countryside is peacefuler than life in the city.', 'Life in the countryside is most peaceful than life in the city.', 'Life on the countryside is more peaceful than life in city.'], a: 0,
        hint: '"peaceful" là tính từ dài. Nhớ "in the countryside".', why: 'more peaceful than; in the countryside; in the city.' },
      { id: 26, q: 'You / must / take / waterproof coat / when / visit / waterfall.', o: ['You must to take a waterproof coat when visiting the waterfall.', 'You must take a waterproof coat when you visit the waterfall.', 'You must taking a waterproof coat when you visit the waterfall.', 'You must takes a waterproof coat when visiting the waterfall.'], a: 1,
        hint: 'Sau "must" là động từ giữ nguyên, không thêm gì.', why: 'must + take (không "to", không "-ing", không "-s").' },
      { id: 27, q: 'My best friend / usually / wear / jeans / but / right now / she / wear / dress.', o: ['My best friend usually wears jeans, but right now she wear a dress.', 'My best friend usually wear jeans, but right now she is wearing a dress.', 'My best friend usually wears jeans, but right now she is wearing a dress.', 'My best friend usually wears jeans, but right now she are wearing a dress.'], a: 2,
        hint: '"usually" đi với hiện tại đơn, "right now" đi với hiện tại tiếp diễn.', why: 'she wears (thói quen) / she is wearing (đang mặc).' }
    ] },
    { name: 'Câu đồng nghĩa', head: 'Choose the sentence that is closest in meaning.', qs: [
      { id: 28, q: 'The grocery store is nearer to my house than the supermarket.', o: ['The supermarket is farther from my house than the grocery store.', 'The supermarket is nearer to my house than the grocery store.', 'The grocery store is farther from my house than the supermarket.', 'The supermarket is the farthest building in my neighbourhood.'], a: 0,
        hint: 'Tạp hóa gần hơn, vậy siêu thị thì sao?', why: 'nearer to ↔ farther from (đổi chỗ hai nơi).' },
      { id: 29, q: 'It is against the rules to walk on the grass in the park.', o: ['You must walk on the grass in the park.', "You mustn't walk on the grass in the park.", 'You can walk on the grass in the park.', "You don't have to walk on the grass in the park."], a: 1,
        hint: '"against the rules" = trái nội quy.', why: "Bị cấm → mustn't. (don't have to = không cần, không phải cấm)" },
      { id: 30, q: 'There are many beautiful sand dunes in Mui Ne.', o: ['Mui Ne have many beautiful sand dunes.', 'Mui Ne has many beautiful sand dunes.', 'Mui Ne is having many beautiful sand dunes.', 'Many beautiful sand dunes is in Mui Ne.'], a: 1,
        hint: '"Mui Ne" là một nơi (số ít).', why: 'There are … in Mui Ne = Mui Ne has …' }
    ] },
    { name: 'Đọc hiểu', head: 'Read the passage and answer the questions.',
      passage: 'Last weekend, my family took an exciting trip to Ban Gioc Waterfall in Cao Bang Province. It is one of the largest and most beautiful waterfalls in Viet Nam. The water falls down from high rocks, creating white foam and a cool breeze. Before visiting, our tour guide told us some important rules. First, visitors must wear walking boots because the rocks near the water are very wet and <u>slippery</u>. Second, we mustn\'t climb on dangerous cliffs or swim in deep areas. Finally, everyone must put rubbish in the bins to keep this natural wonder clean and green.', qs: [
      { id: 31, q: 'What is the main idea of the passage?', o: ['A trip to Ban Gioc Waterfall and its safety rules', 'Famous tourist attractions in Cao Bang Province', 'Useful tips for taking photos near high waterfalls', 'Dangerous climbing activities in northern Viet Nam'], a: 0,
        hint: 'Đoạn văn kể chuyến đi nào, và hướng dẫn viên dặn gì?', why: 'Cả bài nói về chuyến đi thác Bản Giốc và các quy định an toàn.' },
      { id: 32, q: 'Where is Ban Gioc Waterfall located?', o: ['In Ha Noi.', 'In Kien Giang Province.', 'In Cao Bang Province.', 'In Da Nang.'], a: 2, hint: 'Xem câu đầu tiên.', why: '"Ban Gioc Waterfall in Cao Bang Province".' },
      { id: 33, q: 'Why must visitors wear walking boots at the waterfall?', o: ['Because the weather is very cold.', 'Because they have to climb high mountains.', 'Because the rocks near the water are wet and slippery.', 'Because the tour guide sells boots there.'], a: 2, hint: 'Tìm câu có "walking boots" và đọc phần sau "because".', why: 'Đá gần nước rất ướt và trơn.' },
      { id: 34, q: "According to the passage, what mustn't visitors do?", o: ['Take pictures of the white foam.', 'Put rubbish in the bins.', 'Climb on the dangerous cliffs.', 'Walk near the waterfall with a tour guide.'], a: 2, hint: 'Tìm câu bắt đầu bằng "Second".', why: '"we mustn\'t climb on dangerous cliffs or swim in deep areas".' },
      { id: 35, q: 'The word "slippery" in the passage is closest in meaning to ______.', o: ['easy to slide or fall on', 'very dry and hot', 'clean and safe', 'large and beautiful'], a: 0, hint: 'Đá ướt thì bước lên dễ bị gì?', why: 'slippery = trơn, dễ trượt ngã.' },
      { id: 36, q: 'Which of the following is NOT true according to the passage?', o: ['Ban Gioc is one of the largest waterfalls in Viet Nam.', 'Visitors must keep the natural wonder clean and green.', 'Visitors can swim in deep areas near the waterfall.', 'The falling water creates a cool breeze.'], a: 2, hint: 'Chú ý chữ NOT: tìm câu SAI so với bài đọc.', why: 'Bài viết cấm bơi ở chỗ nước sâu.' }
    ] },
    { name: 'Điền câu vào đoạn', head: 'Four sentences have been removed. Choose the best one for each blank.', fixed: true,
      passage: 'When you go on a trip to a natural wonder, packing the right travel items is very important. {37}. It helps you find the right direction when you walk in a forest. You should also put a bottle of suncream in your backpack. {38}. In addition, do not forget to bring some plasters and a warm sleeping bag. {39}. Finally, a waterproof coat is always useful for outdoor trips. {40}.',
      shared: ['This cream protects your skin from the hot sun during the day.', 'It keeps you dry if it suddenly rains in the mountains.', 'First, you must take a compass with you.', 'These things are necessary if you get a small cut or sleep in a tent.'], qs: [
      { id: 37, a: 2, hint: 'Câu sau nói "It helps you find the right direction". Vật gì giúp tìm hướng?', why: '"It" là la bàn (compass).' },
      { id: 38, a: 0, hint: 'Câu trước nói về kem chống nắng.', why: '"This cream" = suncream.' },
      { id: 39, a: 3, hint: 'Câu trước nhắc hai món đồ.', why: '"These things" = băng cá nhân và túi ngủ.' },
      { id: 40, a: 1, hint: 'Áo chống nước có ích khi nào?', why: '"It" = áo chống nước, giữ khô khi mưa.' }
    ] },
    { name: 'Viết lại câu', head: 'Complete the second sentence so that it means the same as the first, using the word in brackets.', qs: [
      { id: 41, type: 'write', q: "It's more peaceful to live in the countryside than in the city. (noisier)", show: "It's noisier to live in the city than in the countryside.",
        ok: ['(it is|its) (much )?noisier (to live |living )?in (the )?city than (it is )?(to live |living )?in the countryside', '(living|to live) in (the )?city is (much )?noisier than (living |to live )?in the countryside', '(life in the city|the city) is (much )?noisier than (life in )?the countryside'],
        hint: 'Trái nghĩa với "peaceful" là "noisy", nên phải đổi chỗ city và countryside. Bắt đầu: It\'s noisier to live in…', why: 'Đổi chỗ hai nơi và dùng noisier than.' },
      { id: 42, type: 'write', q: 'She lives far from the city centre. (near)', show: "She doesn't live near the city centre.",
        ok: ['she does not live (very )?near (to )?(the city center|the center of the city)'],
        hint: 'far = xa, near = gần. Muốn giữ nghĩa thì dùng câu phủ định: She doesn\'t…', why: "far from = not near. Sau doesn't dùng live." },
      { id: 43, type: 'write', q: 'Excuse me, where is the nearest bus stop? (show)', show: 'Excuse me, could you show me the way to the nearest bus stop, please?',
        ok: ['(excuse me )?(can|could|would|will) you (please )?show me (the way to |how to get to |where )?the nearest bus stop( is)?( please)?', '(excuse me )?please show me (the way to |how to get to |where )?the nearest bus stop( is)?'],
        hint: 'Hỏi lịch sự: Could you show me the way to…?', why: 'Could you show me the way to + địa điểm, please?' },
      { id: 44, type: 'write', q: 'There are many beautiful parks and ancient museums in Da Lat. (has)', show: 'Da Lat has many beautiful parks and ancient museums.',
        ok: ['da ?lat has (got )?(many|a lot of|lots of) (beautiful parks and (many )?ancient museums|ancient museums and (many )?beautiful parks)'],
        hint: 'Bắt đầu bằng tên thành phố: Da Lat has…', why: 'There are … in Da Lat = Da Lat has …' },
      { id: 45, type: 'write', q: 'Minh is 1.6 m tall. His brother is 1.65 m tall. (than)', show: "Minh's brother is taller than Minh.",
        ok: ['(minhs brother|his brother|the brother of minh) is taller than (minh|him)( is)?', 'minh is shorter than his brother( is)?'],
        hint: 'Ai cao hơn? Dùng "taller than" hoặc "shorter than".', why: '1,65 m > 1,6 m nên anh/em của Minh cao hơn. Cũng đúng: Minh is shorter than his brother.' }
    ] }
  ]
};
