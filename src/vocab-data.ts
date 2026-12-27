// HSK 3.0, syllabus of November 2025. Which words belong to a level, their pinyin and part of speech follow
// https://github.com/aixwork/hsk-3.0-word-list (CC BY 4.0); meanings and examples were written for this app.
// Each line: word | pinyin | part of speech | meaning | emoji (may be empty) | example sentence | example translation
// "# …" starts a topic; its name is interface text and needs a line in src/i18n/zh.ts.
// A word stands only in the lowest level that has it; the meaning names its other uses and readings.
// The example must contain the exact word (used by the Fill in the blank mode).
// Parts of speech: d noun, v verb, a adjective, r pronoun, m numeral, q measure word, p preposition, c conjunction, u particle, f adverb, e phrase/interjection, x affix

export const HSK1 = `
# Chào hỏi
你好|nǐ hǎo|e|xin chào|👋|你好，我叫小明。|Xin chào, tôi tên là Tiểu Minh.
您|nín|r|ngài, ông, bà (kính trọng)|🙇‍♂️|您是王老师吗？|Thầy có phải là thầy Vương không ạ?
请|qǐng|v|mời, xin hãy|🤲|请坐。|Mời ngồi.
请问|qǐngwèn|v|xin hỏi, cho hỏi||请问，医院在哪儿？|Xin hỏi, bệnh viện ở đâu?
谢谢|xièxie|e|cảm ơn|🙏|谢谢你！|Cảm ơn bạn!
不客气|bú kèqi|e|không có gì, đừng khách sáo||不客气，再见！|Không có gì, tạm biệt!
对不起|duìbuqǐ|e|xin lỗi|🙇|对不起，我来晚了。|Xin lỗi, tôi đến muộn.
没关系|méi guānxi|e|không sao|👌|没关系，我们不忙。|Không sao, chúng tôi không bận.
没事|méishì|v|không sao; không có việc gì||我没事，谢谢你。|Tôi không sao, cảm ơn bạn.
再见|zàijiàn|e|tạm biệt|👋|老师，再见！|Tạm biệt thầy ạ!
喂|wèi|e|a lô|☎️|喂，你好！|A lô, xin chào!
叫|jiào|v|tên là, gọi||你叫什么名字？|Bạn tên là gì?
名字|míngzi|d|tên|📛|我不认识这个名字。|Tôi không biết cái tên này.
认识|rènshi|v|quen biết|🤝|我不认识他。|Tôi không quen anh ấy.
是|shì|v|là||我是越南人。|Tôi là người Việt Nam.
吗|ma|u|không? (trợ từ nghi vấn)|❓|你好吗？|Bạn khỏe không?
呢|ne|u|còn… thì sao? (trợ từ)||我很好，你呢？|Tôi khỏe, còn bạn?
先生|xiānsheng|d|ông, ngài (quý ông)|🤵|王先生不在家。|Ông Vương không có ở nhà.
女士|nǚshì|d|bà, cô, quý bà|👩‍💼|王女士是我的老师。|Cô Vương là giáo viên của tôi.
朋友|péngyou|d|bạn bè|🧑‍🤝‍🧑|他是我的好朋友。|Anh ấy là bạn tốt của tôi.
大家|dàjiā|r|mọi người|👨‍👩‍👧‍👦|大家好！|Chào mọi người!
高兴|gāoxìng|a|vui mừng|😄|认识你很高兴。|Rất vui được quen bạn.
# Đại từ
我|wǒ|r|tôi|🙋|我是学生。|Tôi là học sinh.
你|nǐ|r|bạn, anh, chị||你是学生吗？|Bạn là học sinh à?
他|tā|r|anh ấy, ông ấy|🙋‍♂️|他不在家。|Anh ấy không có ở nhà.
她|tā|r|cô ấy, chị ấy|🙋‍♀️|她是我妹妹。|Cô ấy là em gái tôi.
它|tā|r|nó (đồ vật, con vật)||这只狗很小，它叫小白。|Con chó này rất nhỏ, nó tên là Tiểu Bạch.
我们|wǒmen|r|chúng tôi, chúng ta|👥|我们去吃饭吧。|Chúng ta đi ăn cơm đi.
你们|nǐmen|r|các bạn||你们都来了吗？|Các bạn đến đủ cả chưa?
他们|tāmen|r|họ, bọn họ||他们是我的同学。|Họ là bạn học của tôi.
她们|tāmen|r|họ, các cô ấy (toàn nữ)||她们都很漂亮。|Các cô ấy đều rất xinh.
它们|tāmen|r|chúng (đồ vật, con vật)||我家有两只猫，它们都很小。|Nhà tôi có hai con mèo, chúng đều rất nhỏ.
们|men|x|(hậu tố chỉ số nhiều cho người)||同学们，上课了！|Các em ơi, vào học rồi!
这|zhè|r|này, đây||这是我的朋友。|Đây là bạn của tôi.
那|nà|r|kia, đó|👉|那是谁的书？|Kia là sách của ai?
这个|zhège|r|cái này, này||我要这个。|Tôi muốn cái này.
那个|nàge|r|cái kia, kia||那个人是谁？|Người kia là ai?
这些|zhèxiē|r|những cái này||这些都是我的。|Những cái này đều là của tôi.
那些|nàxiē|r|những cái kia||那些书很贵。|Những quyển sách kia rất đắt.
些|xiē|q|một vài, những||这些书是谁的？|Những quyển sách này là của ai?
有的|yǒude|r|có (người, cái), một số||有的人喜欢喝茶，有的人不喜欢。|Có người thích uống trà, có người không thích.
有些|yǒuxiē|r|một số, một vài||有些字我不认识。|Có một số chữ tôi không biết.
的|de|u|của (trợ từ sở hữu)||这是我的书。|Đây là sách của tôi.
也|yě|f|cũng||我也是学生。|Tôi cũng là học sinh.
都|dōu|f|đều||我们都是学生。|Chúng tôi đều là học sinh.
# Hỏi và chỉ chỗ
谁|shéi|r|ai||他是谁？|Anh ấy là ai?
什么|shénme|r|cái gì||这是什么？|Đây là cái gì?
哪|nǎ|r|nào||你是哪国人？|Bạn là người nước nào?
哪个|nǎge|r|cái nào||你喜欢哪个？|Bạn thích cái nào?
哪些|nǎxiē|r|những cái nào||你去了哪些商店？|Bạn đã đi những cửa hàng nào?
哪里|nǎlǐ|r|ở đâu, chỗ nào||你在哪里学习？|Bạn học ở đâu?
哪儿|nǎr|r|ở đâu|📍|你在哪儿工作？|Bạn làm việc ở đâu?
怎么|zěnme|r|làm thế nào||这个字怎么读？|Chữ này đọc thế nào?
怎么样|zěnmeyàng|r|như thế nào (hỏi ý kiến)||这个电影怎么样？|Bộ phim này thế nào?
在|zài|v|ở, đang||我在家。|Tôi ở nhà.
这里|zhèlǐ|r|ở đây, chỗ này||这里没有水。|Ở đây không có nước.
这儿|zhèr|r|ở đây (khẩu ngữ)||我在这儿工作。|Tôi làm việc ở đây.
这边|zhèbiān|r|bên này||请坐这边。|Mời ngồi bên này.
那里|nàlǐ|r|ở đó, chỗ kia||那里有很多人。|Ở đó có rất nhiều người.
那儿|nàr|r|ở đó (khẩu ngữ)||你的手机在那儿。|Điện thoại của bạn ở đằng kia.
那边|nàbiān|r|bên kia||书店在那边。|Hiệu sách ở bên kia.
边|biān|d|bên, cạnh, phía||猫在桌子边睡觉。|Con mèo ngủ bên cạnh bàn.
里|lǐ|d|bên trong||杯子里有水。|Trong cốc có nước.
上|shàng|d|trên|⬆️|书在桌子上。|Sách ở trên bàn.
下|xià|d|dưới|⬇️|猫在桌子下。|Con mèo ở dưới bàn.
前|qián|d|trước, phía trước||三天前我去了书店。|Ba ngày trước tôi đã đến hiệu sách.
后|hòu|d|sau, phía sau||下课后我去找你。|Tan học tôi đến tìm bạn.
外|wài|d|bên ngoài||学校外有很多商店。|Ngoài trường có rất nhiều cửa hàng.
外边|wàibian|d|bên ngoài||外边很冷。|Bên ngoài rất lạnh.
# Số đếm
零|líng|m|số không|0️⃣|现在八点零五分。|Bây giờ là tám giờ năm phút.
一|yī|m|một|1️⃣|我有一个女儿。|Tôi có một con gái.
二|èr|m|hai (số đếm)|2️⃣|今天是二月九号。|Hôm nay là ngày mùng 9 tháng 2.
三|sān|m|ba (số 3)|3️⃣|我有三本书。|Tôi có ba quyển sách.
四|sì|m|bốn|4️⃣|我家有四个人。|Nhà tôi có bốn người.
五|wǔ|m|năm (số 5)|5️⃣|我买了五个杯子。|Tôi đã mua năm cái cốc.
六|liù|m|sáu|6️⃣|我六点吃饭。|Sáu giờ tôi ăn cơm.
七|qī|m|bảy|7️⃣|一个星期有七天。|Một tuần có bảy ngày.
八|bā|m|tám|8️⃣|现在八点。|Bây giờ là tám giờ.
九|jiǔ|m|chín|9️⃣|他女儿九岁。|Con gái anh ấy chín tuổi.
十|shí|m|mười|🔟|他十岁了。|Em ấy mười tuổi rồi.
百|bǎi|m|trăm|💯|这件衣服三百块。|Bộ quần áo này ba trăm tệ.
千|qiān|m|nghìn||这个电脑五千块。|Cái máy tính này năm nghìn tệ.
两|liǎng|m|hai (dùng trước lượng từ)|✌️|我有两个姐姐。|Tôi có hai chị gái.
半|bàn|m|một nửa, rưỡi|🕡|现在六点半。|Bây giờ là sáu giờ rưỡi.
一半|yíbàn|m|một nửa||这个苹果，你吃一半，我吃一半。|Quả táo này bạn ăn một nửa, tôi ăn một nửa.
几|jǐ|r|mấy||你家有几个人？|Nhà bạn có mấy người?
多少|duōshao|r|bao nhiêu||这个多少钱？|Cái này bao nhiêu tiền?
第|dì|x|thứ (chỉ thứ tự)|🥇|今天我们学第八课。|Hôm nay chúng ta học bài 8.
岁|suì|q|tuổi|🎂|你今年多少岁？|Năm nay bạn bao nhiêu tuổi?
多|duō|a|nhiều||今天人很多。|Hôm nay rất đông người.
少|shǎo|a|ít||这里人很少。|Ở đây ít người.
# Mua sắm
买|mǎi|v|mua|🛒|我去商店买水果。|Tôi đến cửa hàng mua hoa quả.
卖|mài|v|bán|🏷️|这里卖水果吗？|Ở đây có bán hoa quả không?
钱|qián|d|tiền|💵|我的钱很少。|Tiền của tôi rất ít.
块|kuài|q|đồng, tệ (tiền)|💰|苹果五块钱。|Táo năm tệ.
元|yuán|q|đồng, nhân dân tệ (văn viết)|💴|这本书二十元。|Quyển sách này hai mươi tệ.
贵|guì|a|đắt|💎|这个手机太贵了。|Cái điện thoại này đắt quá.
便宜|piányi|a|rẻ||这家店的东西很便宜。|Đồ ở cửa hàng này rất rẻ.
店|diàn|d|cửa hàng, tiệm|🏬|这家店的衣服很便宜。|Quần áo ở tiệm này rất rẻ.
商店|shāngdiàn|d|cửa hàng|🏪|那个商店很大。|Cửa hàng kia rất lớn.
超市|chāoshì|d|siêu thị|🛒|妈妈去超市买菜了。|Mẹ đi siêu thị mua thức ăn rồi.
东西|dōngxi|d|đồ, đồ vật|🛍️|妈妈去买东西了。|Mẹ đi mua đồ rồi.
衣服|yīfu|d|quần áo|👕|我想买衣服。|Tôi muốn mua quần áo.
穿|chuān|v|mặc, đi (giày)|🧥|今天冷，你多穿一点儿。|Hôm nay lạnh, bạn mặc thêm một chút.
个|gè|q|cái, người (lượng từ chung)||我有三个朋友。|Tôi có ba người bạn.
件|jiàn|q|chiếc, bộ (quần áo), sự việc||我买了一件衣服。|Tôi đã mua một bộ quần áo.
本|běn|q|quyển, cuốn|📚|我买了一本书。|Tôi đã mua một quyển sách.
只|zhī|q|con (lượng từ cho con vật); đọc zhǐ: chỉ|🐾|那只猫是谁的？|Con mèo kia là của ai?
口|kǒu|q|(lượng từ cho người trong nhà); miệng|👄|我家有五口人。|Nhà tôi có năm người.
一些|yìxiē|m|một ít, một vài||我买了一些水果。|Tôi đã mua một ít hoa quả.
一点儿|yìdiǎnr|m|một chút|🤏|我会说一点儿汉语。|Tôi biết nói một chút tiếng Trung.
有点儿|yǒudiǎnr|f|hơi, có chút (ý không hài lòng)||今天有点儿冷。|Hôm nay hơi lạnh.
新|xīn|a|mới|✨|这是我的新手机。|Đây là điện thoại mới của tôi.
大|dà|a|to, lớn|🐘|这个苹果很大。|Quả táo này rất to.
小|xiǎo|a|nhỏ, bé|🐜|这件衣服太小了。|Bộ quần áo này nhỏ quá.
# Gia đình và con người
家|jiā|d|nhà, gia đình|🏠|我家在那边。|Nhà tôi ở đằng kia.
家人|jiārén|d|người nhà, gia đình|👪|我和家人住在越南。|Tôi sống cùng gia đình ở Việt Nam.
爸爸|bàba|d|bố|👨|我爸爸是医生。|Bố tôi là bác sĩ.
妈妈|māma|d|mẹ|👩|妈妈在做饭。|Mẹ đang nấu cơm.
哥哥|gēge|d|anh trai|👱‍♂️|我哥哥在公司上班。|Anh trai tôi làm ở công ty.
姐姐|jiějie|d|chị gái|👱‍♀️|我姐姐是老师。|Chị gái tôi là giáo viên.
弟弟|dìdi|d|em trai|👦|我弟弟八岁。|Em trai tôi tám tuổi.
妹妹|mèimei|d|em gái|👧|我妹妹喜欢唱歌。|Em gái tôi thích hát.
儿子|érzi|d|con trai|👦|他儿子五岁了。|Con trai anh ấy năm tuổi rồi.
女儿|nǚ'ér|d|con gái|👧|我女儿很漂亮。|Con gái tôi rất xinh.
孩子|háizi|d|trẻ con, con cái|🧒|他们有两个孩子。|Họ có hai đứa con.
小朋友|xiǎopéngyǒu|d|bạn nhỏ, trẻ em|🧒|小朋友，你叫什么？|Cháu ơi, cháu tên là gì?
人|rén|d|người|🧍|他是中国人。|Anh ấy là người Trung Quốc.
男|nán|a|nam, con trai|♂️|那个男老师是谁？|Thầy giáo kia là ai?
女|nǚ|a|nữ|♀️|那个女医生很漂亮。|Nữ bác sĩ kia rất xinh.
男朋友|nánpéngyou|d|bạn trai|👦|她男朋友是医生。|Bạn trai cô ấy là bác sĩ.
女朋友|nǚpéngyou|d|bạn gái|👧|他想给女朋友买衣服。|Anh ấy muốn mua quần áo cho bạn gái.
爱|ài|v|yêu|❤️|我爱你。|Tôi yêu bạn.
漂亮|piàoliang|a|đẹp, xinh|🌸|这件衣服真漂亮。|Bộ quần áo này đẹp thật.
好看|hǎokàn|a|đẹp; hay (phim, sách)|🤩|你的衣服很好看。|Quần áo của bạn rất đẹp.
猫|māo|d|con mèo|🐱|我的猫在睡觉。|Con mèo của tôi đang ngủ.
狗|gǒu|d|con chó|🐶|他家有一只狗。|Nhà anh ấy có một con chó.
# Ngày tháng và thời tiết
年|nián|q|năm (thời gian)|🗓️|我在中国住了一年。|Tôi đã sống ở Trung Quốc một năm.
月|yuè|d|tháng|🌙|我八月去中国。|Tháng tám tôi đi Trung Quốc.
日|rì|d|ngày (văn viết)||今天是八月一日。|Hôm nay là ngày 1 tháng 8.
号|hào|q|ngày (trong tháng), số||明天是几号？|Ngày mai là mùng mấy?
天|tiān|q|ngày; trời||我在家休息了三天。|Tôi đã nghỉ ở nhà ba ngày.
今天|jīntiān|d|hôm nay|📅|今天是星期一。|Hôm nay là thứ Hai.
明天|míngtiān|d|ngày mai||我们明天见。|Ngày mai chúng ta gặp nhau.
昨天|zuótiān|d|hôm qua||昨天是星期天。|Hôm qua là Chủ nhật.
今年|jīnnián|d|năm nay||我今年二十岁。|Năm nay tôi hai mươi tuổi.
明年|míngnián|d|sang năm||我明年去中国学习。|Sang năm tôi đi Trung Quốc học.
去年|qùnián|d|năm ngoái||我去年去了中国。|Năm ngoái tôi đã đi Trung Quốc.
星期|xīngqī|d|tuần, thứ (trong tuần)||今天星期几？|Hôm nay thứ mấy?
星期日|xīngqīrì|d|Chủ nhật (văn viết)|📅|星期日我不上班。|Chủ nhật tôi không đi làm.
星期天|xīngqītiān|d|Chủ nhật||星期天我们去看电影吧。|Chủ nhật chúng ta đi xem phim nhé.
天气|tiānqì|d|thời tiết|⛅|明天天气怎么样？|Ngày mai thời tiết thế nào?
冷|lěng|a|lạnh|🥶|今天很冷。|Hôm nay rất lạnh.
热|rè|a|nóng|🥵|今天太热了。|Hôm nay nóng quá.
雨|yǔ|d|mưa|🌧️|昨天的雨很大。|Mưa hôm qua rất to.
下雨|xià yǔ|v|mưa, đổ mưa|🌧️|今天会下雨吗？|Hôm nay có mưa không?
雪|xuě|d|tuyết|❄️|北京今天有雪。|Hôm nay Bắc Kinh có tuyết.
# Một ngày
早上|zǎoshang|d|sáng sớm|🌅|早上好！|Chào buổi sáng!
上午|shàngwǔ|d|buổi sáng|🌤️|我上午有汉语课。|Buổi sáng tôi có tiết tiếng Trung.
中午|zhōngwǔ|d|buổi trưa|☀️|我们中午吃米饭。|Buổi trưa chúng tôi ăn cơm.
下午|xiàwǔ|d|buổi chiều|🌇|我下午去看电影。|Buổi chiều tôi đi xem phim.
晚上|wǎnshang|d|buổi tối|🌃|晚上我在家看书。|Buổi tối tôi ở nhà đọc sách.
白天|báitiān|d|ban ngày|🌞|他白天睡觉，晚上工作。|Anh ấy ngủ ban ngày, làm việc ban đêm.
早|zǎo|a|sớm|🌄|现在太早了，我还想睡。|Bây giờ còn sớm quá, tôi vẫn muốn ngủ.
晚|wǎn|a|muộn|🌙|太晚了，我们回家吧。|Muộn quá rồi, chúng ta về nhà thôi.
点|diǎn|q|giờ (trên đồng hồ); gọi (món)|🕒|现在三点。|Bây giờ là ba giờ.
分|fēn|q|phút; xu; điểm||现在九点二十分。|Bây giờ là chín giờ hai mươi phút.
分钟|fēnzhōng|q|phút|⏱️|我看了十分钟书。|Tôi đã đọc sách mười phút.
小时|xiǎoshí|d|tiếng đồng hồ||我昨天学习了两个小时。|Hôm qua tôi học hai tiếng.
现在|xiànzài|d|bây giờ|⌚|你现在在哪儿？|Bây giờ bạn ở đâu?
时候|shíhou|d|lúc, khi||你什么时候回家？|Khi nào bạn về nhà?
时间|shíjiān|d|thời gian|🕰️|我没有时间看电视。|Tôi không có thời gian xem tivi.
起床|qǐchuáng|v|thức dậy|⏰|你几点起床？|Mấy giờ bạn dậy?
睡|shuì|v|ngủ|💤|孩子睡了吗？|Con ngủ chưa?
睡觉|shuìjiào|v|ngủ|😴|我十点睡觉。|Mười giờ tôi đi ngủ.
休息|xiūxi|v|nghỉ ngơi|🛋️|我们休息一下吧。|Chúng ta nghỉ một chút đi.
正在|zhèngzài|f|đang (làm gì)||我正在吃饭。|Tôi đang ăn cơm.
再|zài|f|lại, thêm lần nữa|🔁|你再吃一点儿吧。|Bạn ăn thêm một chút nữa đi.
还|hái|f|còn, vẫn còn; đọc huán: trả lại||他还在睡觉。|Anh ấy vẫn còn đang ngủ.
# Ăn uống
吃|chī|v|ăn|🍽️|你想吃什么？|Bạn muốn ăn gì?
喝|hē|v|uống|🥤|你想喝水吗？|Bạn muốn uống nước không?
饭|fàn|d|cơm, bữa ăn|🍚|你吃饭了吗？|Bạn ăn cơm chưa?
米饭|mǐfàn|d|cơm|🍚|我想吃米饭。|Tôi muốn ăn cơm.
面条儿|miàntiáor|d|mì sợi|🍜|我中午吃面条儿。|Buổi trưa tôi ăn mì.
面包|miànbāo|d|bánh mì|🍞|我早上吃面包，喝牛奶。|Buổi sáng tôi ăn bánh mì, uống sữa.
包子|bāozi|d|bánh bao|🥟|包子多少钱一个？|Bánh bao bao nhiêu tiền một cái?
饺子|jiǎozi|d|sủi cảo, bánh chẻo|🥟|妈妈做的饺子真好吃。|Sủi cảo mẹ làm ngon thật.
鸡蛋|jīdàn|d|trứng gà|🥚|我早上吃一个鸡蛋。|Buổi sáng tôi ăn một quả trứng.
菜|cài|d|món ăn, rau|🥬|妈妈做的菜很好吃。|Món mẹ nấu rất ngon.
水果|shuǐguǒ|d|hoa quả|🍇|你喜欢吃什么水果？|Bạn thích ăn hoa quả gì?
苹果|píngguǒ|d|quả táo|🍎|我买了四个苹果。|Tôi đã mua bốn quả táo.
水|shuǐ|d|nước|💧|我想喝水。|Tôi muốn uống nước.
茶|chá|d|trà|🍵|请喝茶。|Mời uống trà.
牛奶|niúnǎi|d|sữa bò|🥛|孩子在喝牛奶。|Đứa trẻ đang uống sữa.
杯子|bēizi|d|cái cốc|🥛|这个杯子很漂亮。|Cái cốc này rất đẹp.
好吃|hǎochī|a|ngon (đồ ăn)|😋|这个菜真好吃！|Món này ngon thật!
早饭|zǎofàn|d|bữa sáng|🥐|我七点吃早饭。|Tôi ăn sáng lúc bảy giờ.
午饭|wǔfàn|d|bữa trưa|🍱|你想去哪儿吃午饭？|Bạn muốn đi ăn trưa ở đâu?
晚饭|wǎnfàn|d|bữa tối|🍽️|今天爸爸做晚饭。|Hôm nay bố nấu bữa tối.
饭店|fàndiàn|d|nhà hàng, khách sạn|🍴|这家饭店很大。|Nhà hàng này rất lớn.
做饭|zuò fàn|v|nấu cơm, nấu ăn|🍳|我不会做饭。|Tôi không biết nấu ăn.
# Trường học
学校|xuéxiào|d|trường học|🏫|学校很大。|Trường học rất lớn.
小学|xiǎoxué|d|trường tiểu học|🏫|我女儿上小学了。|Con gái tôi vào tiểu học rồi.
中学|zhōngxué|d|trường trung học||她在中学工作。|Cô ấy làm việc ở trường trung học.
大学|dàxué|d|trường đại học|🎓|哥哥在北京上大学。|Anh trai học đại học ở Bắc Kinh.
学生|xuéshēng|d|học sinh|🎒|我们学校有很多学生。|Trường chúng tôi có rất nhiều học sinh.
小学生|xiǎoxuéshēng|d|học sinh tiểu học|🎒|这些小学生很高兴。|Những học sinh tiểu học này rất vui.
中学生|zhōngxuéshēng|d|học sinh trung học||我弟弟是中学生。|Em trai tôi là học sinh trung học.
大学生|dàxuéshēng|d|sinh viên đại học|🧑‍🎓|他不是大学生，他工作了。|Anh ấy không phải sinh viên, anh ấy đi làm rồi.
同学|tóngxué|d|bạn học|🧑‍🎓|他是我的同学。|Cậu ấy là bạn học của tôi.
老师|lǎoshī|d|giáo viên|👩‍🏫|她是我的汉语老师。|Cô ấy là giáo viên tiếng Trung của tôi.
上学|shàngxué|v|đi học, đến trường||我七点半去上学。|Bảy giờ rưỡi tôi đi học.
上课|shàngkè|v|vào học, lên lớp|🧑‍🏫|我们八点上课。|Tám giờ chúng tôi vào học.
下课|xiàkè|v|tan học, hết tiết|🔔|下课了，我们去玩吧。|Hết tiết rồi, chúng ta đi chơi đi.
课|kè|d|tiết học, bài học||今天有汉语课。|Hôm nay có tiết tiếng Trung.
学|xué|v|học|📖|你学了几年汉语？|Bạn học tiếng Trung mấy năm rồi?
学习|xuéxí|v|học, học tập|📝|他在大学学习汉语。|Anh ấy học tiếng Trung ở đại học.
汉语|Hànyǔ|d|tiếng Trung|🀄|我在学习汉语。|Tôi đang học tiếng Trung.
中文|Zhōngwén|d|tiếng Trung, Trung văn|🀄|我有很多中文书。|Tôi có rất nhiều sách tiếng Trung.
汉字|Hànzì|d|chữ Hán||这个汉字怎么写？|Chữ Hán này viết thế nào?
字|zì|d|chữ|🔤|他会写很多字。|Anh ấy biết viết rất nhiều chữ.
书|shū|d|sách|📕|这本书很好看。|Quyển sách này rất hay.
书店|shūdiàn|d|hiệu sách|📚|我在书店买了三本书。|Tôi đã mua ba quyển sách ở hiệu sách.
读|dú|v|đọc|📖|请读这个字。|Hãy đọc chữ này.
读书|dúshū|v|đọc sách; đi học||她很喜欢读书。|Cô ấy rất thích đọc sách.
写|xiě|v|viết|✍️|请写你的名字。|Hãy viết tên của bạn.
# Đi lại và nơi ở
去|qù|v|đi (đến đâu)|🚶|你去哪儿？|Bạn đi đâu?
来|lái|v|đến, tới||他明天来北京。|Ngày mai anh ấy đến Bắc Kinh.
回|huí|v|về, quay về|🔙|我六点回家。|Sáu giờ tôi về nhà.
到|dào|v|đến nơi, tới||我八点到学校。|Tám giờ tôi đến trường.
坐|zuò|v|ngồi; đi (phương tiện)||我坐飞机去上海。|Tôi đi máy bay đến Thượng Hải.
开|kāi|v|mở; lái (xe)||他开车去工作。|Anh ấy lái xe đi làm.
开车|kāichē|v|lái xe|🚗|爸爸开车去上班。|Bố lái xe đi làm.
车|chē|d|xe|🚙|他的车很大。|Xe của anh ấy rất to.
出租车|chūzūchē|d|xe taxi|🚕|我们坐出租车去吧。|Chúng ta đi taxi nhé.
火车|huǒchē|d|tàu hỏa|🚆|我坐火车回家。|Tôi đi tàu hỏa về nhà.
飞机|fēijī|d|máy bay|✈️|我坐飞机去北京。|Tôi đi máy bay đến Bắc Kinh.
国|guó|d|nước, quốc gia|🌏|他们是哪国人？|Họ là người nước nào?
中国|Zhōngguó|d|Trung Quốc|🇨🇳|我想去中国。|Tôi muốn đi Trung Quốc.
住|zhù|v|sống, ở (cư trú)|🏡|你住在哪儿？|Bạn sống ở đâu?
房间|fángjiān|d|căn phòng|🛏️|我的房间很小。|Phòng của tôi rất nhỏ.
桌子|zhuōzi|d|cái bàn||桌子上有很多书。|Trên bàn có rất nhiều sách.
椅子|yǐzi|d|cái ghế|🪑|房间里没有椅子。|Trong phòng không có ghế.
# Công việc và sức khỏe
工作|gōngzuò|v|làm việc; công việc|💼|她在医院工作。|Cô ấy làm việc ở bệnh viện.
公司|gōngsī|d|công ty|🏢|我们公司有五十个人。|Công ty chúng tôi có năm mươi người.
上班|shàngbān|v|đi làm|👔|我九点上班。|Chín giờ tôi đi làm.
下班|xiàbān|v|tan làm|🏠|妈妈六点下班。|Sáu giờ mẹ tan làm.
忙|máng|a|bận|😵|爸爸工作很忙。|Bố rất bận công việc.
事|shì|d|việc, chuyện||你找我有什么事？|Bạn tìm tôi có việc gì?
做|zuò|v|làm|👨‍🍳|你在做什么？|Bạn đang làm gì?
问|wèn|v|hỏi|🙋|我可以问你吗？|Tôi hỏi bạn được không?
问题|wèntí|d|vấn đề, câu hỏi|❔|你有什么问题吗？|Bạn có vấn đề gì không?
手机|shǒujī|d|điện thoại di động|📱|我的手机在哪儿？|Điện thoại của tôi ở đâu?
电脑|diànnǎo|d|máy tính|💻|我想买一个电脑。|Tôi muốn mua một cái máy tính.
电话|diànhuà|d|điện thoại; số điện thoại|☎️|你的电话是多少？|Số điện thoại của bạn là bao nhiêu?
打电话|dǎ diànhuà|v|gọi điện thoại|📞|他在打电话。|Anh ấy đang gọi điện thoại.
医生|yīshēng|d|bác sĩ|👨‍⚕️|医生说我没病。|Bác sĩ nói tôi không bị bệnh.
医院|yīyuàn|d|bệnh viện|🏥|他去医院看病了。|Anh ấy đi bệnh viện khám bệnh rồi.
病|bìng|d|bệnh; bị ốm|🤧|他的病好了。|Bệnh của anh ấy khỏi rồi.
生病|shēngbìng|v|bị ốm|🤒|他生病了，没来上课。|Cậu ấy ốm nên không đến lớp.
看病|kànbìng|v|khám bệnh|🩺|我明天去医院看病。|Ngày mai tôi đi bệnh viện khám bệnh.
# Giải trí
喜欢|xǐhuan|v|thích|😍|我喜欢喝茶。|Tôi thích uống trà.
玩|wán|v|chơi|🎮|孩子们在外边玩。|Bọn trẻ đang chơi bên ngoài.
好玩儿|hǎowánr|a|vui, thú vị|🎡|这里真好玩儿！|Ở đây vui thật!
看|kàn|v|xem, nhìn|👀|我喜欢看书。|Tôi thích đọc sách.
看见|kànjiàn|v|nhìn thấy||我看见他了。|Tôi nhìn thấy anh ấy rồi.
见|jiàn|v|gặp||我们几点见？|Mấy giờ chúng ta gặp nhau?
听|tīng|v|nghe|👂|你听，谁在说话？|Bạn nghe xem, ai đang nói chuyện?
听见|tīngjiàn|v|nghe thấy||我说话，你听见了吗？|Tôi nói bạn có nghe thấy không?
好听|hǎotīng|a|hay, dễ nghe|🎧|你的名字很好听。|Tên của bạn nghe rất hay.
唱|chàng|v|hát|🎤|她很会唱歌。|Cô ấy hát rất hay.
歌|gē|d|bài hát|🎵|我喜欢听中文歌。|Tôi thích nghe nhạc tiếng Trung.
电视|diànshì|d|tivi|📺|爸爸在看电视。|Bố đang xem tivi.
电影|diànyǐng|d|phim|🎬|我喜欢看电影。|Tôi thích xem phim.
电影院|diànyǐngyuàn|d|rạp chiếu phim|🎦|电影院里人很多。|Trong rạp chiếu phim rất đông người.
说|shuō|v|nói|🗣️|他会说汉语。|Anh ấy biết nói tiếng Trung.
说话|shuōhuà|v|nói chuyện|💬|他在和老师说话。|Cậu ấy đang nói chuyện với giáo viên.
觉得|juéde|v|cảm thấy, cho rằng|🤔|我觉得这件衣服太贵了。|Tôi thấy bộ quần áo này đắt quá.
想|xiǎng|v|muốn, nghĩ, nhớ|💭|我想睡觉。|Tôi muốn ngủ.
知道|zhīdào|v|biết (thông tin)||我不知道。|Tôi không biết.
找|zhǎo|v|tìm|🔍|你找谁？|Bạn tìm ai?
给|gěi|v|cho, đưa cho|🎁|妈妈给我一百块钱。|Mẹ cho tôi một trăm tệ.
# Từ ngữ pháp
不|bù|f|không||我不喝茶。|Tôi không uống trà.
没有|méiyǒu|v|không có, chưa||我没有钱。|Tôi không có tiền.
有|yǒu|v|có||我有一只猫。|Tôi có một con mèo.
要|yào|v|cần, muốn lấy||我要两个面包。|Tôi muốn hai cái bánh mì.
不要|búyào|f|đừng, không nên||上课不要玩手机。|Trong giờ học đừng nghịch điện thoại.
会|huì|v|biết (làm việc gì)||我会说汉语。|Tôi biết nói tiếng Trung.
能|néng|v|có thể||你能来我家吗？|Bạn có thể đến nhà tôi không?
可以|kěyǐ|v|được phép, có thể||我可以坐这儿吗？|Tôi ngồi đây được không?
好|hǎo|a|tốt|👍|今天天气很好。|Hôm nay thời tiết rất tốt.
对|duì|a|đúng; đối với|✅|对，我是越南人。|Đúng, tôi là người Việt Nam.
很|hěn|f|rất||她很漂亮。|Cô ấy rất xinh.
非常|fēicháng|f|vô cùng||今天非常热。|Hôm nay vô cùng nóng.
太|tài|f|quá, lắm||太好了！|Tốt quá!
真|zhēn|f|thật là||你的汉语真好！|Tiếng Trung của bạn giỏi thật!
和|hé|c|và, với||爸爸和妈妈都在家。|Bố và mẹ đều ở nhà.
了|le|u|rồi (trợ từ hoàn thành)||他去学校了。|Anh ấy đến trường rồi.
吧|ba|u|đi, nhé (trợ từ đề nghị)||你也来吧。|Bạn cũng đến đi.
一下|yíxià|m|một chút (làm thử, làm nhanh)||我看一下。|Để tôi xem một chút.
`

export const HSK2 = `
# Người và cơ thể
爷爷|yéye|d|ông nội, ông|👴|我爷爷七十岁了。|Ông tôi bảy mươi tuổi rồi.
奶奶|nǎinai|d|bà nội, bà|👵|奶奶在家做饭。|Bà nấu cơm ở nhà.
丈夫|zhàngfu|d|chồng|🤵‍♂️|她丈夫在北京工作。|Chồng cô ấy làm việc ở Bắc Kinh.
妻子|qīzi|d|vợ|👰|他妻子是医生。|Vợ anh ấy là bác sĩ.
男孩儿|nánháir|d|bé trai, con trai|👦|那个男孩儿是我弟弟。|Cậu bé kia là em trai tôi.
女孩儿|nǚháir|d|bé gái, con gái|👧|这个女孩儿跳舞跳得真好。|Cô bé này nhảy đẹp thật.
小孩儿|xiǎoháir|d|trẻ con|🧒|小孩儿都喜欢玩。|Trẻ con đứa nào cũng thích chơi.
小时候|xiǎoshíhou|d|hồi nhỏ||我小时候住在越南。|Hồi nhỏ tôi sống ở Việt Nam.
从小|cóngxiǎo|f|từ nhỏ||她从小就喜欢唱歌。|Cô ấy thích hát từ nhỏ.
姓|xìng|v|họ (tên họ)||我姓阮。|Tôi họ Nguyễn.
姓名|xìngmíng|d|họ tên|🪪|请写您的姓名和电话。|Xin ngài viết họ tên và số điện thoại.
名|míng|q|(lượng từ cho người theo nghề, vai trò); tên||他是一名医生。|Anh ấy là một bác sĩ.
位|wèi|q|vị (lượng từ lịch sự cho người)||这位是我们的新老师。|Vị này là giáo viên mới của chúng tôi.
自己|zìjǐ|r|tự mình, bản thân||我自己会做。|Tôi tự làm được.
个子|gèzi|d|vóc dáng, chiều cao||我弟弟个子很高。|Em trai tôi rất cao.
高|gāo|a|cao|🦒|他比我高。|Anh ấy cao hơn tôi.
头|tóu|d|đầu; (lượng từ cho gia súc)||我头疼，想休息一下。|Tôi đau đầu, muốn nghỉ một chút.
手|shǒu|d|tay, bàn tay|✋|他手里有一本书。|Trong tay anh ấy có một quyển sách.
眼睛|yǎnjing|d|mắt|👁️|她的眼睛很大。|Mắt cô ấy rất to.
身体|shēntǐ|d|cơ thể, sức khỏe|💪|爷爷身体很好。|Ông rất khỏe.
笑|xiào|v|cười|😂|她笑了。|Cô ấy cười rồi.
# Đồ vật và màu sắc
颜色|yánsè|d|màu sắc|🎨|你喜欢什么颜色？|Bạn thích màu gì?
白色|báisè|d|màu trắng|⚪|她的裤子是白色的。|Quần của cô ấy màu trắng.
黑色|hēisè|d|màu đen|⚫|我喜欢黑色的手机。|Tôi thích điện thoại màu đen.
红色|hóngsè|d|màu đỏ|🔴|这个红色的包多少钱？|Cái túi màu đỏ này bao nhiêu tiền?
绿色|lǜsè|d|màu xanh lá|🟢|门是绿色的。|Cánh cửa màu xanh lá.
裤子|kùzi|d|quần|👖|这条裤子太长了。|Cái quần này dài quá.
包|bāo|d|túi, cặp; gói|👜|我的包里有一本书。|Trong túi của tôi có một quyển sách.
书包|shūbāo|d|cặp sách|🎒|妹妹的书包是新的。|Cặp sách của em gái là cặp mới.
手表|shǒubiǎo|d|đồng hồ đeo tay|⌚|这是爸爸的手表。|Đây là đồng hồ của bố.
笔|bǐ|d|bút|🖊️|你有笔吗？|Bạn có bút không?
本子|běnzi|d|quyển vở, sổ|📓|我买了两个本子。|Tôi đã mua hai quyển vở.
床|chuáng|d|giường|🛏️|猫在我的床上睡觉。|Con mèo ngủ trên giường của tôi.
门|mén|d|cửa||请开门。|Xin hãy mở cửa.
楼|lóu|d|tòa nhà; tầng|🏢|我家在八楼。|Nhà tôi ở tầng tám.
洗手间|xǐshǒujiān|d|nhà vệ sinh|🚻|请问，洗手间在哪儿？|Xin hỏi, nhà vệ sinh ở đâu?
洗|xǐ|v|rửa, giặt|🧼|吃饭前要洗手。|Trước khi ăn phải rửa tay.
花|huā|d|hoa; tiêu (tiền, thời gian)|🌺|他送了我很多花。|Anh ấy tặng tôi rất nhiều hoa.
鸟|niǎo|d|chim|🐦|外面有很多小鸟。|Bên ngoài có rất nhiều chim.
条|tiáo|q|(lượng từ cho vật dài: quần, đường, cá)||我买了一条黑色的裤子。|Tôi đã mua một cái quần màu đen.
间|jiān|q|gian, căn (lượng từ cho phòng)||这间教室很大。|Phòng học này rất rộng.
# Thời gian và thời tiết
时|shí|d|lúc, khi; giờ||我上大学时认识了她。|Tôi quen cô ấy khi học đại học.
有时|yǒushí|f|có lúc, đôi khi||我有时坐地铁上班。|Đôi khi tôi đi làm bằng tàu điện ngầm.
周|zhōu|d|tuần|🗓️|我每周游泳两次。|Mỗi tuần tôi bơi hai lần.
生日|shēngrì|d|sinh nhật|🎂|今天是我的生日。|Hôm nay là sinh nhật tôi.
过年|guònián|v|ăn Tết, đón năm mới|🧨|你回家过年吗？|Bạn có về nhà ăn Tết không?
每|měi|r|mỗi, mọi||我每天六点起床。|Tôi dậy lúc sáu giờ mỗi ngày.
次|cì|q|lần||我去过一次北京。|Tôi từng đến Bắc Kinh một lần.
万|wàn|m|mười nghìn, vạn||这个电脑一万块钱。|Cái máy tính này mười nghìn tệ.
一会儿|yíhuìr|m|một lát, một lúc||请等我一会儿。|Xin đợi tôi một lát.
经常|jīngcháng|f|thường xuyên||我经常去那家饭馆。|Tôi thường đến quán ăn đó.
已经|yǐjīng|f|đã (từ trước)||他已经走了。|Anh ấy đã đi rồi.
开始|kāishǐ|v|bắt đầu|🏁|电影八点开始。|Phim bắt đầu lúc tám giờ.
快要|kuàiyào|f|sắp, sắp sửa||快要下雨了。|Sắp mưa rồi.
正|zhèng|f|đang; đúng lúc||我正想给你打电话。|Tôi đang định gọi điện cho bạn.
就|jiù|f|chính là, thì, ngay||他就是我哥哥。|Anh ấy chính là anh trai tôi.
最|zuì|f|nhất (so sánh nhất)|🏆|我最喜欢绿色。|Tôi thích màu xanh lá nhất.
快|kuài|a|nhanh|⚡|火车很快。|Tàu hỏa rất nhanh.
慢|màn|a|chậm|🐢|请说慢一点儿。|Xin nói chậm một chút.
晴|qíng|a|trời nắng, quang đãng|🌞|今天是晴天。|Hôm nay trời nắng.
阴|yīn|a|trời âm u|☁️|今天阴天。|Hôm nay trời âm u.
# Ăn uống và mua sắm
肉|ròu|d|thịt|🥩|我不喜欢吃肉。|Tôi không thích ăn thịt.
鱼|yú|d|con cá|🐟|妈妈做的鱼很好吃。|Cá mẹ nấu rất ngon.
咖啡|kāfēi|d|cà phê|☕|我每天早上喝咖啡。|Sáng nào tôi cũng uống cà phê.
奶茶|nǎichá|d|trà sữa|🧋|她每天都喝奶茶。|Ngày nào cô ấy cũng uống trà sữa.
红茶|hóngchá|d|hồng trà, trà đen|🫖|你喝红茶还是绿茶？|Bạn uống hồng trà hay trà xanh?
绿茶|lǜchá|d|trà xanh|🍵|爷爷最喜欢喝绿茶。|Ông thích uống trà xanh nhất.
饭馆|fànguǎn|d|quán ăn, nhà hàng|🍲|学校旁边有一家小饭馆。|Cạnh trường có một quán ăn nhỏ.
商场|shāngchǎng|d|trung tâm thương mại|🏬|我们去商场买衣服吧。|Chúng ta đến trung tâm thương mại mua quần áo đi.
酒店|jiǔdiàn|d|khách sạn|🏨|我们住的酒店离机场很近。|Khách sạn chúng tôi ở rất gần sân bay.
票|piào|d|vé|🎫|我在网上买了电影票。|Tôi mua vé xem phim trên mạng rồi.
门票|ménpiào|d|vé vào cửa|🎟️|门票多少钱？|Vé vào cửa bao nhiêu tiền?
网上|wǎngshang|d|trên mạng|🌐|我经常在网上买东西。|Tôi thường mua đồ trên mạng.
上网|shàngwǎng|v|lên mạng|📶|这里可以上网吗？|Ở đây lên mạng được không?
打开|dǎkāi|v|mở ra||请打开书。|Hãy mở sách ra.
拿|ná|v|cầm, lấy||你手里拿着什么？|Bạn đang cầm gì trên tay?
送|sòng|v|tặng, tiễn||他送我一本书。|Anh ấy tặng tôi một quyển sách.
坏|huài|a|hỏng, xấu|💔|我的手机坏了。|Điện thoại của tôi hỏng rồi.
完|wán|v|xong, hết||我看完这本书了。|Tôi đọc xong quyển sách này rồi.
药|yào|d|thuốc|💊|吃药了吗？|Uống thuốc chưa?
药店|yàodiàn|d|hiệu thuốc|⚕️|我去药店买药。|Tôi đi hiệu thuốc mua thuốc.
# Đi lại và du lịch
路|lù|d|con đường|🛣️|这条路很长。|Con đường này rất dài.
路上|lùshang|d|trên đường||路上车很多。|Trên đường rất nhiều xe.
门口|ménkǒu|d|cửa, cổng, lối vào||我在学校门口等你。|Tôi đợi bạn ở cổng trường.
车站|chēzhàn|d|bến xe, ga tàu|🚏|车站离这儿不远。|Bến xe cách đây không xa.
站|zhàn|d|trạm, bến, ga; đứng|🚉|下一站是机场。|Trạm tiếp theo là sân bay.
地铁|dìtiě|d|tàu điện ngầm|🚇|坐地铁很便宜。|Đi tàu điện ngầm rất rẻ.
公交车|gōngjiāochē|d|xe buýt|🚌|我每天坐公交车上学。|Hằng ngày tôi đi xe buýt đến trường.
打车|dǎchē|v|bắt taxi, gọi xe|🚕|太晚了，我们打车回去吧。|Muộn quá rồi, chúng ta gọi xe về đi.
机场|jīchǎng|d|sân bay|🛫|我去机场送朋友。|Tôi ra sân bay tiễn bạn.
机票|jīpiào|d|vé máy bay|🛫|去上海的机票很贵。|Vé máy bay đi Thượng Hải rất đắt.
旅游|lǚyóu|v|du lịch|🧳|我想去中国旅游。|Tôi muốn đi du lịch Trung Quốc.
外国|wàiguó|d|nước ngoài|🌍|他有很多外国朋友。|Anh ấy có rất nhiều bạn người nước ngoài.
出国|chūguó|v|ra nước ngoài||他明年要出国学习。|Sang năm anh ấy sẽ ra nước ngoài học.
走|zǒu|v|đi bộ; rời đi|👣|我每天走路去学校。|Mỗi ngày tôi đi bộ đến trường.
走路|zǒulù|v|đi bộ|🚶|走路去要二十分钟。|Đi bộ đến đó mất hai mươi phút.
跑|pǎo|v|chạy|🏃|孩子们跑出去玩了。|Bọn trẻ chạy ra ngoài chơi rồi.
近|jìn|a|gần||我家离学校很近。|Nhà tôi rất gần trường.
远|yuǎn|a|xa||机场很远。|Sân bay rất xa.
离|lí|p|cách (khoảng cách)||学校离我家很远。|Trường cách nhà tôi rất xa.
从|cóng|p|từ (đâu đến đâu)||我从越南来。|Tôi đến từ Việt Nam.
往|wǎng|p|về phía, hướng về||请往前走。|Xin hãy đi về phía trước.
# Vị trí
前面|qiánmiàn|d|phía trước||医院在前面。|Bệnh viện ở phía trước.
后面|hòumiàn|d|phía sau||商店在学校后面。|Cửa hàng ở phía sau trường học.
上面|shàngmiàn|d|phía trên, bên trên||手机在桌子上面。|Điện thoại ở trên bàn.
下面|xiàmiàn|d|phía dưới, bên dưới||小猫在椅子下面。|Con mèo con ở dưới ghế.
里面|lǐmiàn|d|bên trong||房间里面没有人。|Trong phòng không có ai.
外面|wàimiàn|d|bên ngoài||外面下雪了。|Bên ngoài có tuyết rơi rồi.
旁边|pángbiān|d|bên cạnh||药店在超市旁边。|Hiệu thuốc ở bên cạnh siêu thị.
左|zuǒ|d|trái, bên trái|👈|请往左走。|Xin hãy đi về bên trái.
左边|zuǒbian|d|bên trái|⬅️|商店在左边。|Cửa hàng ở bên trái.
右|yòu|d|phải, bên phải|👉|到了前面往右走。|Đến phía trước thì đi về bên phải.
右边|yòubian|d|bên phải|➡️|医院在右边。|Bệnh viện ở bên phải.
面|miàn|d|mặt; phía; lần gặp||我和他见过一面。|Tôi từng gặp anh ấy một lần.
# Hướng di chuyển
出|chū|v|ra, đi ra||他出门了。|Anh ấy ra ngoài rồi.
出来|chūlái|v|ra đây, đi ra||你出来一下。|Bạn ra đây một chút.
出去|chūqù|v|ra ngoài||妈妈出去买菜了。|Mẹ ra ngoài mua thức ăn rồi.
出门|chūmén|v|ra khỏi nhà||我八点出门。|Tám giờ tôi ra khỏi nhà.
进|jìn|v|vào, đi vào|🚪|请进！|Mời vào!
进来|jìnlái|v|vào đây||外面冷，快进来吧。|Bên ngoài lạnh, vào đây nhanh đi.
进去|jìnqù|v|đi vào||我们可以进去吗？|Chúng tôi vào trong được không?
上来|shànglái|v|lên đây||我在三楼，你上来吧。|Tôi ở tầng ba, bạn lên đây đi.
上去|shàngqù|v|đi lên||他上去了，你在这儿等他吧。|Anh ấy lên trên rồi, bạn đợi anh ấy ở đây nhé.
下来|xiàlái|v|xuống đây||你快下来，车到了。|Bạn xuống nhanh đi, xe đến rồi.
下去|xiàqù|v|đi xuống||我们下去走走吧。|Chúng ta xuống dưới đi dạo đi.
过|guò|v|qua, trải qua, đón (lễ); đọc guo: đã từng||你的生日怎么过？|Bạn đón sinh nhật thế nào?
过来|guòlái|v|qua đây, lại đây||你过来看一下。|Bạn lại đây xem một chút.
过去|guòqù|v|qua đó; quá khứ||他在那边，我们过去吧。|Anh ấy ở bên kia, chúng ta qua đó đi.
回来|huílái|v|quay về (đây)||爸爸几点回来？|Mấy giờ bố về?
回去|huíqù|v|quay về (đó)||我有点儿累，想回去了。|Tôi hơi mệt, muốn về rồi.
起来|qǐlái|v|đứng dậy, thức dậy||快起来，要上学了。|Dậy nhanh lên, phải đi học rồi.
动|dòng|v|động đậy, cử động||别动！|Đừng cử động!
# Học tập
教|jiāo|v|dạy|👩‍🏫|王老师教我们汉语。|Cô Vương dạy chúng tôi tiếng Trung.
教室|jiàoshì|d|phòng học||教室里没有人。|Trong phòng học không có ai.
班|bān|d|lớp||我们班有三十个学生。|Lớp chúng tôi có ba mươi học sinh.
高中|gāozhōng|d|trường cấp ba||我妹妹在上高中。|Em gái tôi đang học cấp ba.
开学|kāixué|v|khai giảng, vào năm học||我们九月开学。|Tháng chín chúng tôi khai giảng.
词|cí|d|từ||这个词我没学过。|Từ này tôi chưa học.
题|tí|d|câu hỏi, đề bài||这个题你会做吗？|Câu này bạn có biết làm không?
考|kǎo|v|thi, kiểm tra||你考得怎么样？|Bạn thi thế nào?
考试|kǎoshì|v|thi; kỳ thi|📄|明天我们有考试。|Ngày mai chúng tôi có bài thi.
准备|zhǔnbèi|v|chuẩn bị|📋|我在准备考试。|Tôi đang chuẩn bị thi.
懂|dǒng|v|hiểu|💡|我听懂了。|Tôi nghe hiểu rồi.
记得|jìde|v|nhớ||你还记得我吗？|Bạn còn nhớ tôi không?
忘|wàng|v|quên||我忘了他的名字。|Tôi quên tên anh ấy rồi.
错|cuò|a|sai|❌|这个字写错了。|Chữ này viết sai rồi.
不错|búcuò|a|không tồi, khá tốt|👌|这家饭馆很不错。|Quán ăn này rất được.
意思|yìsi|d|ý nghĩa||这个词是什么意思？|Từ này nghĩa là gì?
有意思|yǒu yìsi|a|thú vị, hay||这本书很有意思。|Quyển sách này rất thú vị.
没意思|méi yìsi|a|chán, không thú vị|🥱|这个电影没意思。|Bộ phim này chán lắm.
介绍|jièshào|v|giới thiệu||我来介绍一下。|Để tôi giới thiệu một chút.
告诉|gàosu|v|nói cho biết, bảo||请告诉我你的名字。|Hãy cho tôi biết tên của bạn.
# Thể thao và cảm xúc
爱好|àihào|d|sở thích|🎯|你有什么爱好？|Bạn có sở thích gì?
运动|yùndòng|v|vận động, thể thao|🏋️|我喜欢运动。|Tôi thích thể thao.
球|qiú|d|quả bóng|🎾|孩子们在玩球。|Bọn trẻ đang chơi bóng.
篮球|lánqiú|d|bóng rổ|🏀|他篮球打得很好。|Anh ấy chơi bóng rổ rất giỏi.
足球|zúqiú|d|bóng đá|⚽|哥哥喜欢看足球。|Anh trai thích xem bóng đá.
打|dǎ|v|đánh; chơi (bóng); gọi (điện)|🏓|他在打球。|Anh ấy đang chơi bóng.
踢|tī|v|đá||我们去踢球吧。|Chúng ta đi đá bóng đi.
跑步|pǎobù|v|chạy bộ|🏃|我早上去跑步。|Buổi sáng tôi đi chạy bộ.
游|yóu|v|bơi||鱼在水里游。|Cá bơi trong nước.
游泳|yóuyǒng|v|bơi lội|🏊|我不会游泳。|Tôi không biết bơi.
跳舞|tiàowǔ|v|nhảy múa|💃|她跳舞跳得很好。|Cô ấy nhảy rất đẹp.
画|huà|v|vẽ; bức tranh|🖌️|她画了一只小鸟。|Cô ấy đã vẽ một con chim nhỏ.
飞|fēi|v|bay|🕊️|小鸟飞走了。|Con chim nhỏ bay đi rồi.
快乐|kuàilè|a|vui vẻ, hạnh phúc|🥳|生日快乐！|Chúc mừng sinh nhật!
累|lèi|a|mệt|😩|我今天很累。|Hôm nay tôi rất mệt.
疼|téng|a|đau|🤕|我眼睛疼。|Tôi bị đau mắt.
舒服|shūfu|a|dễ chịu, thoải mái|😌|我今天不太舒服。|Hôm nay tôi không được khỏe lắm.
希望|xīwàng|v|hy vọng|🌟|我希望明天不下雨。|Tôi hy vọng ngày mai không mưa.
帮|bāng|v|giúp|🤝|你能帮我一下吗？|Bạn giúp tôi một chút được không?
帮忙|bāngmáng|v|giúp đỡ, giúp một tay||谢谢你来帮忙。|Cảm ơn bạn đã đến giúp.
不好意思|bù hǎoyìsi|e|ngại quá, xin lỗi|😅|不好意思，我忘了。|Ngại quá, tôi quên mất.
事情|shìqing|d|sự việc, chuyện||我有一件事情告诉你。|Tôi có một chuyện muốn nói với bạn.
让|ràng|v|để cho, bảo (ai làm gì)||妈妈不让我玩手机。|Mẹ không cho tôi chơi điện thoại.
等|děng|v|đợi|⏳|请等一下。|Xin đợi một chút.
# Nối câu và so sánh
因为|yīnwèi|c|bởi vì||因为下雨，我没去。|Vì trời mưa nên tôi không đi.
所以|suǒyǐ|c|cho nên||我病了，所以没去上班。|Tôi bị ốm nên không đi làm.
虽然|suīrán|c|tuy, mặc dù||虽然很累，但是我很高兴。|Tuy rất mệt nhưng tôi rất vui.
但|dàn|c|nhưng||我很累，但很高兴。|Tôi rất mệt nhưng rất vui.
但是|dànshì|c|nhưng||汉字不好写，但是很有意思。|Chữ Hán khó viết nhưng rất thú vị.
还是|háishi|c|hay là (trong câu hỏi); vẫn||你想吃米饭还是面条儿？|Bạn muốn ăn cơm hay ăn mì?
为什么|wèishénme|r|tại sao||你为什么学汉语？|Tại sao bạn học tiếng Trung?
跟|gēn|p|với, cùng||我跟朋友去旅游。|Tôi đi du lịch cùng bạn bè.
一起|yìqǐ|f|cùng nhau|👫|我们一起去吧。|Chúng ta cùng đi nhé.
比|bǐ|p|so với, hơn|⚖️|今天比昨天冷。|Hôm nay lạnh hơn hôm qua.
长|cháng|a|dài; đọc zhǎng: lớn lên|📏|她的裤子有点儿长。|Quần của cô ấy hơi dài.
得|de|u|(trợ từ nối động từ với bổ ngữ); đọc děi: phải||他跑得很快。|Anh ấy chạy rất nhanh.
地|de|u|(trợ từ đứng trước động từ); đọc dì: đất||他高兴地笑了。|Cậu ấy cười vui vẻ.
着|zhe|u|(trợ từ chỉ trạng thái kéo dài)||门开着呢。|Cửa đang mở.
啊|a|u|(trợ từ cuối câu, bày tỏ cảm xúc)||你的房间真大啊！|Phòng của bạn rộng thật đấy!
别|bié|f|đừng|🚫|别说话！|Đừng nói chuyện!
可能|kěnéng|f|có lẽ, có khả năng||明天可能下雨。|Ngày mai có lẽ sẽ mưa.
这么|zhème|r|thế này, đến thế||你怎么这么晚？|Sao bạn muộn thế?
那么|nàme|r|thế kia, như vậy; vậy thì||别走那么快。|Đừng đi nhanh thế.
这样|zhèyàng|r|như thế này||这个字这样写。|Chữ này viết như thế này.
那样|nàyàng|r|như thế kia||别那样说。|Đừng nói như thế.
`

// Taught here before HSK 3.0 and not in the levels above. Learners may still have to review them, so never delete a line.
export const FORMER = `
北京|Běijīng|d|Bắc Kinh|🏯|我住在北京。|Tôi sống ở Bắc Kinh.
小姐|xiǎojiě|d|cô (xưng hô)|👩‍💼|李小姐，请坐。|Cô Lý, mời ngồi.
白|bái|a|trắng|⚪|她穿白衣服。|Cô ấy mặc áo trắng.
帮助|bāngzhù|v|giúp đỡ|🤝|谢谢你的帮助。|Cảm ơn sự giúp đỡ của bạn.
报纸|bàozhǐ|d|báo giấy|📰|爸爸每天看报纸。|Bố đọc báo mỗi ngày.
宾馆|bīnguǎn|d|khách sạn, nhà nghỉ|🏨|我住在这家宾馆。|Tôi ở khách sạn này.
唱歌|chànggē|v|hát|🎤|她喜欢唱歌。|Cô ấy thích hát.
打篮球|dǎ lánqiú|v|chơi bóng rổ|🏀|他每天下午打篮球。|Chiều nào anh ấy cũng chơi bóng rổ.
第一|dì yī|m|thứ nhất, đầu tiên|🥇|这是我第一次来中国。|Đây là lần đầu tiên tôi đến Trung Quốc.
服务员|fúwùyuán|d|nhân viên phục vụ|🧑‍🍳|服务员，我要一杯茶。|Phục vụ ơi, cho tôi một cốc trà.
公共汽车|gōnggòng qìchē|d|xe buýt|🚌|我坐公共汽车上班。|Tôi đi làm bằng xe buýt.
黑|hēi|a|đen|⚫|我有一只黑猫。|Tôi có một con mèo đen.
红|hóng|a|đỏ|🔴|我喜欢红苹果。|Tôi thích táo đỏ.
火车站|huǒchēzhàn|d|ga tàu hỏa|🚉|火车站离这儿远吗？|Ga tàu cách đây xa không?
面条|miàntiáo|d|mì sợi|🍜|我中午吃面条。|Buổi trưa tôi ăn mì.
铅笔|qiānbǐ|d|bút chì|✏️|我没有铅笔。|Tôi không có bút chì.
踢足球|tī zúqiú|v|đá bóng|⚽|我们下午去踢足球吧。|Chiều nay chúng ta đi đá bóng đi.
西瓜|xīguā|d|dưa hấu|🍉|夏天我喜欢吃西瓜。|Mùa hè tôi thích ăn dưa hấu.
羊肉|yángròu|d|thịt cừu, thịt dê|🍖|我不吃羊肉。|Tôi không ăn thịt cừu.
`
