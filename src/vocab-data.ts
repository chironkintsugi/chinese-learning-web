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

export const HSK3 = `
# Người và các mối quan hệ
阿姨|āyí|d|cô, bác (gọi phụ nữ ngang tuổi bố mẹ); dì|👩|阿姨，请问车站怎么走？|Cô ơi, cho cháu hỏi bến xe đi thế nào ạ?
叔叔|shūshu|d|chú (em trai của bố; gọi người đàn ông ngang tuổi bố)|👨|我叔叔在银行工作。|Chú tôi làm việc ở ngân hàng.
爱人|àiren|d|vợ hoặc chồng|💑|他爱人是中学老师。|Vợ anh ấy là giáo viên trung học.
夫妻|fūqī|d|vợ chồng|👫|这对夫妻都是医生。|Hai vợ chồng này đều là bác sĩ.
姐妹|jiěmèi|d|chị em gái|👭|她们是姐妹，长得很像。|Họ là hai chị em, trông rất giống nhau.
大人|dàren|d|người lớn|🧑|大人在说话，孩子在玩游戏。|Người lớn nói chuyện, trẻ con chơi trò chơi.
老人|lǎorén|d|người già, người cao tuổi|🧓|早上公园里有很多老人。|Buổi sáng trong công viên có rất nhiều người cao tuổi.
男人|nánrén|d|đàn ông|👨|那个男人是我们经理。|Người đàn ông kia là giám đốc của chúng tôi.
女人|nǚrén|d|phụ nữ, đàn bà|👩|那个穿裙子的女人是谁？|Người phụ nữ mặc váy kia là ai?
男生|nánshēng|d|nam sinh, bạn nam|👦|我们班有十个男生。|Lớp chúng tôi có mười bạn nam.
女生|nǚshēng|d|nữ sinh, bạn nữ|👧|那个女生网球打得很好。|Bạn nữ kia chơi quần vợt rất giỏi.
客人|kèrén|d|khách|🛎️|家里来客人了，快去开门。|Nhà có khách, mau ra mở cửa đi.
邻居|línjū|d|hàng xóm|🏘️|我的邻居很热情。|Hàng xóm của tôi rất nhiệt tình.
同事|tóngshì|d|đồng nghiệp|👥|中午我常跟同事一起吃饭。|Buổi trưa tôi thường ăn cơm cùng đồng nghiệp.
别人|biérén|r|người khác||这是别人的东西，不能拿。|Đây là đồ của người khác, không được lấy.
名人|míngrén|d|người nổi tiếng|🌟|这位名人是画家。|Người nổi tiếng này là họa sĩ.
司机|sījī|d|tài xế, lái xe|🧑‍✈️|司机在车上等我们。|Tài xế đang đợi chúng tôi trên xe.
经理|jīnglǐ|d|giám đốc, quản lý|👨‍💼|经理正在开会。|Giám đốc đang họp.
校长|xiàozhǎng|d|hiệu trưởng|🧑‍🏫|校长在办公室等你。|Hiệu trưởng đang đợi bạn ở văn phòng.
画家|huàjiā|d|họa sĩ|🧑‍🎨|她从小就想做画家。|Từ nhỏ cô ấy đã muốn làm họa sĩ.
病人|bìngrén|d|bệnh nhân, người bệnh|🤒|病人需要多休息。|Người bệnh cần nghỉ ngơi nhiều.
员|yuán|x|(hậu tố chỉ người làm một việc hoặc thành viên)||他是一名篮球运动员。|Anh ấy là một vận động viên bóng rổ.
咱们|zánmen|r|chúng ta, chúng mình (gồm cả người nghe)||时间不早了，咱们走吧。|Không còn sớm nữa, chúng ta đi thôi.
帮助|bāngzhù|v|giúp đỡ|🤝|谢谢你的帮助。|Cảm ơn sự giúp đỡ của bạn.
# Cơ thể và sức khỏe
头发|tóufa|d|tóc|💇|她的头发又长又漂亮。|Tóc cô ấy vừa dài vừa đẹp.
脸|liǎn|d|mặt, khuôn mặt|🙂|起床后先洗脸。|Ngủ dậy thì rửa mặt trước.
耳朵|ěrduo|d|tai|👂|小猫的耳朵动了一下。|Tai của chú mèo con động đậy một cái.
嘴|zuǐ|d|miệng|👄|他嘴里有东西，不能说话。|Miệng cậu ấy đang có đồ ăn, không nói được.
牙|yá|d|răng|🦷|我牙疼，想去看医生。|Tôi đau răng, muốn đi khám.
脚|jiǎo|d|bàn chân|🦶|走了一天，我的脚很疼。|Đi cả ngày, chân tôi đau lắm.
腿|tuǐ|d|chân (từ hông đến cổ chân)|🦵|他的腿很长，跑得很快。|Chân anh ấy dài, chạy rất nhanh.
身高|shēngāo|d|chiều cao|📏|我的身高是一米七。|Chiều cao của tôi là một mét bảy.
胖|pàng|a|béo, mập|🐷|我最近胖了两公斤。|Dạo này tôi béo lên hai cân.
瘦|shòu|a|gầy|🥢|你太瘦了，要多吃一点儿。|Bạn gầy quá, phải ăn nhiều hơn một chút.
矮|ǎi|a|thấp, lùn||弟弟比我矮一点儿。|Em trai thấp hơn tôi một chút.
年轻|niánqīng|a|trẻ|🧑|我们的老师很年轻。|Giáo viên của chúng tôi rất trẻ.
健康|jiànkāng|a|khỏe mạnh; lành mạnh|💪|多运动对身体健康有帮助。|Vận động nhiều có lợi cho sức khỏe.
发烧|fāshāo|v|sốt|🌡️|孩子发烧了，要去医院。|Con bị sốt rồi, phải đi bệnh viện.
感冒|gǎnmào|v|bị cảm; bệnh cảm|🤧|天冷了，小心感冒。|Trời lạnh rồi, cẩn thận kẻo cảm.
检查|jiǎnchá|v|kiểm tra, khám|🩺|做完作业要检查一遍。|Làm xong bài tập phải kiểm tra lại một lượt.
住院|zhùyuàn|v|nằm viện, nhập viện|🏥|爷爷生病住院了。|Ông bị ốm phải nằm viện.
出院|chūyuàn|v|ra viện, xuất viện||奶奶明天就可以出院了。|Ngày mai bà có thể ra viện rồi.
锻炼|duànliàn|v|rèn luyện, tập thể dục|🏋️|他每天早上锻炼身体。|Sáng nào anh ấy cũng tập thể dục.
饿|è|a|đói|😫|我饿了，咱们去吃饭吧。|Tôi đói rồi, chúng ta đi ăn đi.
饱|bǎo|a|no|😋|我吃饱了，谢谢。|Tôi ăn no rồi, cảm ơn.
渴|kě|a|khát|🥵|我很渴，想喝水。|Tôi khát quá, muốn uống nước.
# Tính cách và cảm xúc
聪明|cōngmíng|a|thông minh|🧠|这只狗真聪明。|Con chó này thông minh thật.
可爱|kě'ài|a|đáng yêu, dễ thương|🥰|你的女儿真可爱！|Con gái bạn đáng yêu quá!
热情|rèqíng|a|nhiệt tình||这里的人都很热情。|Người ở đây đều rất nhiệt tình.
认真|rènzhēn|a|nghiêm túc, chăm chú||他学习很认真。|Cậu ấy học rất nghiêm túc.
努力|nǔlì|a|chăm chỉ, cố gắng|💪|她工作一直很努力。|Cô ấy luôn làm việc rất chăm chỉ.
开心|kāixīn|a|vui, vui vẻ|😄|跟你们在一起，我很开心。|Ở bên các bạn, tôi rất vui.
难过|nánguò|a|buồn, đau lòng|😢|听到这件事，她很难过。|Nghe chuyện này, cô ấy rất buồn.
生气|shēngqì|v|tức giận, giận|😠|别生气，我知道错了。|Đừng giận, tôi biết lỗi rồi.
着急|zháojí|a|sốt ruột, lo lắng||别着急，慢慢说。|Đừng sốt ruột, cứ nói từ từ.
急|jí|a|gấp, vội; sốt ruột|⏰|我有急事，先走了。|Tôi có việc gấp, đi trước nhé.
担心|dānxīn|v|lo lắng|😟|妈妈很担心你的身体。|Mẹ rất lo cho sức khỏe của bạn.
放心|fàngxīn|v|yên tâm|😌|你放心，我会照顾自己。|Bạn yên tâm, tôi sẽ tự chăm sóc mình.
害怕|hàipà|v|sợ, sợ hãi|😨|她害怕一个人在家。|Cô ấy sợ ở nhà một mình.
怕|pà|v|sợ; e rằng|😱|我怕狗。|Tôi sợ chó.
哭|kū|v|khóc|😭|别哭，妈妈马上就回来。|Đừng khóc, mẹ về ngay thôi.
满意|mǎnyì|v|hài lòng|👍|经理对我的工作很满意。|Giám đốc rất hài lòng với công việc của tôi.
心里|xīnlǐ|d|trong lòng|💗|他没说话，但心里很高兴。|Anh ấy không nói gì nhưng trong lòng rất vui.
相信|xiāngxìn|v|tin, tin tưởng||我相信你说的话。|Tôi tin lời bạn nói.
感到|gǎndào|v|cảm thấy||能帮助你，我感到很高兴。|Giúp được bạn, tôi cảm thấy rất vui.
感兴趣|gǎn xìngqù|v|có hứng thú, quan tâm (đến)||我对中国历史很感兴趣。|Tôi rất hứng thú với lịch sử Trung Quốc.
兴趣|xìngqù|d|hứng thú, sở thích|🎯|他对体育没有兴趣。|Anh ấy không có hứng thú với thể thao.
喜爱|xǐ'ài|v|yêu thích||大熊猫受到大家的喜爱。|Gấu trúc được mọi người yêu thích.
关心|guānxīn|v|quan tâm, để ý chăm lo|🫶|谢谢您的关心。|Cảm ơn sự quan tâm của ông.
奇怪|qíguài|a|kỳ lạ, lạ||真奇怪，我的手机不见了。|Lạ thật, điện thoại của tôi đâu mất rồi.
# Ăn uống
菜单|càidān|d|thực đơn|📋|请给我看一下菜单。|Cho tôi xem thực đơn một chút.
碗|wǎn|d|cái bát, cái chén; bát (lượng từ)|🥣|我吃了两碗米饭。|Tôi đã ăn hai bát cơm.
盘子|pánzi|d|cái đĩa|🍽️|盘子里还有三个饺子。|Trong đĩa còn ba cái sủi cảo.
筷子|kuàizi|d|đũa|🥢|你会用筷子吗？|Bạn biết dùng đũa không?
勺子|sháozi|d|cái thìa, cái muỗng|🥄|服务员，请给我一个勺子。|Phục vụ ơi, cho tôi một cái thìa.
瓶子|píngzi|d|cái chai, cái lọ|🍾|瓶子里没有水了。|Trong chai hết nước rồi.
鸡|jī|d|con gà; thịt gà|🐔|奶奶家有五只鸡。|Nhà bà có năm con gà.
蛋糕|dàngāo|d|bánh ngọt, bánh kem|🎂|妈妈给我买了生日蛋糕。|Mẹ mua cho tôi bánh sinh nhật.
糖|táng|d|đường; kẹo|🍬|孩子吃太多糖不好。|Trẻ con ăn nhiều kẹo quá không tốt.
甜|tián|a|ngọt|🍯|这个苹果又大又甜。|Quả táo này vừa to vừa ngọt.
冰|bīng|d|đá, băng|🧊|我的咖啡不要冰。|Cà phê của tôi không cho đá.
冰激凌|bīngjīlíng|d|kem|🍦|天气太热了，我想吃冰激凌。|Trời nóng quá, tôi muốn ăn kem.
方便面|fāngbiànmiàn|d|mì ăn liền, mì tôm|🍜|他晚上常常吃方便面。|Buổi tối anh ấy hay ăn mì tôm.
矿泉水|kuàngquánshuǐ|d|nước khoáng|💧|我去超市买矿泉水。|Tôi đi siêu thị mua nước khoáng.
饮料|yǐnliào|d|đồ uống|🧃|你想喝什么饮料？|Bạn muốn uống gì?
啤酒|píjiǔ|d|bia|🍺|爸爸喜欢喝冰啤酒。|Bố thích uống bia lạnh.
酒|jiǔ|d|rượu|🍶|喝了酒不能开车。|Đã uống rượu thì không được lái xe.
香蕉|xiāngjiāo|d|chuối|🍌|这些香蕉三块钱一斤。|Chuối này ba tệ một cân (nửa ký).
西瓜|xīguā|d|dưa hấu|🍉|夏天我喜欢吃西瓜。|Mùa hè tôi thích ăn dưa hấu.
新鲜|xīnxiān|a|tươi, tươi mới|🥬|这家超市的水果很新鲜。|Hoa quả ở siêu thị này rất tươi.
尝|cháng|v|nếm, ăn thử|👅|你尝一下我做的菜。|Bạn nếm thử món tôi nấu đi.
请客|qǐngkè|v|đãi khách, mời (trả tiền)||今天我请客，你们点菜吧。|Hôm nay tôi mời, các bạn gọi món đi.
外卖|wàimài|d|đồ ăn giao tận nơi, đồ ăn mang về|🛵|下雨了，咱们叫外卖吧。|Mưa rồi, chúng ta gọi đồ ăn về đi.
# Quần áo và đồ dùng
衬衫|chènshān|d|áo sơ mi|👔|他穿了一件白色的衬衫。|Anh ấy mặc một chiếc áo sơ mi trắng.
裙子|qúnzi|d|váy|👗|这条裙子有点儿短。|Chiếc váy này hơi ngắn.
短裤|duǎnkù|d|quần đùi, quần short|🩳|夏天他喜欢穿短裤。|Mùa hè anh ấy thích mặc quần short.
大衣|dàyī|d|áo khoác dài|🧥|外面很冷，穿上大衣吧。|Bên ngoài lạnh lắm, mặc áo khoác vào đi.
上衣|shàngyī|d|áo (mặc phần trên người)|👕|这件上衣多少钱？|Chiếc áo này bao nhiêu tiền?
雨衣|yǔyī|d|áo mưa|🌧️|骑车的时候穿雨衣很方便。|Khi đi xe đạp, mặc áo mưa rất tiện.
鞋|xié|d|giày, dép|👟|这双鞋太小了。|Đôi giày này nhỏ quá.
伞|sǎn|d|ô, dù|☂️|今天会下雨，带上伞吧。|Hôm nay sẽ mưa, mang ô theo đi.
箱子|xiāngzi|d|vali, hòm, thùng|🧳|这个箱子是谁的？|Cái vali này là của ai?
相机|xiàngjī|d|máy ảnh|📷|我想买一个新相机。|Tôi muốn mua một chiếc máy ảnh mới.
耳机|ěrjī|d|tai nghe|🎧|他坐地铁时喜欢用耳机听歌。|Khi đi tàu điện ngầm anh ấy thích đeo tai nghe nghe nhạc.
灯|dēng|d|đèn|💡|睡觉前请关灯。|Trước khi ngủ hãy tắt đèn.
空调|kōngtiáo|d|điều hòa, máy lạnh|❄️|房间里很热，开空调吧。|Trong phòng nóng quá, bật điều hòa đi.
冰箱|bīngxiāng|d|tủ lạnh|🧊|冰箱里有牛奶和鸡蛋。|Trong tủ lạnh có sữa và trứng.
洗衣机|xǐyījī|d|máy giặt|🧺|我家的洗衣机坏了。|Máy giặt nhà tôi hỏng rồi.
沙发|shāfā|d|ghế sofa|🛋️|爸爸坐在沙发上看报纸。|Bố ngồi trên sofa đọc báo.
牙刷|yáshuā|d|bàn chải đánh răng|🪥|我忘了带牙刷。|Tôi quên mang bàn chải đánh răng.
纸|zhǐ|d|giấy|📄|请把名字写在这张纸上。|Hãy viết tên lên tờ giấy này.
铅笔|qiānbǐ|d|bút chì|✏️|我没有铅笔。|Tôi không có bút chì.
笔记本|bǐjìběn|d|sổ ghi chép; máy tính xách tay|📓|我把他的号码写在笔记本上了。|Tôi ghi số của anh ấy vào sổ rồi.
报纸|bàozhǐ|d|báo giấy|📰|爸爸每天看报纸。|Bố đọc báo mỗi ngày.
礼物|lǐwù|d|quà|🎁|这是我送给你的礼物。|Đây là món quà tôi tặng bạn.
# Nhà cửa và việc nhà
房子|fángzi|d|căn nhà|🏠|他们买了一个大房子。|Họ đã mua một căn nhà lớn.
屋子|wūzi|d|căn phòng, gian nhà|🚪|屋子里没有灯。|Trong phòng không có đèn.
小区|xiǎoqū|d|khu dân cư, khu chung cư|🏘️|我们小区有一个花园。|Khu nhà chúng tôi có một vườn hoa.
花园|huāyuán|d|vườn hoa|🌷|花园里的花都开了。|Hoa trong vườn đều nở rồi.
楼梯|lóutī|d|cầu thang|🪜|电梯坏了，我们走楼梯吧。|Thang máy hỏng rồi, chúng ta đi thang bộ đi.
电梯|diàntī|d|thang máy|🛗|坐电梯到五层。|Đi thang máy lên tầng năm.
层|céng|q|tầng; lớp|🏢|我的办公室在三层。|Văn phòng của tôi ở tầng ba.
卫生间|wèishēngjiān|d|nhà vệ sinh|🚽|卫生间在左边。|Nhà vệ sinh ở bên trái.
搬|bān|v|chuyển, khiêng|📦|请帮我搬一下桌子。|Giúp tôi khiêng cái bàn một chút.
搬家|bānjiā|v|chuyển nhà|🚚|我们下个月搬家。|Tháng sau chúng tôi chuyển nhà.
打扫|dǎsǎo|v|quét dọn, dọn dẹp|🧹|周末我们一起打扫房间。|Cuối tuần chúng tôi cùng dọn phòng.
扫|sǎo|v|quét|🧹|他在门口扫雪。|Anh ấy đang quét tuyết trước cửa.
刷|shuā|v|chải, đánh (răng); quẹt (thẻ)|🪥|吃完糖要刷牙。|Ăn kẹo xong phải đánh răng.
洗澡|xǐzǎo|v|tắm|🚿|我睡觉前洗澡。|Tôi tắm trước khi ngủ.
干净|gānjìng|a|sạch sẽ|✨|你的房间真干净。|Phòng của bạn sạch thật.
脏|zāng|a|bẩn||你的衣服脏了，快去洗洗。|Quần áo bạn bẩn rồi, mau đi giặt đi.
旧|jiù|a|cũ||这辆自行车很旧。|Chiếc xe đạp này rất cũ.
放|fàng|v|đặt, để; thả||把书放在桌子上吧。|Để sách lên bàn đi.
关|guān|v|đóng; tắt|🔒|出门前别忘了关门。|Trước khi ra ngoài đừng quên đóng cửa.
丢|diū|v|làm mất; vứt||我的银行卡丢了。|Tôi làm mất thẻ ngân hàng rồi.
电|diàn|d|điện|🔌|我的手机没电了。|Điện thoại tôi hết pin rồi.
室|shì|d|phòng (dùng trong từ ghép và số phòng)||我住在三零二室。|Tôi ở phòng 302.
# Thiên nhiên và động vật
山|shān|d|núi|⛰️|那里的山很高，也很漂亮。|Núi ở đó rất cao, cũng rất đẹp.
河|hé|d|sông|🏞️|河里有很多鱼。|Dưới sông có rất nhiều cá.
海|hǎi|d|biển|🌊|我家离海很近。|Nhà tôi rất gần biển.
树|shù|d|cây|🌳|树上有两只鸟。|Trên cây có hai con chim.
草|cǎo|d|cỏ|🌿|马在河边吃草。|Con ngựa đang ăn cỏ bên bờ sông.
草地|cǎodì|d|bãi cỏ|🌱|孩子们在草地上跑。|Bọn trẻ chạy trên bãi cỏ.
环境|huánjìng|d|môi trường|🌍|这个小区的环境很好。|Môi trường của khu này rất tốt.
风|fēng|d|gió|🌬️|今天的风真大。|Hôm nay gió to thật.
刮|guā|v|thổi (gió); cạo|💨|外面刮风了。|Bên ngoài nổi gió rồi.
太阳|tàiyáng|d|mặt trời|☀️|太阳出来了。|Mặt trời ló ra rồi.
月亮|yuèliang|d|mặt trăng|🌕|今天晚上的月亮很漂亮。|Trăng tối nay rất đẹp.
开花|kāihuā|v|nở hoa|🌼|春天到了，树都开花了。|Xuân về, cây đều nở hoa.
动物|dòngwù|d|động vật|🦁|你最喜欢什么动物？|Bạn thích con vật nào nhất?
动物园|dòngwùyuán|d|vườn bách thú, sở thú|🦓|星期天我们去动物园吧。|Chủ nhật chúng ta đi sở thú nhé.
大熊猫|dàxióngmāo|d|gấu trúc|🐼|大熊猫喜欢睡觉。|Gấu trúc thích ngủ.
马|mǎ|d|con ngựa|🐴|我小时候骑过马。|Hồi nhỏ tôi từng cưỡi ngựa.
牛|niú|d|con bò; (khẩu ngữ) giỏi, đỉnh|🐮|山上有很多牛。|Trên núi có rất nhiều bò.
羊|yáng|d|con cừu, con dê|🐑|羊在草地上吃草。|Đàn cừu đang gặm cỏ trên bãi cỏ.
养|yǎng|v|nuôi|🐾|我想养一只小狗。|Tôi muốn nuôi một con chó nhỏ.
爬|pá|v|leo, trèo; bò|🧗|周末咱们去爬山吧。|Cuối tuần chúng ta đi leo núi đi.
# Mùa và ngày tháng
春天|chūntiān|d|mùa xuân|🌸|春天不冷也不热。|Mùa xuân không lạnh cũng không nóng.
夏天|xiàtiān|d|mùa hè|🌞|这里的夏天非常热。|Mùa hè ở đây vô cùng nóng.
秋天|qiūtiān|d|mùa thu|🍂|北京的秋天很漂亮。|Mùa thu Bắc Kinh rất đẹp.
冬天|dōngtiān|d|mùa đông|⛄|冬天这里常常下雪。|Mùa đông ở đây hay có tuyết.
季|jì|d|mùa; quý||这里的雨季很长。|Mùa mưa ở đây rất dài.
季节|jìjié|d|mùa|🍁|你最喜欢哪个季节？|Bạn thích mùa nào nhất?
四季|sìjì|d|bốn mùa||这个城市四季都有花。|Thành phố này bốn mùa đều có hoa.
凉快|liángkuai|a|mát mẻ|🍃|下雨以后凉快多了。|Mưa xong mát hơn nhiều.
前天|qiántiān|d|hôm kia||我前天刚从上海回来。|Hôm kia tôi vừa từ Thượng Hải về.
后天|hòutiān|d|ngày kia||后天我们有数学考试。|Ngày kia chúng tôi có bài thi toán.
前年|qiánnián|d|năm kia||他们是前年结婚的。|Họ kết hôn năm kia.
后年|hòunián|d|năm sau nữa||我女儿后年上小学。|Năm sau nữa con gái tôi vào tiểu học.
周末|zhōumò|d|cuối tuần|🎉|你周末有什么打算？|Cuối tuần bạn có dự định gì?
工作日|gōngzuòrì|d|ngày làm việc||银行工作日九点开门。|Ngày làm việc ngân hàng mở cửa lúc chín giờ.
新年|xīnnián|d|năm mới|🎆|新年快乐！|Chúc mừng năm mới!
假期|jiàqī|d|kỳ nghỉ|🏖️|假期你想去哪里玩？|Kỳ nghỉ bạn muốn đi đâu chơi?
平时|píngshí|d|ngày thường, bình thường||我平时七点起床。|Ngày thường tôi dậy lúc bảy giờ.
以前|yǐqián|d|trước đây; trước khi||我以前在上海工作。|Trước đây tôi làm việc ở Thượng Hải.
以后|yǐhòu|d|sau này; sau khi||吃饭以后不要马上跑步。|Sau khi ăn đừng chạy bộ ngay.
最近|zuìjìn|d|gần đây, dạo này||你最近忙吗？|Dạo này bạn có bận không?
最后|zuìhòu|d|cuối cùng||这是最后一个问题。|Đây là câu hỏi cuối cùng.
后来|hòulái|d|sau đó, về sau||后来，我们变成了好朋友。|Về sau, chúng tôi trở thành bạn tốt.
刚才|gāngcái|d|vừa nãy, lúc nãy||刚才谁给你打电话了？|Vừa nãy ai gọi điện cho bạn thế?
半天|bàntiān|m|nửa ngày; một lúc lâu||我找了半天也没找到。|Tôi tìm mãi mà không thấy.
# Trước sau và thường xuyên
刚|gāng|f|vừa, mới||我刚到家。|Tôi vừa về đến nhà.
刚刚|gānggāng|f|vừa mới||电影刚刚开始。|Phim vừa mới bắt đầu.
马上|mǎshàng|f|ngay, lập tức|⚡|我马上就来。|Tôi đến ngay đây.
一直|yìzhí|f|luôn, suốt; thẳng||雨一直下到晚上。|Mưa suốt đến tận tối.
总|zǒng|f|luôn, lúc nào cũng||他总说自己很忙。|Anh ấy lúc nào cũng nói mình bận.
总是|zǒngshì|f|luôn luôn, lúc nào cũng||她总是第一个到教室。|Cô ấy luôn là người đầu tiên đến lớp.
常|cháng|f|thường, hay||我们常去那个公园。|Chúng tôi hay đến công viên đó.
常常|chángcháng|f|thường xuyên||爷爷常常给我讲故事。|Ông thường kể chuyện cho tôi nghe.
先|xiān|f|trước (làm trước)||你先吃，我等一会儿。|Bạn ăn trước đi, tôi đợi một lát.
然后|ránhòu|c|sau đó, rồi||先洗手，然后吃饭。|Rửa tay trước rồi ăn cơm.
又|yòu|f|lại (đã lặp lại); vừa… vừa…||他今天又迟到了。|Hôm nay cậu ấy lại đến muộn.
才|cái|f|mới (muộn, ít)||他十点才起床。|Mười giờ anh ấy mới dậy.
终于|zhōngyú|f|cuối cùng (cũng)||考试终于结束了！|Cuối cùng kỳ thi cũng kết thúc!
突然|tūrán|a|đột nhiên, bất ngờ||外面突然下雨了。|Bên ngoài đột nhiên đổ mưa.
久|jiǔ|a|lâu||你等了多久？|Bạn đợi bao lâu rồi?
好久|hǎojiǔ|a|rất lâu||我好久没看见他了。|Lâu lắm rồi tôi không gặp anh ấy.
不久|bùjiǔ|a|không lâu||他来中国不久。|Anh ấy đến Trung Quốc chưa lâu.
直到|zhídào|v|mãi đến khi||直到晚上他才回家。|Mãi đến tối anh ấy mới về nhà.
一边|yìbiān|f|vừa… (một bên); một phía||他一边吃饭一边看手机。|Anh ấy vừa ăn cơm vừa xem điện thoại.
# Phương hướng và địa điểm
东|dōng|d|đông, phía đông|🧭|从这儿往东走。|Từ đây đi về phía đông.
西|xī|d|tây, phía tây||图书馆在学校西门。|Thư viện ở cổng tây của trường.
南|nán|d|nam, phía nam||这个房间的门向南。|Cửa của phòng này hướng nam.
北|běi|d|bắc, phía bắc||一直往北走就到了。|Cứ đi thẳng về phía bắc là tới.
东北|dōngběi|d|đông bắc; vùng Đông Bắc (Trung Quốc)||东北的冬天很长。|Mùa đông vùng Đông Bắc rất dài.
东南|dōngnán|d|đông nam||公园在城市的东南边。|Công viên ở phía đông nam thành phố.
西北|xīběi|d|tây bắc; vùng Tây Bắc||西北人爱吃面条儿。|Người vùng Tây Bắc thích ăn mì.
西南|xīnán|d|tây nam; vùng Tây Nam||大熊猫的家在中国西南。|Quê hương của gấu trúc ở vùng tây nam Trung Quốc.
东方|dōngfāng|d|phương đông||太阳从东方出来。|Mặt trời mọc từ phương đông.
西方|xīfāng|d|phương tây||很多西方人喜欢喝咖啡。|Nhiều người phương tây thích uống cà phê.
南方|nánfāng|d|miền nam|🌴|南方的冬天不太冷。|Mùa đông miền nam không lạnh lắm.
北方|běifāng|d|miền bắc|❄️|北方人过年吃饺子。|Người miền bắc ăn sủi cảo dịp Tết.
中|zhōng|d|giữa; trong||在这几个人中，他最高。|Trong mấy người này, anh ấy cao nhất.
中间|zhōngjiān|d|ở giữa||坐在中间的是我妹妹。|Người ngồi ở giữa là em gái tôi.
附近|fùjìn|d|gần đây, lân cận|📍|附近有银行吗？|Gần đây có ngân hàng không?
身边|shēnbiān|d|bên cạnh, bên mình||我身边的朋友都在学汉语。|Bạn bè quanh tôi đều đang học tiếng Trung.
面前|miànqián|d|trước mặt||他站在我面前。|Anh ấy đứng trước mặt tôi.
路边|lùbiān|d|ven đường, lề đường||路边有一家咖啡店。|Ven đường có một quán cà phê.
地方|dìfang|d|nơi, chỗ|🗺️|这个地方很安静。|Chỗ này rất yên tĩnh.
地点|dìdiǎn|d|địa điểm|📌|请告诉我见面的地点。|Hãy cho tôi biết địa điểm gặp mặt.
到处|dàochù|f|khắp nơi||公园里到处都是人。|Trong công viên chỗ nào cũng có người.
外地|wàidì|d|nơi khác, tỉnh khác||他在外地工作，很少回家。|Anh ấy làm việc ở tỉnh khác, ít khi về nhà.
以上|yǐshàng|d|trở lên, trên||六十分以上就可以。|Từ sáu mươi điểm trở lên là được.
以下|yǐxià|d|trở xuống, dưới; sau đây||六岁以下的孩子不用买票。|Trẻ dưới sáu tuổi không cần mua vé.
以外|yǐwài|d|ngoài, bên ngoài||除了数学以外，我都喜欢。|Ngoài toán ra, môn nào tôi cũng thích.
# Thành phố
城市|chéngshì|d|thành phố|🏙️|我很喜欢这个城市。|Tôi rất thích thành phố này.
市|shì|d|thành phố (đơn vị hành chính)||他住在北京市。|Anh ấy sống ở thành phố Bắc Kinh.
国家|guójiā|d|quốc gia, đất nước|🏳️|你们国家有多少人？|Đất nước bạn có bao nhiêu người?
世界|shìjiè|d|thế giới|🌐|世界上有很多种语言。|Trên thế giới có rất nhiều ngôn ngữ.
银行|yínháng|d|ngân hàng|🏦|我要去银行换钱。|Tôi phải ra ngân hàng đổi tiền.
图书馆|túshūguǎn|d|thư viện|📚|她在图书馆复习。|Cô ấy đang ôn bài ở thư viện.
公园|gōngyuán|d|công viên|🏞️|晚饭后我们去公园走走。|Ăn tối xong chúng tôi ra công viên đi dạo.
园|yuán|d|vườn (thường dùng trong từ ghép)||园里的花真漂亮。|Hoa trong vườn đẹp thật.
宾馆|bīnguǎn|d|khách sạn, nhà nghỉ|🏨|我住在这家宾馆。|Tôi ở khách sạn này.
体育馆|tǐyùguǎn|d|nhà thi đấu|🏟️|今天晚上体育馆有篮球比赛。|Tối nay nhà thi đấu có trận bóng rổ.
球场|qiúchǎng|d|sân bóng|🏟️|学校的球场很大。|Sân bóng của trường rất rộng.
办公室|bàngōngshì|d|văn phòng|🏢|办公室里有两个人在工作。|Trong văn phòng có hai người đang làm việc.
街|jiē|d|phố, đường phố|🛣️|这条街上有很多商店。|Con phố này có rất nhiều cửa hàng.
马路|mǎlù|d|đường cái, đường lớn|🛣️|过马路要小心。|Qua đường phải cẩn thận.
路口|lùkǒu|d|ngã rẽ, giao lộ|🚦|到了路口往左走。|Đến giao lộ thì đi về bên trái.
红绿灯|hónglǜdēng|d|đèn giao thông|🚦|过了红绿灯往右走。|Qua đèn giao thông thì đi về bên phải.
# Đi lại và du lịch
汽车|qìchē|d|ô tô|🚗|路上的汽车很多。|Trên đường có rất nhiều ô tô.
自行车|zìxíngchē|d|xe đạp|🚲|我骑自行车上班。|Tôi đi làm bằng xe đạp.
高铁|gāotiě|d|tàu cao tốc|🚄|坐高铁去上海很快。|Đi Thượng Hải bằng tàu cao tốc rất nhanh.
船|chuán|d|thuyền, tàu thủy|⛵|河上有一条小船。|Trên sông có một chiếc thuyền nhỏ.
辆|liàng|q|chiếc (lượng từ cho xe)||门口有一辆出租车。|Trước cửa có một chiếc taxi.
骑|qí|v|cưỡi, đi (xe đạp, xe máy, ngựa)|🚴|你会骑马吗？|Bạn biết cưỡi ngựa không?
出发|chūfā|v|xuất phát, khởi hành|🏁|我们明天早上六点出发。|Sáu giờ sáng mai chúng tôi xuất phát.
离开|líkāi|v|rời khỏi, rời xa||她离开家已经三年了。|Cô ấy xa nhà đã ba năm rồi.
起飞|qǐfēi|v|cất cánh|🛫|飞机马上就要起飞了。|Máy bay sắp cất cánh rồi.
检票|jiǎnpiào|v|soát vé|🎫|现在开始检票了。|Bây giờ bắt đầu soát vé rồi.
晚点|wǎndiǎn|v|trễ giờ (tàu, xe, máy bay)|🕒|火车晚点了半个小时。|Tàu trễ nửa tiếng.
迟到|chídào|v|đến muộn|⏰|对不起，我迟到了。|Xin lỗi, tôi đến muộn.
经过|jīngguò|v|đi qua; trải qua, sau khi||我每天都经过那家书店。|Ngày nào tôi cũng đi qua hiệu sách đó.
护照|hùzhào|d|hộ chiếu|🛂|请给我看一下您的护照。|Xin cho tôi xem hộ chiếu của ông.
行李|xíngli|d|hành lý|🧳|我的行李太多了。|Hành lý của tôi nhiều quá.
地图|dìtú|d|bản đồ|🗺️|我用手机看地图。|Tôi xem bản đồ bằng điện thoại.
方向|fāngxiàng|d|phương hướng|🧭|我们走错方向了。|Chúng ta đi sai hướng rồi.
游客|yóukè|d|du khách, khách du lịch|📸|夏天这里的游客特别多。|Mùa hè ở đây đặc biệt đông du khách.
拍照|pāizhào|v|chụp ảnh|📸|这里可以拍照吗？|Ở đây có được chụp ảnh không?
照相|zhàoxiàng|v|chụp ảnh|📷|请帮我们照相。|Nhờ bạn chụp ảnh giúp chúng tôi.
照片|zhàopiàn|d|bức ảnh|🖼️|这是我们班的照片。|Đây là ảnh của lớp chúng tôi.
照|zhào|v|chụp; soi, chiếu||我给你照一张吧。|Để tôi chụp cho bạn một tấm.
接|jiē|v|đón; nhận (điện thoại)||我去机场接朋友。|Tôi ra sân bay đón bạn.
带|dài|v|mang theo, dẫn theo|🎒|别忘了带护照。|Đừng quên mang hộ chiếu.
# Trường lớp
班级|bānjí|d|lớp học (đơn vị lớp)||我们班级有二十个女生。|Lớp chúng tôi có hai mươi bạn nữ.
年级|niánjí|d|khối lớp, năm học||我弟弟上三年级了。|Em trai tôi lên lớp ba rồi.
初中|chūzhōng|d|trường cấp hai|🏫|他们是初中同学。|Họ là bạn học cấp hai.
校园|xiàoyuán|d|khuôn viên trường|🏫|我们的校园又大又漂亮。|Khuôn viên trường chúng tôi vừa rộng vừa đẹp.
学期|xuéqī|d|học kỳ|🗓️|这个学期我有五门课。|Học kỳ này tôi có năm môn.
课本|kèběn|d|sách giáo khoa|📘|请打开课本。|Hãy mở sách giáo khoa ra.
课文|kèwén|d|bài khóa, bài đọc|📖|请大家读一遍课文。|Mời cả lớp đọc bài khóa một lượt.
词典|cídiǎn|d|từ điển (tra từ)|📕|我用手机上的词典。|Tôi dùng từ điển trên điện thoại.
字典|zìdiǎn|d|tự điển (tra chữ)|📙|这个字你可以查字典。|Chữ này bạn có thể tra tự điển.
黑板|hēibǎn|d|bảng đen||老师把句子写在黑板上。|Giáo viên viết câu lên bảng.
作业|zuòyè|d|bài tập về nhà|📝|你的作业做完了吗？|Bạn làm xong bài tập chưa?
复习|fùxí|v|ôn tập|📚|明天考试，今天要好好复习。|Mai thi rồi, hôm nay phải ôn tập cho kỹ.
练习|liànxí|v|luyện tập; bài luyện tập||我每天练习写汉字。|Ngày nào tôi cũng luyện viết chữ Hán.
练|liàn|v|luyện, tập||她在练唱歌。|Cô ấy đang tập hát.
成绩|chéngjì|d|thành tích, điểm số|💯|他的数学成绩很好。|Điểm toán của cậu ấy rất tốt.
数学|shùxué|d|toán học|➗|我觉得数学很难。|Tôi thấy môn toán rất khó.
历史|lìshǐ|d|lịch sử|🏛️|这个城市的历史很长。|Thành phố này có lịch sử lâu đời.
外语|wàiyǔ|d|ngoại ngữ|🗣️|你会说几种外语？|Bạn biết nói mấy ngoại ngữ?
语言|yǔyán|d|ngôn ngữ|💬|学习语言要多听多说。|Học ngôn ngữ phải nghe nhiều nói nhiều.
句子|jùzi|d|câu||请读一下这个句子。|Hãy đọc câu này.
句|jù|q|câu (lượng từ)||我只会说几句中文。|Tôi chỉ biết nói vài câu tiếng Trung.
笔记|bǐjì|d|ghi chép|🗒️|我可以看一下你的笔记吗？|Cho tôi xem vở ghi của bạn được không?
放学|fàngxué|v|tan trường|🔔|孩子们四点半放学。|Bọn trẻ tan trường lúc bốn rưỡi.
留学|liúxué|v|du học|🎓|她打算去中国留学。|Cô ấy định đi du học Trung Quốc.
留学生|liúxuéshēng|d|du học sinh|🧑‍🎓|我们学校有很多留学生。|Trường chúng tôi có nhiều du học sinh.
# Suy nghĩ và hiểu biết
认得|rènde|v|nhận ra, biết||你还认得我吗？|Bạn còn nhận ra tôi không?
认为|rènwéi|v|cho rằng||我认为这个办法很好。|Tôi cho rằng cách này rất hay.
以为|yǐwéi|v|tưởng rằng (hóa ra không phải)||我以为今天是星期天。|Tôi cứ tưởng hôm nay là Chủ nhật.
明白|míngbai|v|hiểu rõ; rõ ràng|💡|我明白你的意思了。|Tôi hiểu ý bạn rồi.
懂得|dǒngde|v|hiểu, biết (đạo lý, cách làm)||她懂得怎么照顾病人。|Cô ấy biết cách chăm sóc người bệnh.
清楚|qīngchu|a|rõ ràng; hiểu rõ||我听不清楚，请再说一遍。|Tôi nghe không rõ, xin nói lại lần nữa.
了解|liǎojiě|v|hiểu, tìm hiểu||我想多了解中国文化。|Tôi muốn tìm hiểu thêm về văn hóa Trung Quốc.
忘记|wàngjì|v|quên||别忘记明天的会议。|Đừng quên cuộc họp ngày mai.
记|jì|v|nhớ, ghi nhớ; ghi chép||你记一下我的电话。|Bạn ghi lại số điện thoại của tôi nhé.
决定|juédìng|v|quyết định||我们决定坐高铁去。|Chúng tôi quyết định đi tàu cao tốc.
打算|dǎsuàn|v|dự định||你打算什么时候结婚？|Bạn định khi nào kết hôn?
选|xuǎn|v|chọn||你帮我选一件衬衫吧。|Bạn chọn giúp tôi một chiếc áo sơ mi đi.
选择|xuǎnzé|v|lựa chọn; sự lựa chọn||这是我自己的选择。|Đây là lựa chọn của chính tôi.
同意|tóngyì|v|đồng ý|🤝|经理同意我休假了。|Giám đốc đã đồng ý cho tôi nghỉ phép.
愿意|yuànyì|v|bằng lòng, sẵn lòng||你愿意跟我一起去吗？|Bạn có muốn đi cùng tôi không?
注意|zhùyì|v|chú ý|⚠️|天气冷，注意身体。|Trời lạnh, chú ý giữ gìn sức khỏe.
小心|xiǎoxīn|v|cẩn thận, coi chừng|⚠️|小心，后面有车！|Cẩn thận, phía sau có xe!
发现|fāxiàn|v|phát hiện, nhận ra|🔍|我发现他没来上课。|Tôi phát hiện cậu ấy không đến lớp.
习惯|xíguàn|v|quen; thói quen||我已经习惯这里的生活了。|Tôi đã quen với cuộc sống ở đây rồi.
坚持|jiānchí|v|kiên trì||每天坚持锻炼不容易。|Kiên trì tập luyện mỗi ngày không dễ.
提高|tígāo|v|nâng cao, cải thiện|📈|我想提高汉语水平。|Tôi muốn nâng cao trình độ tiếng Trung.
水平|shuǐpíng|d|trình độ, mức||你的外语水平真高。|Trình độ ngoại ngữ của bạn cao thật.
回答|huídá|v|trả lời|🙋|谁来回答这个问题？|Ai trả lời câu hỏi này nào?
查|chá|v|tra, tìm; kiểm tra|🔎|我在网上查一下。|Để tôi tra trên mạng một chút.
# Công việc và cuộc sống
会议|huìyì|d|cuộc họp, hội nghị|📊|会议两点开始。|Cuộc họp bắt đầu lúc hai giờ.
开会|kāihuì|v|họp|👥|我们每个星期一开会。|Thứ Hai nào chúng tôi cũng họp.
办|bàn|v|làm, lo liệu (thủ tục, việc)||我要去办护照。|Tôi phải đi làm hộ chiếu.
办法|bànfǎ|d|cách, biện pháp||别担心，我有办法。|Đừng lo, tôi có cách.
干|gàn|v|làm (khẩu ngữ); đọc gān: khô||你在干什么？|Bạn đang làm gì thế?
方法|fāngfǎ|d|phương pháp||这个学习方法很有用。|Phương pháp học này rất hữu ích.
服务|fúwù|v|phục vụ, dịch vụ||这家饭店的服务很好。|Phục vụ của nhà hàng này rất tốt.
参加|cānjiā|v|tham gia||你参加明天的比赛吗？|Bạn có tham gia trận đấu ngày mai không?
完成|wánchéng|v|hoàn thành|✅|工作还没完成，我不能走。|Việc chưa xong, tôi chưa về được.
解决|jiějué|v|giải quyết||问题已经解决了。|Vấn đề đã được giải quyết rồi.
难题|nántí|d|vấn đề khó, bài toán khó||大家一起想办法解决难题。|Mọi người cùng nghĩ cách giải quyết vấn đề khó.
需要|xūyào|v|cần; nhu cầu||你需要帮忙吗？|Bạn có cần giúp không?
要求|yāoqiú|v|yêu cầu||老师要求我们每天读课文。|Giáo viên yêu cầu chúng tôi đọc bài khóa mỗi ngày.
应该|yīnggāi|v|nên, phải||你应该早一点儿睡觉。|Bạn nên ngủ sớm hơn một chút.
该|gāi|v|nên, phải; đến lúc, đến lượt||十点了，该睡觉了。|Mười giờ rồi, đến lúc đi ngủ rồi.
必须|bìxū|f|bắt buộc phải||你必须马上去医院。|Bạn phải đi bệnh viện ngay.
影响|yǐngxiǎng|v|ảnh hưởng||声音太大会影响邻居。|Ồn quá sẽ ảnh hưởng đến hàng xóm.
机会|jīhuì|d|cơ hội||这是一个很好的机会。|Đây là một cơ hội rất tốt.
发展|fāzhǎn|v|phát triển|📈|这个城市发展得很快。|Thành phố này phát triển rất nhanh.
变化|biànhuà|v|thay đổi; sự thay đổi||这几年，我们小区的变化很大。|Mấy năm nay khu nhà tôi thay đổi rất nhiều.
变|biàn|v|thay đổi, trở nên||天气变冷了。|Trời trở lạnh rồi.
变成|biànchéng|v|biến thành, trở thành||冰变成了水。|Đá đã biến thành nước.
关系|guānxì|d|quan hệ, mối liên hệ||我和同事的关系很好。|Quan hệ của tôi với đồng nghiệp rất tốt.
生活|shēnghuó|d|cuộc sống; sống||他很喜欢现在的生活。|Anh ấy rất thích cuộc sống hiện tại.
请假|qǐngjià|v|xin nghỉ phép|🙏|他感冒了，今天请假。|Anh ấy bị cảm, hôm nay xin nghỉ.
# Liên lạc và tin tức
发|fā|v|gửi, phát|📤|我给你发照片。|Tôi gửi ảnh cho bạn nhé.
收|shōu|v|nhận, thu; cất||请把桌子上的东西收一下。|Hãy dọn đồ trên bàn đi.
收到|shōudào|v|nhận được|📥|我收到你的礼物了。|Tôi nhận được quà của bạn rồi.
邮件|yóujiàn|d|email, thư từ|📧|我给经理发了一个邮件。|Tôi đã gửi một email cho giám đốc.
邮箱|yóuxiāng|d|hộp thư, địa chỉ email|📮|你的邮箱是什么？|Địa chỉ email của bạn là gì?
信|xìn|d|thư; tin|✉️|奶奶给我写了一封信。|Bà viết cho tôi một lá thư.
封|fēng|q|lá, bức (lượng từ cho thư)||我今天收到三封邮件。|Hôm nay tôi nhận được ba email.
网站|wǎngzhàn|d|trang web|🌐|这个网站可以买机票。|Trang web này mua được vé máy bay.
关注|guānzhù|v|quan tâm, theo dõi|👀|很多人关注这个新闻。|Nhiều người quan tâm đến tin này.
开机|kāijī|v|bật máy, mở nguồn|🔛|我的电脑不能开机了。|Máy tính của tôi không bật lên được nữa.
关机|guānjī|v|tắt máy|📴|他的手机关机了。|Điện thoại của anh ấy tắt máy rồi.
号码|hàomǎ|d|số (điện thoại, phòng…)|🔢|你的手机号码是多少？|Số điện thoại của bạn là bao nhiêu?
电子书|diànzǐshū|d|sách điện tử|📱|我坐地铁时常看电子书。|Tôi hay đọc sách điện tử khi đi tàu điện ngầm.
聊|liáo|v|trò chuyện, tán gẫu||我们聊了很久。|Chúng tôi trò chuyện rất lâu.
聊天儿|liáotiānr|v|nói chuyện phiếm|💬|她喜欢跟邻居聊天儿。|Cô ấy thích tán gẫu với hàng xóm.
对话|duìhuà|v|đối thoại; bài hội thoại||请听下面的对话。|Hãy nghe đoạn hội thoại sau đây.
讲|jiǎng|v|kể, nói, giảng||妈妈在给孩子讲故事。|Mẹ đang kể chuyện cho con.
听说|tīngshuō|v|nghe nói||听说你要出国了？|Nghe nói bạn sắp ra nước ngoài à?
新闻|xīnwén|d|tin tức, thời sự|📰|爷爷每天晚上看新闻。|Tối nào ông cũng xem thời sự.
声|shēng|d|tiếng, âm thanh; tiếng (lượng từ)||你走的时候告诉我一声。|Khi nào đi thì báo tôi một tiếng.
声音|shēngyīn|d|âm thanh, giọng nói|🔊|她的声音很好听。|Giọng cô ấy rất hay.
卡|kǎ|d|thẻ|💳|我忘了带卡。|Tôi quên mang thẻ.
信用卡|xìnyòngkǎ|d|thẻ tín dụng|💳|这里可以用信用卡吗？|Ở đây dùng thẻ tín dụng được không?
银行卡|yínhángkǎ|d|thẻ ngân hàng|💳|我去办一张银行卡。|Tôi đi làm một chiếc thẻ ngân hàng.
名单|míngdān|d|danh sách (tên người)|📃|名单上没有我的名字。|Trong danh sách không có tên tôi.
# Thể thao và giải trí
体育|tǐyù|d|thể thao, thể dục|🏅|我最喜欢上体育课。|Tôi thích nhất là giờ thể dục.
比赛|bǐsài|v|thi đấu; trận đấu, cuộc thi|🏆|昨天的足球比赛很好看。|Trận bóng đá hôm qua rất hay.
得分|défēn|v|ghi điểm; điểm số|🎯|他每次比赛得分都很高。|Trận nào anh ấy cũng ghi nhiều điểm.
网球|wǎngqiú|d|quần vợt|🎾|我们周末去打网球吧。|Cuối tuần chúng ta đi đánh quần vợt đi.
羽毛球|yǔmáoqiú|d|cầu lông|🏸|很多越南人喜欢打羽毛球。|Nhiều người Việt Nam thích chơi cầu lông.
运动会|yùndònghuì|d|đại hội thể thao, hội thao|🏟️|学校下周有运动会。|Tuần sau trường có hội thao.
运动员|yùndòngyuán|d|vận động viên|🏃|运动员们正在准备比赛。|Các vận động viên đang chuẩn bị thi đấu.
跳|tiào|v|nhảy|🤸|他跳得真高。|Anh ấy nhảy cao thật.
表演|biǎoyǎn|v|biểu diễn|🎭|她要在晚会上表演唱歌。|Cô ấy sẽ hát trong buổi dạ hội.
节目|jiémù|d|chương trình, tiết mục|📺|这个电视节目很有意思。|Chương trình tivi này rất thú vị.
晚会|wǎnhuì|d|dạ hội, đêm văn nghệ|🎊|你参加新年晚会吗？|Bạn có dự dạ hội năm mới không?
音乐|yīnyuè|d|âm nhạc|🎵|我一边听音乐一边跑步。|Tôi vừa nghe nhạc vừa chạy bộ.
游戏|yóuxì|d|trò chơi|🎮|弟弟在玩手机游戏。|Em trai đang chơi game trên điện thoại.
故事|gùshi|d|câu chuyện|📖|这个故事是真的吗？|Câu chuyện này có thật không?
文化|wénhuà|d|văn hóa|🏮|他对越南文化感兴趣。|Anh ấy quan tâm đến văn hóa Việt Nam.
起|qǐ|v|dậy, lên; bắt đầu||我今天起得很早。|Hôm nay tôi dậy rất sớm.
# Gặp gỡ và sự kiện
见面|jiànmiàn|v|gặp mặt|🤝|我们在车站门口见面吧。|Chúng ta gặp nhau ở cổng bến xe nhé.
遇到|yùdào|v|gặp phải, tình cờ gặp||我遇到了一个难题。|Tôi gặp phải một vấn đề khó.
遇见|yùjiàn|v|tình cờ gặp||昨天我在街上遇见了老同学。|Hôm qua tôi tình cờ gặp bạn học cũ trên phố.
欢迎|huānyíng|v|chào mừng, hoan nghênh|🎉|欢迎你来越南！|Chào mừng bạn đến Việt Nam!
做客|zuòkè|v|làm khách, đến chơi nhà||有时间来我家做客吧。|Có thời gian thì đến nhà tôi chơi nhé.
过节|guòjié|v|ăn lễ, đón lễ|🎊|你们过节吃什么？|Dịp lễ các bạn ăn gì?
节日|jiérì|d|ngày lễ|🎏|新年是一个重要的节日。|Năm mới là một ngày lễ quan trọng.
节|jié|q|tiết (học); ngày lễ||我上午有四节课。|Buổi sáng tôi có bốn tiết học.
结婚|jiéhūn|v|kết hôn|💍|他们下个月结婚。|Tháng sau họ kết hôn.
出生|chūshēng|v|ra đời, sinh ra|👶|我女儿是在上海出生的。|Con gái tôi sinh ra ở Thượng Hải.
结束|jiéshù|v|kết thúc|🏁|会议几点结束？|Mấy giờ cuộc họp kết thúc?
发生|fāshēng|v|xảy ra||这里发生了什么事？|Ở đây xảy ra chuyện gì vậy?
照顾|zhàogù|v|chăm sóc|🤱|她在家照顾孩子。|Cô ấy ở nhà chăm con.
借|jiè|v|mượn; cho mượn||我可以借一下你的笔吗？|Tôi mượn bút của bạn một chút được không?
换|huàn|v|đổi, thay|🔄|我想换一件大的。|Tôi muốn đổi cái to hơn.
分开|fēnkāi|v|tách ra, chia tay||这些衣服要分开洗。|Những quần áo này phải giặt riêng.
不见|bújiàn|v|không thấy, biến mất; không gặp||我的铅笔不见了。|Bút chì của tôi biến đâu mất rồi.
放假|fàngjià|v|được nghỉ (lễ, hè)|🏖️|我们学校七月放假。|Trường chúng tôi nghỉ hè vào tháng bảy.
休假|xiūjià|v|nghỉ phép|🌴|经理这个星期休假。|Tuần này giám đốc nghỉ phép.
来自|láizì|v|đến từ||这些留学生来自不同的国家。|Những du học sinh này đến từ các nước khác nhau.
用|yòng|v|dùng|🛠️|中国人用筷子吃饭。|Người Trung Quốc ăn cơm bằng đũa.
得到|dédào|v|đạt được, có được||他得到了这个工作机会。|Anh ấy đã có được cơ hội việc làm này.
受到|shòudào|v|nhận được, chịu (ảnh hưởng, đối xử)||这个节目受到很多人欢迎。|Chương trình này được nhiều người yêu thích.
受|shòu|v|nhận, chịu, được||王老师很受学生欢迎。|Thầy Vương rất được học sinh quý mến.
# Miêu tả
安静|ānjìng|a|yên tĩnh, im lặng|🤫|图书馆里很安静。|Trong thư viện rất yên tĩnh.
安全|ānquán|a|an toàn|🦺|晚上一个人走路不安全。|Buổi tối đi bộ một mình không an toàn.
方便|fāngbiàn|a|tiện lợi||这里坐地铁很方便。|Ở đây đi tàu điện ngầm rất tiện.
简单|jiǎndān|a|đơn giản||这个题很简单。|Câu này rất đơn giản.
容易|róngyì|a|dễ, dễ dàng||学会骑自行车很容易。|Học đi xe đạp rất dễ.
难|nán|a|khó||汉语难吗？|Tiếng Trung có khó không?
难看|nánkàn|a|xấu, khó coi||这双鞋太难看了。|Đôi giày này xấu quá.
难听|nántīng|a|khó nghe||他唱歌很难听。|Anh ấy hát dở lắm.
重要|zhòngyào|a|quan trọng|❗|健康最重要。|Sức khỏe là quan trọng nhất.
主要|zhǔyào|a|chủ yếu, chính||这个会议主要讲什么？|Cuộc họp này chủ yếu nói về gì?
有名|yǒumíng|a|nổi tiếng|🌟|这家饭馆很有名。|Quán ăn này rất nổi tiếng.
有用|yǒuyòng|a|hữu ích, có ích||这本词典很有用。|Quyển từ điển này rất hữu ích.
特别|tèbié|a|đặc biệt; rất||今天的菜特别好吃。|Món ăn hôm nay đặc biệt ngon.
一般|yìbān|a|bình thường, thông thường||这个电影很一般。|Bộ phim này rất bình thường.
一样|yíyàng|a|giống nhau, như nhau||我们的书包颜色一样。|Cặp sách của chúng tôi cùng màu.
不同|bù tóng|a|khác nhau, không giống||每个人的习惯不同。|Thói quen của mỗi người mỗi khác.
常见|cháng jiàn|a|thường gặp, phổ biến||感冒是很常见的病。|Cảm là bệnh rất thường gặp.
常用|cháng yòng|a|thường dùng||这些都是常用的汉字。|Đây đều là những chữ Hán thường dùng.
合适|héshì|a|phù hợp, vừa vặn||这双鞋大小很合适。|Đôi giày này cỡ rất vừa.
短|duǎn|a|ngắn||他的头发很短。|Tóc anh ấy rất ngắn.
老|lǎo|a|già; cũ, lâu năm; (đứng trước họ để gọi thân mật)||我们是老朋友了。|Chúng tôi là bạn lâu năm rồi.
蓝|lán|a|xanh da trời, xanh lam|🔵|她穿着一条蓝裙子。|Cô ấy mặc một chiếc váy xanh.
黄色|huángsè|d|màu vàng|🟡|那个黄色的包是我的。|Cái túi màu vàng kia là của tôi.
大小|dàxiǎo|d|kích cỡ, độ lớn||这两个房间大小一样。|Hai căn phòng này rộng bằng nhau.
差|chà|a|kém; thiếu, còn (kém giờ)||我的数学很差。|Tôi rất kém toán.
# Số lượng và đơn vị
斤|jīn|q|cân Trung Quốc (nửa ký)|⚖️|我买了两斤苹果。|Tôi đã mua hai cân táo (một ký).
公斤|gōngjīn|q|ki-lô-gam, cân|⚖️|这个箱子有二十公斤。|Cái vali này nặng hai mươi cân.
角|jiǎo|q|hào (1/10 tệ)|🪙|这个本子五块八角。|Quyển vở này năm tệ tám hào.
毛|máo|q|hào (khẩu ngữ); lông|🪙|一共三块五毛。|Tổng cộng ba tệ rưỡi.
米|mǐ|q|mét|📏|前面一百米有个超市。|Phía trước một trăm mét có một siêu thị.
页|yè|q|trang|📄|请打开课本第二十页。|Hãy mở sách trang hai mươi.
张|zhāng|q|tờ, tấm, chiếc (vật có mặt phẳng); mở ra|🎫|我要两张电影票。|Tôi muốn hai vé xem phim.
种|zhǒng|q|loại, thứ; đọc zhòng: trồng||这种水果我没吃过。|Loại quả này tôi chưa ăn bao giờ.
双|shuāng|q|đôi (giày, đũa)|🧦|请给我一双筷子。|Cho tôi một đôi đũa.
段|duàn|q|đoạn, quãng||这段时间我特别忙。|Thời gian này tôi đặc biệt bận.
遍|biàn|q|lần, lượt (từ đầu đến cuối)||这本书我看了三遍。|Quyển sách này tôi đã đọc ba lần.
刻|kè|q|khắc, 15 phút; khắc (chữ)|🕒|现在七点一刻。|Bây giờ là bảy giờ mười lăm.
把|bǎ|p|(giới từ đưa tân ngữ lên trước động từ); chiếc (ghế, ô)||请把门关上。|Hãy đóng cửa lại.
加|jiā|v|thêm; cộng|➕|咖啡里要加糖吗？|Cà phê có cho đường không?
好多|hǎoduō|m|rất nhiều, bao nhiêu là||公园里有好多花。|Trong công viên có bao nhiêu là hoa.
一共|yígòng|f|tổng cộng|🧮|这些东西一共多少钱？|Những thứ này tổng cộng bao nhiêu tiền?
# Mức độ và phỏng đoán
更|gèng|f|càng, hơn nữa||今天比昨天更热。|Hôm nay còn nóng hơn hôm qua.
极|jí|f|cực kỳ||这个菜好吃极了！|Món này ngon cực kỳ!
挺|tǐng|f|khá, rất (khẩu ngữ)||这件衬衫挺好看的。|Chiếc áo sơ mi này khá đẹp.
比较|bǐjiào|f|tương đối, khá; so sánh||我比较喜欢喝茶。|Tôi thích uống trà hơn.
几乎|jīhū|f|hầu như, gần như||我几乎每天都做饭。|Hầu như ngày nào tôi cũng nấu ăn.
差不多|chàbuduō|a|gần như, xấp xỉ, tương tự||他们两个差不多高。|Hai người họ cao gần bằng nhau.
大概|dàgài|f|khoảng, có lẽ||从这儿到机场大概要一个小时。|Từ đây đến sân bay mất khoảng một tiếng.
好像|hǎoxiàng|f|hình như, dường như||他好像不太高兴。|Hình như anh ấy không vui lắm.
像|xiàng|v|giống, giống như||他长得很像爸爸。|Cậu ấy trông rất giống bố.
一定|yídìng|f|nhất định, chắc chắn||我明天一定来。|Ngày mai tôi nhất định đến.
当然|dāngrán|f|đương nhiên||我当然愿意帮你。|Tôi đương nhiên sẵn lòng giúp bạn.
其实|qíshí|f|thực ra||其实我也不知道。|Thực ra tôi cũng không biết.
最好|zuìhǎo|f|tốt nhất là, nên||你最好先问一下老师。|Tốt nhất bạn nên hỏi giáo viên trước.
只能|zhǐ néng|f|chỉ có thể, đành||没有车了，我们只能走路。|Hết xe rồi, chúng ta đành đi bộ.
只是|zhǐshì|f|chỉ là; nhưng mà||别担心，只是小感冒。|Đừng lo, chỉ là cảm nhẹ thôi.
不用|búyòng|f|không cần||明天不用上班。|Ngày mai không cần đi làm.
不行|bùxíng|v|không được; không ổn, kém|🙅|今天不行，明天可以吗？|Hôm nay không được, ngày mai được không?
行|xíng|v|được, ổn; đọc háng: hàng, dòng|👌|行，就这样吧。|Được, cứ thế nhé.
可|kě|f|(nhấn mạnh) thật, quả là; nhưng||这件事可不简单。|Chuyện này không đơn giản đâu.
看来|kànlái|v|xem ra, có vẻ||看来今天要下雨。|Xem ra hôm nay sắp mưa.
试|shì|v|thử|🧪|这件大衣我可以试一下吗？|Tôi thử chiếc áo khoác này được không?
# Nối câu và quan hệ
不但|búdàn|c|không những||他不但会唱歌，而且会跳舞。|Anh ấy không những biết hát mà còn biết nhảy.
而且|érqiě|c|hơn nữa, mà còn||这家店很近，而且很便宜。|Cửa hàng này gần, hơn nữa lại rẻ.
或|huò|c|hoặc||你可以打电话或发邮件。|Bạn có thể gọi điện hoặc gửi email.
或者|huòzhě|c|hoặc, hoặc là||周六或者周日都可以。|Thứ Bảy hoặc Chủ nhật đều được.
可是|kěshì|c|nhưng||我想去，可是没有时间。|Tôi muốn đi nhưng không có thời gian.
如果|rúguǒ|c|nếu||如果下雨，我们就不去了。|Nếu mưa thì chúng ta không đi nữa.
的话|dehuà|u|nếu (đặt cuối vế câu)||有时间的话，给我打个电话。|Nếu có thời gian thì gọi cho tôi nhé.
只要|zhǐyào|c|chỉ cần||只要努力，就能学好汉语。|Chỉ cần cố gắng là có thể học tốt tiếng Trung.
只有|zhǐyǒu|c|chỉ có, chỉ khi||只有多练习，才能提高水平。|Chỉ có luyện tập nhiều mới nâng cao được trình độ.
除了|chúle|p|ngoài, trừ||除了小明，大家都来了。|Trừ Tiểu Minh, mọi người đều đến rồi.
为|wèi|p|vì, cho; đọc wéi: làm, là||妈妈为我们准备了晚饭。|Mẹ đã chuẩn bị bữa tối cho chúng tôi.
为了|wèile|p|để, vì (mục đích)||为了健康，他每天跑步。|Để khỏe mạnh, ngày nào anh ấy cũng chạy bộ.
关于|guānyú|p|về, liên quan đến||我在看一本关于历史的书。|Tôi đang đọc một quyển sách về lịch sử.
有关|yǒuguān|v|có liên quan, về||这件事跟他有关。|Chuyện này có liên quan đến anh ấy.
根据|gēnjù|p|căn cứ vào, dựa theo||根据地图，银行就在附近。|Theo bản đồ thì ngân hàng ở ngay gần đây.
被|bèi|p|bị, được||我的自行车被借走了。|Xe đạp của tôi bị mượn mất rồi.
向|xiàng|p|hướng về, với; hướng về phía||请向前看。|Hãy nhìn về phía trước.
越|yuè|f|càng (越…越…: càng… càng…)||雨越下越大了。|Mưa càng lúc càng to.
比如|bǐrú|v|ví dụ như||我喜欢运动，比如跑步和游泳。|Tôi thích thể thao, ví dụ như chạy bộ và bơi.
别的|biéde|r|cái khác, khác||你还要别的吗？|Bạn còn cần gì khác không?
其他|qítā|r|khác, còn lại||其他人去哪儿了？|Những người khác đi đâu rồi?
怎样|zěnyàng|r|thế nào, ra sao||怎样才能学好外语？|Làm thế nào mới học tốt ngoại ngữ?
怎么办|zěnme bàn|r|làm thế nào, làm sao bây giờ|🤷|护照丢了，怎么办？|Mất hộ chiếu rồi, làm sao bây giờ?
一块儿|yíkuàir|f|cùng nhau (khẩu ngữ)||咱们一块儿去吧。|Chúng mình cùng đi đi.
子|zi|x|(hậu tố tạo danh từ, như 桌子, 杯子)||这张桌子很干净。|Cái bàn này rất sạch.
`

// Taught here before HSK 3.0 and not in the levels above. Learners may still have to review them, so a line may only move to a level.
export const FORMER = `
北京|Běijīng|d|Bắc Kinh|🏯|我住在北京。|Tôi sống ở Bắc Kinh.
小姐|xiǎojiě|d|cô (xưng hô)|👩‍💼|李小姐，请坐。|Cô Lý, mời ngồi.
白|bái|a|trắng|⚪|她穿白衣服。|Cô ấy mặc áo trắng.
唱歌|chànggē|v|hát|🎤|她喜欢唱歌。|Cô ấy thích hát.
打篮球|dǎ lánqiú|v|chơi bóng rổ|🏀|他每天下午打篮球。|Chiều nào anh ấy cũng chơi bóng rổ.
第一|dì yī|m|thứ nhất, đầu tiên|🥇|这是我第一次来中国。|Đây là lần đầu tiên tôi đến Trung Quốc.
服务员|fúwùyuán|d|nhân viên phục vụ|🧑‍🍳|服务员，我要一杯茶。|Phục vụ ơi, cho tôi một cốc trà.
公共汽车|gōnggòng qìchē|d|xe buýt|🚌|我坐公共汽车上班。|Tôi đi làm bằng xe buýt.
黑|hēi|a|đen|⚫|我有一只黑猫。|Tôi có một con mèo đen.
红|hóng|a|đỏ|🔴|我喜欢红苹果。|Tôi thích táo đỏ.
火车站|huǒchēzhàn|d|ga tàu hỏa|🚉|火车站离这儿远吗？|Ga tàu cách đây xa không?
面条|miàntiáo|d|mì sợi|🍜|我中午吃面条。|Buổi trưa tôi ăn mì.
踢足球|tī zúqiú|v|đá bóng|⚽|我们下午去踢足球吧。|Chiều nay chúng ta đi đá bóng đi.
羊肉|yángròu|d|thịt cừu, thịt dê|🍖|我不吃羊肉。|Tôi không ăn thịt cừu.
`
