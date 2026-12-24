// Transcript per sentence: [characters, pinyin (syllables separated by one space, no punctuation), meaning]
// For lessons with a youtubeId in lessons.ts: append start and end seconds to each sentence to play the right segment, e.g.
//   ['你好！', 'nǐ hǎo', 'Xin chào!', 3.2, 4.8],
// The number of pinyin syllables must equal the number of Chinese characters in the sentence.
export type Sentence = { hanzi: string; pinyin: string[]; vi: string; start?: number; end?: number }

const RAW: Record<string, [hanzi: string, pinyin: string, vi: string, start?: number, end?: number][]> = {
  'animation-1': [
    ['森林里有一只小狮子，他很喜欢唱歌。', 'sēn lín lǐ yǒu yì zhī xiǎo shī zi tā hěn xǐ huan chàng gē', 'Trong rừng có một chú sư tử nhỏ, chú rất thích hát.'],
    ['可是他一开口，大家就都跑了。', 'kě shì tā yì kāi kǒu dà jiā jiù dōu pǎo le', 'Nhưng hễ chú cất tiếng là mọi người chạy hết.'],
    ['小狮子很难过，坐在树下不说话。', 'xiǎo shī zi hěn nán guò zuò zài shù xià bù shuō huà', 'Sư tử nhỏ rất buồn, ngồi dưới gốc cây không nói gì.'],
    ['一只小鸟飞过来，愿意当他的老师。', 'yì zhī xiǎo niǎo fēi guò lái yuàn yì dāng tā de lǎo shī', 'Một chú chim nhỏ bay tới, sẵn lòng làm thầy của chú.'],
    ['他们每天早上一起练习。', 'tā men měi tiān zǎo shang yì qǐ liàn xí', 'Mỗi sáng họ cùng nhau luyện tập.'],
    ['最后，整个森林都为他鼓掌。', 'zuì hòu zhěng gè sēn lín dōu wèi tā gǔ zhǎng', 'Cuối cùng, cả khu rừng vỗ tay cho chú.'],
  ],
  'listening-1': [
    ['我家有一只小狗，叫豆豆。', 'wǒ jiā yǒu yì zhī xiǎo gǒu jiào dòu dou', 'Nhà tôi có một chú chó nhỏ tên là Đậu Đậu.'],
    ['今天早上，豆豆不见了。', 'jīn tiān zǎo shang dòu dou bú jiàn le', 'Sáng nay, Đậu Đậu biến mất rồi.'],
    ['我去公园找它，没找到。', 'wǒ qù gōng yuán zhǎo tā méi zhǎo dào', 'Tôi ra công viên tìm nó nhưng không thấy.'],
    ['妈妈说，别着急，慢慢找。', 'mā ma shuō bié zháo jí màn màn zhǎo', 'Mẹ nói đừng sốt ruột, cứ từ từ tìm.'],
    ['回家以后，我听到了它的声音。', 'huí jiā yǐ hòu wǒ tīng dào le tā de shēng yīn', 'Về đến nhà, tôi nghe thấy tiếng của nó.'],
    ['原来，它在我的床下睡觉！', 'yuán lái tā zài wǒ de chuáng xià shuì jiào', 'Hóa ra nó đang ngủ dưới gầm giường tôi!'],
  ],
  'technology-1': [
    ['很多人觉得人工智能的回答不够准确。', 'hěn duō rén jué de rén gōng zhì néng de huí dá bú gòu zhǔn què', 'Nhiều người thấy câu trả lời của AI chưa đủ chính xác.'],
    ['其实，问题往往出在提问的方式上。', 'qí shí wèn tí wǎng wǎng chū zài tí wèn de fāng shì shàng', 'Thật ra, vấn đề thường nằm ở cách đặt câu hỏi.'],
    ['首先，你要说清楚自己的目的。', 'shǒu xiān nǐ yào shuō qīng chu zì jǐ de mù dì', 'Trước hết, bạn phải nói rõ mục đích của mình.'],
    ['其次，最好提供一些背景信息。', 'qí cì zuì hǎo tí gōng yì xiē bèi jǐng xìn xī', 'Thứ hai, tốt nhất nên cung cấp một ít thông tin nền.'],
    ['如果结果不理想，可以换个角度再问。', 'rú guǒ jié guǒ bù lǐ xiǎng kě yǐ huàn gè jiǎo dù zài wèn', 'Nếu kết quả chưa như ý, có thể đổi góc độ rồi hỏi lại.'],
    ['最后，别忘了自己核实答案。', 'zuì hòu bié wàng le zì jǐ hé shí dá àn', 'Cuối cùng, đừng quên tự kiểm chứng câu trả lời.'],
  ],
  'education-1': [
    ['小明给奶奶写了一封信。', 'xiǎo míng gěi nǎi nai xiě le yì fēng xìn', 'Tiểu Minh viết cho bà một lá thư.'],
    ['他在信封上贴了一张邮票。', 'tā zài xìn fēng shàng tiē le yì zhāng yóu piào', 'Cậu dán một con tem lên phong bì.'],
    ['信先坐汽车，然后坐火车。', 'xìn xiān zuò qì chē rán hòu zuò huǒ chē', 'Lá thư đi ô tô trước, sau đó đi tàu hỏa.'],
    ['三天以后，信到了奶奶住的城市。', 'sān tiān yǐ hòu xìn dào le nǎi nai zhù de chéng shì', 'Ba ngày sau, thư đến thành phố nơi bà sống.'],
    ['邮递员把信送到了奶奶手里。', 'yóu dì yuán bǎ xìn sòng dào le nǎi nai shǒu lǐ', 'Người đưa thư trao thư tận tay bà.'],
    ['奶奶一边看信，一边笑。', 'nǎi nai yì biān kàn xìn yì biān xiào', 'Bà vừa đọc thư vừa cười.'],
  ],
  'idioms-1': [
    ['从前，几个人一起喝酒，可是酒不够。', 'cóng qián jǐ gè rén yì qǐ hē jiǔ kě shì jiǔ bú gòu', 'Ngày xưa, mấy người cùng uống rượu nhưng rượu không đủ.'],
    ['他们说，谁先画好蛇，谁就喝酒。', 'tā men shuō shéi xiān huà hǎo shé shéi jiù hē jiǔ', 'Họ bảo nhau: ai vẽ xong rắn trước thì người đó uống.'],
    ['有一个人画得最快。', 'yǒu yí gè rén huà de zuì kuài', 'Có một người vẽ nhanh nhất.'],
    ['他觉得还有时间，就给蛇画了脚。', 'tā jué de hái yǒu shí jiān jiù gěi shé huà le jiǎo', 'Anh ta thấy còn thời gian nên vẽ thêm chân cho rắn.'],
    ['别人说，蛇没有脚，你画的不是蛇。', 'bié rén shuō shé méi yǒu jiǎo nǐ huà de bú shì shé', 'Người khác nói: rắn không có chân, anh vẽ không phải rắn.'],
    ['最后，他没有喝到酒。', 'zuì hòu tā méi yǒu hē dào jiǔ', 'Cuối cùng, anh ta không được uống rượu.'],
  ],
  'family-1': [
    ['今天是星期天，我们一起做饭吧。', 'jīn tiān shì xīng qī tiān wǒ men yì qǐ zuò fàn ba', 'Hôm nay là chủ nhật, chúng ta cùng nấu ăn nhé.'],
    ['爸爸洗菜，妈妈切肉。', 'bà ba xǐ cài mā ma qiē ròu', 'Bố rửa rau, mẹ thái thịt.'],
    ['我想学做西红柿炒鸡蛋。', 'wǒ xiǎng xué zuò xī hóng shì chǎo jī dàn', 'Con muốn học làm món trứng xào cà chua.'],
    ['先放鸡蛋，再放西红柿。', 'xiān fàng jī dàn zài fàng xī hóng shì', 'Cho trứng trước, rồi mới cho cà chua.'],
    ['小心一点，锅很热。', 'xiǎo xīn yì diǎn guō hěn rè', 'Cẩn thận một chút, chảo nóng lắm.'],
    ['饭做好了，大家快来吃吧！', 'fàn zuò hǎo le dà jiā kuài lái chī ba', 'Cơm xong rồi, mọi người mau lại ăn nào!'],
  ],
  'daily-life-1': [
    ['你好，请问你叫什么名字？', 'nǐ hǎo qǐng wèn nǐ jiào shén me míng zi', 'Xin chào, cho hỏi bạn tên là gì?'],
    ['我叫小林，是新来的学生。', 'wǒ jiào xiǎo lín shì xīn lái de xué sheng', 'Mình là Tiểu Lâm, học sinh mới đến.'],
    ['认识你很高兴。', 'rèn shi nǐ hěn gāo xìng', 'Rất vui được làm quen với bạn.'],
    ['你是哪国人？', 'nǐ shì nǎ guó rén', 'Bạn là người nước nào?'],
    ['我是越南人，来中国学汉语。', 'wǒ shì yuè nán rén lái zhōng guó xué hàn yǔ', 'Mình là người Việt Nam, đến Trung Quốc học tiếng Hán.'],
    ['下课以后，我们一起去喝茶吧。', 'xià kè yǐ hòu wǒ men yì qǐ qù hē chá ba', 'Tan học mình cùng đi uống trà nhé.'],
  ],
  'daily-life-5': [
    ['你明天有时间吗？', 'nǐ míng tiān yǒu shí jiān ma', 'Ngày mai bạn có thời gian không?'],
    ['我们去看电影，好吗？', 'wǒ men qù kàn diàn yǐng hǎo ma', 'Chúng ta đi xem phim, được không?'],
    ['好啊，几点见？', 'hǎo a jǐ diǎn jiàn', 'Được chứ, mấy giờ gặp?'],
    ['下午三点，在学校见。', 'xià wǔ sān diǎn zài xué xiào jiàn', 'Ba giờ chiều, gặp ở trường.'],
    ['太好了，明天见！', 'tài hǎo le míng tiān jiàn', 'Tuyệt quá, mai gặp nhé!'],
  ],
  'interviews-1': [
    ['您好，很高兴有机会参加面试。', 'nín hǎo hěn gāo xìng yǒu jī huì cān jiā miàn shì', 'Xin chào, tôi rất vui có cơ hội tham gia phỏng vấn.'],
    ['我姓阮，今年二十五岁。', 'wǒ xìng ruǎn jīn nián èr shí wǔ suì', 'Tôi họ Nguyễn, năm nay 25 tuổi.'],
    ['我在大学学的是经济。', 'wǒ zài dà xué xué de shì jīng jì', 'Ở đại học tôi học ngành kinh tế.'],
    ['我在一家公司工作了两年。', 'wǒ zài yì jiā gōng sī gōng zuò le liǎng nián', 'Tôi đã làm việc ở một công ty được hai năm.'],
    ['我工作很认真，也喜欢学习新东西。', 'wǒ gōng zuò hěn rèn zhēn yě xǐ huan xué xí xīn dōng xi', 'Tôi làm việc nghiêm túc và thích học điều mới.'],
    ['希望能和大家一起工作。', 'xī wàng néng hé dà jiā yì qǐ gōng zuò', 'Hy vọng được làm việc cùng mọi người.'],
  ],
  'little-monk-1': [
    ['小和尚问师父，什么是珍惜？', 'xiǎo hé shang wèn shī fu shén me shì zhēn xī', 'Tiểu hòa thượng hỏi sư phụ: trân trọng là gì?'],
    ['师父没有回答，只递给他一杯茶。', 'shī fu méi yǒu huí dá zhǐ dì gěi tā yì bēi chá', 'Sư phụ không đáp, chỉ đưa cho chú một chén trà.'],
    ['小和尚光顾着说话，茶慢慢凉了。', 'xiǎo hé shang guāng gù zhe shuō huà chá màn màn liáng le', 'Tiểu hòa thượng mải nói chuyện, trà nguội dần.'],
    ['师父说，热茶不会一直等你。', 'shī fu shuō rè chá bú huì yì zhí děng nǐ', 'Sư phụ nói: trà nóng sẽ không đợi con mãi.'],
    ['身边的人和事，也是这样。', 'shēn biān de rén hé shì yě shì zhè yàng', 'Người và việc bên cạnh ta cũng như vậy.'],
    ['趁还来得及，好好对待他们吧。', 'chèn hái lái de jí hǎo hǎo duì dài tā men ba', 'Nhân lúc còn kịp, hãy đối xử tốt với họ.'],
  ],
  'podcast-1': [
    ['大家好，欢迎收听今天的节目。', 'dà jiā hǎo huān yíng shōu tīng jīn tiān de jié mù', 'Chào mọi người, mời các bạn nghe chương trình hôm nay.'],
    ['那一年，我们刚刚毕业。', 'nà yì nián wǒ men gāng gāng bì yè', 'Năm ấy, chúng tôi vừa mới tốt nghiệp.'],
    ['大家都以为，以后还会经常见面。', 'dà jiā dōu yǐ wéi yǐ hòu hái huì jīng cháng jiàn miàn', 'Ai cũng tưởng sau này vẫn sẽ gặp nhau thường xuyên.'],
    ['没想到，有些再见就是很久不见。', 'méi xiǎng dào yǒu xiē zài jiàn jiù shì hěn jiǔ bú jiàn', 'Không ngờ có những lời tạm biệt là rất lâu chẳng gặp.'],
    ['如果你也想起了一位老朋友，', 'rú guǒ nǐ yě xiǎng qǐ le yí wèi lǎo péng you', 'Nếu bạn cũng nhớ đến một người bạn cũ,'],
    ['不如现在就给他打个电话。', 'bù rú xiàn zài jiù gěi tā dǎ gè diàn huà', 'chi bằng gọi cho người ấy ngay bây giờ.'],
  ],
  'shopping-1': [
    ['周末我和朋友去逛商场。', 'zhōu mò wǒ hé péng you qù guàng shāng chǎng', 'Cuối tuần tôi và bạn đi dạo trung tâm thương mại.'],
    ['这条裙子真漂亮，可以试试吗？', 'zhè tiáo qún zi zhēn piào liang kě yǐ shì shi ma', 'Chiếc váy này đẹp thật, tôi thử được không?'],
    ['当然可以，您穿多大号的？', 'dāng rán kě yǐ nín chuān duō dà hào de', 'Tất nhiên rồi, chị mặc cỡ bao nhiêu?'],
    ['这件有点大，有小一点的吗？', 'zhè jiàn yǒu diǎn dà yǒu xiǎo yì diǎn de ma', 'Cái này hơi rộng, có cỡ nhỏ hơn không?'],
    ['一共多少钱？可以刷卡吗？', 'yí gòng duō shao qián kě yǐ shuā kǎ ma', 'Tổng cộng bao nhiêu tiền? Quẹt thẻ được không?'],
    ['今天打八折，非常便宜。', 'jīn tiān dǎ bā zhé fēi cháng pián yi', 'Hôm nay giảm 20%, rẻ lắm.'],
  ],
  'journey-to-the-west-1': [
    ['很久以前，海边有一座花果山。', 'hěn jiǔ yǐ qián hǎi biān yǒu yí zuò huā guǒ shān', 'Rất lâu về trước, bên bờ biển có một ngọn Hoa Quả Sơn.'],
    ['山上有一块神奇的大石头。', 'shān shàng yǒu yí kuài shén qí de dà shí tou', 'Trên núi có một tảng đá lớn thần kỳ.'],
    ['有一天，石头突然裂开了。', 'yǒu yì tiān shí tou tū rán liè kāi le', 'Một hôm, tảng đá bỗng nứt ra.'],
    ['从里面跳出来一只石猴。', 'cóng lǐ miàn tiào chū lái yì zhī shí hóu', 'Từ bên trong nhảy ra một con khỉ đá.'],
    ['他又聪明又勇敢，什么都不怕。', 'tā yòu cōng ming yòu yǒng gǎn shén me dōu bú pà', 'Nó vừa thông minh vừa dũng cảm, chẳng sợ gì cả.'],
    ['猴子们都叫他美猴王。', 'hóu zi men dōu jiào tā měi hóu wáng', 'Bầy khỉ đều gọi nó là Mỹ Hầu Vương.'],
  ],
  'science-1': [
    ['古罗马人通常天一亮就起床。', 'gǔ luó mǎ rén tōng cháng tiān yí liàng jiù qǐ chuáng', 'Người La Mã cổ thường dậy ngay khi trời sáng.'],
    ['他们的早餐很简单，主要是面包。', 'tā men de zǎo cān hěn jiǎn dān zhǔ yào shì miàn bāo', 'Bữa sáng của họ rất đơn giản, chủ yếu là bánh mì.'],
    ['上午，人们去广场做生意、聊新闻。', 'shàng wǔ rén men qù guǎng chǎng zuò shēng yi liáo xīn wén', 'Buổi sáng, mọi người ra quảng trường buôn bán, bàn chuyện thời sự.'],
    ['下午，很多人喜欢去公共浴场。', 'xià wǔ hěn duō rén xǐ huan qù gōng gòng yù chǎng', 'Buổi chiều, nhiều người thích đến nhà tắm công cộng.'],
    ['那里不仅能洗澡，还能运动和社交。', 'nà lǐ bù jǐn néng xǐ zǎo hái néng yùn dòng hé shè jiāo', 'Ở đó không chỉ tắm mà còn vận động và giao lưu.'],
    ['晚餐是一天中最重要的一顿饭。', 'wǎn cān shì yì tiān zhōng zuì zhòng yào de yí dùn fàn', 'Bữa tối là bữa quan trọng nhất trong ngày.'],
  ],
}

export const TRANSCRIPTS: Record<string, Sentence[]> = Object.fromEntries(
  Object.entries(RAW).map(([id, rows]) => [
    id,
    rows.map(([hanzi, pinyin, vi, start, end]) => ({ hanzi, pinyin: pinyin.split(' '), vi, start, end })),
  ]),
)
