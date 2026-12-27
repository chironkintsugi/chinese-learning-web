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

export const HSK4 = `
# Gia đình và các thế hệ
父母|fùmǔ|d|bố mẹ|👪|我每个周末都去看父母。|Cuối tuần nào tôi cũng về thăm bố mẹ.
父亲|fùqīn|d|cha, bố (trang trọng)|👨|他的父亲是一位律师。|Cha anh ấy là một luật sư.
母亲|mǔqīn|d|mẹ (trang trọng)|👩|母亲给了我很多鼓励。|Mẹ đã động viên tôi rất nhiều.
父子|fùzǐ|d|cha con (cha và con trai)|👨‍👦|父子俩都喜欢踢足球。|Hai cha con đều thích đá bóng.
父女|fùnǚ|d|cha con (cha và con gái)|👨‍👧|父女俩一起去看电影了。|Hai cha con cùng nhau đi xem phim rồi.
母子|mǔzǐ|d|mẹ con (mẹ và con trai)|👩‍👦|母子俩长得很像。|Hai mẹ con trông rất giống nhau.
母女|mǔnǚ|d|mẹ con (mẹ và con gái)|👩‍👧|母女俩正在商量晚饭吃什么。|Hai mẹ con đang bàn xem tối ăn gì.
兄弟|xiōngdì|d|anh em trai|👬|他们兄弟三个都很高。|Ba anh em họ đều rất cao.
孙子|sūnzi|d|cháu trai (con của con trai)|👦|奶奶每天送孙子上学。|Ngày nào bà cũng đưa cháu trai đi học.
孙女|sūnnǚ|d|cháu gái (con của con trai)|👧|他的孙女今年考上了大学。|Năm nay cháu gái ông ấy đỗ đại học.
亲戚|qīnqi|d|họ hàng|👨‍👩‍👧‍👦|过年的时候，亲戚们都来我家做客。|Dịp Tết, họ hàng đều đến nhà tôi chơi.
家庭|jiātíng|d|gia đình (đơn vị xã hội)|🏡|她有一个幸福的家庭。|Cô ấy có một gia đình hạnh phúc.
家长|jiāzhǎng|d|phụ huynh||今天下午学校要开家长会。|Chiều nay trường họp phụ huynh.
家乡|jiāxiāng|d|quê hương|🏞️|我的家乡在越南南部。|Quê tôi ở miền Nam Việt Nam.
老家|lǎojiā|d|quê, quê gốc|🏠|你老家在哪个省？|Quê bạn ở tỉnh nào?
儿童|értóng|d|trẻ em, nhi đồng|🧒|这本书很适合儿童阅读。|Quyển sách này rất hợp cho trẻ em đọc.
少年|shàonián|d|thiếu niên|👦|这个少年的钢琴弹得真好。|Cậu thiếu niên này chơi đàn piano hay thật.
青年|qīngnián|d|thanh niên|🧑|很多青年来大城市工作。|Nhiều thanh niên đến thành phố lớn làm việc.
中年|zhōngnián|d|trung niên|🧔|来了一位中年男士。|Có một người đàn ông trung niên đến.
老年|lǎonián|d|tuổi già, cao tuổi|🧓|老年人要注意身体健康。|Người cao tuổi phải chú ý sức khỏe.
童年|tóngnián|d|tuổi thơ|🪁|我的童年是在农村过的。|Tuổi thơ của tôi trôi qua ở nông thôn.
姑娘|gūniang|d|cô gái|👧|那个姑娘唱歌真好听。|Cô gái kia hát hay thật.
小伙子|xiǎohuǒzi|d|chàng trai, thanh niên|👦|这个小伙子又高又帅。|Chàng trai này vừa cao vừa đẹp trai.
# Con người và nghề nghiệp
男士|nánshì|d|quý ông, nam giới (lịch sự)|🤵|这双男士皮鞋现在打折。|Đôi giày da nam này đang giảm giá.
男性|nánxìng|d|nam giới|♂️|我们公司男性比较多。|Công ty chúng tôi nhiều nam giới hơn.
女性|nǚxìng|d|nữ giới, phụ nữ|♀️|越来越多的女性喜欢健身。|Ngày càng nhiều phụ nữ thích tập thể hình.
性别|xìngbié|d|giới tính|🚻|请写上您的姓名和性别。|Xin hãy ghi họ tên và giới tính của ông/bà.
年龄|niánlíng|d|tuổi tác|🎂|学习跟年龄没有关系。|Học tập không liên quan đến tuổi tác.
律师|lǜshī|d|luật sư|⚖️|你最好先问问律师。|Tốt nhất bạn nên hỏi luật sư trước.
护士|hùshi|d|y tá|👩‍⚕️|护士正在给孩子打针。|Y tá đang tiêm cho đứa bé.
大夫|dàifu|d|bác sĩ (khẩu ngữ)|👨‍⚕️|大夫，我的病严重吗？|Bác sĩ ơi, bệnh của tôi có nặng không?
记者|jìzhě|d|phóng viên, nhà báo|🎤|很多记者来参加这次活动。|Nhiều phóng viên đến dự sự kiện lần này.
警察|jǐngchá|d|cảnh sát, công an|👮|钱包丢了，快去找警察。|Mất ví rồi, mau đi tìm cảnh sát.
交警|jiāojǐng|d|cảnh sát giao thông|👮‍♂️|路口有两个交警。|Ở giao lộ có hai cảnh sát giao thông.
工人|gōngrén|d|công nhân|👷|这个工厂有八百名工人。|Nhà máy này có tám trăm công nhân.
厨师|chúshī|d|đầu bếp|👨‍🍳|这家餐厅的厨师很有名。|Đầu bếp của nhà hàng này rất nổi tiếng.
导游|dǎoyóu|d|hướng dẫn viên du lịch|🚩|我们的导游会说三种语言。|Hướng dẫn viên của chúng tôi biết ba thứ tiếng.
教师|jiàoshī|d|giáo viên (văn viết)|👩‍🏫|她想成为一名教师。|Cô ấy muốn trở thành một giáo viên.
教授|jiàoshòu|d|giáo sư|🧑‍🏫|这位教授研究中国历史。|Vị giáo sư này nghiên cứu lịch sử Trung Quốc.
教练|jiàoliàn|d|huấn luyện viên|📣|教练对我们要求很严格。|Huấn luyện viên yêu cầu rất nghiêm khắc với chúng tôi.
演员|yǎnyuán|d|diễn viên|🎭|这个电影的演员都很年轻。|Diễn viên của bộ phim này đều rất trẻ.
歌手|gēshǒu|d|ca sĩ|🎤|你最喜欢哪个歌手？|Bạn thích ca sĩ nào nhất?
作家|zuòjiā|d|nhà văn|✍️|这位作家写过二十本小说。|Nhà văn này đã viết hai mươi cuốn tiểu thuyết.
作者|zuòzhě|d|tác giả|🖋️|这篇文章的作者是谁？|Tác giả của bài viết này là ai?
读者|dúzhě|d|độc giả, bạn đọc|📖|这本杂志有很多年轻读者。|Tạp chí này có nhiều độc giả trẻ.
师傅|shīfu|d|bác, chú (gọi thợ, tài xế); sư phụ|🧑‍🔧|师傅，去火车站要多长时间？|Bác tài ơi, đến ga tàu mất bao lâu?
售票员|shòupiàoyuán|d|nhân viên bán vé|🎫|您可以问一下售票员。|Ông có thể hỏi nhân viên bán vé.
者|zhě|x|(hậu tố chỉ người: người đọc, người học…)||这个网站是为汉语学习者准备的。|Trang web này dành cho người học tiếng Trung.
# Tính cách
性格|xìnggé|d|tính cách||他们俩的性格完全不同。|Tính cách hai người họ hoàn toàn khác nhau.
脾气|píqi|d|tính khí, tính nóng nảy|😤|经理的脾气不太好。|Tính khí của giám đốc không tốt lắm.
活泼|huópō|a|hoạt bát, sôi nổi|🤸|她是一个活泼的女孩儿。|Cô ấy là một cô gái hoạt bát.
幽默|yōumò|a|hài hước|😄|我们老师又聪明又幽默。|Thầy chúng tôi vừa thông minh vừa hài hước.
诚实|chéngshí|a|thành thật, trung thực||做人要诚实。|Làm người phải trung thực.
勇敢|yǒnggǎn|a|dũng cảm|🦸|别怕，勇敢一点儿！|Đừng sợ, dũng cảm lên!
骄傲|jiāo'ào|a|tự hào; kiêu ngạo||父母为你感到骄傲。|Bố mẹ tự hào về bạn.
害羞|hàixiū|a|xấu hổ, nhút nhát|😳|他很害羞，不敢跟女生说话。|Cậu ấy rất nhút nhát, không dám nói chuyện với con gái.
冷静|lěngjìng|a|bình tĩnh||遇到问题要冷静。|Gặp vấn đề phải bình tĩnh.
耐心|nàixīn|a|kiên nhẫn; sự kiên nhẫn||她对孩子很有耐心。|Cô ấy rất kiên nhẫn với trẻ con.
细心|xìxīn|a|cẩn thận, tỉ mỉ||护士的工作需要细心。|Công việc y tá cần sự tỉ mỉ.
粗心|cūxīn|a|cẩu thả, bất cẩn||这次考试我太粗心了。|Bài thi lần này tôi bất cẩn quá.
仔细|zǐxì|a|kỹ, kỹ càng|🔎|请仔细检查一遍。|Hãy kiểm tra kỹ lại một lượt.
懒|lǎn|a|lười|🦥|我弟弟太懒了，什么都不愿意做。|Em trai tôi lười quá, chẳng chịu làm gì.
笨|bèn|a|ngốc, vụng về||这个办法太笨了。|Cách này ngốc quá.
自信|zìxìn|a|tự tin|💪|说汉语的时候要自信。|Khi nói tiếng Trung phải tự tin.
信心|xìnxīn|d|lòng tin, sự tự tin||我对这次比赛有信心。|Tôi có lòng tin vào trận đấu lần này.
友好|yǒuhǎo|a|thân thiện|🤗|这里的人对外国人很友好。|Người ở đây rất thân thiện với người nước ngoài.
积极|jījí|a|tích cực, hăng hái||同学们都积极回答问题。|Các bạn học sinh đều hăng hái trả lời câu hỏi.
优秀|yōuxiù|a|xuất sắc, ưu tú|🏅|他是我们学校最优秀的学生。|Cậu ấy là học sinh xuất sắc nhất trường tôi.
优点|yōudiǎn|d|ưu điểm|👍|每个人都有自己的优点。|Ai cũng có ưu điểm của mình.
缺点|quēdiǎn|d|khuyết điểm|👎|他的缺点是没有耐心。|Khuyết điểm của anh ấy là thiếu kiên nhẫn.
礼貌|lǐmào|a|lễ phép, lịch sự; phép lịch sự||这样说话不太礼貌。|Nói như vậy không được lịch sự lắm.
客气|kèqi|a|khách sáo, lịch sự||都是朋友，别客气。|Đều là bạn bè cả, đừng khách sáo.
帅|shuài|a|đẹp trai|😎|你穿这件外套真帅！|Bạn mặc chiếc áo khoác này đẹp trai thật!
棒|bàng|a|giỏi, tuyệt|👏|你做得真棒！|Bạn làm giỏi lắm!
# Cảm xúc
感情|gǎnqíng|d|tình cảm|💞|他们夫妻的感情很好。|Tình cảm vợ chồng họ rất tốt.
爱情|àiqíng|d|tình yêu|❤️|这是一个关于爱情的故事。|Đây là một câu chuyện về tình yêu.
友情|yǒuqíng|d|tình bạn|🤝|我们的友情已经有十年了。|Tình bạn của chúng tôi đã được mười năm.
友谊|yǒuyì|d|tình hữu nghị, tình bạn|🤝|祝我们的友谊越来越深。|Chúc tình bạn của chúng ta ngày càng sâu đậm.
心情|xīnqíng|d|tâm trạng|🙂|下雨天我的心情不好。|Trời mưa tâm trạng tôi không tốt.
幸福|xìngfú|a|hạnh phúc|🥰|祝你们永远幸福！|Chúc hai bạn mãi mãi hạnh phúc!
愉快|yúkuài|a|vui vẻ, thoải mái|😊|祝您旅行愉快！|Chúc ông đi du lịch vui vẻ!
激动|jīdòng|a|xúc động, kích động||听到好消息，她激动得哭了。|Nghe tin vui, cô ấy xúc động phát khóc.
兴奋|xīngfèn|a|phấn khích, hào hứng|🤩|明天要去旅行，孩子们很兴奋。|Mai được đi du lịch, bọn trẻ rất phấn khích.
感动|gǎndòng|a|cảm động|🥹|这部电影让人很感动。|Bộ phim này khiến người ta rất cảm động.
感人|gǎnrén|a|cảm động (gây xúc động)||这个故事真感人。|Câu chuyện này thật cảm động.
紧张|jǐnzhāng|a|căng thẳng, hồi hộp|😰|第一次面试，我有点儿紧张。|Lần đầu phỏng vấn, tôi hơi hồi hộp.
轻松|qīngsōng|a|nhẹ nhõm, thoải mái|😌|考完试，大家都很轻松。|Thi xong, ai cũng nhẹ nhõm.
放松|fàngsōng|v|thư giãn, thả lỏng|🧘|周末应该放松一下。|Cuối tuần nên thư giãn một chút.
烦恼|fánnǎo|a|phiền não, buồn phiền||别为这件小事烦恼。|Đừng buồn phiền vì chuyện nhỏ này.
烦|fán|a|bực, phiền; làm phiền|😣|别烦我，我正忙着呢。|Đừng làm phiền tôi, tôi đang bận.
伤心|shāngxīn|a|đau lòng, buồn|💔|小狗死了，她非常伤心。|Con chó nhỏ chết, cô ấy vô cùng đau lòng.
难受|nánshòu|a|khó chịu; buồn|🤢|我感冒了，全身难受。|Tôi bị cảm, khắp người khó chịu.
失望|shīwàng|a|thất vọng|😞|考试没通过，他很失望。|Thi không đỗ, anh ấy rất thất vọng.
后悔|hòuhuǐ|v|hối hận||我后悔没有听你的话。|Tôi hối hận vì đã không nghe lời bạn.
羡慕|xiànmù|v|ngưỡng mộ, ghen tị (tích cực)||我真羡慕你有这么好的工作。|Tôi thật ghen tị vì bạn có công việc tốt thế.
讨厌|tǎoyàn|v|ghét; đáng ghét|😒|我讨厌下雨天。|Tôi ghét trời mưa.
吃惊|chījīng|v|ngạc nhiên, giật mình|😲|听到这个消息，大家都很吃惊。|Nghe tin này, mọi người đều rất ngạc nhiên.
无聊|wúliáo|a|buồn chán, nhạt nhẽo|🥱|一个人在家太无聊了。|Ở nhà một mình chán quá.
得意|déyì|a|đắc ý, tự mãn|😏|他赢了比赛，非常得意。|Anh ấy thắng trận, vô cùng đắc ý.
受不了|shòubuliǎo|v|không chịu nổi|😫|天气太热了，我受不了了。|Trời nóng quá, tôi chịu không nổi nữa.
# Cơ thể
鼻子|bízi|d|mũi|👃|她的鼻子很高。|Mũi cô ấy rất cao.
胳膊|gēbo|d|cánh tay|💪|我的胳膊有点儿疼。|Cánh tay tôi hơi đau.
肚子|dùzi|d|bụng|🤰|我肚子饿了。|Bụng tôi đói rồi.
皮肤|pífū|d|da|🧴|太阳太大，对皮肤不好。|Nắng to quá, không tốt cho da.
血|xiě|d|máu (cũng đọc xuè)|🩸|你的手流血了！|Tay bạn chảy máu rồi!
汗|hàn|d|mồ hôi|💦|跑完步，他一身都是汗。|Chạy bộ xong, người anh ấy đầy mồ hôi.
全身|quánshēn|d|toàn thân, khắp người||爬完山，我全身都疼。|Leo núi xong, tôi đau khắp người.
身|shēn|d|thân, người; bộ (lượng từ cho quần áo)||她穿了一身新衣服。|Cô ấy mặc một bộ quần áo mới.
体温|tǐwēn|d|nhiệt độ cơ thể|🌡️|先量一下体温吧。|Đo nhiệt độ trước đã nhé.
体重|tǐzhòng|d|cân nặng|⚖️|他的体重是七十公斤。|Cân nặng của anh ấy là bảy mươi cân.
体检|tǐjiǎn|v|khám sức khỏe tổng quát|🩺|公司每年安排大家体检。|Mỗi năm công ty sắp xếp cho mọi người khám sức khỏe.
力气|lìqi|d|sức lực|💪|我累得没有力气说话了。|Tôi mệt đến mức không còn sức nói chuyện.
咳嗽|késou|v|ho|😷|他咳嗽得很厉害。|Anh ấy ho rất nặng.
咳|ké|v|ho||我咳了一个晚上，没睡好。|Tôi ho cả đêm, ngủ không ngon.
打针|dǎzhēn|v|tiêm|💉|我从小就怕打针。|Tôi sợ tiêm từ nhỏ.
头痛|tóutòng|a|đau đầu; nhức đầu (vì chuyện khó)|🤕|这个问题让人头痛。|Vấn đề này khiến người ta đau đầu.
痛|tòng|a|đau|🤕|我的腿很痛，走不了路。|Chân tôi rất đau, không đi được.
受伤|shòushāng|v|bị thương|🤕|他踢球的时候受伤了。|Anh ấy bị thương khi đá bóng.
困|kùn|a|buồn ngủ|😪|我困了，想去睡觉。|Tôi buồn ngủ rồi, muốn đi ngủ.
醒|xǐng|v|tỉnh, thức giấc|👀|我今天早上五点就醒了。|Sáng nay mới năm giờ tôi đã tỉnh.
躺|tǎng|v|nằm|🛌|他躺在床上看手机。|Anh ấy nằm trên giường xem điện thoại.
梦|mèng|d|giấc mơ|💭|昨天晚上我做了一个好梦。|Tối qua tôi mơ một giấc mơ đẹp.
做梦|zuòmèng|v|nằm mơ|💤|我常常做梦回到童年。|Tôi thường mơ thấy mình trở về tuổi thơ.
死|sǐ|v|chết; (đứng sau tính từ) chết đi được|💀|这棵树已经死了。|Cái cây này đã chết rồi.
# Món ăn và đồ uống
食物|shíwù|d|thức ăn|🍱|冰箱里没有食物了。|Trong tủ lạnh hết thức ăn rồi.
食品|shípǐn|d|thực phẩm|🥫|食品安全非常重要。|An toàn thực phẩm vô cùng quan trọng.
美食|měishí|d|món ngon, ẩm thực|🍲|来越南一定要尝尝当地的美食。|Đến Việt Nam nhất định phải nếm thử món ngon địa phương.
小吃|xiǎochī|d|món ăn vặt, quà vặt|🍢|这条街上有各种小吃。|Con phố này có đủ loại quà vặt.
零食|língshí|d|đồ ăn vặt|🍿|别吃太多零食，要吃饭了。|Đừng ăn nhiều đồ ăn vặt quá, sắp ăn cơm rồi.
快餐|kuàicān|d|đồ ăn nhanh|🍔|他中午总是吃快餐。|Buổi trưa anh ấy toàn ăn đồ ăn nhanh.
早餐|zǎocān|d|bữa sáng|🥐|酒店提供免费早餐。|Khách sạn có bữa sáng miễn phí.
午餐|wǔcān|d|bữa trưa|🍱|午餐时间是十二点到一点。|Giờ ăn trưa là từ mười hai giờ đến một giờ.
晚餐|wǎncān|d|bữa tối|🍽️|我们在餐厅吃了一顿浪漫的晚餐。|Chúng tôi đã ăn một bữa tối lãng mạn ở nhà hàng.
中餐|zhōngcān|d|món ăn Trung Quốc|🥡|很多外国人喜欢吃中餐。|Nhiều người nước ngoài thích ăn món Trung Quốc.
馒头|mántou|d|bánh màn thầu|🥯|北方人常吃馒头。|Người miền bắc hay ăn màn thầu.
饼干|bǐnggān|d|bánh quy|🍪|盒子里还有几块饼干。|Trong hộp còn mấy cái bánh quy.
月饼|yuèbing|d|bánh trung thu|🥮|公司给每个人都送了月饼。|Công ty tặng bánh trung thu cho mọi người.
巧克力|qiǎokèlì|d|sô-cô-la|🍫|孩子们都喜欢吃巧克力。|Trẻ con đều thích ăn sô-cô-la.
汤|tāng|d|canh, súp|🍲|这个汤太咸了。|Canh này mặn quá.
西红柿|xīhóngshì|d|cà chua|🍅|我会做西红柿鸡蛋汤。|Tôi biết nấu canh cà chua trứng.
葡萄|pútao|d|nho|🍇|这些葡萄又大又甜。|Nho này vừa to vừa ngọt.
果汁|guǒzhī|d|nước ép hoa quả|🧃|孩子们喜欢喝果汁。|Trẻ con thích uống nước ép.
汽水|qìshuǐ|d|nước ngọt có ga|🥤|少喝汽水，多喝水。|Uống ít nước ngọt có ga thôi, uống nhiều nước vào.
酸奶|suānnǎi|d|sữa chua|🥛|我每天吃一个酸奶。|Mỗi ngày tôi ăn một hộp sữa chua.
茶叶|cháyè|d|lá trà, chè|🍃|这种茶叶很贵。|Loại chè này rất đắt.
白酒|báijiǔ|d|rượu trắng|🍶|爷爷喜欢喝一点儿白酒。|Ông thích uống một chút rượu trắng.
葡萄酒|pútaojiǔ|d|rượu vang|🍷|晚餐的时候，我们喝了一点儿葡萄酒。|Bữa tối chúng tôi uống một chút rượu vang.
# Nấu nướng và mùi vị
厨房|chúfáng|d|nhà bếp|🍳|妈妈在厨房里做饭。|Mẹ đang nấu cơm trong bếp.
味道|wèidào|d|mùi vị|👅|这个菜的味道怎么样？|Món này mùi vị thế nào?
味|wèi|d|vị, mùi||房间里有烟味，开一下窗吧。|Trong phòng có mùi thuốc lá, mở cửa sổ ra đi.
酸|suān|a|chua; mỏi|🍋|这个苹果有点儿酸。|Quả táo này hơi chua.
苦|kǔ|a|đắng; khổ|☕|这种药很苦。|Loại thuốc này rất đắng.
辣|là|a|cay|🌶️|你能吃辣的吗？|Bạn ăn cay được không?
咸|xián|a|mặn|🧂|菜太咸了，少放一点儿盐。|Món ăn mặn quá, cho ít muối thôi.
香|xiāng|a|thơm|🌸|妈妈做的饭真香。|Cơm mẹ nấu thơm thật.
鲜|xiān|a|tươi; ngọt nước (vị)||这个鱼汤很鲜。|Canh cá này rất ngọt nước.
凉|liáng|a|mát, nguội|🧊|快吃吧，菜要凉了。|Ăn nhanh đi, thức ăn sắp nguội rồi.
熟|shú|a|chín; quen thuộc (cũng đọc shóu)||肉还没熟，再等一会儿。|Thịt chưa chín, đợi thêm một lát.
盐|yán|d|muối|🧂|汤里忘了放盐。|Quên cho muối vào canh rồi.
油|yóu|d|dầu, mỡ; dầu (nhiên liệu)|🛢️|这个菜的油太多了。|Món này nhiều dầu quá.
刀|dāo|d|dao|🔪|小心，这把刀很快。|Cẩn thận, con dao này rất sắc.
烤|kǎo|v|nướng|🍖|我们周末去公园烤肉吧。|Cuối tuần chúng ta ra công viên nướng thịt đi.
闻|wén|v|ngửi|👃|你闻一下，这花真香。|Bạn ngửi thử xem, hoa này thơm thật.
干杯|gānbēi|v|cạn ly|🥂|为了我们的友谊，干杯！|Vì tình bạn của chúng ta, cạn ly!
餐厅|cāntīng|d|nhà hàng, phòng ăn|🍽️|这家餐厅的座位很少。|Nhà hàng này ít chỗ ngồi.
食堂|shítáng|d|nhà ăn, căng tin|🍛|学校食堂的饭很便宜。|Cơm ở nhà ăn trường rất rẻ.
顿|dùn|q|bữa (ăn); trận (mắng)||我们一起吃顿饭吧。|Chúng ta cùng ăn một bữa nhé.
聚餐|jùcān|v|liên hoan, tụ tập ăn uống|🥘|今天晚上部门聚餐。|Tối nay phòng ban liên hoan.
结账|jiézhàng|v|thanh toán, tính tiền|🧾|服务员，我们要结账。|Phục vụ ơi, cho chúng tôi tính tiền.
# Quần áo và vật dụng
外套|wàitào|d|áo khoác|🧥|外面降温了，穿上外套吧。|Bên ngoài trở lạnh rồi, mặc áo khoác vào đi.
毛衣|máoyī|d|áo len|🧶|奶奶给我做了一件毛衣。|Bà đan cho tôi một chiếc áo len.
帽子|màozi|d|mũ, nón|🧢|他戴着一个黑色的帽子。|Anh ấy đội một chiếc mũ đen.
袜子|wàzi|d|tất, vớ|🧦|这双袜子破了。|Đôi tất này rách rồi.
皮鞋|píxié|d|giày da|👞|面试的时候最好穿皮鞋。|Khi phỏng vấn tốt nhất nên đi giày da.
眼镜|yǎnjìng|d|kính mắt|👓|我的眼镜放在哪儿了？|Kính của tôi để đâu rồi?
戴|dài|v|đeo, đội|🕶️|她今天戴了一块新手表。|Hôm nay cô ấy đeo một chiếc đồng hồ mới.
脱|tuō|v|cởi|👕|进门以前请脱鞋。|Trước khi vào nhà xin cởi giày.
背包|bēibāo|d|ba lô|🎒|他的背包很重。|Ba lô của anh ấy rất nặng.
袋子|dàizi|d|túi (đựng đồ)|🛍️|请给我一个袋子。|Cho tôi một cái túi.
盒子|hézi|d|cái hộp|📦|这个盒子里装的是什么？|Trong cái hộp này đựng gì?
桶|tǒng|d|xô, thùng|🪣|桶里的水满了。|Nước trong xô đầy rồi.
毛巾|máojīn|d|khăn mặt, khăn tắm|🧖|酒店提供毛巾和牙刷。|Khách sạn có sẵn khăn và bàn chải đánh răng.
牙膏|yágāo|d|kem đánh răng|🪥|牙膏用完了，去买一个吧。|Hết kem đánh răng rồi, đi mua một tuýp đi.
纸巾|zhǐjīn|d|khăn giấy|🧻|你有纸巾吗？|Bạn có khăn giấy không?
镜子|jìngzi|d|gương|🪞|她每天出门前都要照镜子。|Ngày nào cô ấy cũng soi gương trước khi ra ngoài.
钥匙|yàoshi|d|chìa khóa|🔑|我忘了带钥匙，进不了门。|Tôi quên mang chìa khóa, không vào nhà được.
家具|jiājù|d|đồ nội thất|🛋️|他们买了很多新家具。|Họ đã mua nhiều đồ nội thất mới.
塑料|sùliào|d|nhựa|♻️|少用塑料袋子，保护环境。|Hạn chế dùng túi nhựa, bảo vệ môi trường.
鲜花|xiānhuā|d|hoa tươi|💐|他买了一些鲜花送给母亲。|Anh ấy mua ít hoa tươi tặng mẹ.
钢琴|gāngqín|d|đàn piano|🎹|她从六岁开始学钢琴。|Cô ấy học piano từ năm sáu tuổi.
琴|qín|d|đàn|🎸|他每天练两个小时琴。|Mỗi ngày anh ấy tập đàn hai tiếng.
# Nhà ở và việc nhà
房东|fángdōng|d|chủ nhà (cho thuê)|🧑‍💼|房东同意降低房租了。|Chủ nhà đồng ý giảm tiền thuê rồi.
房租|fángzū|d|tiền thuê nhà|🏠|这里的房租太高了。|Tiền thuê nhà ở đây cao quá.
租|zū|v|thuê|🔑|我想在学校附近租房子。|Tôi muốn thuê nhà gần trường.
出租|chūzū|v|cho thuê|🏷️|这个房子出租吗？|Căn nhà này có cho thuê không?
客厅|kètīng|d|phòng khách|🛋️|客厅里有一张大沙发。|Trong phòng khách có một chiếc sofa lớn.
窗户|chuānghu|d|cửa sổ|🪟|请把窗户打开，太热了。|Mở cửa sổ ra giúp tôi, nóng quá.
窗|chuāng|d|cửa sổ|🪟|窗外有一棵大树。|Ngoài cửa sổ có một cái cây to.
院子|yuànzi|d|sân, sân vườn|🏡|孩子们在院子里玩。|Bọn trẻ đang chơi trong sân.
厕所|cèsuǒ|d|nhà vệ sinh|🚽|请问，厕所在哪儿？|Xin hỏi, nhà vệ sinh ở đâu?
垃圾|lājī|d|rác|🗑️|出门的时候把垃圾带走。|Lúc ra ngoài mang rác đi nhé.
扔|rēng|v|vứt, ném|🚮|别把垃圾扔在地上。|Đừng vứt rác xuống đất.
收拾|shōushi|v|dọn dẹp, thu xếp|🧳|快收拾行李，我们要出发了。|Mau thu xếp hành lý, chúng ta sắp đi rồi.
整理|zhěnglǐ|v|sắp xếp, chỉnh lý|🗂️|我周末整理了一下房间。|Cuối tuần tôi đã sắp xếp lại phòng.
擦|cā|v|lau, chùi|🧽|吃完饭请把桌子擦干净。|Ăn xong hãy lau sạch bàn.
挂|guà|v|treo; cúp (máy)|🖼️|把大衣挂在门后吧。|Treo áo khoác sau cửa đi.
修理|xiūlǐ|v|sửa chữa|🔧|空调坏了，要找人修理。|Điều hòa hỏng rồi, phải tìm người sửa.
修|xiū|v|sửa|🛠️|他会修自行车。|Anh ấy biết sửa xe đạp.
干活儿|gànhuór|v|làm việc (khẩu ngữ, việc tay chân)|🧹|别玩手机了，快来干活儿！|Đừng nghịch điện thoại nữa, mau lại làm việc!
卫生|wèishēng|a|vệ sinh, sạch sẽ|🧼|路边的小吃不太卫生。|Đồ ăn vặt ven đường không vệ sinh lắm.
乱|luàn|a|lộn xộn, bừa bộn|🌀|你的房间太乱了。|Phòng của bạn bừa bộn quá.
破|pò|a|rách, vỡ, hỏng||杯子破了，小心手。|Cốc vỡ rồi, cẩn thận tay.
# Thi cử và bằng cấp
高考|gāokǎo|d|kỳ thi đại học (Trung Quốc)|📝|他正在努力准备高考。|Cậu ấy đang cố gắng ôn thi đại học.
报考|bàokǎo|v|đăng ký dự thi||你打算报考哪个大学？|Bạn định thi vào trường đại học nào?
报名|bàomíng|v|đăng ký, ghi danh|🖊️|我已经报名参加汉语考试了。|Tôi đã đăng ký thi tiếng Trung rồi.
笔试|bǐshì|v|thi viết|✏️|笔试通过以后才能参加面试。|Qua thi viết rồi mới được dự phỏng vấn.
面试|miànshì|v|phỏng vấn; thi vấn đáp|💼|我明天上午有一个面试。|Sáng mai tôi có một buổi phỏng vấn.
考生|kǎoshēng|d|thí sinh|🧑‍🎓|考生不能带手机进教室。|Thí sinh không được mang điện thoại vào phòng thi.
试题|shìtí|d|đề thi, câu hỏi thi|📄|今年的试题比去年难。|Đề thi năm nay khó hơn năm ngoái.
分数|fēnshù|d|điểm số|💯|分数不是最重要的。|Điểm số không phải là quan trọng nhất.
合格|hégé|a|đạt yêu cầu, đủ tiêu chuẩn|✅|这次考试六十分才合格。|Bài thi này sáu mươi điểm mới đạt.
答案|dá'àn|d|đáp án, câu trả lời|✔️|这个题的答案是什么？|Đáp án của câu này là gì?
答|dá|v|trả lời, đáp||这个问题我不会答。|Câu hỏi này tôi không biết trả lời.
正确|zhèngquè|a|đúng, chính xác|✅|请选出正确的答案。|Hãy chọn đáp án đúng.
错误|cuòwù|a|sai; lỗi sai|❌|这篇作文里有五个错误。|Trong bài văn này có năm lỗi sai.
毕业|bìyè|v|tốt nghiệp|🎓|你大学毕业以后想做什么？|Tốt nghiệp đại học xong bạn muốn làm gì?
毕业生|bìyèshēng|d|sinh viên (học sinh) tốt nghiệp|🎓|今年的毕业生比去年多。|Sinh viên tốt nghiệp năm nay nhiều hơn năm ngoái.
本科|běnkē|d|bậc đại học (cử nhân)||她本科学的是经济。|Bậc đại học cô ấy học kinh tế.
研究生|yánjiūshēng|d|học viên cao học, nghiên cứu sinh|🧑‍🔬|我打算考研究生。|Tôi định thi cao học.
硕士|shuòshì|d|thạc sĩ|🎓|她正在读硕士。|Cô ấy đang học thạc sĩ.
博士|bóshì|d|tiến sĩ|🎓|他是一位年轻的博士。|Anh ấy là một tiến sĩ trẻ.
入学|rùxué|v|nhập học|🏫|新学生九月一号入学。|Tân sinh viên nhập học ngày 1 tháng 9.
学费|xuéfèi|d|học phí|💵|这个学校的学费不高。|Học phí trường này không cao.
奖学金|jiǎngxuéjīn|d|học bổng|🏅|他拿到了去中国留学的奖学金。|Anh ấy nhận được học bổng du học Trung Quốc.
学院|xuéyuàn|d|học viện, khoa|🏛️|我们学院有三百多名学生。|Khoa chúng tôi có hơn ba trăm sinh viên.
院长|yuànzhǎng|d|viện trưởng, trưởng khoa; giám đốc bệnh viện||这位是我们学院的院长。|Đây là trưởng khoa của chúng tôi.
专业|zhuānyè|d|chuyên ngành; chuyên nghiệp||你大学学的是什么专业？|Đại học bạn học chuyên ngành gì?
# Lớp học và bài vở
课堂|kètáng|d|lớp học, giờ học|🏫|课堂上要认真听讲。|Trong giờ học phải chăm chú nghe giảng.
课程|kèchéng|d|khóa học, chương trình học|📚|这个课程一共有十二节课。|Khóa học này có tổng cộng mười hai buổi.
功课|gōngkè|d|bài vở, bài tập|📒|做完功课才能看电视。|Làm xong bài tập mới được xem tivi.
教学|jiàoxué|d|việc dạy học, giảng dạy||这位老师的教学方法很有意思。|Phương pháp giảng dạy của giáo viên này rất thú vị.
教育|jiàoyù|d|giáo dục|🎓|家庭教育对孩子非常重要。|Giáo dục gia đình vô cùng quan trọng với trẻ.
预习|yùxí|v|chuẩn bị bài trước, xem bài trước||上课以前请预习一下课文。|Trước khi lên lớp hãy xem trước bài khóa.
自习|zìxí|v|tự học (giờ tự học)||晚上我们在教室里自习。|Buổi tối chúng tôi tự học trong lớp.
自学|zìxué|v|tự học (không có thầy)||他的汉语是自学的。|Tiếng Trung của anh ấy là tự học.
期中|qīzhōng|d|giữa kỳ||下周有期中考试。|Tuần sau có thi giữa kỳ.
期末|qīmò|d|cuối kỳ||期末考试结束后就放假。|Thi cuối kỳ xong là được nghỉ.
寒假|hánjià|d|nghỉ đông|⛄|寒假我要回老家过年。|Nghỉ đông tôi về quê ăn Tết.
暑假|shǔjià|d|nghỉ hè|🏖️|暑假你有什么计划？|Nghỉ hè bạn có kế hoạch gì?
点名|diǎnmíng|v|điểm danh, gọi tên|📋|老师每次上课都点名。|Buổi học nào thầy cũng điểm danh.
师生|shīshēng|d|thầy trò|👩‍🏫|学校的师生都参加了运动会。|Thầy trò trong trường đều tham gia hội thao.
操场|cāochǎng|d|sân trường, sân vận động|🏃|同学们在操场上跑步。|Các bạn học sinh chạy bộ trên sân trường.
小组|xiǎozǔ|d|nhóm nhỏ|👥|我们四个人一个小组。|Bốn người chúng tôi một nhóm.
组|zǔ|d|nhóm, tổ|👥|老师把我们分为三个组。|Thầy chia chúng tôi thành ba nhóm.
讨论|tǎolùn|v|thảo luận|💬|请大家讨论一下这个问题。|Mời mọi người thảo luận vấn đề này.
总结|zǒngjié|v|tổng kết|📝|老师总结了今天的重点。|Thầy đã tổng kết những điểm chính hôm nay.
重点|zhòngdiǎn|d|trọng điểm, điểm chính|📌|这节课的重点是语法。|Trọng tâm của buổi học này là ngữ pháp.
举例|jǔlì|v|nêu ví dụ||请举例说明。|Hãy nêu ví dụ minh họa.
例子|lìzi|d|ví dụ||我给大家举个例子。|Tôi nêu cho mọi người một ví dụ.
表扬|biǎoyáng|v|khen ngợi|👏|老师表扬了我的作文。|Thầy đã khen bài văn của tôi.
批评|pīpíng|v|phê bình||他因为迟到被老师批评了。|Cậu ấy bị thầy phê bình vì đến muộn.
# Ngôn ngữ và viết lách
词语|cíyǔ|d|từ ngữ|🔤|请用这些词语写句子。|Hãy dùng những từ này để viết câu.
语法|yǔfǎ|d|ngữ pháp|📐|汉语的语法不太难。|Ngữ pháp tiếng Trung không khó lắm.
口语|kǒuyǔ|d|khẩu ngữ, kỹ năng nói|🗣️|我想提高口语水平。|Tôi muốn nâng cao trình độ nói.
听力|tīnglì|d|kỹ năng nghe|👂|多听广播能提高听力。|Nghe đài nhiều có thể cải thiện kỹ năng nghe.
阅读|yuèdú|v|đọc (hiểu)|📖|她有睡前阅读的习惯。|Cô ấy có thói quen đọc sách trước khi ngủ.
作文|zuòwén|d|bài văn, tập làm văn|✍️|这篇作文写得很好。|Bài văn này viết rất hay.
文章|wénzhāng|d|bài viết, bài văn|📰|我在网上看到一篇有趣的文章。|Tôi đọc được một bài viết thú vị trên mạng.
篇|piān|q|bài (lượng từ cho bài viết)|📄|这篇小说只有五页。|Truyện này chỉ có năm trang.
文字|wénzì|d|chữ viết, văn tự||这种文字已经没人认识了。|Loại chữ này không còn ai biết đọc nữa.
普通话|pǔtōnghuà|d|tiếng phổ thông|🗣️|来北京以后，他的普通话越来越好。|Từ khi đến Bắc Kinh, tiếng phổ thông của anh ấy ngày càng tốt.
流利|liúlì|a|lưu loát, trôi chảy||她能说一口流利的汉语。|Cô ấy nói tiếng Trung rất lưu loát.
标准|biāozhǔn|a|chuẩn; tiêu chuẩn||他的普通话很标准。|Tiếng phổ thông của anh ấy rất chuẩn.
翻译|fānyì|v|dịch; phiên dịch viên|🌐|请帮我把这个句子翻译一下。|Dịch giúp tôi câu này với.
知识|zhīshi|d|kiến thức|🧠|看书能学到很多知识。|Đọc sách học được nhiều kiến thức.
日记|rìjì|d|nhật ký|📔|她每天睡觉前都写日记。|Tối nào trước khi ngủ cô ấy cũng viết nhật ký.
小说|xiǎoshuō|d|tiểu thuyết, truyện|📚|这本小说太精彩了。|Cuốn tiểu thuyết này hay quá.
杂志|zázhì|d|tạp chí|📰|我在飞机上看了一本杂志。|Tôi đã đọc một cuốn tạp chí trên máy bay.
作品|zuòpǐn|d|tác phẩm|🖼️|这是他最著名的作品。|Đây là tác phẩm nổi tiếng nhất của ông ấy.
笑话|xiàohua|d|truyện cười; cười nhạo|😂|他给我们讲了一个笑话。|Anh ấy kể cho chúng tôi một câu chuyện cười.
内容|nèiróng|d|nội dung||这本书的内容很丰富。|Nội dung cuốn sách này rất phong phú.
例如|lìrú|v|ví dụ như||我喜欢很多运动，例如网球和排球。|Tôi thích nhiều môn thể thao, ví dụ như quần vợt và bóng chuyền.
解释|jiěshì|v|giải thích||你能解释一下这个词吗？|Bạn giải thích từ này được không?
说明|shuōmíng|v|giải thích, chứng tỏ; bản thuyết minh||这说明他很努力。|Điều này chứng tỏ anh ấy rất chăm chỉ.
说法|shuōfǎ|d|cách nói||这种说法不对。|Cách nói này không đúng.
# Công việc và công ty
办公|bàngōng|v|làm việc (văn phòng)|💻|今天经理在家办公。|Hôm nay giám đốc làm việc ở nhà.
办理|bànlǐ|v|làm (thủ tục), giải quyết|📑|请到一楼办理入住。|Xin xuống tầng một làm thủ tục nhận phòng.
办事|bànshì|v|làm việc, lo việc||他出去办事了，下午回来。|Anh ấy ra ngoài lo việc, chiều về.
单位|dānwèi|d|cơ quan, đơn vị|🏢|你在哪个单位工作？|Bạn làm ở cơ quan nào?
部门|bùmén|d|bộ phận, phòng ban|🏢|我们部门有十五个人。|Phòng ban chúng tôi có mười lăm người.
出差|chūchāi|v|đi công tác|🧳|爸爸去北京出差了。|Bố đi công tác Bắc Kinh rồi.
加班|jiābān|v|làm thêm giờ, tăng ca|🌙|最近他每天都加班。|Dạo này ngày nào anh ấy cũng tăng ca.
打工|dǎgōng|v|làm thuê, làm thêm|🧑‍🍳|他暑假在餐厅打工。|Nghỉ hè cậu ấy làm thêm ở nhà hàng.
工资|gōngzī|d|tiền lương|💰|这个工作工资高，但是很累。|Công việc này lương cao nhưng rất mệt.
奖金|jiǎngjīn|d|tiền thưởng|🧧|年底公司会发奖金。|Cuối năm công ty sẽ phát tiền thưởng.
收入|shōurù|d|thu nhập|💵|他的收入比以前高了一倍。|Thu nhập của anh ấy cao gấp đôi trước đây.
招聘|zhāopìn|v|tuyển dụng|📢|我们公司正在招聘翻译。|Công ty chúng tôi đang tuyển phiên dịch.
应聘|yìngpìn|v|ứng tuyển|📄|有二十多人来应聘这个工作。|Có hơn hai mươi người đến ứng tuyển công việc này.
职业|zhíyè|d|nghề nghiệp|💼|你理想的职业是什么？|Nghề nghiệp lý tưởng của bạn là gì?
经验|jīngyàn|d|kinh nghiệm||他的工作经验很丰富。|Anh ấy có kinh nghiệm làm việc rất phong phú.
负责|fùzé|v|phụ trách; có trách nhiệm||这件事由我负责。|Việc này do tôi phụ trách.
负责人|fùzérén|d|người phụ trách|👤|请问，谁是这里的负责人？|Xin hỏi, ai là người phụ trách ở đây?
责任|zérèn|d|trách nhiệm||保护环境是每个人的责任。|Bảo vệ môi trường là trách nhiệm của mỗi người.
人员|rényuán|d|nhân viên, nhân sự||工作人员正在检查安全。|Nhân viên đang kiểm tra an toàn.
任务|rènwu|d|nhiệm vụ|📋|我们提前完成了任务。|Chúng tôi đã hoàn thành nhiệm vụ trước hạn.
管理|guǎnlǐ|v|quản lý||他负责管理这个酒店。|Anh ấy phụ trách quản lý khách sạn này.
管|guǎn|v|quản, trông coi; lo||你别管我，我自己会做。|Bạn đừng lo cho tôi, tôi tự làm được.
文件|wénjiàn|d|tài liệu, tệp|📁|请把这份文件打印出来。|Hãy in tài liệu này ra.
资料|zīliào|d|tài liệu, tư liệu|🗃️|我在图书馆找到了很多资料。|Tôi tìm được nhiều tài liệu ở thư viện.
打印|dǎyìn|v|in|🖨️|我要打印五页资料。|Tôi muốn in năm trang tài liệu.
打印机|dǎyìnjī|d|máy in|🖨️|办公室的打印机又坏了。|Máy in ở văn phòng lại hỏng rồi.
复印|fùyìn|v|phô-tô, sao chụp|📠|请帮我复印一下身份证。|Phô-tô giúp tôi chứng minh thư.
# Kế hoạch và thực hiện
计划|jìhuà|d|kế hoạch; lên kế hoạch|🗓️|我们的计划有变化。|Kế hoạch của chúng ta có thay đổi.
安排|ānpái|v|sắp xếp||经理给我安排了新的工作。|Giám đốc đã sắp xếp công việc mới cho tôi.
目标|mùbiāo|d|mục tiêu|🎯|我今年的目标是学好汉语。|Mục tiêu năm nay của tôi là học tốt tiếng Trung.
目的|mùdì|d|mục đích||你学习汉语的目的是什么？|Mục đích học tiếng Trung của bạn là gì?
理想|lǐxiǎng|d|lý tưởng, ước mơ||他的理想是当一名医生。|Ước mơ của anh ấy là làm bác sĩ.
梦想|mèngxiǎng|d|ước mơ; mơ ước|🌠|她的梦想是成为一名歌手。|Ước mơ của cô ấy là trở thành ca sĩ.
进行|jìnxíng|v|tiến hành||比赛正在进行。|Trận đấu đang diễn ra.
继续|jìxù|v|tiếp tục|▶️|大家先休息一会儿，然后继续工作。|Mọi người nghỉ một lát rồi làm việc tiếp.
成功|chénggōng|v|thành công|🏆|只要坚持，你一定会成功。|Chỉ cần kiên trì, bạn nhất định sẽ thành công.
失败|shībài|v|thất bại||别怕失败，再试一次。|Đừng sợ thất bại, thử lại lần nữa đi.
放弃|fàngqì|v|từ bỏ, bỏ cuộc|🏳️|他从来没有想过放弃。|Anh ấy chưa bao giờ nghĩ đến bỏ cuộc.
改变|gǎibiàn|v|thay đổi||这本书改变了我的看法。|Cuốn sách này đã thay đổi cách nhìn của tôi.
改|gǎi|v|sửa, đổi||会议的时间改了。|Giờ họp đổi rồi.
提前|tíqián|v|sớm hơn, trước hạn||请提前半个小时到机场。|Hãy đến sân bay sớm nửa tiếng.
推迟|tuīchí|v|hoãn, dời lại|⏳|因为下雨，比赛推迟了。|Vì mưa nên trận đấu bị hoãn.
取消|qǔxiāo|v|hủy bỏ|🚫|今天的航班都取消了。|Các chuyến bay hôm nay đều bị hủy.
按时|ànshí|f|đúng giờ, đúng hạn|⏰|药要按时吃。|Thuốc phải uống đúng giờ.
按照|ànzhào|p|theo, dựa theo||请按照顺序坐好。|Hãy ngồi theo thứ tự.
按|àn|p|theo; ấn, bấm||我们按计划出发。|Chúng tôi xuất phát theo kế hoạch.
准时|zhǔnshí|a|đúng giờ|🕘|他每天准时上班。|Ngày nào anh ấy cũng đi làm đúng giờ.
顺利|shùnlì|a|thuận lợi, suôn sẻ||祝你面试顺利！|Chúc bạn phỏng vấn suôn sẻ!
顺序|shùnxù|d|thứ tự|🔢|这些词语的顺序不对。|Thứ tự của những từ này không đúng.
过程|guòchéng|d|quá trình||学习是一个很长的过程。|Học tập là một quá trình dài.
结果|jiéguǒ|d|kết quả; kết cục là||考试结果下周出来。|Tuần sau có kết quả thi.
效果|xiàoguǒ|d|hiệu quả||这种药的效果很好。|Hiệu quả của loại thuốc này rất tốt.
完全|wánquán|f|hoàn toàn||我完全同意你的看法。|Tôi hoàn toàn đồng ý với ý kiến của bạn.
做法|zuòfǎ|d|cách làm||这个菜的做法很简单。|Cách làm món này rất đơn giản.
方式|fāngshì|d|phương thức, cách||每个人的生活方式不同。|Lối sống của mỗi người mỗi khác.
# Thành tích và nỗ lực
取得|qǔdé|v|đạt được||他在比赛中取得了好成绩。|Anh ấy đạt thành tích tốt trong cuộc thi.
获得|huòdé|v|giành được, nhận được|🏅|这部电影获得了很多奖。|Bộ phim này giành được nhiều giải thưởng.
获取|huòqǔ|v|thu được, lấy được||人们通过互联网获取信息。|Mọi người lấy thông tin qua internet.
获奖|huòjiǎng|v|đoạt giải|🏆|听说你获奖了，祝贺你！|Nghe nói bạn đoạt giải, chúc mừng bạn!
奖|jiǎng|d|giải thưởng|🏆|他唱歌得过奖。|Anh ấy từng được giải ca hát.
达到|dádào|v|đạt đến||他的汉语达到了很高的水平。|Tiếng Trung của anh ấy đạt trình độ rất cao.
赢|yíng|v|thắng|🥇|昨天的比赛谁赢了？|Trận đấu hôm qua ai thắng?
赢得|yíngdé|v|giành được||他的表现赢得了大家的尊重。|Biểu hiện của anh ấy giành được sự tôn trọng của mọi người.
输|shū|v|thua|😞|我们队输了两个球。|Đội tôi thua hai bàn.
打败|dǎbài|v|đánh bại||他们打败了去年的第一名。|Họ đã đánh bại đội nhất năm ngoái.
竞争|jìngzhēng|v|cạnh tranh||现在找工作竞争很大。|Bây giờ xin việc cạnh tranh rất lớn.
能力|nénglì|d|năng lực, khả năng||他的工作能力很强。|Năng lực làm việc của anh ấy rất giỏi.
能够|nénggòu|v|có thể||我希望能够再见到你。|Tôi hy vọng có thể gặp lại bạn.
加油|jiāyóu|v|cố lên; đổ xăng|📣|加油，你一定可以的！|Cố lên, bạn nhất định làm được!
鼓励|gǔlì|v|khích lệ, động viên||老师常常鼓励我们多说汉语。|Thầy thường động viên chúng tôi nói tiếng Trung nhiều hơn.
支持|zhīchí|v|ủng hộ||父母很支持我的决定。|Bố mẹ rất ủng hộ quyết định của tôi.
祝贺|zhùhè|v|chúc mừng|🎉|祝贺你找到了新工作！|Chúc mừng bạn tìm được việc mới!
祝|zhù|v|chúc|🎊|祝你生日快乐！|Chúc bạn sinh nhật vui vẻ!
压力|yālì|d|áp lực|😰|最近我的压力很大。|Dạo này áp lực của tôi rất lớn.
困难|kùnnan|d|khó khăn; khó||有困难就告诉我。|Có khó khăn gì cứ nói với tôi.
辛苦|xīnkǔ|a|vất vả||大家辛苦了，休息一下吧。|Mọi người vất vả rồi, nghỉ một chút đi.
条件|tiáojiàn|d|điều kiện||那里的生活条件不太好。|Điều kiện sống ở đó không tốt lắm.
基础|jīchǔ|d|nền tảng, cơ sở||他的汉语基础很好。|Nền tảng tiếng Trung của anh ấy rất tốt.
积累|jīlěi|v|tích lũy||经验需要慢慢积累。|Kinh nghiệm cần tích lũy từ từ.
关键|guānjiàn|d|mấu chốt; then chốt|🔑|学好外语的关键是坚持。|Mấu chốt để học tốt ngoại ngữ là kiên trì.
表现|biǎoxiàn|v|thể hiện; biểu hiện||你今天在课堂上表现得很好。|Hôm nay bạn thể hiện rất tốt trong giờ học.
# Giao thông
交通|jiāotōng|d|giao thông|🚦|这里的交通很方便。|Giao thông ở đây rất thuận tiện.
道路|dàolù|d|đường sá, con đường|🛣️|下雪天，道路很危险。|Ngày tuyết rơi, đường sá rất nguy hiểm.
公路|gōnglù|d|đường quốc lộ, đường ô tô|🛣️|这条公路通往海边。|Con đường này dẫn ra bờ biển.
街道|jiēdào|d|đường phố|🏙️|这里的街道非常干净。|Đường phố ở đây vô cùng sạch sẽ.
十字路口|shízì lùkǒu|d|ngã tư|🚦|在前面的十字路口往右转。|Đến ngã tư phía trước thì rẽ phải.
桥|qiáo|d|cây cầu|🌉|河上有一座很老的桥。|Trên sông có một cây cầu rất cổ.
动车|dòngchē|d|tàu nhanh (loại tàu cao tốc)|🚅|坐动车去只要两个小时。|Đi tàu nhanh chỉ mất hai tiếng.
电动车|diàndòngchē|d|xe điện|🛵|我每天骑电动车上班。|Hằng ngày tôi đi làm bằng xe điện.
大巴|dàbā|d|xe buýt lớn, xe khách|🚌|我们坐大巴去机场。|Chúng tôi đi xe khách ra sân bay.
车速|chēsù|d|tốc độ xe|🚗|下雨了，车速慢一点儿。|Mưa rồi, đi xe chậm lại chút.
车位|chēwèi|d|chỗ đỗ xe|🅿️|这儿没有车位了。|Ở đây hết chỗ đỗ xe rồi.
停|tíng|v|dừng, ngừng|🛑|雨停了，我们走吧。|Mưa tạnh rồi, chúng ta đi thôi.
停车|tíngchē|v|đỗ xe, dừng xe|🅿️|这里不能停车。|Ở đây không được đỗ xe.
停车场|tíngchēchǎng|d|bãi đỗ xe|🅿️|商场底下有停车场。|Dưới trung tâm thương mại có bãi đỗ xe.
加油站|jiāyóuzhàn|d|trạm xăng|⛽|前面有加油站吗？|Phía trước có trạm xăng không?
堵车|dǔchē|v|tắc đường|🚗|路上堵车，我可能晚到。|Đường đang tắc, có thể tôi đến muộn.
乘坐|chéngzuò|v|đi (phương tiện) (trang trọng)|🚇|很多人乘坐地铁上班。|Nhiều người đi làm bằng tàu điện ngầm.
乘|chéng|v|đi (phương tiện); nhân (toán)||我们乘飞机去上海。|Chúng tôi đi máy bay đến Thượng Hải.
乘客|chéngkè|d|hành khách|🧍|请各位乘客注意安全。|Xin quý hành khách chú ý an toàn.
换乘|huànchéng|v|chuyển tuyến, đổi tàu xe|🔁|你要在下一站换乘二号地铁。|Bạn phải đổi sang tàu điện ngầm số 2 ở trạm tiếp theo.
高速|gāosù|a|tốc độ cao; (đường) cao tốc|🛣️|走高速公路比较快。|Đi đường cao tốc nhanh hơn.
公里|gōnglǐ|q|ki-lô-mét|📏|我家离公司五公里。|Nhà tôi cách công ty năm cây số.
距离|jùlí|d|khoảng cách; cách||两个城市的距离很远。|Khoảng cách giữa hai thành phố rất xa.
转|zhuǎn|v|rẽ, chuyển; đọc zhuàn: quay, xoay|↪️|前面路口往左转。|Đến ngã rẽ phía trước thì rẽ trái.
趟|tàng|q|chuyến, lượt đi||我明天要去一趟银行。|Mai tôi phải ra ngân hàng một chuyến.
# Du lịch và sân bay
旅行|lǚxíng|v|du lịch, đi chơi xa|🧳|他喜欢一个人旅行。|Anh ấy thích đi du lịch một mình.
度假|dùjià|v|đi nghỉ|🏖️|他们去海边度假了。|Họ đi nghỉ ở biển rồi.
出行|chūxíng|v|đi lại, đi ra ngoài||节日出行的人特别多。|Dịp lễ người đi lại đặc biệt đông.
外出|wàichū|v|đi ra ngoài||天气太冷，减少外出。|Trời lạnh quá, hạn chế ra ngoài.
游玩|yóuwán|v|đi chơi, tham quan||周末很多人来公园游玩。|Cuối tuần nhiều người đến công viên chơi.
参观|cānguān|v|tham quan|🏛️|我们上午参观了一个工厂。|Buổi sáng chúng tôi đã tham quan một nhà máy.
景点|jǐngdiǎn|d|điểm tham quan|🗼|这个城市有很多著名的景点。|Thành phố này có nhiều điểm tham quan nổi tiếng.
景区|jǐngqū|d|khu du lịch, khu thắng cảnh|🏞️|景区门票一百元一张。|Vé vào khu du lịch một trăm tệ một vé.
景色|jǐngsè|d|cảnh sắc, phong cảnh|🌄|山上的景色美极了。|Cảnh trên núi đẹp tuyệt.
风景|fēngjǐng|d|phong cảnh|🏞️|我喜欢一边坐火车一边看风景。|Tôi thích vừa đi tàu vừa ngắm cảnh.
美景|měijǐng|d|cảnh đẹp|🌅|这样的美景很少见。|Cảnh đẹp như thế này hiếm thấy.
旅馆|lǚguǎn|d|nhà nghỉ, khách sạn nhỏ|🛎️|我们住在车站附近的旅馆。|Chúng tôi ở nhà nghỉ gần bến xe.
旅客|lǚkè|d|hành khách, lữ khách|🧳|旅客们正在排队安检。|Hành khách đang xếp hàng kiểm tra an ninh.
入住|rùzhù|v|nhận phòng|🏨|下午两点以后可以入住。|Sau hai giờ chiều có thể nhận phòng.
航班|hángbān|d|chuyến bay|🛫|我的航班晚点了。|Chuyến bay của tôi bị trễ.
登机|dēngjī|v|lên máy bay|🎫|请十点以前登机。|Xin lên máy bay trước mười giờ.
安检|ānjiǎn|v|kiểm tra an ninh|🛃|坐地铁也要安检。|Đi tàu điện ngầm cũng phải kiểm tra an ninh.
降落|jiàngluò|v|hạ cánh|🛬|飞机安全降落了。|Máy bay đã hạ cánh an toàn.
转机|zhuǎnjī|v|nối chuyến, quá cảnh|🔁|我要在上海转机。|Tôi phải nối chuyến ở Thượng Hải.
签证|qiānzhèng|d|thị thực, visa|🛂|去中国需要办签证吗？|Đi Trung Quốc có cần làm visa không?
使馆|shǐguǎn|d|đại sứ quán|🏛️|他去使馆办签证了。|Anh ấy đến đại sứ quán làm visa rồi.
国籍|guójí|d|quốc tịch|🏳️|请填写您的国籍。|Xin điền quốc tịch của ông/bà.
目的地|mùdìdì|d|điểm đến|📍|我们终于到了目的地。|Cuối cùng chúng tôi cũng đến nơi.
路过|lùguò|v|đi ngang qua||我每天都路过这家书店。|Ngày nào tôi cũng đi ngang hiệu sách này.
# Vị trí và khu vực
东部|dōngbù|d|miền đông, phía đông|🧭|东部的城市发展得更快。|Các thành phố miền đông phát triển nhanh hơn.
西部|xībù|d|miền tây, phía tây||中国西部有很多高山。|Miền tây Trung Quốc có nhiều núi cao.
南部|nánbù|d|miền nam, phía nam||越南南部没有冬天。|Miền Nam Việt Nam không có mùa đông.
北部|běibù|d|miền bắc, phía bắc||这个国家的北部非常寒冷。|Phía bắc nước này vô cùng lạnh giá.
首都|shǒudū|d|thủ đô|🏛️|北京是中国的首都。|Bắc Kinh là thủ đô của Trung Quốc.
省|shěng|d|tỉnh; tiết kiệm, bớt||你是哪个省的人？|Bạn là người tỉnh nào?
区|qū|d|khu, quận||我住在这个城市的东区。|Tôi sống ở khu đông của thành phố này.
市区|shìqū|d|nội thành|🏙️|从机场到市区要一个小时。|Từ sân bay vào nội thành mất một tiếng.
郊区|jiāoqū|d|ngoại ô|🏡|他们住在郊区，空气很好。|Họ sống ở ngoại ô, không khí rất tốt.
城|chéng|d|thành, thành phố|🏯|城里的房租比较贵。|Tiền thuê nhà trong thành phố khá đắt.
村|cūn|d|làng, thôn|🛖|村里的年轻人很少。|Trong làng ít người trẻ.
农村|nóngcūn|d|nông thôn|🌾|我爷爷奶奶住在农村。|Ông bà tôi sống ở nông thôn.
各地|gèdì|d|các nơi, khắp nơi||这里有来自世界各地的游客。|Ở đây có du khách từ khắp nơi trên thế giới.
周围|zhōuwéi|d|xung quanh||学校周围很安静。|Xung quanh trường rất yên tĩnh.
对面|duìmiàn|d|đối diện||银行就在超市对面。|Ngân hàng ở ngay đối diện siêu thị.
前方|qiánfāng|d|phía trước||前方五百米有红绿灯。|Phía trước năm trăm mét có đèn giao thông.
底|dǐ|d|đáy; cuối (tháng, năm)||海底有很多漂亮的鱼。|Dưới đáy biển có nhiều cá đẹp.
底下|dǐxia|d|bên dưới, dưới||小猫在床底下睡觉。|Mèo con ngủ dưới gầm giường.
内|nèi|d|trong, bên trong||请在三天内回复邮件。|Hãy trả lời email trong vòng ba ngày.
出口|chūkǒu|d|lối ra; xuất khẩu|🚪|我在地铁出口等你。|Tôi đợi bạn ở lối ra tàu điện ngầm.
入口|rùkǒu|d|lối vào|🚪|公园的入口在那边。|Lối vào công viên ở bên kia.
地址|dìzhǐ|d|địa chỉ|📍|请把你的地址发给我。|Gửi địa chỉ của bạn cho tôi nhé.
座位|zuòwèi|d|chỗ ngồi|💺|请问，这个座位有人吗？|Xin hỏi, chỗ này có ai ngồi chưa?
座|zuò|q|ngọn, tòa, cây (núi, nhà, cầu)|🏔️|这座楼一共有三十层。|Tòa nhà này có ba mươi tầng.
# Thiên nhiên
大自然|dàzìrán|d|thiên nhiên|🌳|孩子们应该多走进大自然。|Trẻ em nên hòa mình vào thiên nhiên nhiều hơn.
自然|zìrán|d|tự nhiên||北方的自然风景很美。|Phong cảnh tự nhiên miền bắc rất đẹp.
地球|dìqiú|d|Trái Đất|🌍|我们只有一个地球。|Chúng ta chỉ có một Trái Đất.
海洋|hǎiyáng|d|đại dương|🌊|海洋里有各种动物。|Trong đại dương có đủ loại động vật.
江|jiāng|d|sông lớn|🏞️|这条江很长，水也很深。|Con sông này rất dài, nước cũng rất sâu.
森林|sēnlín|d|rừng|🌲|森林里的空气特别新鲜。|Không khí trong rừng đặc biệt trong lành.
树林|shùlín|d|rừng cây, lùm cây|🌳|房子后面有一片树林。|Phía sau nhà có một khoảng rừng cây.
植物|zhíwù|d|thực vật, cây cối|🪴|院子里种了很多植物。|Trong sân trồng nhiều cây cối.
叶子|yèzi|d|lá cây|🍃|秋天到了，叶子都掉了。|Thu đến, lá cây đều rụng.
棵|kē|q|cây (lượng từ)|🌳|校园里有一棵大树。|Trong khuôn viên trường có một cây to.
土|tǔ|d|đất; quê mùa|🟤|这里的土很适合种水果。|Đất ở đây rất hợp trồng cây ăn quả.
云|yún|d|mây|☁️|今天天上一点儿云都没有。|Hôm nay trên trời không một gợn mây.
星星|xīngxing|d|ngôi sao|⭐|在农村晚上能看到很多星星。|Ở nông thôn buổi tối nhìn thấy rất nhiều sao.
阳光|yángguāng|d|ánh nắng|🌤️|今天阳光真好。|Hôm nay nắng đẹp thật.
光|guāng|d|ánh sáng; chỉ; hết sạch|🔆|房间里没有光，什么都看不见。|Trong phòng không có ánh sáng, chẳng nhìn thấy gì.
火|huǒ|d|lửa; nổi, đang hot|🔥|这家店最近特别火。|Quán này dạo này đặc biệt hot.
着火|zháohuǒ|v|cháy, bốc cháy|🔥|不好了，厨房着火了！|Nguy rồi, bếp cháy rồi!
气候|qìhòu|d|khí hậu|🌦️|我还不适应这里的气候。|Tôi vẫn chưa quen khí hậu ở đây.
气温|qìwēn|d|nhiệt độ không khí|🌡️|明天的气温会下降。|Ngày mai nhiệt độ sẽ giảm.
温度|wēndù|d|nhiệt độ|🌡️|水的温度正好。|Nhiệt độ nước vừa đẹp.
高温|gāowēn|d|nhiệt độ cao|🥵|这几天一直高温。|Mấy hôm nay trời nóng liên tục.
低温|dīwēn|d|nhiệt độ thấp|🥶|低温天气要多穿衣服。|Trời lạnh phải mặc nhiều quần áo.
降温|jiàngwēn|v|trở lạnh, giảm nhiệt|📉|听说周末要降温。|Nghe nói cuối tuần trời trở lạnh.
摄氏度|shèshìdù|q|độ C|🌡️|今天最高三十五摄氏度。|Hôm nay cao nhất ba mươi lăm độ C.
零下|líng xià|d|dưới 0 độ|🧊|昨天晚上的气温到了零下。|Nhiệt độ tối qua xuống dưới không độ.
寒冷|hánlěng|a|lạnh giá|❄️|寒冷的冬天终于过去了。|Mùa đông lạnh giá cuối cùng cũng qua.
暖和|nuǎnhuo|a|ấm áp|☀️|春天来了，天气暖和了。|Xuân đến, trời ấm lên rồi.
吹|chuī|v|thổi|🌬️|风把我的帽子吹走了。|Gió thổi bay mũ của tôi rồi.
老虎|lǎohǔ|d|con hổ|🐯|动物园里有两只老虎。|Trong sở thú có hai con hổ.
熊|xióng|d|con gấu|🐻|熊冬天的时候会睡觉。|Gấu ngủ vào mùa đông.
# Môi trường và xã hội
保护|bǎohù|v|bảo vệ|🛡️|我们要保护动物。|Chúng ta phải bảo vệ động vật.
环保|huánbǎo|a|bảo vệ môi trường, thân thiện môi trường|♻️|骑自行车又健康又环保。|Đi xe đạp vừa khỏe vừa bảo vệ môi trường.
污染|wūrǎn|v|ô nhiễm|🏭|这条河被污染了。|Con sông này bị ô nhiễm rồi.
空气|kōngqì|d|không khí|💨|雨后的空气真好。|Không khí sau mưa thật trong lành.
节约|jiéyuē|v|tiết kiệm||请大家节约用水。|Mọi người hãy tiết kiệm nước.
浪费|làngfèi|v|lãng phí||别浪费时间了。|Đừng lãng phí thời gian nữa.
社会|shèhuì|d|xã hội||社会在不断发展。|Xã hội không ngừng phát triển.
经济|jīngjì|d|kinh tế|📈|这几年经济发展很快。|Mấy năm nay kinh tế phát triển rất nhanh.
科学|kēxué|d|khoa học|🔬|他从小就对科学感兴趣。|Anh ấy hứng thú với khoa học từ nhỏ.
科技|kējì|d|khoa học công nghệ|🤖|科技改变了我们的生活。|Khoa học công nghệ đã thay đổi cuộc sống của chúng ta.
技术|jìshù|d|kỹ thuật, công nghệ|⚙️|这个公司的技术很强。|Công ty này rất mạnh về công nghệ.
研究|yánjiū|v|nghiên cứu|🔍|他们在研究一种新药。|Họ đang nghiên cứu một loại thuốc mới.
调查|diàochá|v|điều tra, khảo sát|📊|警察正在调查这件事。|Cảnh sát đang điều tra việc này.
法律|fǎlǜ|d|pháp luật|⚖️|她的专业是法律。|Chuyên ngành của cô ấy là luật.
法|fǎ|d|luật, phép; phương pháp||这种学习法很有效。|Phương pháp học này rất hiệu quả.
规定|guīdìng|d|quy định||这是学校的新规定。|Đây là quy định mới của trường.
禁止|jìnzhǐ|v|cấm|🚫|这里禁止拍照。|Ở đây cấm chụp ảnh.
允许|yǔnxǔ|v|cho phép||父母不允许我晚上出门。|Bố mẹ không cho phép tôi ra ngoài buổi tối.
危险|wēixiǎn|a|nguy hiểm|⚠️|一个人去爬山太危险了。|Đi leo núi một mình nguy hiểm quá.
民族|mínzú|d|dân tộc||中国有五十六个民族。|Trung Quốc có 56 dân tộc.
国际|guójì|a|quốc tế|🌐|她在一家国际公司上班。|Cô ấy làm ở một công ty quốc tế.
全球|quánqiú|d|toàn cầu|🌏|这个公司在全球都有办公室。|Công ty này có văn phòng trên toàn cầu.
亚洲|Yàzhōu|d|châu Á|🌏|越南在亚洲东南部。|Việt Nam nằm ở Đông Nam Á.
世纪|shìjì|d|thế kỷ||现在是二十一世纪。|Bây giờ là thế kỷ hai mươi mốt.
人数|rénshù|d|số người|🔢|参加活动的人数超过了一百。|Số người tham gia sự kiện đã vượt quá một trăm.
公共|gōnggòng|a|công cộng||图书馆是公共的地方。|Thư viện là nơi công cộng.
# Mua bán
购物|gòuwù|v|mua sắm|🛍️|妈妈最喜欢周末去购物。|Mẹ thích nhất là đi mua sắm cuối tuần.
购买|gòumǎi|v|mua (trang trọng)|🛒|您可以在网上购买门票。|Ông có thể mua vé trên mạng.
网购|wǎnggòu|v|mua hàng trên mạng|📦|现在很多人喜欢网购。|Bây giờ nhiều người thích mua hàng trên mạng.
逛|guàng|v|dạo, đi dạo (phố, cửa hàng)|🛍️|姐姐拉着我去逛街。|Chị gái kéo tôi đi dạo phố.
市场|shìchǎng|d|chợ, thị trường|🏪|市场里的菜又新鲜又便宜。|Rau ở chợ vừa tươi vừa rẻ.
商品|shāngpǐn|d|hàng hóa|🏷️|这家超市的商品很丰富。|Hàng hóa ở siêu thị này rất phong phú.
货|huò|d|hàng, hàng hóa|📦|您要的货明天到。|Hàng ông cần ngày mai đến.
质量|zhìliàng|d|chất lượng||这双鞋质量很好。|Đôi giày này chất lượng rất tốt.
价格|jiàgé|d|giá cả|💲|这个价格我可以接受。|Giá này tôi chấp nhận được.
价钱|jiàqián|d|giá tiền (khẩu ngữ)|💲|价钱还能再低一点儿吗？|Giá còn bớt chút nữa được không?
低价|dījià|d|giá thấp|📉|这些书低价卖出去了。|Số sách này đã bán đi với giá thấp.
高价|gāojià|d|giá cao|📈|他高价买了这幅画。|Anh ấy mua bức tranh này với giá cao.
降价|jiàngjià|v|giảm giá|📉|手机降价了，快去买吧。|Điện thoại giảm giá rồi, mau đi mua đi.
打折|dǎzhé|v|giảm giá, chiết khấu|🏷️|这家店的衣服正在打折。|Quần áo ở cửa hàng này đang giảm giá.
免费|miǎnfèi|v|miễn phí|🆓|今天公园免费参观。|Hôm nay công viên mở cửa miễn phí.
收费|shōufèi|v|thu phí|💳|这个停车场怎么收费？|Bãi đỗ xe này thu phí thế nào?
费用|fèiyong|d|chi phí|💸|留学的费用很高。|Chi phí du học rất cao.
费|fèi|d|phí; tốn, hao||这个月的电费是多少？|Tiền điện tháng này là bao nhiêu?
付|fù|v|trả (tiền)|💳|今天我来付钱。|Hôm nay để tôi trả tiền.
支付|zhīfù|v|thanh toán, chi trả|📱|您想用什么方式支付？|Ông muốn thanh toán bằng cách nào?
现金|xiànjīn|d|tiền mặt|💵|现在很少有人用现金。|Bây giờ ít người dùng tiền mặt.
零钱|língqián|d|tiền lẻ|🪙|你有零钱吗？|Bạn có tiền lẻ không?
零花钱|línghuāqián|d|tiền tiêu vặt|👛|妈妈每周给我一百块零花钱。|Mỗi tuần mẹ cho tôi một trăm tệ tiêu vặt.
红包|hóngbāo|d|phong bao lì xì|🧧|过年的时候孩子们都能收到红包。|Dịp Tết trẻ con đều nhận được lì xì.
赚|zhuàn|v|kiếm (tiền), có lãi|💰|他想赚更多的钱。|Anh ấy muốn kiếm nhiều tiền hơn.
生意|shēngyi|d|việc buôn bán, kinh doanh|🏪|这家餐厅的生意特别好。|Nhà hàng này làm ăn đặc biệt tốt.
顾客|gùkè|d|khách hàng|🙋|今天店里的顾客很多。|Hôm nay cửa hàng rất đông khách.
广告|guǎnggào|d|quảng cáo|📢|这个广告太长了。|Quảng cáo này dài quá.
牌子|páizi|d|nhãn hiệu; cái biển|🏷️|你的手机是什么牌子的？|Điện thoại của bạn hiệu gì?
牌|pái|d|biển, thẻ; bài (để chơi)|🃏|他们晚上常一起打牌。|Buổi tối họ hay chơi bài cùng nhau.
# Biểu diễn và giải trí
艺术|yìshù|d|nghệ thuật|🎨|她对艺术很有兴趣。|Cô ấy rất có hứng thú với nghệ thuật.
京剧|jīngjù|d|kinh kịch|🎭|外国朋友想看一次京剧。|Bạn nước ngoài muốn xem kinh kịch một lần.
话剧|huàjù|d|kịch nói|🎭|我们一起去看话剧吧。|Chúng ta cùng đi xem kịch nói đi.
剧院|jùyuàn|d|nhà hát|🏛️|剧院门口有很多人在排队。|Trước cửa nhà hát có nhiều người xếp hàng.
电视剧|diànshìjù|d|phim truyền hình|📺|妈妈每天晚上都看电视剧。|Tối nào mẹ cũng xem phim truyền hình.
演出|yǎnchū|v|biểu diễn; buổi diễn|🎪|今天晚上的演出非常精彩。|Buổi diễn tối nay vô cùng đặc sắc.
演唱|yǎnchàng|v|hát, trình bày (bài hát)|🎤|她在晚会上演唱了三首歌。|Cô ấy hát ba bài trong buổi dạ hội.
演|yǎn|v|diễn, đóng (vai)|🎬|他在这部电影里演一个警察。|Anh ấy đóng vai cảnh sát trong phim này.
歌声|gēshēng|d|tiếng hát|🎶|孩子们的歌声真好听。|Tiếng hát của bọn trẻ hay thật.
首|shǒu|q|bài (lượng từ cho bài hát, bài thơ)|🎵|这首歌现在很流行。|Bài hát này bây giờ rất thịnh hành.
弹|tán|v|chơi, gảy (đàn)|🎹|你会弹钢琴吗？|Bạn biết chơi piano không?
观众|guānzhòng|d|khán giả|👏|观众们都站了起来。|Khán giả đều đứng dậy.
听众|tīngzhòng|d|thính giả|📻|这个广播节目有很多听众。|Chương trình phát thanh này có nhiều thính giả.
观看|guānkàn|v|xem (trang trọng)|👀|有五千人观看了比赛。|Có năm nghìn người xem trận đấu.
广播|guǎngbō|v|phát thanh; đài phát thanh|📻|爷爷喜欢听广播。|Ông thích nghe đài.
收听|shōutīng|v|nghe (đài)|📻|欢迎收听我们的节目。|Chào mừng bạn nghe chương trình của chúng tôi.
播放|bōfàng|v|phát (nhạc, phim)|▶️|商场里正在播放音乐。|Trong trung tâm thương mại đang phát nhạc.
精彩|jīngcǎi|a|đặc sắc, hay|🌟|昨天的比赛真精彩！|Trận đấu hôm qua thật đặc sắc!
功夫|gōngfu|d|võ thuật; công phu, thời gian|🥋|他从小就学中国功夫。|Anh ấy học võ Trung Quốc từ nhỏ.
球迷|qiúmí|d|người hâm mộ bóng đá|📣|爸爸是一个老球迷。|Bố là một người hâm mộ bóng đá lâu năm.
球队|qiúduì|d|đội bóng|⚽|我们学校有自己的球队。|Trường chúng tôi có đội bóng riêng.
队|duì|d|đội; hàng (người)|👥|我们队有十个人。|Đội chúng tôi có mười người.
队员|duìyuán|d|thành viên đội|🧑‍🤝‍🧑|队员们都很努力。|Các thành viên trong đội đều rất cố gắng.
队长|duìzhǎng|d|đội trưởng|🧢|大家选他当队长。|Mọi người bầu anh ấy làm đội trưởng.
大赛|dàsài|d|cuộc thi lớn|🏆|她参加了学校的歌手大赛。|Cô ấy tham gia cuộc thi ca hát của trường.
参赛|cānsài|v|dự thi, tham gia thi đấu|🏁|一共有八个队参赛。|Tổng cộng có tám đội dự thi.
排球|páiqiú|d|bóng chuyền|🏐|女生们在操场上打排球。|Các bạn nữ chơi bóng chuyền trên sân.
乒乓球|pīngpāngqiú|d|bóng bàn|🏓|他乒乓球打得特别好。|Anh ấy chơi bóng bàn đặc biệt giỏi.
健身|jiànshēn|v|tập thể hình, tập gym|🏋️|她每周健身三次。|Mỗi tuần cô ấy tập gym ba lần.
健身房|jiànshēnfáng|d|phòng tập gym|🏋️|我们小区里有健身房。|Khu nhà tôi có phòng gym.
散步|sànbù|v|đi dạo|🚶|吃完晚饭，我们去散步吧。|Ăn tối xong chúng ta đi dạo nhé.
# Mạng và thông tin
互联网|hùliánwǎng|d|internet|🌐|互联网改变了我们的生活方式。|Internet đã thay đổi lối sống của chúng ta.
线上|xiànshàng|d|trực tuyến, online|💻|这个课程是线上的。|Khóa học này là trực tuyến.
线下|xiànxià|d|trực tiếp, offline|🏫|我更喜欢线下上课。|Tôi thích học trực tiếp hơn.
网页|wǎngyè|d|trang web (một trang)|📄|这个网页打不开。|Trang web này không mở được.
网址|wǎngzhǐ|d|địa chỉ web|🔗|请把网址发给我。|Gửi địa chỉ web cho tôi nhé.
网友|wǎngyǒu|d|bạn trên mạng, cư dân mạng|👤|很多网友都支持她。|Nhiều cư dân mạng ủng hộ cô ấy.
视频|shìpín|d|video|🎞️|我在看一个做菜的视频。|Tôi đang xem một video nấu ăn.
图片|túpiàn|d|hình ảnh|🖼️|这张图片是从网上找的。|Hình này tìm trên mạng.
图|tú|d|tranh, hình, sơ đồ|🗺️|请看下面的图。|Hãy xem hình bên dưới.
密码|mìmǎ|d|mật khẩu|🔑|我又忘记密码了。|Tôi lại quên mật khẩu rồi.
信息|xìnxī|d|thông tin|ℹ️|网上的信息不一定正确。|Thông tin trên mạng chưa chắc đã đúng.
信号|xìnhào|d|tín hiệu, sóng|📶|这里手机信号不好。|Ở đây sóng điện thoại yếu.
消息|xiāoxi|d|tin, tin nhắn|📨|我有一个好消息要告诉你。|Tôi có một tin vui muốn báo cho bạn.
短信|duǎnxìn|d|tin nhắn SMS|💬|银行给我发了一条短信。|Ngân hàng gửi cho tôi một tin nhắn.
联系|liánxì|v|liên hệ, liên lạc|📞|有问题请跟我联系。|Có vấn đề gì hãy liên hệ với tôi.
通知|tōngzhī|v|thông báo|📢|学校通知我们明天放假。|Trường thông báo mai chúng tôi được nghỉ.
回复|huífù|v|trả lời (tin nhắn, thư)|↩️|他还没有回复我的短信。|Anh ấy vẫn chưa trả lời tin nhắn của tôi.
回信|huíxìn|v|hồi âm, viết thư trả lời|✉️|她很快就给我回信了。|Cô ấy hồi âm cho tôi rất nhanh.
发送|fāsòng|v|gửi đi|📤|邮件已经发送成功。|Email đã gửi thành công.
发出|fāchū|v|phát ra, gửi ra||洗衣机发出很大的声音。|Máy giặt phát ra tiếng rất to.
转发|zhuǎnfā|v|chuyển tiếp, chia sẻ lại|🔁|请把这个通知转发给大家。|Hãy chuyển tiếp thông báo này cho mọi người.
扫码|sǎomǎ|v|quét mã|📱|请扫码支付。|Xin quét mã để thanh toán.
查看|chákàn|v|xem, kiểm tra|🔍|你可以在网上查看成绩。|Bạn có thể xem điểm trên mạng.
查找|cházhǎo|v|tra tìm|🔎|他在图书馆查找资料。|Anh ấy tra tìm tài liệu ở thư viện.
快递|kuàidì|d|chuyển phát nhanh, bưu kiện|📦|你的快递到了。|Hàng chuyển phát của bạn đến rồi.
寄|jì|v|gửi (qua bưu điện)|📮|妈妈给我寄了很多吃的东西。|Mẹ gửi cho tôi rất nhiều đồ ăn.
约|yuē|v|hẹn; khoảng||我跟朋友约好了下午见面。|Tôi hẹn bạn chiều gặp nhau rồi.
# Giấy tờ và thủ tục
身份证|shēnfènzhèng|d|chứng minh thư, căn cước|🪪|买火车票需要身份证。|Mua vé tàu cần chứng minh thư.
证件|zhèngjiàn|d|giấy tờ tùy thân|🪪|请拿出您的证件。|Xin xuất trình giấy tờ.
证|zhèng|d|giấy chứng nhận, thẻ|🪪|他的学生证丢了。|Anh ấy làm mất thẻ sinh viên rồi.
证明|zhèngmíng|v|chứng minh; giấy chứng nhận||这件事证明他是对的。|Việc này chứng minh anh ấy đúng.
表格|biǎogé|d|biểu mẫu, bảng|📋|请把这张表格填写好。|Hãy điền đầy đủ biểu mẫu này.
表|biǎo|d|bảng, biểu; đồng hồ|📋|报名表在桌子上。|Đơn đăng ký ở trên bàn.
填写|tiánxiě|v|điền (đơn, biểu mẫu)|🖊️|请在这里填写姓名和地址。|Hãy điền họ tên và địa chỉ vào đây.
申请|shēnqǐng|v|xin, nộp đơn|📝|我想申请奖学金。|Tôi muốn xin học bổng.
日期|rìqī|d|ngày tháng|📅|别忘了写上日期。|Đừng quên ghi ngày tháng.
时间表|shíjiānbiǎo|d|thời gian biểu, lịch trình|🗓️|这是我们这个学期的时间表。|Đây là thời khóa biểu học kỳ này của chúng tôi.
说明书|shuōmíngshū|d|sách hướng dẫn sử dụng|📘|用以前先看看说明书。|Trước khi dùng hãy xem hướng dẫn.
会员|huìyuán|d|hội viên|💳|会员买东西可以打折。|Hội viên mua hàng được giảm giá.
材料|cáiliào|d|tài liệu, vật liệu|📂|申请签证需要很多材料。|Xin visa cần nhiều giấy tờ.
情况|qíngkuàng|d|tình hình, tình huống||请介绍一下你们公司的情况。|Xin giới thiệu tình hình công ty bạn.
交|jiāo|v|nộp, giao; kết (bạn)||明天必须交作业。|Mai phải nộp bài tập.
取|qǔ|v|lấy, rút (tiền)|🏧|我去银行取一些钱。|Tôi ra ngân hàng rút ít tiền.
存|cún|v|gửi (tiền), cất giữ, lưu|💾|他把工资都存在银行里。|Anh ấy gửi hết lương vào ngân hàng.
订|dìng|v|đặt (vé, phòng, bàn)|📞|我已经订好了酒店。|Tôi đã đặt khách sạn rồi.
定|dìng|v|quyết định, định||见面的时间还没定。|Giờ gặp vẫn chưa chốt.
正式|zhèngshì|a|chính thức; trang trọng|👔|面试要穿得正式一点儿。|Đi phỏng vấn phải ăn mặc trang trọng một chút.
符合|fúhé|v|phù hợp, đáp ứng||你的条件符合我们的要求。|Điều kiện của bạn đáp ứng yêu cầu của chúng tôi.
现有|xiànyǒu|v|hiện có||公司现有五十名工人。|Công ty hiện có năm mươi công nhân.
项|xiàng|q|hạng mục, việc (lượng từ)||这项工作很重要。|Công việc này rất quan trọng.
份|fèn|q|phần, bản, suất|📄|我要一份快餐。|Tôi muốn một suất đồ ăn nhanh.
排队|páiduì|v|xếp hàng|🧍|买票的人很多，要排队。|Người mua vé rất đông, phải xếp hàng.
排|pái|d|hàng, dãy; xếp||我们的座位在第三排。|Chỗ của chúng ta ở hàng thứ ba.
入|rù|v|vào|🚪|没有票不能入内。|Không có vé không được vào.
大厅|dàtīng|d|đại sảnh|🏛️|我们在酒店大厅见面。|Chúng ta gặp nhau ở sảnh khách sạn.
# Giao tiếp
打招呼|dǎ zhāohu|v|chào hỏi|👋|邻居看见我，热情地跟我打招呼。|Hàng xóm thấy tôi liền nhiệt tình chào hỏi.
交流|jiāoliú|v|giao lưu, trao đổi|💬|我们常用汉语交流。|Chúng tôi thường trao đổi bằng tiếng Trung.
谈|tán|v|nói, bàn|🗣️|经理想跟你谈一谈。|Giám đốc muốn nói chuyện với bạn.
商量|shāngliang|v|bàn bạc, thương lượng||这件事我要跟家人商量。|Việc này tôi phải bàn với gia đình.
邀请|yāoqǐng|v|mời|💌|他邀请我去他家做客。|Anh ấy mời tôi đến nhà chơi.
拒绝|jùjué|v|từ chối|🙅|她拒绝了我的邀请。|Cô ấy từ chối lời mời của tôi.
接受|jiēshòu|v|chấp nhận, nhận||他接受了大家的建议。|Anh ấy chấp nhận góp ý của mọi người.
答应|dāying|v|đồng ý, hứa; đáp lời||爸爸答应带我去动物园。|Bố hứa đưa tôi đi sở thú.
反对|fǎnduì|v|phản đối|✋|父母反对他出国。|Bố mẹ phản đối anh ấy ra nước ngoài.
道歉|dàoqiàn|v|xin lỗi|🙇|你应该向她道歉。|Bạn nên xin lỗi cô ấy.
抱歉|bàoqiàn|a|xin lỗi, lấy làm tiếc|🙏|非常抱歉，我来晚了。|Vô cùng xin lỗi, tôi đến muộn.
原谅|yuánliàng|v|tha thứ||请原谅我的错误。|Xin hãy tha thứ cho lỗi của tôi.
感谢|gǎnxiè|v|cảm ơn, biết ơn|🙏|感谢大家的支持。|Cảm ơn sự ủng hộ của mọi người.
误会|wùhuì|v|hiểu lầm; sự hiểu lầm||你误会我的意思了。|Bạn hiểu lầm ý tôi rồi.
开玩笑|kāi wánxiào|v|nói đùa|😜|别生气，我是开玩笑的。|Đừng giận, tôi đùa thôi.
打扰|dǎrǎo|v|làm phiền||对不起，打扰一下。|Xin lỗi, làm phiền một chút.
麻烦|máfan|v|làm phiền; phiền phức; rắc rối||麻烦您帮我拿一下。|Phiền ông cầm giúp tôi một chút.
提醒|tíxǐng|v|nhắc nhở|🔔|请提醒我明天带护照。|Nhắc tôi mai mang hộ chiếu nhé.
建议|jiànyì|v|đề nghị, khuyên; góp ý||医生建议他多运动。|Bác sĩ khuyên anh ấy vận động nhiều.
意见|yìjiàn|d|ý kiến||大家有什么意见？|Mọi người có ý kiến gì không?
提出|tíchū|v|đưa ra, nêu ra||他提出了一个好办法。|Anh ấy đã đưa ra một cách hay.
提到|tídào|v|nhắc đến||她在信里提到了你。|Trong thư cô ấy có nhắc đến bạn.
提|tí|v|nhắc, nêu; xách|👜|这个箱子太重，我提不动。|Vali này nặng quá, tôi xách không nổi.
指出|zhǐchū|v|chỉ ra||老师指出了我的错误。|Thầy đã chỉ ra lỗi của tôi.
指|zhǐ|v|chỉ, trỏ; ám chỉ|👉|他指着地图告诉我怎么走。|Anh ấy chỉ vào bản đồ nói cho tôi cách đi.
喊|hǎn|v|gọi to, hét|📣|外面有人在喊你。|Bên ngoài có người gọi bạn kìa.
陪|péi|v|đi cùng, ở bên||今天我陪奶奶去医院。|Hôm nay tôi đưa bà đi bệnh viện.
聚会|jùhuì|v|tụ họp, họp mặt|🎉|周末我们有个同学聚会。|Cuối tuần chúng tôi có buổi họp lớp.
聚|jù|v|tụ tập, gặp gỡ||有时间我们聚一聚。|Có thời gian chúng ta tụ tập nhé.
约会|yuēhuì|v|hẹn hò; cuộc hẹn|💑|他今天晚上有约会。|Tối nay anh ấy có hẹn.
对方|duìfāng|d|đối phương, phía bên kia||打电话的时候要听对方说完。|Khi gọi điện phải nghe đối phương nói hết.
尊重|zūnzhòng|v|tôn trọng||我们要尊重别人的看法。|Chúng ta phải tôn trọng quan điểm của người khác.
# Suy nghĩ và nhận định
感觉|gǎnjué|v|cảm thấy; cảm giác||我感觉有点儿冷。|Tôi cảm thấy hơi lạnh.
感受|gǎnshòu|d|cảm nhận||请谈谈你的感受。|Hãy nói về cảm nhận của bạn.
理解|lǐjiě|v|hiểu, thông cảm||我理解你的心情。|Tôi hiểu tâm trạng của bạn.
看法|kànfǎ|d|quan điểm, cách nhìn||你对这件事有什么看法？|Bạn có quan điểm gì về việc này?
想法|xiǎngfǎ|d|suy nghĩ, ý tưởng|💭|这个想法很有意思。|Ý tưởng này rất thú vị.
主意|zhǔyi|d|ý kiến, ý hay|💡|这真是个好主意！|Đúng là ý hay!
考虑|kǎolǜ|v|cân nhắc, suy nghĩ|🤔|让我考虑一下。|Để tôi cân nhắc đã.
判断|pànduàn|v|phán đoán||别太快判断一个人。|Đừng vội phán xét một con người.
估计|gūjì|v|đoán, ước chừng||我估计他不会来了。|Tôi đoán anh ấy không đến đâu.
猜|cāi|v|đoán|❓|你猜我给你买了什么？|Đoán xem tôi mua gì cho bạn?
怀疑|huáiyí|v|nghi ngờ|🤨|警察怀疑那个男人。|Cảnh sát nghi ngờ người đàn ông đó.
肯定|kěndìng|f|chắc chắn; khẳng định||他肯定会同意的。|Anh ấy chắc chắn sẽ đồng ý.
回忆|huíyì|v|nhớ lại; ký ức|💭|老人常常回忆年轻的时候。|Người già thường nhớ lại thời trẻ.
印象|yìnxiàng|d|ấn tượng||我对这个城市的印象很好。|Tôi có ấn tượng rất tốt về thành phố này.
难忘|nánwàng|v|khó quên||这是一次难忘的旅行。|Đây là một chuyến đi khó quên.
熟悉|shúxi|v|quen thuộc, biết rõ||我对这里不太熟悉。|Tôi không quen thuộc nơi này lắm.
态度|tàidù|d|thái độ||他的工作态度很认真。|Thái độ làm việc của anh ấy rất nghiêm túc.
重视|zhòngshì|v|coi trọng||父母很重视孩子的教育。|Bố mẹ rất coi trọng việc học của con.
内心|nèixīn|d|nội tâm, trong lòng||她的内心非常难过。|Trong lòng cô ấy vô cùng buồn.
心|xīn|d|tim, lòng|❤️|妈妈的心都在孩子身上。|Lòng mẹ đặt hết ở con.
爱心|àixīn|d|lòng yêu thương, tấm lòng|💗|她是一个有爱心的人。|Cô ấy là người có tấm lòng yêu thương.
敢|gǎn|v|dám||我不敢一个人去。|Tôi không dám đi một mình.
保证|bǎozhèng|v|đảm bảo, cam đoan||我保证明天完成。|Tôi cam đoan mai sẽ xong.
表示|biǎoshì|v|bày tỏ, thể hiện||大家都表示同意。|Mọi người đều bày tỏ đồng ý.
适应|shìyìng|v|thích nghi||我已经适应了新的工作。|Tôi đã thích nghi với công việc mới.
适合|shìhé|v|hợp, phù hợp||这个颜色很适合你。|Màu này rất hợp với bạn.
故意|gùyì|f|cố ý||对不起，我不是故意的。|Xin lỗi, tôi không cố ý.
不满|bùmǎn|a|bất mãn, không hài lòng|😠|顾客对服务表示不满。|Khách hàng tỏ ý không hài lòng về dịch vụ.
# Hành động
抱|bào|v|bế, ôm|🤗|妈妈抱着孩子。|Mẹ đang bế con.
背|bēi|v|cõng, đeo trên lưng; đọc bèi: lưng, học thuộc|🎒|她背着一个大背包。|Cô ấy đeo một chiếc ba lô to.
抬|tái|v|khiêng, nâng||这张床太重，要两个人抬。|Cái giường này nặng quá, phải hai người khiêng.
抬头|táitóu|v|ngẩng đầu||他抬头看着天上的星星。|Anh ấy ngẩng đầu nhìn sao trên trời.
点头|diǎntóu|v|gật đầu|🙂|老师点头表示同意。|Thầy gật đầu tỏ ý đồng ý.
举|jǔ|v|giơ, nâng|🙋|知道答案的同学请举手。|Bạn nào biết đáp án xin giơ tay.
拉|lā|v|kéo||孩子拉着妈妈的手。|Đứa bé kéo tay mẹ.
推|tuī|v|đẩy|🚪|请推门进来。|Hãy đẩy cửa vào.
敲|qiāo|v|gõ|🚪|进门前请先敲门。|Trước khi vào hãy gõ cửa.
压|yā|v|đè, ép||别把蛋糕压坏了。|Đừng đè bẹp bánh kem.
掉|diào|v|rơi, rụng; mất (sau động từ)||我的手机掉在地上了。|Điện thoại của tôi rơi xuống đất.
落|luò|v|rơi, rụng; đọc là: bỏ quên|🍂|太阳落山了。|Mặt trời lặn rồi.
倒|dào|v|rót, đổ; đọc dǎo: ngã, đổ||请给客人倒茶。|Hãy rót trà mời khách.
装|zhuāng|v|đựng, đóng gói; lắp; giả vờ|📦|箱子里装满了书。|Trong thùng đựng đầy sách.
弄|nòng|v|làm (khẩu ngữ)||谁把我的眼镜弄坏了？|Ai làm hỏng kính của tôi rồi?
赶|gǎn|v|vội, đuổi kịp||我要赶早上六点的火车。|Tôi phải kịp chuyến tàu sáu giờ sáng.
赶上|gǎnshàng|v|đuổi kịp, kịp||快走，还能赶上地铁。|Đi nhanh lên, vẫn kịp tàu điện ngầm.
来得及|láidejí|v|kịp||别着急，还来得及。|Đừng vội, vẫn còn kịp.
来不及|láibují|v|không kịp||快走吧，要来不及了！|Đi nhanh thôi, sắp không kịp rồi!
错过|cuòguò|v|bỏ lỡ||别错过这个好机会。|Đừng bỏ lỡ cơ hội tốt này.
留|liú|v|ở lại; để lại||下课后请你留一下。|Tan học bạn ở lại một chút nhé.
留下|liúxia|v|để lại, lưu lại||请留下您的电话。|Xin để lại số điện thoại.
待|dāi|v|ở, ở lại||周末我想待在家里。|Cuối tuần tôi muốn ở nhà.
理发|lǐfà|v|cắt tóc|💈|我的头发太长了，要去理发。|Tóc tôi dài quá, phải đi cắt.
吸|xī|v|hít, hút||他打开窗户，吸了一口新鲜空气。|Anh ấy mở cửa sổ, hít một hơi không khí trong lành.
烟|yān|d|thuốc lá; khói|🚬|少吸烟对身体好。|Hút ít thuốc tốt cho sức khỏe.
流|liú|v|chảy|💧|江水往东流。|Nước sông chảy về phía đông.
拍|pāi|v|chụp, quay; vỗ|📷|这张照片拍得真好。|Tấm ảnh này chụp đẹp thật.
量|liáng|v|đo; đọc liàng: lượng, số lượng|📏|护士给他量了体温。|Y tá đo nhiệt độ cho anh ấy.
响|xiǎng|v|kêu, reo; to (tiếng)|🔔|你的手机响了。|Điện thoại của bạn kêu kìa.
停止|tíngzhǐ|v|dừng, ngừng|⏹️|他们停止了讨论。|Họ đã ngừng thảo luận.
暂停|zàntíng|v|tạm dừng|⏸️|比赛因为下雨暂停了。|Trận đấu tạm dừng vì mưa.
动作|dòngzuò|d|động tác, hành động||请跟我做这个动作。|Hãy làm động tác này theo tôi.
# Thay đổi và phát triển
出现|chūxiàn|v|xuất hiện||天上出现了很多云。|Trên trời xuất hiện nhiều mây.
产生|chǎnshēng|v|sinh ra, nảy sinh||他对艺术产生了兴趣。|Anh ấy nảy sinh hứng thú với nghệ thuật.
引起|yǐnqǐ|v|gây ra, dẫn đến||这件事引起了大家的关注。|Việc này thu hút sự quan tâm của mọi người.
成为|chéngwéi|v|trở thành||我们成为了好朋友。|Chúng tôi trở thành bạn tốt.
增加|zēngjiā|v|tăng, tăng thêm|➕|今年游客增加了很多。|Năm nay du khách tăng nhiều.
增长|zēngzhǎng|v|tăng trưởng, tăng lên|📈|公司的收入增长得很快。|Thu nhập của công ty tăng rất nhanh.
减少|jiǎnshǎo|v|giảm bớt|➖|我们要减少垃圾。|Chúng ta phải giảm rác thải.
减轻|jiǎnqīng|v|giảm nhẹ||听音乐可以减轻压力。|Nghe nhạc có thể giảm áp lực.
减|jiǎn|v|giảm; trừ|➖|十减三是七。|Mười trừ ba là bảy.
降低|jiàngdī|v|hạ thấp, giảm|📉|开慢一点儿，降低车速。|Lái chậm lại, giảm tốc độ.
下降|xiàjiàng|v|giảm xuống, hạ|📉|他的成绩下降了。|Thành tích của cậu ấy giảm xuống.
降|jiàng|v|giảm, hạ, rơi xuống||机票的价格降了。|Giá vé máy bay giảm rồi.
加快|jiākuài|v|tăng tốc|⏩|我们要加快速度。|Chúng ta phải tăng tốc.
加强|jiāqiáng|v|tăng cường||学校要加强安全教育。|Trường phải tăng cường giáo dục an toàn.
加入|jiārù|v|gia nhập, tham gia||欢迎你加入我们！|Chào mừng bạn gia nhập cùng chúng tôi!
进入|jìnrù|v|đi vào, bước vào||考生正在进入教室。|Thí sinh đang vào phòng thi.
超过|chāoguò|v|vượt quá|🏎️|车速不能超过六十公里。|Tốc độ xe không được quá sáu mươi cây số.
吸引|xīyǐn|v|thu hút||这里的美景吸引了很多游客。|Cảnh đẹp ở đây thu hút nhiều du khách.
流行|liúxíng|v|thịnh hành, mốt|🕶️|这种裙子今年很流行。|Kiểu váy này năm nay rất mốt.
推出|tuīchū|v|cho ra mắt|🚀|公司推出了一种新手机。|Công ty ra mắt một loại điện thoại mới.
提供|tígōng|v|cung cấp||宾馆为客人提供早餐。|Khách sạn cung cấp bữa sáng cho khách.
举办|jǔbàn|v|tổ chức||学校每年举办运动会。|Hằng năm trường tổ chức hội thao.
举行|jǔxíng|v|tổ chức, cử hành||会议明天上午举行。|Cuộc họp tổ chức vào sáng mai.
活动|huódòng|d|hoạt động, sự kiện|🎪|这次活动很成功。|Sự kiện lần này rất thành công.
庆祝|qìngzhù|v|chúc mừng, ăn mừng|🥳|我们一起庆祝她的生日。|Chúng tôi cùng mừng sinh nhật cô ấy.
使用|shǐyòng|v|sử dụng||考试时不能使用手机。|Khi thi không được dùng điện thoại.
用来|yònglái|v|dùng để||这个盒子用来装眼镜。|Cái hộp này dùng để đựng kính.
用于|yòngyú|v|dùng cho, dùng vào||这些钱用于买书。|Số tiền này dùng để mua sách.
作用|zuòyòng|d|tác dụng, vai trò||这种药没有什么作用。|Loại thuốc này chẳng có tác dụng gì.
起到|qǐdào|v|có, phát huy (tác dụng)||批评没有起到作用。|Phê bình không có tác dụng.
养成|yǎngchéng|v|hình thành (thói quen)||要养成早睡的习惯。|Phải tạo thói quen ngủ sớm.
失去|shīqù|v|mất đi||他失去了工作。|Anh ấy mất việc rồi.
面对|miànduì|v|đối mặt||我们要勇敢地面对困难。|Chúng ta phải dũng cảm đối mặt khó khăn.
远离|yuǎnlí|v|tránh xa||请孩子远离火。|Trẻ em hãy tránh xa lửa.
# Cuộc sống và thời gian
人生|rénshēng|d|đời người, cuộc đời||人生中有很多选择。|Đời người có rất nhiều lựa chọn.
一生|yìshēng|d|cả đời||他一生都在研究历史。|Cả đời ông ấy nghiên cứu lịch sử.
生命|shēngmìng|d|sinh mệnh, sự sống||每个生命都很重要。|Mỗi sinh mệnh đều quan trọng.
经历|jīnglì|d|trải nghiệm, từng trải; trải qua||他给我们讲了自己的经历。|Anh ấy kể cho chúng tôi trải nghiệm của mình.
日子|rìzi|d|ngày, tháng ngày||今天是个好日子。|Hôm nay là một ngày đẹp.
日常|rìcháng|a|hằng ngày||这些是日常用的词语。|Đây là những từ dùng hằng ngày.
平常|píngcháng|d|ngày thường; bình thường||我平常十一点睡觉。|Ngày thường tôi ngủ lúc mười một giờ.
早晨|zǎochen|d|sáng sớm|🌅|早晨的空气特别好。|Không khí sáng sớm đặc biệt tốt.
夜晚|yèwǎn|d|ban đêm|🌃|城市的夜晚很热闹。|Ban đêm ở thành phố rất nhộn nhịp.
夜|yè|d|đêm|🌙|昨天夜里下雪了。|Đêm qua có tuyết rơi.
晚安|wǎn'ān|e|chúc ngủ ngon|😴|时间不早了，晚安！|Không còn sớm nữa, chúc ngủ ngon!
月份|yuèfèn|d|tháng||你几月份回国？|Tháng mấy bạn về nước?
年底|niándǐ|d|cuối năm||年底大家都很忙。|Cuối năm ai cũng bận.
末|mò|d|cuối||七月末我们去旅行。|Cuối tháng bảy chúng tôi đi du lịch.
期|qī|q|kỳ, số (báo, khóa)||这期杂志很有意思。|Số tạp chí này rất thú vị.
假日|jiàrì|d|ngày nghỉ|🏖️|假日的时候公园里人很多。|Ngày nghỉ công viên rất đông.
节假日|jiéjiàrì|d|ngày lễ và ngày nghỉ|🎏|节假日机票比较贵。|Ngày lễ vé máy bay khá đắt.
秒|miǎo|q|giây|⏱️|他只用了十秒就跑完了。|Anh ấy chỉ mất mười giây đã chạy xong.
当时|dāngshí|d|lúc đó, khi ấy||当时我不在家。|Lúc đó tôi không ở nhà.
目前|mùqián|d|hiện nay||目前还没有好办法。|Hiện nay vẫn chưa có cách hay.
眼前|yǎnqián|d|trước mắt|👀|先解决眼前的问题。|Trước hết giải quyết vấn đề trước mắt.
将来|jiānglái|d|tương lai, sau này|🔮|你将来想做什么工作？|Sau này bạn muốn làm nghề gì?
今后|jīnhòu|d|từ nay về sau||今后我会更努力。|Từ nay tôi sẽ cố gắng hơn.
永远|yǒngyuǎn|f|mãi mãi|♾️|我永远不会忘记你。|Tôi mãi mãi không quên bạn.
以内|yǐnèi|d|trong vòng||我三天以内给你回复。|Tôi sẽ trả lời bạn trong vòng ba ngày.
之前|zhīqián|d|trước, trước khi||睡觉之前别看手机。|Trước khi ngủ đừng xem điện thoại.
之后|zhīhòu|d|sau, sau khi||毕业之后他回了老家。|Sau khi tốt nghiệp anh ấy về quê.
之间|zhījiān|d|giữa||朋友之间要互相帮助。|Giữa bạn bè phải giúp đỡ nhau.
之中|zhīzhōng|d|trong, trong số||他们之中有三个留学生。|Trong số họ có ba du học sinh.
前后|qiánhòu|d|trước sau; khoảng||新年前后火车票很难买。|Khoảng năm mới vé tàu rất khó mua.
左右|zuǒyòu|d|khoảng, chừng (sau số)||他三十岁左右。|Anh ấy khoảng ba mươi tuổi.
到来|dàolái|v|đến, tới||新年就要到来了。|Năm mới sắp đến rồi.
等到|děngdào|p|đợi đến khi||等到放假，我们再去玩。|Đợi đến lúc nghỉ chúng ta lại đi chơi.
# Miêu tả sự vật
美|měi|a|đẹp|🌺|这里的风景真美。|Phong cảnh ở đây đẹp thật.
美丽|měilì|a|xinh đẹp|🌷|这是一个美丽的地方。|Đây là một nơi xinh đẹp.
美好|měihǎo|a|tốt đẹp||我们有很多美好的回忆。|Chúng tôi có nhiều kỷ niệm đẹp.
浪漫|làngmàn|a|lãng mạn|🌹|这个故事很浪漫。|Câu chuyện này rất lãng mạn.
有趣|yǒuqù|a|thú vị|🎈|他是一个有趣的人。|Anh ấy là một người thú vị.
好笑|hǎoxiào|a|buồn cười|🤣|这个笑话一点儿也不好笑。|Truyện cười này chẳng buồn cười chút nào.
热闹|rènao|a|náo nhiệt, nhộn nhịp|🎊|过年的时候街上很热闹。|Dịp Tết ngoài phố rất nhộn nhịp.
丰富|fēngfù|a|phong phú||她的生活很丰富。|Cuộc sống của cô ấy rất phong phú.
复杂|fùzá|a|phức tạp||这个问题比较复杂。|Vấn đề này khá phức tạp.
普通|pǔtōng|a|bình thường, phổ thông||我只是一个普通人。|Tôi chỉ là một người bình thường.
普遍|pǔbiàn|a|phổ biến||手机支付已经很普遍了。|Thanh toán bằng điện thoại đã rất phổ biến.
著名|zhùmíng|a|nổi tiếng||他是一位著名的演员。|Ông ấy là một diễn viên nổi tiếng.
少见|shǎojiàn|a|hiếm thấy||这种植物很少见。|Loại cây này hiếm thấy.
严重|yánzhòng|a|nghiêm trọng||他的病不严重。|Bệnh của anh ấy không nghiêm trọng.
严格|yángé|a|nghiêm khắc, nghiêm ngặt||爸爸对我很严格。|Bố rất nghiêm khắc với tôi.
正常|zhèngcháng|a|bình thường||你的体温很正常。|Nhiệt độ của bạn bình thường.
准确|zhǔnquè|a|chính xác|🎯|请告诉我准确的时间。|Hãy cho tôi biết thời gian chính xác.
准|zhǔn|a|chuẩn, chính xác||我的手表不准。|Đồng hồ của tôi không chuẩn.
详细|xiángxì|a|chi tiết||请你详细说明一下情况。|Xin bạn nói rõ chi tiết tình hình.
及时|jíshí|a|kịp thời||感谢您的及时帮助。|Cảm ơn sự giúp đỡ kịp thời của ông.
有效|yǒuxiào|v|có hiệu lực, hiệu quả||这张票三天内有效。|Vé này có hiệu lực trong ba ngày.
直接|zhíjiē|a|trực tiếp||你可以直接来找我。|Bạn có thể đến tìm tôi trực tiếp.
快速|kuàisù|a|nhanh chóng|⚡|这个城市在快速发展。|Thành phố này đang phát triển nhanh chóng.
速度|sùdù|d|tốc độ|🏎️|他跑步的速度很快。|Tốc độ chạy của anh ấy rất nhanh.
厉害|lìhai|a|lợi hại, giỏi; dữ dội|🦾|你会说五种语言，太厉害了！|Bạn biết năm thứ tiếng, giỏi quá!
强|qiáng|a|mạnh, giỏi|💪|他的学习能力很强。|Khả năng học của cậu ấy rất tốt.
重|chóng|f|lại, lần nữa; đọc zhòng: nặng||这个字写错了，请重写。|Chữ này viết sai rồi, hãy viết lại.
轻|qīng|a|nhẹ|🪶|这个箱子很轻。|Cái vali này rất nhẹ.
厚|hòu|a|dày|📚|这本词典真厚。|Quyển từ điển này dày thật.
细|xì|a|nhỏ, mảnh; tỉ mỉ||这种面条儿很细。|Loại mì này sợi rất nhỏ.
粗|cū|a|thô, to (bề ngang)||这棵树很粗。|Cái cây này thân rất to.
深|shēn|a|sâu; đậm (màu)|🌊|这条河很深，别下去。|Con sông này rất sâu, đừng xuống.
低|dī|a|thấp|⬇️|飞机飞得很低。|Máy bay bay rất thấp.
亮|liàng|a|sáng|🔆|这个灯不够亮。|Cái đèn này không đủ sáng.
满|mǎn|a|đầy, kín||教室里坐满了学生。|Trong lớp ngồi kín học sinh.
空|kōng|a|trống, rỗng; đọc kòng: thời gian rảnh||瓶子是空的。|Cái chai trống không.
假|jiǎ|a|giả||这些花是假的。|Những bông hoa này là giả.
活|huó|v|sống; linh hoạt||这条鱼还活着。|Con cá này vẫn còn sống.
生|shēng|v|sinh, đẻ; sống, chưa chín|👶|她生了一个女儿。|Cô ấy sinh một bé gái.
迟|chí|a|muộn, trễ||对不起，我来迟了。|Xin lỗi, tôi đến trễ.
巧|qiǎo|a|khéo; trùng hợp||真巧，你也在这儿！|Trùng hợp thật, bạn cũng ở đây!
# Tính chất và so sánh
相同|xiāngtóng|a|giống nhau||我们有相同的爱好。|Chúng tôi có cùng sở thích.
同样|tóngyàng|a|như nhau, tương tự||他们俩遇到了同样的问题。|Hai người họ gặp cùng một vấn đề.
相反|xiāngfǎn|a|trái ngược, ngược lại||我的看法跟你相反。|Quan điểm của tôi trái ngược với bạn.
相比|xiāngbǐ|v|so với||跟去年相比，今年更热。|So với năm ngoái, năm nay nóng hơn.
区别|qūbié|d|khác biệt; phân biệt||这两个词有什么区别？|Hai từ này khác nhau thế nào?
不如|bùrú|v|không bằng||我的汉语不如他。|Tiếng Trung của tôi không bằng anh ấy.
高于|gāoyú|v|cao hơn||这里的房租高于别的地方。|Tiền thuê nhà ở đây cao hơn nơi khác.
低于|dīyú|v|thấp hơn||这次的价格低于上次。|Giá lần này thấp hơn lần trước.
倍|bèi|q|lần, gấp|✖️|今年的人数是去年的两倍。|Số người năm nay gấp đôi năm ngoái.
多样|duōyàng|a|đa dạng||这里的食物很多样。|Đồ ăn ở đây rất đa dạng.
特点|tèdiǎn|d|đặc điểm||这个城市的特点是安静。|Đặc điểm của thành phố này là yên tĩnh.
样子|yàngzi|d|dáng vẻ, kiểu dáng||我还记得他小时候的样子。|Tôi vẫn nhớ dáng vẻ của nó hồi nhỏ.
好处|hǎochù|d|lợi ích, điểm tốt|👍|运动对身体有很多好处。|Vận động có nhiều lợi ích cho cơ thể.
坏处|huàichù|d|tác hại, điểm xấu|👎|吸烟只有坏处。|Hút thuốc chỉ có hại.
实际|shíjì|a|thực tế||这个计划不太实际。|Kế hoạch này không thực tế lắm.
真正|zhēnzhèng|a|thật sự, chân chính||他是我真正的朋友。|Anh ấy là người bạn thật sự của tôi.
基本|jīběn|a|cơ bản||这是最基本的要求。|Đây là yêu cầu cơ bản nhất.
共同|gòngtóng|a|chung, cùng||这是我们共同的责任。|Đây là trách nhiệm chung của chúng ta.
可惜|kěxī|a|đáng tiếc|😔|真可惜，你没看到那场比赛。|Tiếc thật, bạn không xem được trận đó.
值得|zhídé|v|đáng, xứng đáng||这本书值得看两遍。|Cuốn sách này đáng đọc hai lần.
值|zhí|v|đáng giá, trị giá|💎|这幅画值很多钱。|Bức tranh này đáng giá nhiều tiền.
原因|yuányīn|d|nguyên nhân||他没说迟到的原因。|Anh ấy không nói lý do đến muộn.
方面|fāngmiàn|d|phương diện, mặt||他在很多方面都比我强。|Anh ấy hơn tôi ở nhiều mặt.
便于|biànyú|v|tiện cho, dễ||把资料分为几个部分，便于查找。|Chia tài liệu thành mấy phần để tiện tra tìm.
不便|búbiàn|a|bất tiện||这里交通不便。|Giao thông ở đây bất tiện.
有着|yǒuzhe|v|có, mang||这个城市有着很长的历史。|Thành phố này có lịch sử lâu đời.
叫作|jiàozuò|v|gọi là||这种食物叫作月饼。|Món này gọi là bánh trung thu.
作为|zuòwéi|p|là, với tư cách là; coi như||作为学生，你应该努力学习。|Là học sinh, bạn nên chăm chỉ học.
# Số lượng
数量|shùliàng|d|số lượng|🔢|商品的数量不够。|Số lượng hàng không đủ.
数字|shùzì|d|chữ số, con số|🔢|八是中国人喜欢的数字。|Tám là con số người Trung Quốc thích.
数|shù|d|số; đọc shǔ: đếm||这个数不对，再算一遍。|Số này không đúng, tính lại đi.
算|suàn|v|tính; coi là|🧮|你算一下一共多少钱。|Bạn tính xem tổng cộng bao nhiêu tiền.
全部|quánbù|d|toàn bộ||全部作业都做完了。|Toàn bộ bài tập đã làm xong.
所有|suǒyǒu|a|tất cả||所有人都同意了。|Tất cả mọi người đều đồng ý.
一切|yíqiè|r|tất cả, mọi thứ||一切都会好的。|Mọi thứ rồi sẽ ổn.
部分|bùfen|d|phần, bộ phận||这只是一部分材料。|Đây chỉ là một phần tài liệu.
多数|duōshù|d|đa số||多数人反对这个计划。|Đa số phản đối kế hoạch này.
少数|shǎoshù|d|thiểu số, số ít||只有少数同学没来。|Chỉ có số ít bạn không đến.
大量|dàliàng|a|lượng lớn, rất nhiều||他读了大量的书。|Anh ấy đọc rất nhiều sách.
少量|shǎoliàng|a|lượng nhỏ, một ít||汤里要放少量的盐。|Trong canh phải cho một ít muối.
许多|xǔduō|m|rất nhiều||他去过许多国家。|Anh ấy đã đi nhiều nước.
整个|zhěnggè|a|toàn bộ, cả||整个城市都停电了。|Cả thành phố mất điện.
整|zhěng|a|cả, nguyên; đúng (giờ)|🕛|现在是十二点整。|Bây giờ là đúng mười hai giờ.
全|quán|a|toàn, cả; đủ||我们全家都喜欢旅行。|Cả nhà tôi đều thích du lịch.
任何|rènhé|r|bất kỳ||任何人都不能进去。|Không ai được vào.
各|gè|r|các, mỗi||各国的习惯不同。|Phong tục các nước khác nhau.
各个|gègè|r|từng, các||各个房间都打扫干净了。|Các phòng đều đã dọn sạch.
各位|gèwèi|r|các vị, quý vị|👥|各位观众，晚上好！|Kính chào quý vị khán giả!
各种|gèzhǒng|r|các loại||市场里有各种水果。|Ở chợ có đủ loại hoa quả.
其中|qízhōng|d|trong đó||我有五本小说，其中两本是新的。|Tôi có năm cuốn tiểu thuyết, trong đó hai cuốn mới.
另|lìng|r|khác, cái kia||他从另一个门出去了。|Anh ấy đi ra bằng cửa khác.
俩|liǎ|m|hai (người, cái)|👥|咱们俩一起去吧。|Hai chúng mình cùng đi nhé.
克|kè|q|gam|⚖️|放五克盐就够了。|Cho năm gam muối là đủ.
千克|qiānkè|q|ki-lô-gam|⚖️|一千克就是一公斤。|Một ki-lô-gam chính là một cân.
场|chǎng|q|trận, buổi (lượng từ)|🎬|我们看了一场电影。|Chúng tôi đã xem một buổi phim.
部|bù|q|bộ, cuốn (phim, tác phẩm)|🎞️|这部电影很感人。|Bộ phim này rất cảm động.
台|tái|q|cái, chiếc (máy móc)|🖥️|我买了一台新电脑。|Tôi đã mua một chiếc máy tính mới.
道|dào|q|câu (đề), món (ăn); con đường||这道题太难了。|Câu này khó quá.
幅|fú|q|bức (tranh)|🖼️|客厅里挂着一幅画。|Trong phòng khách treo một bức tranh.
片|piàn|q|viên, lát, khoảng|💊|这种药一次吃两片。|Thuốc này mỗi lần uống hai viên.
列|liè|q|đoàn (tàu), hàng||一列火车开过来了。|Một đoàn tàu chạy tới.
步|bù|d|bước|👣|超市就在前面，走几步就到。|Siêu thị ngay phía trước, đi vài bước là tới.
# Mức độ và ước lượng
十分|shífēn|f|vô cùng, rất||见到你十分高兴。|Rất vui được gặp bạn.
更加|gèngjiā|f|càng, hơn nữa||他比以前更加努力了。|Anh ấy càng chăm chỉ hơn trước.
多么|duōme|f|biết bao||多么美丽的地方啊！|Nơi này đẹp biết bao!
尤其|yóuqí|f|đặc biệt là||我喜欢运动，尤其是游泳。|Tôi thích thể thao, nhất là bơi.
稍微|shāowēi|f|hơi, một chút||请稍微等一下。|Xin đợi một chút.
稍|shāo|f|hơi, một chút||请稍等，我马上回来。|Xin chờ một lát, tôi quay lại ngay.
大大|dàdà|f|rất nhiều, đáng kể||交通大大方便了。|Giao thông thuận tiện hơn nhiều.
大约|dàyuē|f|khoảng, chừng||我大约八点到家。|Khoảng tám giờ tôi về đến nhà.
至少|zhìshǎo|f|ít nhất||你每天至少要睡七个小时。|Mỗi ngày bạn phải ngủ ít nhất bảy tiếng.
共|gòng|f|tổng cộng||全班共有三十人。|Cả lớp tổng cộng ba mươi người.
仅|jǐn|f|chỉ||这种票仅今天有效。|Vé này chỉ có hiệu lực hôm nay.
仅仅|jǐnjǐn|f|chỉ, vẻn vẹn||这仅仅是开始。|Đây mới chỉ là bắt đầu.
基本上|jīběnshàng|f|về cơ bản||作业基本上做完了。|Bài tập về cơ bản đã làm xong.
全都|quándōu|f|tất cả đều||他们全都走了。|Họ đi hết cả rồi.
够|gòu|v|đủ||我带的钱不够。|Tôi mang không đủ tiền.
不够|búgòu|f|không đủ, chưa đủ||这个答案不够详细。|Đáp án này chưa đủ chi tiết.
缺|quē|v|thiếu||我们还缺一个人。|Chúng tôi còn thiếu một người.
缺少|quēshǎo|v|thiếu, thiếu hụt||他缺少工作经验。|Anh ấy thiếu kinh nghiệm làm việc.
剩|shèng|v|còn lại, thừa||冰箱里只剩一个鸡蛋了。|Trong tủ lạnh chỉ còn một quả trứng.
确实|quèshí|f|quả thật, đúng là||这里的菜确实好吃。|Món ăn ở đây đúng là ngon.
实在|shízài|f|thật sự, quả thực||我实在走不动了。|Tôi thật sự không đi nổi nữa.
差点儿|chàdiǎnr|f|suýt nữa||我差点儿迟到了。|Tôi suýt nữa thì muộn.
也许|yěxǔ|f|có lẽ||也许他明天会来。|Có lẽ ngày mai anh ấy đến.
恐怕|kǒngpà|f|e rằng||恐怕要下雨了。|E là sắp mưa.
偶尔|ǒu'ěr|f|thỉnh thoảng||我偶尔去看电影。|Thỉnh thoảng tôi đi xem phim.
往往|wǎngwǎng|f|thường thường||他周末往往很晚起床。|Cuối tuần anh ấy thường dậy muộn.
老是|lǎoshì|f|cứ, lúc nào cũng||你怎么老是忘带钥匙？|Sao bạn cứ quên mang chìa khóa thế?
从来|cónglái|f|từ trước đến nay||我从来没去过北京。|Tôi chưa từng đến Bắc Kinh.
好好|hǎohǎo|f|cho tốt, hẳn hoi||你要好好休息。|Bạn phải nghỉ ngơi cho tốt.
# Cách thức và nhấn mạnh
赶紧|gǎnjǐn|f|mau, khẩn trương|🏃|赶紧起床，要迟到了！|Mau dậy đi, muộn mất!
赶快|gǎnkuài|f|mau, nhanh||赶快给他打电话。|Mau gọi điện cho anh ấy.
忽然|hūrán|f|bỗng nhiên||灯忽然不亮了。|Đèn bỗng nhiên không sáng nữa.
竟然|jìngrán|f|lại, không ngờ|😮|他竟然忘了自己的生日。|Không ngờ anh ấy quên cả sinh nhật mình.
到底|dàodǐ|f|rốt cuộc||你到底去不去？|Rốt cuộc bạn có đi không?
究竟|jiūjìng|f|rốt cuộc, cuối cùng||究竟发生了什么事？|Rốt cuộc đã xảy ra chuyện gì?
难道|nándào|f|chẳng lẽ||难道你不知道吗？|Chẳng lẽ bạn không biết sao?
千万|qiānwàn|f|nhất thiết, dù thế nào|⚠️|路上千万要小心！|Đi đường nhất định phải cẩn thận!
重新|chóngxīn|f|lại từ đầu||我想重新开始。|Tôi muốn bắt đầu lại.
再次|zàicì|f|lần nữa||欢迎您再次来我们店。|Chào mừng ông lại đến cửa hàng chúng tôi.
互相|hùxiāng|f|lẫn nhau||同学们互相学习。|Các bạn học hỏi lẫn nhau.
相互|xiānghù|f|lẫn nhau, qua lại||我们要相互理解。|Chúng ta phải thấu hiểu lẫn nhau.
专门|zhuānmén|f|chuyên, riêng||这本书是专门为儿童写的。|Cuốn sách này viết riêng cho trẻ em.
顺便|shùnbiàn|f|nhân tiện||你去超市的时候，顺便帮我买一些水果吧。|Khi đi siêu thị, tiện mua giúp tôi ít hoa quả nhé.
随便|suíbiàn|a|tùy ý, tùy tiện||大家随便坐。|Mọi người cứ ngồi tự nhiên.
暂时|zànshí|a|tạm thời||我暂时住在朋友家。|Tôi tạm thời ở nhà bạn.
正好|zhènghǎo|f|vừa đúng lúc, vừa khéo||你来得正好，我们要吃饭了。|Bạn đến đúng lúc, chúng tôi sắp ăn cơm.
仍然|réngrán|f|vẫn||他仍然住在那个小城市。|Anh ấy vẫn sống ở thành phố nhỏ đó.
仍|réng|f|vẫn (văn viết)||问题仍没有解决。|Vấn đề vẫn chưa được giải quyết.
已|yǐ|f|đã (văn viết)||会议已结束。|Cuộc họp đã kết thúc.
将|jiāng|f|sẽ; (văn viết) như 把||比赛将在明天举行。|Trận đấu sẽ diễn ra ngày mai.
将要|jiāngyào|f|sắp, sẽ||飞机将要起飞。|Máy bay sắp cất cánh.
从此|cóngcǐ|f|từ đó||从此他们再也没见过面。|Từ đó họ không gặp lại nhau nữa.
从中|cóngzhōng|f|từ đó, trong đó||我从中学到了很多。|Tôi học được nhiều điều từ đó.
不断|búduàn|f|không ngừng||他的水平在不断提高。|Trình độ của anh ấy không ngừng nâng cao.
接着|jiēzhe|f|tiếp theo, tiếp tục||请你接着往下读。|Bạn hãy đọc tiếp.
不必|búbì|f|không cần||你不必担心。|Bạn không cần lo.
不得不|bùdébù|f|đành phải, buộc phải||他病了，不得不请假。|Anh ấy ốm nên đành phải xin nghỉ.
只好|zhǐhǎo|f|đành phải||没有车，我只好走回家。|Không có xe, tôi đành đi bộ về.
本来|běnlái|f|vốn dĩ, lúc đầu||我本来不想来。|Lúc đầu tôi không muốn đến.
原来|yuánlái|f|hóa ra; ban đầu, cũ|💡|原来你也在学汉语！|Hóa ra bạn cũng học tiếng Trung!
实际上|shíjìshàng|f|trên thực tế||实际上，这件事不难。|Trên thực tế, việc này không khó.
是否|shìfǒu|f|có hay không||请告诉我你是否参加。|Hãy cho tôi biết bạn có tham gia không.
能否|néng fǒu|v|có thể… không||您能否帮我一下？|Ông có thể giúp tôi một chút không?
最终|zuìzhōng|d|cuối cùng||这是我们最终的决定。|Đây là quyết định cuối cùng của chúng tôi.
无法|wúfǎ|v|không thể||我无法回答这个问题。|Tôi không thể trả lời câu hỏi này.
无|wú|v|không, không có||房间里空无一人。|Trong phòng không một bóng người.
上门|shàngmén|v|đến tận nhà|🚪|师傅明天上门修空调。|Mai thợ đến tận nhà sửa điều hòa.
嗯|ǹg|e|ừ, ừm||嗯，我知道了。|Ừ, tôi biết rồi.
# Nối ý
不仅|bùjǐn|c|không chỉ||她不仅漂亮，而且聪明。|Cô ấy không chỉ xinh mà còn thông minh.
不光|bùguāng|c|không chỉ (khẩu ngữ)||不光我喜欢，大家都喜欢。|Không chỉ tôi thích, ai cũng thích.
并且|bìngqiě|c|và, hơn nữa||他会唱歌，并且唱得很好。|Anh ấy biết hát, hơn nữa hát rất hay.
并|bìng|c|và; (đứng trước 不, 没) hoàn toàn||我并不想去。|Tôi hoàn toàn không muốn đi.
与|yǔ|c|và, với (văn viết)||这是关于爱与友情的小说。|Đây là tiểu thuyết về tình yêu và tình bạn.
既|jì|c|vừa… (既…又…)||这件衣服既便宜又好看。|Bộ quần áo này vừa rẻ vừa đẹp.
既然|jìrán|c|đã… thì||既然来了，就多住几天吧。|Đã đến rồi thì ở thêm mấy ngày đi.
而|ér|c|mà, còn, nhưng||他喜欢安静，而我喜欢热闹。|Anh ấy thích yên tĩnh, còn tôi thích náo nhiệt.
然而|rán'ér|c|tuy nhiên||他很努力，然而没有成功。|Anh ấy rất cố gắng, tuy nhiên không thành công.
却|què|f|lại, nhưng lại||他说来，却没有来。|Anh ấy nói đến nhưng lại không đến.
不过|búguò|c|nhưng, có điều||这件大衣很好看，不过太贵了。|Áo khoác này đẹp, có điều đắt quá.
尽管|jǐnguǎn|c|mặc dù; cứ việc||尽管很累，他还是坚持工作。|Mặc dù rất mệt, anh ấy vẫn cố làm việc.
即使|jíshǐ|c|cho dù||即使下雨，我也要去。|Cho dù mưa tôi cũng đi.
就是|jiùshì|c|chính là; dù là; chỉ có điều||这家店不错，就是有点儿远。|Quán này được, chỉ có điều hơi xa.
不管|bùguǎn|c|bất kể, dù||不管多忙，他都会给我打电话。|Dù bận thế nào anh ấy cũng gọi cho tôi.
不论|búlùn|c|bất kể, dù||不论谁来，我们都欢迎。|Dù ai đến chúng tôi cũng hoan nghênh.
无论|wúlùn|c|bất luận||无论怎么样，你都不能放弃。|Dù thế nào bạn cũng không được bỏ cuộc.
要是|yàoshi|c|nếu (khẩu ngữ)||要是有时间，我就去找你。|Nếu có thời gian tôi sẽ đến tìm bạn.
否则|fǒuzé|c|nếu không thì||快走，否则要迟到了。|Đi nhanh lên, nếu không sẽ muộn.
因此|yīncǐ|c|vì vậy||他生病了，因此没来上班。|Anh ấy ốm, vì vậy không đi làm.
由于|yóuyú|c|do, bởi vì||由于天气原因，航班取消了。|Do thời tiết, chuyến bay bị hủy.
于是|yúshì|c|thế là||没赶上地铁，于是我打车回家了。|Không kịp tàu điện ngầm, thế là tôi gọi xe về.
甚至|shènzhì|c|thậm chí||他忙得甚至没时间吃饭。|Anh ấy bận đến mức thậm chí không có thời gian ăn.
另外|lìngwài|c|ngoài ra; cái khác||另外，请带上你的护照。|Ngoài ra, hãy mang theo hộ chiếu.
此外|cǐwài|c|ngoài ra||他会弹琴，此外还会跳舞。|Anh ấy biết chơi đàn, ngoài ra còn biết nhảy.
加上|jiāshàng|c|cộng thêm, thêm vào||下雨，加上堵车，我来晚了。|Trời mưa cộng thêm tắc đường, tôi đến muộn.
再说|zàishuō|c|vả lại; để sau hẵng nói||太晚了，再说也没有车了。|Muộn quá rồi, vả lại cũng hết xe.
同时|tóngshí|d|đồng thời, cùng lúc||他们同时到了门口。|Họ đến cửa cùng một lúc.
首先|shǒuxiān|f|trước tiên|1️⃣|首先，我介绍一下自己。|Trước tiên, tôi xin tự giới thiệu.
其次|qícì|r|thứ hai, tiếp theo|2️⃣|首先要认真，其次要有耐心。|Trước hết phải nghiêm túc, tiếp đến phải kiên nhẫn.
# Giới từ và từ chức năng
对于|duìyú|p|đối với||对于这个问题，我没有意见。|Đối với vấn đề này, tôi không có ý kiến.
随着|suízhe|p|cùng với, theo||随着社会的发展，生活越来越方便。|Cùng với sự phát triển của xã hội, cuộc sống ngày càng tiện lợi.
通过|tōngguò|p|thông qua; đỗ, vượt qua||通过朋友介绍，他们认识了。|Họ quen nhau qua bạn bè giới thiệu.
由|yóu|p|do, bởi||今天的晚饭由我来做。|Bữa tối hôm nay do tôi nấu.
自|zì|p|từ (văn viết)||自去年开始，他一直在学汉语。|Từ năm ngoái đến nay anh ấy vẫn học tiếng Trung.
当|dāng|v|làm (nghề, vai trò); khi||她想当医生。|Cô ấy muốn làm bác sĩ.
连|lián|p|đến cả, ngay cả||他忙得连饭都没吃。|Anh ấy bận đến mức cơm cũng chưa ăn.
使|shǐ|v|khiến, làm cho||这个消息使我很高兴。|Tin này khiến tôi rất vui.
之|zhī|u|của (văn viết)||这是学生之家。|Đây là ngôi nhà của sinh viên.
此|cǐ|r|này, đây (văn viết)||此事跟我没有关系。|Việc này không liên quan đến tôi.
此次|cǐ cì|r|lần này (văn viết)||此次活动非常成功。|Sự kiện lần này vô cùng thành công.
性|xìng|x|tính, -tính (hậu tố)||学习汉语要有计划性。|Học tiếng Trung phải có tính kế hoạch.
感|gǎn|x|cảm giác, tinh thần (hậu tố)||他是个很有责任感的人。|Anh ấy là người rất có tinh thần trách nhiệm.
分为|fēnwéi|v|chia thành||这本书分为三个部分。|Cuốn sách này chia làm ba phần.
通|tōng|v|thông, thông suốt||电话终于打通了。|Cuối cùng cũng gọi được điện thoại.
气|qì|d|khí, hơi; tức giận||别生他的气了。|Đừng giận anh ấy nữa.
厂|chǎng|d|nhà máy, xưởng|🏭|他在一家电视厂上班。|Anh ấy làm ở một nhà máy tivi.
工厂|gōngchǎng|d|nhà máy|🏭|这个工厂做汽车。|Nhà máy này sản xuất ô tô.
`

export const HSK5 = `
# Gia đình và hôn nhân
儿女|érnǚ|d|con cái (con trai và con gái)|👧|老人的儿女都在外地工作。|Con cái của ông cụ đều làm việc ở nơi khác.
子女|zǐnǚ|d|con cái (trang trọng)|🧒|父母都希望子女幸福。|Bố mẹ nào cũng mong con cái hạnh phúc.
夫妇|fūfù|d|vợ chồng (trang trọng)|👫|这对夫妇结婚三十年了。|Cặp vợ chồng này cưới nhau ba mươi năm rồi.
老公|lǎogōng|d|chồng, ông xã (thân mật)|🤵|我老公做菜比我好吃。|Ông xã tôi nấu ăn ngon hơn tôi.
老婆|lǎopo|d|vợ, bà xã (thân mật)|👰|他每天开车送老婆上班。|Ngày nào anh ấy cũng lái xe đưa vợ đi làm.
太太|tàitai|d|bà, phu nhân; vợ (lịch sự)|👩|王先生和他太太都是医生。|Ông Vương và vợ đều là bác sĩ.
姥姥|lǎolao|d|bà ngoại (miền Bắc Trung Quốc)|👵|姥姥包的饺子最好吃。|Sủi cảo bà ngoại gói là ngon nhất.
姥爷|lǎoye|d|ông ngoại (miền Bắc Trung Quốc)|👴|姥爷每天早上去公园锻炼身体。|Sáng nào ông ngoại cũng ra công viên tập thể dục.
外公|wàigōng|d|ông ngoại|👴|外公给我讲了很多过去的故事。|Ông ngoại kể cho tôi nhiều chuyện ngày xưa.
外婆|wàipó|d|bà ngoại|👵|放假的时候我常去外婆家。|Khi nghỉ tôi thường sang nhà bà ngoại.
大妈|dàmā|d|bác gái (gọi người phụ nữ lớn tuổi)|👩‍🦳|楼下的大妈们每天晚上跳舞。|Các bác gái dưới nhà tối nào cũng nhảy múa.
大爷|dàye|d|bác trai (gọi người đàn ông lớn tuổi)|👨‍🦳|大爷，请问地铁站怎么走？|Bác ơi, cho cháu hỏi đến ga tàu điện ngầm đi thế nào ạ?
宝贝|bǎobèi|d|cục cưng, bảo bối|👶|宝贝，快来吃饭！|Cục cưng ơi, mau lại ăn cơm!
宝|bǎo|d|báu vật, của quý|💎|孩子是父母的宝。|Con là báu vật của bố mẹ.
亲人|qīnrén|d|người thân|👪|他在这个城市没有亲人。|Anh ấy không có người thân ở thành phố này.
亲情|qīnqíng|d|tình thân, tình ruột thịt||这部电影讲的是亲情。|Bộ phim này nói về tình thân.
亲朋好友|qīnpéng-hǎoyǒu|e|bạn bè người thân||亲朋好友都来参加他们的婚礼。|Bạn bè người thân đều đến dự đám cưới của họ.
恋爱|liàn'ài|v|yêu đương; tình yêu|💑|他们恋爱两年就结婚了。|Họ yêu nhau hai năm thì cưới.
失恋|shīliàn|v|thất tình|💔|他失恋以后瘦了很多。|Sau khi thất tình, anh ấy gầy đi nhiều.
分手|fēnshǒu|v|chia tay (người yêu)||他们因为距离太远分手了。|Họ chia tay vì ở quá xa nhau.
离婚|líhūn|v|ly hôn||离婚对孩子影响很大。|Ly hôn ảnh hưởng rất lớn đến con cái.
婚礼|hūnlǐ|d|đám cưới|💒|他们的婚礼简单又温暖。|Đám cưới của họ giản dị mà ấm áp.
新郎|xīnláng|d|chú rể|🤵|新郎紧张得手都出汗了。|Chú rể hồi hộp đến mức tay đổ cả mồ hôi.
新娘|xīnniáng|d|cô dâu|👰|新娘今天真漂亮！|Hôm nay cô dâu đẹp quá!
新人|xīnrén|d|cô dâu chú rể; người mới|💍|大家一起祝福这对新人。|Mọi người cùng chúc phúc cho đôi tân hôn.
# Con người và xã hội
本人|běnrén|r|bản thân, chính người đó||取护照必须本人来。|Lấy hộ chiếu thì phải đích thân đến.
个人|gèrén|d|cá nhân||这只是我个人的看法。|Đây chỉ là ý kiến cá nhân tôi.
自身|zìshēn|d|tự thân, bản thân||要学会从自身找原因。|Phải học cách tìm nguyên nhân từ chính bản thân mình.
他人|tārén|r|người khác||在图书馆说话会影响他人。|Nói chuyện trong thư viện sẽ ảnh hưởng người khác.
彼此|bǐcǐ|r|lẫn nhau, đôi bên||朋友之间要彼此信任。|Bạn bè phải tin tưởng lẫn nhau.
各自|gèzì|r|mỗi người, riêng từng người||下课以后，同学们各自回家了。|Tan học, các bạn ai về nhà nấy.
双方|shuāngfāng|d|hai bên||双方都同意这个价格。|Hai bên đều đồng ý mức giá này.
男子|nánzǐ|d|người đàn ông; nam (thể thao)|👨|一名男子在车站丢了钱包。|Một người đàn ông bị mất ví ở nhà ga.
女子|nǚzǐ|d|người phụ nữ; nữ (thể thao)|👩|她得了女子一百米冠军。|Cô ấy giành chức vô địch 100 mét nữ.
妇女|fùnǚ|d|phụ nữ|👩|三月八号是妇女节。|Mùng 8 tháng 3 là ngày Phụ nữ.
小姐|xiǎojiě|d|cô (xưng hô)|👩|李小姐，这是您的行李。|Cô Lý, đây là hành lý của cô.
成人|chéngrén|d|người lớn; trưởng thành|🧑|成人票五十元，儿童票二十五元。|Vé người lớn 50 tệ, vé trẻ em 25 tệ.
成年|chéngnián|v|đến tuổi trưởng thành||他的孩子都已经成年了。|Các con của ông ấy đều đã trưởng thành.
年纪|niánjì|d|tuổi, tuổi tác||爷爷年纪大了，走路很慢。|Ông có tuổi rồi, đi lại rất chậm.
一代|yídài|d|một thế hệ||年轻一代更喜欢网上购物。|Thế hệ trẻ thích mua sắm trên mạng hơn.
熟人|shúrén|d|người quen||我在火车上碰见了一个熟人。|Tôi tình cờ gặp một người quen trên tàu.
伙伴|huǒbàn|d|bạn đồng hành, đối tác|🤝|狗是人类最好的伙伴。|Chó là bạn đồng hành tốt nhất của con người.
对象|duìxiàng|d|đối tượng; người yêu||这次调查的对象是大学生。|Đối tượng của cuộc khảo sát này là sinh viên.
敌人|dírén|d|kẻ thù||他把敌人变成了朋友。|Anh ấy đã biến kẻ thù thành bạn.
路人|lùrén|d|người qua đường|🚶|一位路人帮他打了报警电话。|Một người qua đường giúp anh ấy gọi điện báo cảnh sát.
行人|xíngrén|d|người đi bộ|🚶|开车时要注意行人。|Khi lái xe phải chú ý người đi bộ.
人群|rénqún|d|đám đông|👥|他在人群中找到了自己的孩子。|Anh ấy tìm thấy con mình giữa đám đông.
群体|qúntǐ|d|nhóm người, cộng đồng||老年人是这里最大的群体。|Người cao tuổi là nhóm đông nhất ở đây.
大众|dàzhòng|d|đại chúng, công chúng||这部电影很受大众欢迎。|Bộ phim này rất được đại chúng yêu thích.
老百姓|lǎobǎixìng|d|người dân, dân thường||老百姓最关心的是物价。|Điều người dân quan tâm nhất là giá cả.
市民|shìmín|d|người dân thành phố|🏙️|周末很多市民去公园放松。|Cuối tuần nhiều người dân thành phố ra công viên thư giãn.
居民|jūmín|d|cư dân|🏘️|小区居民都反对这个计划。|Cư dân trong khu đều phản đối kế hoạch này.
人民|rénmín|d|nhân dân||医生要为人民服务。|Bác sĩ phải phục vụ nhân dân.
人类|rénlèi|d|loài người, nhân loại|🌍|水对人类非常重要。|Nước vô cùng quan trọng với loài người.
人口|rénkǒu|d|dân số||这个城市的人口超过一千万。|Dân số thành phố này vượt quá mười triệu.
人际|rénjì|a|giữa người với người||他很会处理人际关系。|Anh ấy rất biết xử lý các mối quan hệ.
人物|rénwù|d|nhân vật||他是历史上的重要人物。|Ông là nhân vật quan trọng trong lịch sử.
身份|shēnfèn|d|thân phận, danh tính|🪪|警察正在调查他的身份。|Cảnh sát đang điều tra danh tính của anh ta.
地位|dìwèi|d|địa vị||她在公司的地位很高。|Địa vị của cô ấy trong công ty rất cao.
族|zú|x|tộc, dân tộc; nhóm người||上班族早上都很忙。|Dân công sở buổi sáng ai cũng bận.
贵姓|guìxìng|e|quý danh (hỏi họ lịch sự)||您好，请问您贵姓？|Chào ông, xin hỏi quý danh của ông?
陌生|mòshēng|a|lạ, xa lạ||不要给陌生人开门。|Đừng mở cửa cho người lạ.
# Nghề nghiệp và chức vụ
老板|lǎobǎn|d|ông chủ, sếp|👨‍💼|老板今天心情不错。|Hôm nay tâm trạng sếp khá tốt.
员工|yuángōng|d|nhân viên|👩‍💼|公司一共有三百名员工。|Công ty có tổng cộng 300 nhân viên.
职工|zhígōng|d|công nhân viên||学校职工可以在食堂吃饭。|Công nhân viên của trường có thể ăn ở nhà ăn.
公务员|gōngwùyuán|d|công chức||父母希望我当公务员。|Bố mẹ mong tôi làm công chức.
工程师|gōngchéngshī|d|kỹ sư|👷|他是一名软件工程师。|Anh ấy là kỹ sư phần mềm.
农民|nóngmín|d|nông dân|👨‍🌾|农民正在地里工作。|Nông dân đang làm việc ngoài đồng.
商人|shāngrén|d|thương nhân|🧑‍💼|他是一个很成功的商人。|Anh ấy là một thương nhân rất thành công.
飞行员|fēixíngyuán|d|phi công|👨‍✈️|他从小就想当飞行员。|Từ nhỏ anh ấy đã muốn làm phi công.
乘务员|chéngwùyuán|d|tiếp viên, nhân viên phục vụ trên tàu xe||乘务员正在检查车票。|Nhân viên trên tàu đang soát vé.
保安|bǎo'ān|d|bảo vệ|💂|保安不让我们进去。|Bảo vệ không cho chúng tôi vào.
秘书|mìshū|d|thư ký|👩‍💼|秘书已经安排好了会议。|Thư ký đã sắp xếp xong cuộc họp.
主任|zhǔrèn|d|chủ nhiệm, trưởng (khoa, phòng)||办公室主任出差了。|Trưởng văn phòng đi công tác rồi.
主席|zhǔxí|d|chủ tịch||他是学生会主席。|Anh ấy là chủ tịch hội sinh viên.
总统|zǒngtǒng|d|tổng thống||新总统下个月来中国访问。|Tân tổng thống tháng sau sang thăm Trung Quốc.
领导|lǐngdǎo|d|lãnh đạo; dẫn dắt||领导批准了我的申请。|Lãnh đạo đã duyệt đơn của tôi.
专家|zhuānjiā|d|chuyên gia|🧑‍🔬|专家认为这种药很安全。|Chuyên gia cho rằng loại thuốc này rất an toàn.
学者|xuézhě|d|học giả|🧑‍🎓|许多学者参加了这次会议。|Nhiều học giả tham dự hội nghị này.
诗人|shīrén|d|nhà thơ|✍️|李白是中国有名的诗人。|Lý Bạch là nhà thơ nổi tiếng của Trung Quốc.
导演|dǎoyǎn|d|đạo diễn; đạo diễn (phim)|🎬|这位导演拍过很多好电影。|Vị đạo diễn này đã quay nhiều phim hay.
明星|míngxīng|d|ngôi sao, người nổi tiếng|🌟|她是年轻人喜爱的明星。|Cô ấy là ngôi sao được giới trẻ yêu thích.
嘉宾|jiābīn|d|khách mời|🎤|今天的嘉宾是一位作家。|Khách mời hôm nay là một nhà văn.
冠军|guànjūn|d|quán quân, nhà vô địch|🏆|他三次获得世界冠军。|Anh ấy ba lần vô địch thế giới.
裁判|cáipàn|d|trọng tài|🧑‍⚖️|裁判说这个球不算。|Trọng tài nói bàn này không được tính.
选手|xuǎnshǒu|d|tuyển thủ, thí sinh|🏃|每位选手只有三分钟时间。|Mỗi thí sinh chỉ có ba phút.
对手|duìshǒu|d|đối thủ|🥊|这次的对手非常强大。|Đối thủ lần này vô cùng mạnh.
志愿者|zhìyuànzhě|d|tình nguyện viên|🙋|志愿者每个月去看望老人。|Tình nguyện viên hằng tháng đến thăm người già.
主人|zhǔrén|d|chủ nhà, người chủ||小狗在门口等主人回来。|Chú chó đợi chủ về ở cửa.
成员|chéngyuán|d|thành viên||我们家一共有五个成员。|Nhà tôi có tất cả năm thành viên.
人才|réncái|d|nhân tài||公司需要各种人才。|Công ty cần đủ loại nhân tài.
# Tính cách và phẩm chất
个性|gèxìng|d|cá tính||每个孩子都有自己的个性。|Đứa trẻ nào cũng có cá tính riêng.
善良|shànliáng|a|lương thiện, tốt bụng|😇|她又善良又热情。|Cô ấy vừa tốt bụng vừa nhiệt tình.
坚强|jiānqiáng|a|kiên cường||生病以后，她变得更坚强了。|Sau khi ốm, cô ấy trở nên kiên cường hơn.
大胆|dàdǎn|a|táo bạo, mạnh dạn||老师让我们大胆地说汉语。|Thầy bảo chúng tôi cứ mạnh dạn nói tiếng Trung.
胆小|dǎnxiǎo|a|nhát gan|🐭|妹妹很胆小，不敢一个人睡觉。|Em gái tôi rất nhát, không dám ngủ một mình.
谨慎|jǐnshèn|a|thận trọng||签合同的时候要谨慎。|Khi ký hợp đồng phải thận trọng.
虚心|xūxīn|a|khiêm tốn, cầu thị||他总是虚心接受别人的意见。|Anh ấy luôn khiêm tốn tiếp thu ý kiến người khác.
勤奋|qínfèn|a|chăm chỉ, cần cù||他是班里最勤奋的学生。|Cậu ấy là học sinh chăm chỉ nhất lớp.
能干|nénggàn|a|giỏi giang, tháo vát||你女儿真能干！|Con gái chị giỏi giang thật!
热心|rèxīn|a|nhiệt tình, sốt sắng||邻居王大爷是个热心人。|Bác Vương hàng xóm là người nhiệt tình.
亲切|qīnqiè|a|thân thiết, gần gũi||新老师对我们很亲切。|Cô giáo mới rất gần gũi với chúng tôi.
真诚|zhēnchéng|a|chân thành||谢谢你真诚的帮助。|Cảm ơn sự giúp đỡ chân thành của bạn.
可靠|kěkào|a|đáng tin cậy||这个消息可靠吗？|Tin này có đáng tin không?
乐观|lèguān|a|lạc quan|😄|他对未来很乐观。|Anh ấy rất lạc quan về tương lai.
消极|xiāojí|a|tiêu cực||不要用消极的态度看问题。|Đừng nhìn vấn đề bằng thái độ tiêu cực.
调皮|tiáopí|a|nghịch ngợm|😜|这个男孩儿又调皮又聪明。|Cậu bé này vừa nghịch vừa thông minh.
傻|shǎ|a|ngốc, khờ|🤪|别傻了，他是跟你开玩笑的。|Đừng ngốc thế, anh ấy đùa với cậu thôi.
严肃|yánsù|a|nghiêm túc, nghiêm nghị|😐|爸爸看起来很严肃，其实很幽默。|Bố trông nghiêm nghị nhưng thật ra rất hài hước.
敏感|mǐngǎn|a|nhạy cảm||她对别人的话很敏感。|Cô ấy rất nhạy cảm với lời người khác nói.
专心|zhuānxīn|a|chuyên tâm, tập trung||开车的时候要专心。|Khi lái xe phải tập trung.
自觉|zìjué|a|tự giác||孩子每天自觉完成作业。|Ngày nào con cũng tự giác làm xong bài tập.
灵活|línghuó|a|linh hoạt, nhanh nhẹn||我们的上班时间很灵活。|Giờ làm việc của chúng tôi rất linh hoạt.
了不起|liǎobuqǐ|a|giỏi, đáng nể|👏|你会说四种语言，真了不起！|Bạn nói được bốn thứ tiếng, đáng nể thật!
魅力|mèilì|d|sức hút, sức quyến rũ|✨|这座古城很有魅力。|Tòa thành cổ này rất có sức hút.
勇气|yǒngqì|d|dũng khí, lòng can đảm|🦁|他没有勇气把这件事告诉她。|Anh ấy không đủ can đảm kể chuyện này với cô ấy.
智慧|zhìhuì|d|trí tuệ|🦉|老人的话充满智慧。|Lời của cụ già đầy trí tuệ.
# Cảm xúc và tâm trạng
情绪|qíngxù|d|cảm xúc, tâm trạng||他最近情绪不太好。|Dạo này tâm trạng anh ấy không tốt lắm.
情感|qínggǎn|d|tình cảm, cảm xúc||音乐可以表达人的情感。|Âm nhạc có thể biểu đạt cảm xúc con người.
心态|xīntài|d|tâm thế, tâm thái||比赛时心态很重要。|Khi thi đấu, tâm lý rất quan trọng.
心理|xīnlǐ|d|tâm lý|🧠|她在大学学习心理学。|Cô ấy học tâm lý học ở đại học.
表情|biǎoqíng|d|nét mặt, biểu cảm|😮|看他的表情，好像不太高兴。|Nhìn nét mặt anh ấy, hình như không vui lắm.
微笑|wēixiào|v|mỉm cười; nụ cười|🙂|她微笑着跟大家打招呼。|Cô ấy mỉm cười chào mọi người.
惊喜|jīngxǐ|a|ngạc nhiên vui mừng; bất ngờ|🎁|朋友们给了我一个惊喜。|Bạn bè đã dành cho tôi một điều bất ngờ.
平静|píngjìng|a|bình tĩnh, yên ả|😌|听到结果后，他很平静。|Nghe kết quả xong, anh ấy rất bình thản.
沉默|chénmò|v|im lặng|🤐|他沉默了一会儿才回答。|Anh ấy im lặng một lát rồi mới trả lời.
安慰|ānwèi|v|an ủi|🫂|她哭了，我不知道怎么安慰她。|Cô ấy khóc, tôi không biết an ủi thế nào.
抱怨|bàoyuàn|v|than phiền|😤|别总是抱怨工作太多。|Đừng lúc nào cũng than phiền việc quá nhiều.
痛苦|tòngkǔ|a|đau khổ|😣|失去亲人是很痛苦的事。|Mất người thân là chuyện rất đau khổ.
遗憾|yíhàn|a|đáng tiếc, tiếc nuối|😔|没能见到他，我觉得很遗憾。|Không gặp được anh ấy, tôi thấy rất tiếc.
无奈|wúnài|v|bất đắc dĩ, đành chịu||他无奈地笑了笑。|Anh ấy cười bất lực.
犹豫|yóuyù|a|do dự|🤔|她犹豫了很久才买下来。|Cô ấy do dự rất lâu mới mua.
可怕|kěpà|a|đáng sợ|😱|晚上我做了一个可怕的梦。|Ban đêm tôi có một giấc mơ đáng sợ.
好奇|hàoqí|a|tò mò|🧐|孩子对什么都很好奇。|Trẻ con tò mò với mọi thứ.
迷|mí|v|mê, say mê; mê người||他最近迷上了摄影。|Dạo này anh ấy mê chụp ảnh.
疯狂|fēngkuáng|a|điên cuồng||球迷们疯狂地喊着他的名字。|Người hâm mộ hò hét tên anh ấy cuồng nhiệt.
在乎|zàihu|v|để tâm, bận tâm||他不在乎别人怎么看他。|Anh ấy không để tâm người khác nhìn mình thế nào.
珍惜|zhēnxī|v|trân trọng, quý trọng||我们要珍惜时间。|Chúng ta phải quý trọng thời gian.
想念|xiǎngniàn|v|nhớ nhung|💭|出国以后，我常常想念家乡的菜。|Ra nước ngoài rồi, tôi thường nhớ món ăn quê nhà.
同情|tóngqíng|v|đồng cảm, thương cảm||大家都很同情他的经历。|Mọi người đều thương cảm cho những gì anh ấy trải qua.
信任|xìnrèn|v|tin tưởng, tín nhiệm|🤝|谢谢您对我的信任。|Cảm ơn ông đã tin tưởng tôi.
尊敬|zūnjìng|v|tôn kính, kính trọng||学生们都很尊敬这位老教授。|Sinh viên đều kính trọng vị giáo sư già này.
亲爱|qīn'ài|a|thân yêu, thân mến|💌|亲爱的妈妈，生日快乐！|Mẹ thân yêu, chúc mẹ sinh nhật vui vẻ!
热爱|rè'ài|v|yêu tha thiết, nhiệt huyết với|❤️|她非常热爱自己的工作。|Cô ấy vô cùng yêu công việc của mình.
享受|xiǎngshòu|v|tận hưởng|🏖️|周末我喜欢在家享受安静。|Cuối tuần tôi thích ở nhà tận hưởng sự yên tĩnh.
欣赏|xīnshǎng|v|thưởng thức; đánh giá cao||我很欣赏他的工作能力。|Tôi rất đánh giá cao năng lực làm việc của anh ấy.
乐趣|lèqù|d|niềm vui, thú vui||他在音乐中找到了乐趣。|Anh ấy tìm thấy niềm vui trong âm nhạc.
愿望|yuànwàng|d|nguyện vọng, điều ước|🌠|我的愿望是到世界各地旅行。|Điều ước của tôi là đi du lịch khắp thế giới.
愿|yuàn|v|mong, nguyện||愿你每天都开心。|Mong bạn ngày nào cũng vui.
不幸|búxìng|a|bất hạnh, không may||他不幸在车祸中去世了。|Anh ấy không may qua đời trong một vụ tai nạn xe.
幸运|xìngyùn|a|may mắn|🍀|能认识你，我很幸运。|Được quen bạn, tôi rất may mắn.
运气|yùnqi|d|vận may|🎲|今天运气真好，一出门就打到了车。|Hôm nay may thật, vừa ra cửa đã bắt được xe.
好运|hǎoyùn|d|vận may, may mắn|🍀|祝你考试好运！|Chúc bạn thi may mắn!
命运|mìngyùn|d|số phận, vận mệnh||知识可以改变命运。|Tri thức có thể thay đổi số phận.
命|mìng|d|mạng sống; số mệnh||是医生救了我的命。|Chính bác sĩ đã cứu mạng tôi.
福|fú|d|phúc|🧧|过年时，很多人家的门上贴着“福”字。|Dịp Tết, trên cửa nhiều nhà dán chữ “Phúc”.
# Cơ thể và dáng vẻ
身材|shēncái|d|vóc dáng|🧍|她经常运动，身材很好。|Cô ấy thường xuyên vận động, vóc dáng rất đẹp.
人体|réntǐ|d|cơ thể người|🫀|人体大部分是水。|Phần lớn cơ thể người là nước.
大脑|dànǎo|d|bộ não|🧠|睡觉时，大脑也在工作。|Khi ngủ, bộ não cũng làm việc.
嘴巴|zuǐba|d|miệng, mồm|👄|请张开嘴巴让我看看。|Hãy há miệng cho tôi xem nào.
牙齿|yáchǐ|d|răng|🦷|少吃糖对牙齿有好处。|Ăn ít đường tốt cho răng.
眼泪|yǎnlèi|d|nước mắt|😢|她的眼泪流了下来。|Nước mắt cô ấy chảy xuống.
泪|lèi|d|lệ, nước mắt|😢|他说着说着，泪就流下来了。|Anh ấy nói mãi rồi nước mắt trào ra.
泪水|lèishuǐ|d|nước mắt (văn viết)|😭|妈妈的眼里充满了泪水。|Mắt mẹ đẫm lệ.
眼|yǎn|d|mắt; lượng từ cho cái nhìn|👁️|他看了我一眼，什么都没说。|Anh ấy nhìn tôi một cái, không nói gì.
目光|mùguāng|d|ánh mắt||大家的目光都集中在她身上。|Ánh mắt mọi người đều đổ dồn vào cô ấy.
脸色|liǎnsè|d|sắc mặt||你脸色不太好，是不是病了？|Sắc mặt bạn không tốt lắm, có phải ốm rồi không?
肌肉|jīròu|d|cơ bắp|💪|运动后肌肉有点儿疼。|Sau khi vận động, cơ bắp hơi đau.
腰|yāo|d|eo, thắt lưng||坐太久了，我腰疼。|Ngồi lâu quá, tôi đau lưng.
胃|wèi|d|dạ dày||我的胃不舒服，不想吃东西。|Dạ dày tôi khó chịu, không muốn ăn.
手指|shǒuzhǐ|d|ngón tay|☝️|他不小心切到了手指。|Anh ấy lỡ cắt vào ngón tay.
汗水|hànshuǐ|d|mồ hôi|💦|汗水从他脸上流下来。|Mồ hôi chảy trên mặt anh ấy.
低头|dītóu|v|cúi đầu; chịu khuất phục|🙇|他低头看手机，没看见我。|Anh ấy cúi đầu xem điện thoại, không thấy tôi.
呼吸|hūxī|v|hít thở|🌬️|早上去公园呼吸新鲜空气。|Buổi sáng ra công viên hít thở không khí trong lành.
姿势|zīshì|d|tư thế|🧘|你跑步的姿势不对。|Tư thế chạy của bạn không đúng.
打扮|dǎban|v|trang điểm, ăn diện|💄|她今天打扮得很漂亮。|Hôm nay cô ấy ăn diện rất đẹp.
丑|chǒu|a|xấu (ngoại hình)||这只小狗长得丑，但是很可爱。|Chú chó này trông xấu nhưng rất đáng yêu.
体力|tǐlì|d|thể lực|🏋️|爬山需要很好的体力。|Leo núi cần thể lực tốt.
精力|jīnglì|d|tinh lực, sức lực||他把全部精力都放在工作上。|Anh ấy dồn hết sức lực vào công việc.
精神|jīngshen|a|tươi tỉnh, có sức sống; (jīngshén) tinh thần||休息了两天，他看起来精神多了。|Nghỉ hai ngày, trông anh ấy tươi tỉnh hơn nhiều.
# Sức khỏe và y tế
疾病|jíbìng|d|bệnh tật|🦠|运动可以预防很多疾病。|Vận động có thể phòng ngừa nhiều bệnh.
病情|bìngqíng|d|bệnh tình||医生说他的病情已经稳定了。|Bác sĩ nói bệnh tình của anh ấy đã ổn định.
病房|bìngfáng|d|phòng bệnh|🛏️|病房里请不要大声说话。|Trong phòng bệnh xin đừng nói to.
门诊|ménzhěn|d|khám ngoại trú||门诊下午五点结束。|Phòng khám ngoại trú kết thúc lúc năm giờ chiều.
急诊|jízhěn|d|cấp cứu|🚑|半夜他肚子疼，只好去看急诊。|Nửa đêm anh ấy đau bụng, đành phải đi cấp cứu.
挂号|guàhào|v|lấy số khám, đăng ký khám|🎫|看病要先挂号。|Đi khám bệnh phải lấy số trước.
救护车|jiùhùchē|d|xe cứu thương|🚑|快叫救护车！|Mau gọi xe cứu thương!
抢救|qiǎngjiù|v|cấp cứu, cứu chữa khẩn cấp||医生正在抢救病人。|Bác sĩ đang cấp cứu bệnh nhân.
救|jiù|v|cứu|🛟|他跳进河里救了一个孩子。|Anh ấy nhảy xuống sông cứu một đứa trẻ.
诊断|zhěnduàn|v|chẩn đoán|🩺|医生诊断他得了流感。|Bác sĩ chẩn đoán anh ấy bị cúm.
治疗|zhìliáo|v|điều trị|💊|他需要住院治疗。|Anh ấy cần nằm viện điều trị.
治|zhì|v|chữa (bệnh); trị||这种病能治好吗？|Bệnh này có chữa khỏi được không?
手术|shǒushù|d|phẫu thuật|🏥|手术进行了六个小时。|Ca phẫu thuật kéo dài sáu tiếng.
恢复|huīfù|v|hồi phục, khôi phục||他的身体恢复得很快。|Cơ thể anh ấy hồi phục rất nhanh.
好转|hǎozhuǎn|v|chuyển biến tốt||天气好转以后我们再出发。|Đợi thời tiết khá lên chúng ta hãy xuất phát.
缓解|huǎnjiě|v|làm dịu, giảm bớt||听音乐可以缓解压力。|Nghe nhạc có thể giảm bớt áp lực.
疼痛|téngtòng|a|đau đớn|🤕|这种药可以减轻疼痛。|Thuốc này có thể giảm đau.
流感|liúgǎn|d|bệnh cúm|🤧|冬天要小心流感。|Mùa đông phải cẩn thận bệnh cúm.
着凉|zháoliáng|v|bị nhiễm lạnh|🥶|多穿一点儿，小心着凉。|Mặc thêm vào, cẩn thận kẻo nhiễm lạnh.
过敏|guòmǐn|v|dị ứng|🤧|我对海鲜过敏。|Tôi bị dị ứng hải sản.
失眠|shīmián|v|mất ngủ|😵|他压力太大，常常失眠。|Anh ấy áp lực quá lớn, thường xuyên mất ngủ.
睡眠|shuìmián|d|giấc ngủ|😴|每天要有足够的睡眠。|Mỗi ngày phải ngủ đủ giấc.
熬夜|áoyè|v|thức khuya|🌙|经常熬夜对身体不好。|Thường xuyên thức khuya không tốt cho sức khỏe.
减肥|jiǎnféi|v|giảm cân|🏃‍♀️|为了减肥，她每天跑步。|Để giảm cân, ngày nào cô ấy cũng chạy bộ.
医疗|yīliáo|d|y tế|🏥|这里的医疗条件很好。|Điều kiện y tế ở đây rất tốt.
医学|yīxué|d|y học|⚕️|他是研究医学的。|Anh ấy nghiên cứu y học.
药品|yàopǐn|d|dược phẩm|💊|药品要放在孩子拿不到的地方。|Thuốc phải để ở chỗ trẻ con không với tới.
药物|yàowù|d|thuốc (nói chung)|💊|这种药物不能和酒一起用。|Loại thuốc này không được dùng cùng rượu.
中药|zhōngyào|d|thuốc bắc, thuốc Đông y|🌿|中药有点儿苦，但是效果不错。|Thuốc bắc hơi đắng nhưng hiệu quả khá tốt.
中医|zhōngyī|d|Đông y; thầy thuốc Đông y|🌿|我想找一位中医看看。|Tôi muốn tìm một thầy thuốc Đông y khám thử.
营养|yíngyǎng|d|dinh dưỡng|🥗|鸡蛋很有营养。|Trứng gà rất giàu dinh dưỡng.
消化|xiāohuà|v|tiêu hóa||晚饭吃得太多不容易消化。|Bữa tối ăn quá nhiều thì khó tiêu.
吸收|xīshōu|v|hấp thu||身体需要时间吸收营养。|Cơ thể cần thời gian để hấp thu dinh dưỡng.
预防|yùfáng|v|phòng ngừa|💉|经常洗手能预防感冒。|Thường xuyên rửa tay có thể phòng ngừa cảm.
去世|qùshì|v|qua đời|🕊️|他爷爷去年去世了。|Ông của anh ấy qua đời năm ngoái.
伤|shāng|d|vết thương; làm bị thương|🤕|他腿上的伤还没好。|Vết thương ở chân anh ấy vẫn chưa lành.
伤害|shānghài|v|làm tổn thương, gây hại||你的话伤害了她。|Lời của bạn đã làm tổn thương cô ấy.
生存|shēngcún|v|sinh tồn, tồn tại||没有水，人类就不能生存。|Không có nước, con người không thể sinh tồn.
# Món ăn và nguyên liệu
饮食|yǐnshí|d|ăn uống, chế độ ăn|🍽️|健康的饮食习惯很重要。|Thói quen ăn uống lành mạnh rất quan trọng.
餐饮|cānyǐn|d|ăn uống (ngành dịch vụ)|🍴|他在餐饮行业工作了十年。|Anh ấy làm trong ngành ăn uống mười năm rồi.
主食|zhǔshí|d|món chính (cơm, mì)|🍚|您要什么主食，米饭还是面条？|Ông dùng món chính gì, cơm hay mì ạ?
粮食|liángshi|d|lương thực|🌾|不要浪费粮食。|Đừng lãng phí lương thực.
大米|dàmǐ|d|gạo|🍚|家里的大米吃完了。|Gạo ở nhà ăn hết rồi.
玉米|yùmǐ|d|ngô, bắp|🌽|煮玉米又甜又香。|Ngô luộc vừa ngọt vừa thơm.
蔬菜|shūcài|d|rau củ|🥬|多吃蔬菜对身体好。|Ăn nhiều rau tốt cho sức khỏe.
土豆|tǔdòu|d|khoai tây|🥔|我最爱吃妈妈做的土豆。|Tôi thích nhất món khoai tây mẹ làm.
番茄|fānqié|d|cà chua|🍅|番茄可以当水果吃。|Cà chua có thể ăn như trái cây.
黄瓜|huángguā|d|dưa chuột|🥒|夏天吃黄瓜很舒服。|Mùa hè ăn dưa chuột rất dễ chịu.
豆腐|dòufu|d|đậu phụ|🧈|这家饭店的豆腐很有名。|Đậu phụ của nhà hàng này rất nổi tiếng.
豆浆|dòujiāng|d|sữa đậu nành|🥛|早上喝热豆浆真舒服。|Buổi sáng uống sữa đậu nành nóng thật dễ chịu.
油条|yóutiáo|d|quẩy|🥖|我早饭常吃油条，喝豆浆。|Bữa sáng tôi thường ăn quẩy, uống sữa đậu nành.
饼|bǐng|d|bánh (dẹt, tròn)|🫓|奶奶做的饼特别香。|Bánh bà làm thơm đặc biệt.
点心|diǎnxin|d|bánh ngọt, điểm tâm|🥮|请尝尝我们这儿的点心。|Mời nếm thử bánh điểm tâm chỗ chúng tôi.
甜品|tiánpǐn|d|món tráng miệng ngọt|🍮|吃完饭来一份甜品吧。|Ăn xong gọi một phần tráng miệng đi.
雪糕|xuěgāo|d|kem (que)|🍦|天太热了，我想吃雪糕。|Trời nóng quá, tôi muốn ăn kem.
橙子|chéngzi|d|quả cam|🍊|橙子含有很多营养。|Cam chứa nhiều dinh dưỡng.
橘子|júzi|d|quả quýt|🍊|这些橘子又大又甜。|Những quả quýt này vừa to vừa ngọt.
梨|lí|d|quả lê|🍐|我买了几个梨。|Tôi mua mấy quả lê.
桃|táo|d|quả đào|🍑|夏天的桃最好吃。|Đào mùa hè ngon nhất.
海鲜|hǎixiān|d|hải sản|🦐|去海边一定要吃海鲜。|Đi biển nhất định phải ăn hải sản.
火锅|huǒguō|d|lẩu|🍲|天冷的时候吃火锅最舒服。|Trời lạnh ăn lẩu là thích nhất.
烧烤|shāokǎo|d|đồ nướng|🍢|周末我们去河边吃烧烤吧。|Cuối tuần chúng ta ra bờ sông ăn đồ nướng đi.
西餐|xīcān|d|món Tây|🍝|你喜欢中餐还是西餐？|Bạn thích món Trung hay món Tây?
盒饭|héfàn|d|cơm hộp|🍱|中午我一般吃盒饭。|Buổi trưa tôi thường ăn cơm hộp.
年夜饭|niányèfàn|d|bữa cơm tất niên|🥢|全家人一起吃年夜饭。|Cả nhà cùng ăn bữa cơm tất niên.
# Nấu ăn và hương vị
锅|guō|d|nồi, chảo|🍳|把肉放进锅里。|Cho thịt vào nồi.
炒|chǎo|v|xào, rang|🍳|他会炒几个简单的菜。|Anh ấy biết xào mấy món đơn giản.
煮|zhǔ|v|luộc, nấu|🍲|面条再煮两分钟就好了。|Mì luộc thêm hai phút nữa là được.
炸|zhá|v|chiên, rán|🍟|妈妈在厨房炸鱼。|Mẹ đang rán cá trong bếp.
烧|shāo|v|đốt; đun; kho; sốt (bệnh)|🔥|水烧好了，快来喝茶。|Nước đun xong rồi, mau lại uống trà.
切|qiē|v|cắt, thái|🔪|请帮我把黄瓜切一下。|Giúp tôi thái dưa chuột một chút.
加热|jiārè|v|hâm nóng|♨️|牛奶加热以后再喝。|Sữa hâm nóng rồi hãy uống.
开水|kāishuǐ|d|nước sôi|🫖|小心，杯子里是开水。|Cẩn thận, trong cốc là nước sôi.
口味|kǒuwèi|d|khẩu vị, hương vị|👅|这个菜很符合我的口味。|Món này rất hợp khẩu vị của tôi.
美味|měiwèi|d|món ngon; ngon|😋|这里有各地的美味。|Ở đây có món ngon của khắp nơi.
淡|dàn|a|nhạt||汤太淡了，再放一点儿盐吧。|Canh nhạt quá, cho thêm chút muối đi.
浓|nóng|a|đặc, đậm||我不喜欢喝太浓的咖啡。|Tôi không thích uống cà phê quá đậm.
臭|chòu|a|thối, hôi|🤢|什么东西这么臭？|Cái gì mà hôi thế?
酸甜苦辣|suān-tián-kǔ-là|e|chua ngọt đắng cay (mọi mùi vị cuộc đời)||他经历过生活的酸甜苦辣。|Anh ấy đã nếm đủ chua ngọt đắng cay của cuộc sống.
叉子|chāzi|d|cái nĩa|🍴|我不会用筷子，请给我一把叉子。|Tôi không biết dùng đũa, cho tôi một cái nĩa.
吸管|xīguǎn|d|ống hút|🥤|请给我一根吸管。|Cho tôi một cái ống hút.
打包|dǎbāo|v|gói mang về|🥡|服务员，这个菜请打包。|Phục vụ ơi, gói giúp món này mang về.
食用|shíyòng|v|ăn, dùng làm thức ăn||打开后请尽快食用。|Mở ra rồi xin ăn càng sớm càng tốt.
保质期|bǎozhìqī|d|hạn sử dụng|📅|这种牛奶的保质期是七天。|Hạn sử dụng của loại sữa này là bảy ngày.
过期|guòqī|v|quá hạn, hết hạn|⛔|面包已经过期了，别吃了。|Bánh mì hết hạn rồi, đừng ăn nữa.
酒吧|jiǔbā|d|quán bar|🍸|那家酒吧晚上有音乐表演。|Quán bar đó buổi tối có biểu diễn âm nhạc.
醉|zuì|v|say|🥴|他昨天晚上喝醉了。|Tối qua anh ấy uống say.
# Nhà cửa và đồ đạc
房屋|fángwū|d|nhà cửa, căn nhà|🏠|地震中很多房屋都倒了。|Nhiều nhà cửa bị đổ trong trận động đất.
住房|zhùfáng|d|nhà ở|🏘️|大城市的住房非常贵。|Nhà ở tại thành phố lớn rất đắt.
公寓|gōngyù|d|căn hộ, chung cư|🏢|他租了一套小公寓。|Anh ấy thuê một căn hộ nhỏ.
单元|dānyuán|d|đơn nguyên (lối vào chung cư); bài, đơn vị||我家住在三号楼二单元。|Nhà tôi ở đơn nguyên 2, tòa số 3.
卧室|wòshì|d|phòng ngủ|🛏️|我的卧室不大，但是很安静。|Phòng ngủ của tôi không lớn nhưng rất yên tĩnh.
书房|shūfáng|d|phòng đọc sách, phòng làm việc|📚|爸爸在书房看报纸。|Bố đang đọc báo trong phòng sách.
阳台|yángtái|d|ban công|🪴|阳台上放着很多花。|Trên ban công để rất nhiều hoa.
窗台|chuāngtái|d|bệ cửa sổ|🪟|小猫喜欢坐在窗台上。|Mèo con thích ngồi trên bệ cửa sổ.
墙|qiáng|d|tường|🧱|墙上挂着一张照片。|Trên tường treo một tấm ảnh.
台阶|táijiē|d|bậc thềm|🪜|小心台阶！|Cẩn thận bậc thềm!
柜子|guìzi|d|tủ|🗄️|衣服都在柜子里。|Quần áo đều ở trong tủ.
书架|shūjià|d|giá sách, kệ sách|📚|书架上的书都是我爸爸的。|Sách trên giá đều là của bố tôi.
台灯|táidēng|d|đèn bàn|💡|看书的时候请打开台灯。|Khi đọc sách hãy bật đèn bàn.
灯光|dēngguāng|d|ánh đèn|💡|房间里的灯光太暗了。|Ánh đèn trong phòng tối quá.
玻璃|bōli|d|kính, thủy tinh|🪟|谁把玻璃打破了？|Ai làm vỡ kính rồi?
被子|bèizi|d|chăn|🛌|晚上冷，盖好被子。|Buổi tối lạnh, đắp chăn cẩn thận nhé.
床单|chuángdān|d|ga trải giường|🛏️|今天天气好，我把床单洗了。|Hôm nay trời đẹp, tôi đã giặt ga giường.
闹钟|nàozhōng|d|đồng hồ báo thức|⏰|闹钟响了，他还在睡。|Chuông báo thức kêu rồi mà anh ấy vẫn ngủ.
日历|rìlì|d|lịch|📅|墙上的日历是去年的。|Quyển lịch trên tường là của năm ngoái.
盆|pén|d|chậu|🪣|她买了一个洗衣服用的盆。|Cô ấy mua một cái chậu để giặt quần áo.
剪刀|jiǎndāo|d|kéo|✂️|请把剪刀递给我。|Đưa giúp tôi cái kéo.
扇子|shànzi|d|cái quạt (cầm tay)|🪭|奶奶夏天总是拿着一把扇子。|Mùa hè bà lúc nào cũng cầm một chiếc quạt.
锁|suǒ|d|ổ khóa; khóa lại|🔒|出门别忘了锁门。|Ra ngoài đừng quên khóa cửa.
铃|líng|d|chuông|🔔|上课铃响了。|Chuông vào lớp reo rồi.
电池|diànchí|d|pin|🔋|这个电池没电了，得换新的。|Viên pin này hết điện rồi, phải thay cái mới.
电器|diànqì|d|đồ điện|🔌|这家商店卖各种电器。|Cửa hàng này bán đủ loại đồ điện.
家电|jiādiàn|d|đồ điện gia dụng|📺|新家还没买家电。|Nhà mới vẫn chưa mua đồ điện gia dụng.
家务|jiāwù|d|việc nhà|🧹|周末我帮妈妈做家务。|Cuối tuần tôi giúp mẹ làm việc nhà.
日用品|rìyòngpǐn|d|đồ dùng hằng ngày|🧻|我去超市买一些日用品。|Tôi đi siêu thị mua ít đồ dùng hằng ngày.
用品|yòngpǐn|d|đồ dùng||这家店卖体育用品。|Cửa hàng này bán đồ thể thao.
物品|wùpǐn|d|đồ vật, vật phẩm||请带好您的个人物品。|Xin mang theo đồ dùng cá nhân của quý khách.
玩具|wánjù|d|đồ chơi|🧸|孩子的玩具放得到处都是。|Đồ chơi của con để khắp nơi.
木头|mùtou|d|gỗ|🪵|这张桌子是木头做的。|Cái bàn này làm bằng gỗ.
装修|zhuāngxiū|v|sửa sang, trang trí nội thất|🔨|我们家正在装修。|Nhà chúng tôi đang sửa sang.
装饰|zhuāngshì|v|trang trí|🎀|她用鲜花装饰房间。|Cô ấy dùng hoa tươi trang trí căn phòng.
安装|ānzhuāng|v|lắp đặt, cài đặt|🔧|师傅明天来安装空调。|Mai thợ đến lắp điều hòa.
维修|wéixiū|v|sửa chữa, bảo trì|🛠️|电梯正在维修，请走楼梯。|Thang máy đang bảo trì, xin đi thang bộ.
漏|lòu|v|rò rỉ, dột; bỏ sót|💧|厨房漏水了。|Bếp bị rò nước rồi.
租金|zūjīn|d|tiền thuê||这里的租金越来越高。|Tiền thuê ở đây ngày càng cao.
押金|yājīn|d|tiền đặt cọc|💵|租这套公寓要先交押金。|Thuê căn hộ này phải đóng tiền cọc trước.
中介|zhōngjiè|d|môi giới||我通过中介找到了房子。|Tôi tìm được nhà qua môi giới.
物业|wùyè|d|ban quản lý tòa nhà||没有水了，快给物业打电话。|Mất nước rồi, mau gọi cho ban quản lý.
居住|jūzhù|v|cư trú, sinh sống||他在国外居住了二十年。|Ông ấy sống ở nước ngoài hai mươi năm.
住宿|zhùsù|v|ở trọ, lưu trú||学校可以安排住宿。|Nhà trường có thể sắp xếp chỗ ở.
宿舍|sùshè|d|ký túc xá|🏫|我们宿舍住四个人。|Phòng ký túc xá chúng tôi có bốn người ở.
住址|zhùzhǐ|d|địa chỉ nhà|📍|请写下你的住址。|Hãy ghi địa chỉ nhà của bạn.
# Trang phục và phụ kiện
服装|fúzhuāng|d|trang phục, quần áo|👗|这家公司生产儿童服装。|Công ty này sản xuất quần áo trẻ em.
西装|xīzhuāng|d|com lê, vest|🤵|面试的时候最好穿西装。|Khi phỏng vấn tốt nhất nên mặc vest.
牛仔裤|niúzǎikù|d|quần bò, quần jean|👖|他总是穿牛仔裤。|Anh ấy lúc nào cũng mặc quần bò.
领带|lǐngdài|d|cà vạt|👔|这条领带跟你的西装很配。|Chiếc cà vạt này rất hợp với bộ vest của anh.
围巾|wéijīn|d|khăn quàng cổ|🧣|外面风大，戴上围巾吧。|Bên ngoài gió to, quàng khăn vào đi.
手套|shǒutào|d|găng tay|🧤|我的手套丢了一只。|Tôi bị mất một chiếc găng tay.
拖鞋|tuōxié|d|dép lê|🩴|请换上拖鞋再进来。|Xin thay dép rồi hãy vào.
口袋|kǒudai|d|túi (áo, quần)||他从口袋里拿出手机。|Anh ấy lấy điện thoại từ trong túi ra.
样式|yàngshì|d|kiểu dáng||这件衣服的样式很新。|Kiểu dáng chiếc áo này rất mới.
外观|wàiguān|d|vẻ ngoài, bề ngoài||这辆车的外观很漂亮。|Bề ngoài chiếc xe này rất đẹp.
外形|wàixíng|d|hình dáng bên ngoài||这个机器人的外形像一只狗。|Robot này có hình dáng giống con chó.
形状|xíngzhuàng|d|hình dạng|🔷|这块石头的形状很特别。|Hình dạng hòn đá này rất đặc biệt.
色彩|sècǎi|d|màu sắc|🎨|这幅画色彩很丰富。|Bức tranh này màu sắc rất phong phú.
彩色|cǎisè|d|nhiều màu, màu|🌈|小时候家里没有彩色电视。|Hồi nhỏ nhà tôi không có tivi màu.
五颜六色|wǔyán-liùsè|e|đủ mọi màu sắc|🎨|公园里开满了五颜六色的花。|Trong công viên nở đầy hoa đủ mọi màu sắc.
红|hóng|a|đỏ; nổi tiếng|🔴|她不好意思地红了脸。|Cô ấy ngượng ngùng đỏ mặt.
黑|hēi|a|đen; tối|⚫|冬天天黑得很早。|Mùa đông trời tối rất sớm.
青|qīng|a|xanh (cỏ, trời); xanh đen||春天来了，草又青了。|Xuân về, cỏ lại xanh.
紫|zǐ|a|tím|🟣|她的手冻得又红又紫。|Tay cô ấy lạnh đến mức vừa đỏ vừa tím.
灰|huī|d|tro, bụi; màu xám||桌子上有一层灰。|Trên bàn có một lớp bụi.
灰色|huīsè|d|màu xám|🩶|他穿了一件灰色的大衣。|Anh ấy mặc một chiếc áo khoác màu xám.
白|bái|f|uổng công; miễn phí; (tính từ) trắng||他没来，我白等了一个小时。|Anh ấy không đến, tôi chờ uổng một tiếng.
# Động vật và cây cối
宠物|chǒngwù|d|thú cưng|🐶|这家酒店可以带宠物。|Khách sạn này cho mang theo thú cưng.
猪|zhū|d|con lợn|🐷|他家养了几十头猪。|Nhà anh ấy nuôi mấy chục con lợn.
猴子|hóuzi|d|con khỉ|🐒|动物园里的猴子很聪明。|Khỉ trong vườn thú rất thông minh.
兔子|tùzi|d|con thỏ|🐰|兔子跑得很快。|Thỏ chạy rất nhanh.
大象|dàxiàng|d|con voi|🐘|大象的鼻子很长。|Vòi của con voi rất dài.
蛇|shé|d|con rắn|🐍|草地里有一条蛇。|Trong bãi cỏ có một con rắn.
龙|lóng|d|con rồng|🐉|他是龙年出生的。|Anh ấy sinh năm Thìn.
鸭子|yāzi|d|con vịt|🦆|河里有几只鸭子在游泳。|Dưới sông có mấy con vịt đang bơi.
蝴蝶|húdié|d|con bướm|🦋|花园里飞来一只蝴蝶。|Một con bướm bay vào vườn hoa.
昆虫|kūnchóng|d|côn trùng|🐞|世界上有几百万种昆虫。|Trên thế giới có mấy triệu loài côn trùng.
虫子|chóngzi|d|con sâu, con bọ|🐛|这个苹果里有虫子。|Trong quả táo này có sâu.
翅膀|chìbǎng|d|cánh (chim)|🪽|小鸟张开翅膀飞走了。|Chú chim dang cánh bay đi mất.
尾巴|wěiba|d|cái đuôi|🐕|小狗高兴的时候会摇尾巴。|Chó con khi vui sẽ vẫy đuôi.
咬|yǎo|v|cắn|🐕|他被狗咬了，得去医院。|Anh ấy bị chó cắn, phải đi bệnh viện.
生物|shēngwù|d|sinh vật; môn sinh học|🧬|海里有很多有意思的生物。|Dưới biển có nhiều sinh vật thú vị.
生肖|shēngxiào|d|con giáp|🐲|你的生肖是什么？|Bạn cầm tinh con gì?
树木|shùmù|d|cây cối|🌳|这里的树木都很高大。|Cây cối ở đây đều rất cao lớn.
竹子|zhúzi|d|cây tre, trúc|🎋|熊猫喜欢吃竹子。|Gấu trúc thích ăn tre.
玫瑰|méigui|d|hoa hồng|🌹|他送给她一朵玫瑰。|Anh ấy tặng cô ấy một đóa hồng.
种子|zhǒngzi|d|hạt giống|🌱|春天到了，把种子种下去吧。|Xuân đến rồi, gieo hạt giống xuống đi.
果实|guǒshí|d|quả, trái cây; thành quả|🍎|秋天树上结满了果实。|Mùa thu trên cây trĩu quả.
种植|zhòngzhí|v|trồng trọt|🌾|这里适合种植水果。|Nơi này hợp trồng cây ăn quả.
浇|jiāo|v|tưới|🚿|别忘了给花浇水。|Đừng quên tưới nước cho hoa.
摘|zhāi|v|hái; tháo ra||我们去山上摘苹果。|Chúng tôi lên núi hái táo.
生长|shēngzhǎng|v|sinh trưởng, lớn lên|🌿|竹子在南方生长得很快。|Tre mọc rất nhanh ở miền Nam.
# Thiên nhiên và thời tiết
地理|dìlǐ|d|địa lý|🗺️|我对中国地理很感兴趣。|Tôi rất hứng thú với địa lý Trung Quốc.
陆地|lùdì|d|đất liền|🏝️|远处就是陆地了。|Đằng xa kia là đất liền rồi.
土地|tǔdì|d|đất đai|🌱|农民离不开土地。|Nông dân không thể rời đất đai.
沙漠|shāmò|d|sa mạc|🏜️|沙漠里很少下雨。|Sa mạc rất ít mưa.
沙子|shāzi|d|cát|🏖️|孩子们在海边用沙子做房子。|Bọn trẻ dùng cát xây nhà ở bờ biển.
石头|shítou|d|đá, hòn đá|🪨|他坐在一块大石头上休息。|Anh ấy ngồi nghỉ trên một tảng đá lớn.
湖|hú|d|hồ|🏞️|湖边有很多人在散步。|Bên hồ có nhiều người đang đi dạo.
池|chí|d|ao, bể||学校里有一个小花池。|Trong trường có một bồn hoa nhỏ.
河流|héliú|d|sông ngòi|🏞️|这里有三条大的河流。|Ở đây có ba con sông lớn.
天空|tiānkōng|d|bầu trời|🌌|天空中飞过一架飞机。|Một chiếc máy bay bay qua bầu trời.
天上|tiānshàng|d|trên trời|☁️|天上有几朵白云。|Trên trời có mấy đám mây trắng.
空中|kōngzhōng|d|trên không||气球飞到了空中。|Quả bóng bay lên không trung.
光线|guāngxiàn|d|ánh sáng||光线太暗，对眼睛不好。|Ánh sáng quá tối không tốt cho mắt.
光明|guāngmíng|a|sáng sủa; tươi sáng|🌞|他的前途一片光明。|Tiền đồ của anh ấy rất tươi sáng.
暗|àn|a|tối||太阳下山了，天渐渐暗了下来。|Mặt trời lặn, trời dần dần tối xuống.
暴雨|bàoyǔ|d|mưa to, mưa bão|⛈️|因为暴雨，飞机不能起飞。|Vì mưa to, máy bay không thể cất cánh.
雨水|yǔshuǐ|d|nước mưa|🌧️|今年雨水很多。|Năm nay mưa nhiều.
降水|jiàngshuǐ|d|lượng mưa, mưa tuyết|🌧️|这个地区全年降水很少。|Vùng này cả năm ít mưa.
雾|wù|d|sương mù|🌫️|早上有大雾，开车要小心。|Buổi sáng sương mù dày, lái xe phải cẩn thận.
地震|dìzhèn|d|động đất|🌋|这个国家经常发生地震。|Nước này thường xảy ra động đất.
升温|shēngwēn|v|tăng nhiệt, nóng lên|🌡️|从明天开始，全国都会升温。|Từ ngày mai, cả nước sẽ nóng lên.
预报|yùbào|v|dự báo|🌦️|天气预报说明天有雪。|Dự báo thời tiết nói mai có tuyết.
冻|dòng|v|đóng băng; rét cóng|🥶|外面太冷，我快冻死了。|Ngoài trời lạnh quá, tôi sắp chết cóng rồi.
晒|shài|v|phơi (nắng)|☀️|今天太阳大，把被子拿出去晒一晒。|Hôm nay nắng to, mang chăn ra phơi đi.
燃烧|ránshāo|v|cháy, đốt cháy|🔥|木头燃烧的时候会发热。|Gỗ khi cháy sẽ tỏa nhiệt.
黄金|huángjīn|d|vàng (kim loại)|🥇|最近黄金又涨价了。|Gần đây vàng lại tăng giá.
资源|zīyuán|d|tài nguyên, nguồn lực||水是非常重要的资源。|Nước là tài nguyên vô cùng quan trọng.
汽油|qìyóu|d|xăng|⛽|汽油又涨价了。|Xăng lại tăng giá rồi.
节省|jiéshěng|v|tiết kiệm||坐地铁可以节省时间。|Đi tàu điện ngầm có thể tiết kiệm thời gian.
回收|huíshōu|v|thu hồi, tái chế|♻️|旧手机可以回收。|Điện thoại cũ có thể thu hồi tái chế.
爱护|àihù|v|yêu quý và giữ gìn||请爱护公园里的花草。|Xin hãy giữ gìn hoa cỏ trong công viên.
破坏|pòhuài|v|phá hoại, làm hỏng||我们不能破坏环境。|Chúng ta không được phá hoại môi trường.
# Địa điểm trong thành phố
城区|chéngqū|d|nội thành, khu đô thị|🏙️|机场离城区很远。|Sân bay cách nội thành rất xa.
社区|shèqū|d|khu dân cư, cộng đồng|🏘️|社区里有一个老年活动中心。|Trong khu dân cư có trung tâm sinh hoạt cho người già.
胡同|hútòng|d|ngõ nhỏ (Bắc Kinh)|🏮|北京的胡同很有特色。|Ngõ nhỏ ở Bắc Kinh rất có nét riêng.
广场|guǎngchǎng|d|quảng trường|⛲|晚上广场上有很多人跳舞。|Buổi tối trên quảng trường có nhiều người nhảy múa.
大厦|dàshà|d|tòa nhà lớn, cao ốc|🏢|我们公司在那座大厦的十五层。|Công ty chúng tôi ở tầng 15 tòa nhà kia.
场所|chǎngsuǒ|d|nơi, địa điểm||公共场所不能抽烟。|Không được hút thuốc nơi công cộng.
博物馆|bówùguǎn|d|bảo tàng|🏛️|博物馆星期一不开放。|Bảo tàng không mở cửa thứ Hai.
剧场|jùchǎng|d|nhà hát, rạp|🎭|昨天剧场里坐满了观众。|Hôm qua rạp hát chật kín khán giả.
邮局|yóujú|d|bưu điện|🏤|我去邮局寄一个包裹。|Tôi ra bưu điện gửi một bưu kiện.
派出所|pàichūsuǒ|d|đồn công an|🚓|他去派出所办身份证。|Anh ấy ra đồn công an làm chứng minh thư.
法院|fǎyuàn|d|tòa án|⚖️|他们的事情要在法院解决。|Chuyện của họ phải giải quyết ở tòa án.
幼儿园|yòu'éryuán|d|trường mẫu giáo|🎒|我女儿今年上幼儿园。|Năm nay con gái tôi đi mẫu giáo.
便利店|biànlìdiàn|d|cửa hàng tiện lợi|🏪|楼下就有一家便利店。|Ngay dưới nhà có một cửa hàng tiện lợi.
夜市|yèshì|d|chợ đêm|🌃|夜市上有很多好吃的。|Chợ đêm có rất nhiều đồ ăn ngon.
实验室|shíyànshì|d|phòng thí nghiệm|🔬|他每天都在实验室工作。|Ngày nào anh ấy cũng làm việc trong phòng thí nghiệm.
电视台|diànshìtái|d|đài truyền hình|📺|她在电视台当记者。|Cô ấy làm phóng viên ở đài truyền hình.
旅行社|lǚxíngshè|d|công ty du lịch|🧳|我们请旅行社安排了行程。|Chúng tôi nhờ công ty du lịch sắp xếp lịch trình.
车库|chēkù|d|nhà để xe|🚗|车停在地下车库里。|Xe đỗ ở hầm để xe.
库|kù|d|kho||货都放在库里了。|Hàng đều để trong kho rồi.
设施|shèshī|d|cơ sở vật chất, thiết bị||小区里的运动设施很完善。|Thiết bị thể thao trong khu rất đầy đủ.
建筑|jiànzhù|d|công trình, kiến trúc|🏛️|这座建筑有五百年历史了。|Công trình này có lịch sử 500 năm rồi.
修建|xiūjiàn|v|xây dựng (cầu, đường)|🏗️|这里要修建一条铁路。|Ở đây sắp xây một tuyến đường sắt.
建造|jiànzào|v|xây dựng, kiến tạo|🏗️|这座桥是一百年前建造的。|Cây cầu này được xây cách đây một trăm năm.
# Vùng miền và phương hướng
地区|dìqū|d|khu vực, vùng||这个地区冬天非常冷。|Khu vực này mùa đông vô cùng lạnh.
区域|qūyù|d|khu vực, vùng||这个区域不能停车。|Khu vực này không được đỗ xe.
范围|fànwéi|d|phạm vi||这次考试的范围是前五课。|Phạm vi bài thi lần này là năm bài đầu.
本地|běndì|d|bản địa, địa phương này||她是本地人，对这里很熟悉。|Cô ấy là người địa phương, rất quen nơi này.
当地|dāngdì|d|nơi đó, địa phương||我们尝了当地的特产。|Chúng tôi đã nếm đặc sản địa phương.
省份|shěngfèn|d|tỉnh||中国人口最多的省份是哪个？|Tỉnh nào đông dân nhất Trung Quốc?
省会|shěnghuì|d|tỉnh lỵ, thủ phủ của tỉnh||这座城市是省会。|Thành phố này là thủ phủ của tỉnh.
县|xiàn|d|huyện||他在一个小县工作。|Anh ấy làm việc ở một huyện nhỏ.
乡|xiāng|d|xã; quê||他是乡里的第一个大学生。|Anh ấy là sinh viên đại học đầu tiên của xã.
乡村|xiāngcūn|d|nông thôn, làng quê|🌾|她喜欢安静的乡村生活。|Cô ấy thích cuộc sống yên tĩnh ở làng quê.
故乡|gùxiāng|d|cố hương, quê cũ||他离开故乡已经三十年了。|Ông ấy rời quê đã ba mươi năm rồi.
山区|shānqū|d|vùng núi|⛰️|山区的孩子上学很不容易。|Trẻ em vùng núi đi học rất vất vả.
海外|hǎiwài|d|hải ngoại, nước ngoài||公司在海外也有客户。|Công ty cũng có khách hàng ở nước ngoài.
中外|zhōngwài|d|trong và ngoài Trung Quốc||中外学生在一起学习。|Sinh viên Trung Quốc và nước ngoài cùng học với nhau.
非洲|Fēizhōu|d|châu Phi|🌍|他在非洲当过医生。|Anh ấy từng làm bác sĩ ở châu Phi.
欧洲|Ōuzhōu|d|châu Âu|🌍|这次旅行我们去了欧洲五个国家。|Chuyến này chúng tôi đi năm nước châu Âu.
地面|dìmiàn|d|mặt đất||下过雨，地面很滑。|Mưa xong, mặt đất rất trơn.
地下|dìxià|d|dưới lòng đất, ngầm|🅿️|停车场在地下二层。|Bãi đỗ xe ở tầng hầm hai.
表面|biǎomiàn|d|bề mặt, bề ngoài||看问题不能只看表面。|Nhìn vấn đề không thể chỉ nhìn bề ngoài.
内部|nèibù|d|nội bộ, bên trong||这是公司内部的文件。|Đây là tài liệu nội bộ của công ty.
外部|wàibù|d|bên ngoài||外部条件对我们很有利。|Điều kiện bên ngoài rất có lợi cho chúng ta.
背后|bèihòu|d|đằng sau, sau lưng||不要在背后批评别人。|Đừng phê bình người khác sau lưng.
当中|dāngzhōng|d|ở giữa, trong số||我们当中他年纪最小。|Trong số chúng tôi, cậu ấy nhỏ tuổi nhất.
里头|lǐtou|d|bên trong (khẩu ngữ)||箱子里头是什么？|Trong vali là gì thế?
四周|sìzhōu|d|bốn phía, xung quanh||房子四周都是树。|Xung quanh nhà toàn là cây.
四处|sìchù|d|khắp nơi||他四处寻找那只小狗。|Anh ấy đi khắp nơi tìm chú chó đó.
位置|wèizhì|d|vị trí|📍|这家酒店的位置很好。|Vị trí khách sạn này rất tốt.
位于|wèiyú|v|nằm ở, tọa lạc tại||这座公园位于市中心。|Công viên này nằm ở trung tâm thành phố.
中心|zhōngxīn|d|trung tâm||图书馆在学校的中心。|Thư viện nằm ở trung tâm trường.
处|chù|d|nơi, chỗ; (chǔ) ở vào, chung sống||这个城市有很多好玩儿之处。|Thành phố này có nhiều chỗ thú vị.
方|fāng|a|vuông; (danh từ) phía, bên|⬜|客厅里的桌子是方的。|Cái bàn trong phòng khách hình vuông.
圆|yuán|a|tròn|⭕|月亮又大又圆。|Mặt trăng vừa to vừa tròn.
斜|xié|a|nghiêng, chéo||银行在学校的斜对面。|Ngân hàng nằm chéo đối diện trường học.
# Giao thông và đi lại
车辆|chēliàng|d|xe cộ|🚙|这条路上车辆很多。|Đường này rất nhiều xe cộ.
车厢|chēxiāng|d|toa xe, khoang tàu|🚃|我们的座位在八号车厢。|Chỗ ngồi của chúng ta ở toa số 8.
车主|chēzhǔ|d|chủ xe||请车主把车开走。|Đề nghị chủ xe lái xe đi.
车祸|chēhuò|d|tai nạn xe|💥|前面出车祸了，路很堵。|Phía trước có tai nạn xe, đường tắc lắm.
列车|lièchē|d|đoàn tàu|🚄|列车马上就要进站了。|Đoàn tàu sắp vào ga.
站台|zhàntái|d|sân ga|🚉|请在三号站台上车。|Xin lên tàu ở sân ga số 3.
铁路|tiělù|d|đường sắt|🛤️|这条铁路连接两个国家。|Tuyến đường sắt này nối hai nước.
线路|xiànlù|d|tuyến đường, đường dây||这条旅游线路很受欢迎。|Tuyến du lịch này rất được ưa chuộng.
路线|lùxiàn|d|lộ trình, tuyến đường|🗺️|我们换一条路线吧。|Chúng ta đổi lộ trình khác đi.
驾驶|jiàshǐ|v|lái (xe, máy bay)|🚗|驾驶时不要使用手机。|Khi lái xe không được dùng điện thoại.
驾照|jiàzhào|d|bằng lái xe|🪪|他去年考到了驾照。|Năm ngoái anh ấy thi được bằng lái.
行驶|xíngshǐ|v|(xe, tàu) chạy||汽车在高速公路上行驶。|Ô tô chạy trên đường cao tốc.
超速|chāosù|v|quá tốc độ|🚨|他因为超速被罚了两百元。|Anh ấy bị phạt 200 tệ vì chạy quá tốc độ.
安全带|ānquándài|d|dây an toàn|🚗|上车后请系好安全带。|Lên xe xin thắt dây an toàn.
电动|diàndòng|a|chạy điện|🛵|我想买一辆电动汽车。|Tôi muốn mua một chiếc ô tô điện.
堵|dǔ|v|tắc, chặn|🚦|早上这条路特别堵。|Buổi sáng đường này tắc kinh khủng.
绕|rào|v|đi vòng||前面不能走，我们得绕路。|Phía trước không đi được, chúng ta phải đi vòng.
通行|tōngxíng|v|thông xe, đi qua||下大雪，这条路禁止通行。|Tuyết lớn, đường này cấm đi lại.
往返|wǎngfǎn|v|khứ hồi, đi và về|🔁|我买了往返机票。|Tôi đã mua vé máy bay khứ hồi.
返回|fǎnhuí|v|quay về, trở lại|↩️|他们明天返回北京。|Ngày mai họ trở về Bắc Kinh.
前往|qiánwǎng|v|đi đến, tiến về||代表团今天前往上海。|Đoàn đại biểu hôm nay đi Thượng Hải.
前来|qiánlái|v|đến (đây)||欢迎各位前来参观。|Hoan nghênh các vị đến tham quan.
到达|dàodá|v|đến nơi|🛬|列车十点准时到达。|Đoàn tàu đến đúng mười giờ.
停留|tíngliú|v|dừng lại, lưu lại||我们在上海停留了两天。|Chúng tôi lưu lại Thượng Hải hai ngày.
步行|bùxíng|v|đi bộ|🚶|从我家到学校可以步行。|Từ nhà tôi đến trường có thể đi bộ.
行走|xíngzǒu|v|đi lại, bước đi||手术以后，他行走不方便。|Sau phẫu thuật, anh ấy đi lại bất tiện.
迷路|mílù|v|lạc đường|🧭|我第一次来，差点儿迷路。|Lần đầu tôi đến, suýt nữa lạc đường.
长途|chángtú|a|đường dài||长途开车很容易累。|Lái xe đường dài rất dễ mệt.
飞行|fēixíng|v|bay|✈️|飞行时间大约三个小时。|Thời gian bay khoảng ba tiếng.
时差|shíchā|d|chênh lệch múi giờ|🕐|越南和中国有一个小时的时差。|Việt Nam và Trung Quốc chênh nhau một tiếng.
海关|hǎiguān|d|hải quan|🛃|过海关的时候要检查行李。|Khi qua hải quan phải kiểm tra hành lý.
行程|xíngchéng|d|hành trình, lịch trình|🧳|这次行程一共七天。|Lịch trình lần này tổng cộng bảy ngày.
游览|yóulǎn|v|du ngoạn, tham quan|📸|我们游览了很多名胜。|Chúng tôi đã tham quan nhiều danh thắng.
户外|hùwài|d|ngoài trời|🏕️|他喜欢户外运动。|Anh ấy thích vận động ngoài trời.
特产|tèchǎn|d|đặc sản|🎁|茶叶是我们家乡的特产。|Trà là đặc sản quê tôi.
一路顺风|yílù-shùnfēng|e|thượng lộ bình an|🛫|祝你一路顺风！|Chúc bạn thượng lộ bình an!
一路|yílù|d|suốt dọc đường; cùng đường||我们一路上有说有笑。|Suốt dọc đường chúng tôi nói cười vui vẻ.
# Trường học và học tập
语文|yǔwén|d|ngữ văn|📖|我语文比数学好。|Tôi học Ngữ văn tốt hơn Toán.
物理|wùlǐ|d|vật lý|🔭|物理对我来说有点难。|Với tôi, Vật lý hơi khó.
化学|huàxué|d|hóa học|🧪|明天有化学考试。|Mai có bài thi Hóa.
美术|měishù|d|mỹ thuật|🎨|我们每周有两节美术课。|Mỗi tuần chúng tôi có hai tiết Mỹ thuật.
文学|wénxué|d|văn học|📚|她对中国文学很有研究。|Cô ấy nghiên cứu sâu về văn học Trung Quốc.
哲学|zhéxué|d|triết học||他在大学学的是哲学。|Ở đại học anh ấy học triết.
学科|xuékē|d|môn học, ngành học||你最喜欢哪个学科？|Bạn thích môn nào nhất?
教材|jiàocái|d|giáo trình, tài liệu dạy học|📘|这本教材适合初学者。|Giáo trình này hợp với người mới học.
初级|chūjí|a|sơ cấp||我在初级班学习汉语。|Tôi học tiếng Trung ở lớp sơ cấp.
中级|zhōngjí|a|trung cấp||通过考试就能上中级班。|Thi đỗ là được lên lớp trung cấp.
高级|gāojí|a|cao cấp||这是一家高级饭店。|Đây là một nhà hàng cao cấp.
学分|xuéfēn|d|tín chỉ||这门课有三个学分。|Môn này có ba tín chỉ.
学历|xuélì|d|học vấn, bằng cấp|🎓|这个工作对学历要求很高。|Công việc này yêu cầu bằng cấp rất cao.
学年|xuénián|d|năm học||新学年九月开始。|Năm học mới bắt đầu vào tháng Chín.
学术|xuéshù|d|học thuật||他发表了很多学术论文。|Anh ấy đã công bố nhiều bài báo học thuật.
论文|lùnwén|d|luận văn, bài nghiên cứu|📄|她正在写毕业论文。|Cô ấy đang viết luận văn tốt nghiệp.
证书|zhèngshū|d|chứng chỉ, giấy chứng nhận|📜|通过考试可以拿到证书。|Thi đỗ sẽ nhận được chứng chỉ.
试卷|shìjuàn|d|bài thi, đề thi|📝|请把名字写在试卷上。|Hãy viết tên lên bài thi.
题目|tímù|d|đề bài, đề mục||这次考试的题目不难。|Đề thi lần này không khó.
及格|jígé|v|đạt, đủ điểm qua|✅|我数学差两分没及格。|Môn Toán tôi thiếu hai điểm nên không đạt.
录取|lùqǔ|v|trúng tuyển, nhận vào|🎉|他被北京大学录取了。|Anh ấy trúng tuyển Đại học Bắc Kinh.
报到|bàodào|v|trình diện, làm thủ tục nhập học||新生九月一日报到。|Tân sinh viên nhập học ngày 1 tháng 9.
提问|tíwèn|v|đặt câu hỏi|🙋|有不懂的地方可以提问。|Chỗ nào không hiểu có thể hỏi.
请教|qǐngjiào|v|thỉnh giáo, xin chỉ bảo||我想向您请教一个问题。|Tôi muốn xin ông chỉ giáo một vấn đề.
指导|zhǐdǎo|v|chỉ đạo, hướng dẫn||在老师的指导下，他进步很快。|Dưới sự hướng dẫn của thầy, cậu ấy tiến bộ nhanh.
培养|péiyǎng|v|bồi dưỡng, đào tạo||要从小培养孩子的好习惯。|Phải rèn thói quen tốt cho trẻ từ nhỏ.
培训|péixùn|v|đào tạo, tập huấn||新员工要参加一周的培训。|Nhân viên mới phải tham gia một tuần đào tạo.
训练|xùnliàn|v|huấn luyện, tập luyện|🏋️|运动员每天训练八个小时。|Vận động viên mỗi ngày tập luyện tám tiếng.
进步|jìnbù|v|tiến bộ|📈|你的汉语进步很大。|Tiếng Trung của bạn tiến bộ nhiều.
掌握|zhǎngwò|v|nắm vững||他已经掌握了三门语言。|Anh ấy đã nắm vững ba ngôn ngữ.
记忆|jìyì|d|trí nhớ, ký ức|🧠|那次旅行是我最美好的记忆。|Chuyến đi đó là ký ức đẹp nhất của tôi.
常识|chángshí|d|thường thức, kiến thức phổ thông||这是生活常识，大家都知道。|Đây là kiến thức thường ngày, ai cũng biết.
橡皮|xiàngpí|d|cục tẩy|🧽|写错了可以用橡皮。|Viết sai thì có thể dùng tẩy.
尺子|chǐzi|d|cái thước|📏|我用尺子量了一下长度。|Tôi dùng thước đo thử chiều dài.
毛笔|máobǐ|d|bút lông|🖌️|他用毛笔写了一个“福”字。|Anh ấy dùng bút lông viết một chữ “Phúc”.
讲座|jiǎngzuò|d|buổi nói chuyện chuyên đề||今天下午有一个历史讲座。|Chiều nay có một buổi nói chuyện về lịch sử.
理论|lǐlùn|d|lý luận, lý thuyết||理论要和实践结合。|Lý thuyết phải kết hợp với thực hành.
实践|shíjiàn|v|thực hành, thực tiễn||学到的知识要在生活中实践。|Kiến thức học được phải thực hành trong cuộc sống.
实验|shíyàn|d|thí nghiệm|🧪|我们今天做了一个有趣的实验。|Hôm nay chúng tôi làm một thí nghiệm thú vị.
试验|shìyàn|v|thử nghiệm|🔬|这种新药还在试验。|Loại thuốc mới này vẫn đang thử nghiệm.
科研|kēyán|d|nghiên cứu khoa học|🔬|他在大学里做科研工作。|Anh ấy làm nghiên cứu khoa học ở trường đại học.
调研|diàoyán|v|khảo sát, điều tra nghiên cứu||他们去农村调研了一个月。|Họ về nông thôn khảo sát một tháng.
问卷|wènjuàn|d|phiếu khảo sát|📋|请您帮忙填一下这份问卷。|Nhờ ông điền giúp phiếu khảo sát này.
# Ngôn ngữ và diễn đạt
词汇|cíhuì|d|từ vựng||看书可以增加词汇量。|Đọc sách có thể tăng vốn từ vựng.
字母|zìmǔ|d|chữ cái|🔤|越南的文字有二十九个字母。|Chữ viết của Việt Nam có 29 chữ cái.
拼音|pīnyīn|d|pinyin, phiên âm||请写出这些汉字的拼音。|Hãy viết pinyin của những chữ Hán này.
读音|dúyīn|d|âm đọc||这个字有两个读音。|Chữ này có hai âm đọc.
发音|fāyīn|d|phát âm|🗣️|你的发音很标准。|Phát âm của bạn rất chuẩn.
语音|yǔyīn|d|ngữ âm; tin nhắn thoại|🎙️|我给你发了一条语音。|Tôi gửi cho bạn một tin nhắn thoại rồi.
语气|yǔqì|d|giọng điệu, ngữ khí||他说话的语气不太好。|Giọng điệu anh ấy nói không hay lắm.
比喻|bǐyù|d|phép so sánh, ví von||这个比喻很有意思。|Cách ví von này rất thú vị.
标题|biāotí|d|tiêu đề||这篇文章的标题很吸引人。|Tiêu đề bài viết này rất thu hút.
写作|xiězuò|v|viết văn, sáng tác||她每天晚上写作两个小时。|Mỗi tối cô ấy viết văn hai tiếng.
用法|yòngfǎ|d|cách dùng||老师讲了这个词的用法。|Cô giáo giảng cách dùng của từ này.
表达|biǎodá|v|diễn đạt, bày tỏ||我不知道怎么表达我的感谢。|Tôi không biết bày tỏ lòng biết ơn thế nào.
形容|xíngróng|v|hình dung, miêu tả||这种感觉很难形容。|Cảm giác này khó diễn tả lắm.
描述|miáoshù|v|miêu tả, mô tả||请描述一下你的房间。|Hãy miêu tả căn phòng của bạn.
讲述|jiǎngshù|v|kể lại, thuật lại||这本书讲述了一个感人的故事。|Quyển sách này kể một câu chuyện cảm động.
概括|gàikuò|v|khái quát, tóm lược||请用几个词概括这篇文章。|Hãy khái quát bài văn này bằng vài từ.
演讲|yǎnjiǎng|v|diễn thuyết|🎤|他第一次在这么多人面前演讲。|Lần đầu anh ấy diễn thuyết trước nhiều người như vậy.
发言|fāyán|v|phát biểu|🎙️|会上大家都积极发言。|Trong cuộc họp mọi người đều tích cực phát biểu.
讲话|jiǎnghuà|v|nói chuyện; bài phát biểu||校长讲话的时候，大家都很安静。|Khi hiệu trưởng nói, mọi người đều im lặng.
谈话|tánhuà|v|nói chuyện, trò chuyện|💬|经理找他谈话了。|Quản lý đã gặp anh ấy nói chuyện.
话题|huàtí|d|chủ đề, đề tài||我们换个话题吧。|Chúng ta đổi chủ đề đi.
沟通|gōutōng|v|giao tiếp, trao đổi hiểu nhau||父母要多和孩子沟通。|Bố mẹ nên trò chuyện nhiều hơn với con.
询问|xúnwèn|v|hỏi, hỏi han||警察询问了车祸的经过。|Cảnh sát hỏi về diễn biến vụ tai nạn.
咨询|zīxún|v|tư vấn, hỏi ý kiến|☎️|有问题可以打电话咨询。|Có vấn đề gì có thể gọi điện để được tư vấn.
打听|dǎting|v|dò hỏi, hỏi thăm||我想跟您打听一件事。|Tôi muốn hỏi thăm ông một việc.
转告|zhuǎngào|v|chuyển lời||请你转告他，明天不用来了。|Nhờ bạn chuyển lời cho anh ấy, mai không cần đến.
称赞|chēngzàn|v|khen ngợi|👍|老师称赞他写得好。|Cô giáo khen cậu ấy viết hay.
骂|mà|v|mắng, chửi||他因为迟到被老板骂了。|Anh ấy bị sếp mắng vì đi muộn.
吵|chǎo|a|ồn ào; cãi nhau|📢|外面太吵了，我睡不着。|Bên ngoài ồn quá, tôi không ngủ được.
说服|shuōfú|v|thuyết phục||我终于说服了爸爸。|Cuối cùng tôi cũng thuyết phục được bố.
劝|quàn|v|khuyên||医生劝他少喝酒。|Bác sĩ khuyên anh ấy uống ít rượu thôi.
承认|chéngrèn|v|thừa nhận||他承认自己错了。|Anh ấy thừa nhận mình sai.
否认|fǒurèn|v|phủ nhận||他否认拿了别人的东西。|Anh ta phủ nhận việc lấy đồ của người khác.
否定|fǒudìng|v|phủ định, bác bỏ||不要因为一次失败就否定自己。|Đừng vì một lần thất bại mà phủ định bản thân.
强调|qiángdiào|v|nhấn mạnh|❗|老师强调了安全的重要性。|Thầy nhấn mạnh tầm quan trọng của an toàn.
宣布|xuānbù|v|tuyên bố, công bố|📣|他宣布比赛开始。|Anh ấy tuyên bố trận đấu bắt đầu.
称|chēng|v|gọi là; cân||大家都称他为“老师”。|Mọi người đều gọi ông ấy là “thầy”.
称为|chēngwéi|v|được gọi là||这种现象被称为“堵车”。|Hiện tượng này được gọi là “tắc đường”.
# Văn hóa và nghệ thuật
传统|chuántǒng|d|truyền thống|🏮|吃年夜饭是中国人的传统。|Ăn cơm tất niên là truyền thống của người Trung Quốc.
风俗|fēngsú|d|phong tục|🎎|每个地方都有自己的风俗。|Mỗi nơi đều có phong tục riêng.
古代|gǔdài|d|thời cổ đại|🏯|古代没有手机，人们只能写信。|Thời xưa không có điện thoại, người ta chỉ có thể viết thư.
古|gǔ|a|cổ, xưa||他家里有很多古书。|Nhà ông ấy có nhiều sách cổ.
古老|gǔlǎo|a|cổ xưa, lâu đời||北京是一座古老的城市。|Bắc Kinh là một thành phố cổ xưa.
悠久|yōujiǔ|a|lâu đời||中国有悠久的历史。|Trung Quốc có lịch sử lâu đời.
近代|jìndài|d|cận đại||他研究中国近代历史。|Anh ấy nghiên cứu lịch sử cận đại Trung Quốc.
现代|xiàndài|d|hiện đại||现代人的生活压力很大。|Áp lực cuộc sống của người hiện đại rất lớn.
中华|Zhōnghuá|d|Trung Hoa||龙是中华文化的象征。|Rồng là biểu tượng của văn hóa Trung Hoa.
中华民族|Zhōnghuá Mínzú|e|dân tộc Trung Hoa||龙对中华民族有特殊的意义。|Rồng có ý nghĩa đặc biệt với dân tộc Trung Hoa.
传说|chuánshuō|d|truyền thuyết||这座山有一个美丽的传说。|Ngọn núi này có một truyền thuyết đẹp.
神话|shénhuà|d|thần thoại|🧚|孩子们喜欢听神话故事。|Trẻ em thích nghe chuyện thần thoại.
诗|shī|d|thơ|📜|他给女朋友写了一首诗。|Anh ấy viết cho bạn gái một bài thơ.
书法|shūfǎ|d|thư pháp|🖌️|我爷爷每天练习书法。|Ông tôi ngày nào cũng luyện thư pháp.
国画|guóhuà|d|quốc họa, tranh truyền thống Trung Quốc|🖼️|她学了十年国画。|Cô ấy học quốc họa mười năm.
图画|túhuà|d|tranh vẽ|🖼️|墙上贴着孩子的图画。|Trên tường dán tranh vẽ của trẻ con.
武术|wǔshù|d|võ thuật|🥋|很多外国人来中国学武术。|Nhiều người nước ngoài sang Trung Quốc học võ.
舞蹈|wǔdǎo|d|múa, vũ đạo|💃|她从五岁开始学舞蹈。|Cô ấy học múa từ năm tuổi.
戏|xì|d|kịch, tuồng; trò|🎭|奶奶最爱听戏。|Bà thích nhất là nghe tuồng.
戏剧|xìjù|d|kịch, hí kịch|🎭|他在大学学习戏剧。|Anh ấy học kịch ở đại học.
歌曲|gēqǔ|d|ca khúc|🎵|这首歌曲在网上很流行。|Ca khúc này rất thịnh hành trên mạng.
歌词|gēcí|d|lời bài hát|🎼|这首歌的歌词写得真好。|Lời bài hát này viết hay thật.
鼓|gǔ|d|cái trống|🥁|我弟弟在学打鼓。|Em trai tôi đang học đánh trống.
舞台|wǔtái|d|sân khấu|🎪|她站在舞台上唱歌。|Cô ấy đứng trên sân khấu hát.
角色|juésè|d|vai diễn, nhân vật||他在电影中的角色是一名警察。|Vai của anh ấy trong phim là một cảnh sát.
创作|chuàngzuò|v|sáng tác||这首歌是他自己创作的。|Bài hát này do anh ấy tự sáng tác.
经典|jīngdiǎn|a|kinh điển||这是一部经典电影。|Đây là một bộ phim kinh điển.
手工|shǒugōng|d|thủ công, đồ làm tay|🧶|这个包是手工做的。|Chiếc túi này làm thủ công.
工艺|gōngyì|d|công nghệ, kỹ nghệ thủ công||这种传统工艺很复杂。|Kỹ nghệ truyền thống này rất phức tạp.
摄影|shèyǐng|v|chụp ảnh, nhiếp ảnh|📷|他的爱好是摄影。|Sở thích của anh ấy là nhiếp ảnh.
拍摄|pāishè|v|quay phim, chụp|🎥|这部电影是在越南拍摄的。|Bộ phim này được quay ở Việt Nam.
合影|héyǐng|v|chụp ảnh chung|📸|毕业的时候，大家一起合影。|Lúc tốt nghiệp, mọi người cùng chụp ảnh chung.
相册|xiàngcè|d|an-bum ảnh|📔|这本相册里都是我小时候的照片。|Trong an-bum này toàn ảnh hồi nhỏ của tôi.
展览|zhǎnlǎn|d|triển lãm|🖼️|博物馆正在举行书法展览。|Bảo tàng đang tổ chức triển lãm thư pháp.
展出|zhǎnchū|v|trưng bày||这次展出了他的二十幅作品。|Lần này trưng bày hai mươi tác phẩm của ông.
展示|zhǎnshì|v|trình bày, phô diễn||他向大家展示了新产品。|Anh ấy giới thiệu sản phẩm mới với mọi người.
展现|zhǎnxiàn|v|thể hiện, phơi bày||这部作品展现了农村的变化。|Tác phẩm này thể hiện sự đổi thay của nông thôn.
风格|fēnggé|d|phong cách||我喜欢这种简单的风格。|Tôi thích phong cách đơn giản thế này.
优美|yōuměi|a|đẹp, duyên dáng||这里风景优美，空气新鲜。|Nơi đây phong cảnh đẹp, không khí trong lành.
象征|xiàngzhēng|v|tượng trưng; biểu tượng|🕊️|红色象征着幸福。|Màu đỏ tượng trưng cho hạnh phúc.
形象|xíngxiàng|d|hình tượng, hình ảnh||明星要注意自己的形象。|Ngôi sao phải chú ý hình ảnh của mình.
想象|xiǎngxiàng|v|tưởng tượng|💭|我不能想象没有你的生活。|Anh không thể tưởng tượng cuộc sống thiếu em.
# Truyền thông và báo chí
媒体|méitǐ|d|truyền thông|📰|媒体报道了这件事。|Truyền thông đã đưa tin việc này.
报道|bàodào|v|đưa tin; bài báo|🗞️|很多报纸都报道了这场比赛。|Nhiều tờ báo đưa tin về trận đấu này.
采访|cǎifǎng|v|phỏng vấn (báo chí)|🎙️|记者采访了获奖的学生。|Phóng viên phỏng vấn học sinh đoạt giải.
直播|zhíbō|v|phát trực tiếp|🔴|电视台晚上直播足球比赛。|Buổi tối đài truyền hình phát trực tiếp bóng đá.
影视|yǐngshì|d|phim ảnh và truyền hình|🎞️|她在一家影视公司工作。|Cô ấy làm ở một công ty phim ảnh truyền hình.
影片|yǐngpiàn|d|bộ phim|🎬|这部影片获得了很多奖。|Bộ phim này đoạt nhiều giải.
动画|dònghuà|d|hoạt hình|🐭|孩子们都爱看动画片。|Trẻ con đều thích xem phim hoạt hình.
纪录片|jìlùpiàn|d|phim tài liệu|🎥|我喜欢看关于动物的纪录片。|Tôi thích xem phim tài liệu về động vật.
画面|huàmiàn|d|hình ảnh, khung hình||电影的画面非常美。|Hình ảnh của bộ phim rất đẹp.
收看|shōukàn|v|xem (truyền hình)|📺|欢迎大家收看我们的节目。|Mời quý vị đón xem chương trình của chúng tôi.
出版|chūbǎn|v|xuất bản|📚|他的新书下个月出版。|Sách mới của ông tháng sau xuất bản.
印刷|yìnshuā|v|in ấn|🖨️|这本书印刷得很漂亮。|Quyển sách này in rất đẹp.
图书|túshū|d|sách|📚|书店里有几十万本图书。|Hiệu sách có mấy trăm nghìn cuốn sách.
发表|fābiǎo|v|công bố, phát biểu, đăng||他发表了自己的看法。|Anh ấy đã phát biểu ý kiến của mình.
发布|fābù|v|công bố, phát hành (tin)|📢|公司今天发布了新手机。|Hôm nay công ty ra mắt điện thoại mới.
公布|gōngbù|v|công bố, thông báo||考试成绩明天公布。|Kết quả thi mai công bố.
宣传|xuānchuán|v|tuyên truyền, quảng bá|📣|他们正在为新电影做宣传。|Họ đang quảng bá cho bộ phim mới.
传播|chuánbō|v|truyền bá, lan truyền||这个消息在网上传播得很快。|Tin này lan truyền rất nhanh trên mạng.
传递|chuándì|v|chuyền, truyền đi||这首歌传递了快乐的心情。|Bài hát này truyền đi tâm trạng vui vẻ.
流传|liúchuán|v|lưu truyền||这个故事流传了几百年。|Câu chuyện này lưu truyền mấy trăm năm.
传|chuán|v|truyền, chuyền|🏀|请把这张纸传给后面的同学。|Hãy chuyền tờ giấy này cho bạn phía sau.
知名|zhīmíng|a|nổi tiếng, có tiếng||他是一位知名作家。|Ông là một nhà văn có tiếng.
主持|zhǔchí|v|dẫn chương trình, chủ trì|🎤|今天的晚会由她主持。|Dạ hội hôm nay do cô ấy dẫn.
# Máy tính và công nghệ
计算机|jìsuànjī|d|máy tính|🖥️|他在大学教计算机。|Anh ấy dạy tin học ở đại học.
软件|ruǎnjiàn|d|phần mềm|💿|我手机上有学汉语的软件。|Điện thoại tôi có phần mềm học tiếng Trung.
硬件|yìngjiàn|d|phần cứng|🔩|这台计算机的硬件太旧了。|Phần cứng của máy tính này cũ quá rồi.
键盘|jiànpán|d|bàn phím|⌨️|我想换一个新键盘。|Tôi muốn đổi bàn phím mới.
键|jiàn|d|phím||按一下这个键就可以了。|Ấn phím này một cái là được.
鼠标|shǔbiāo|d|chuột máy tính|🖱️|我的鼠标坏了。|Chuột máy tính của tôi hỏng rồi.
屏幕|píngmù|d|màn hình|📱|手机屏幕太小，看不清楚。|Màn hình điện thoại nhỏ quá, nhìn không rõ.
网络|wǎngluò|d|mạng|🌐|这里的网络很慢。|Mạng ở đây rất chậm.
用户|yònghù|d|người dùng|👤|这个软件有上亿用户。|Phần mềm này có hơn trăm triệu người dùng.
账号|zhànghào|d|tài khoản (đăng nhập)|🔑|请输入您的账号。|Xin nhập tài khoản của bạn.
账户|zhànghù|d|tài khoản (ngân hàng)|🏦|我在这家银行有一个账户。|Tôi có một tài khoản ở ngân hàng này.
注册|zhùcè|v|đăng ký (tài khoản)|📝|注册以后就可以免费使用。|Đăng ký xong là dùng miễn phí được.
登录|dēnglù|v|đăng nhập|🔐|我忘了怎么登录这个网站。|Tôi quên cách đăng nhập trang web này rồi.
输入|shūrù|v|nhập vào|⌨️|请输入手机号码。|Vui lòng nhập số điện thoại.
下载|xiàzài|v|tải xuống|⬇️|这首歌可以免费下载。|Bài hát này có thể tải miễn phí.
上传|shàngchuán|v|tải lên|⬆️|照片已经上传到网上了。|Ảnh đã được tải lên mạng.
复制|fùzhì|v|sao chép|📋|请把这段文字复制下来。|Hãy sao chép đoạn chữ này.
删|shān|v|xóa||我把那条短信删了。|Tôi xóa tin nhắn đó rồi.
删除|shānchú|v|xóa bỏ|🗑️|文件删除以后就找不到了。|Xóa tệp rồi thì không tìm lại được.
搜|sōu|v|tìm, tra (trên mạng)|🔍|不懂就上网搜一下。|Không hiểu thì lên mạng tra thử.
搜索|sōusuǒ|v|tìm kiếm|🔎|警察在山里搜索了三天。|Cảnh sát tìm kiếm trên núi suốt ba ngày.
浏览|liúlǎn|v|lướt xem|👀|他每天早上浏览新闻。|Mỗi sáng anh ấy lướt xem tin tức.
点赞|diǎnzàn|v|bấm thích, thả tim|👍|很多人给她的照片点赞。|Nhiều người thả tim cho ảnh của cô ấy.
留言|liúyán|v|để lại lời nhắn|💬|他不在，请您留言。|Anh ấy không có ở đây, xin để lại lời nhắn.
在线|zàixiàn|v|trực tuyến|🟢|现在很多课都可以在线学习。|Bây giờ nhiều khóa học có thể học trực tuyến.
二维码|èrwéimǎ|d|mã QR|🔳|请扫一下二维码。|Xin quét mã QR.
充电|chōngdiàn|v|sạc pin|🔌|我的手机没电了，要充电。|Điện thoại tôi hết pin rồi, phải sạc.
充值|chōngzhí|v|nạp tiền|💳|我的地铁卡需要充值了。|Thẻ tàu điện ngầm của tôi cần nạp tiền rồi.
话费|huàfèi|d|cước điện thoại|📱|这个月的话费很贵。|Cước điện thoại tháng này rất đắt.
拨打|bōdǎ|v|gọi (số điện thoại)|📞|有事请拨打这个号码。|Có việc gì xin gọi số này.
占线|zhànxiàn|v|máy bận|📵|他的电话一直占线。|Điện thoại anh ấy cứ bận suốt.
电子版|diànzǐbǎn|d|bản điện tử|💻|请把电子版发给我。|Gửi cho tôi bản điện tử nhé.
机器|jīqì|d|máy móc|⚙️|这台机器每天工作十个小时。|Máy này mỗi ngày chạy mười tiếng.
机器人|jīqìrén|d|người máy, robot|🤖|这家饭店用机器人送菜。|Nhà hàng này dùng robot bưng món.
智能|zhìnéng|a|thông minh (thiết bị); trí năng|💡|我买了一个智能手表。|Tôi mua một chiếc đồng hồ thông minh.
自动|zìdòng|f|tự động||门会自动打开。|Cửa sẽ tự động mở.
人工|réngōng|a|nhân tạo; do người làm||人工智能发展得很快。|Trí tuệ nhân tạo phát triển rất nhanh.
高科技|gāokējì|d|công nghệ cao|🚀|这是一种高科技产品。|Đây là một sản phẩm công nghệ cao.
数据|shùjù|d|dữ liệu, số liệu|📊|这些数据非常重要。|Những dữ liệu này vô cùng quan trọng.
系统|xìtǒng|d|hệ thống||电脑系统需要更新了。|Hệ thống máy tính cần cập nhật rồi.
程序|chéngxù|d|chương trình (máy tính); trình tự||他会写简单的程序。|Anh ấy biết viết chương trình đơn giản.
设置|shèzhì|v|cài đặt, thiết lập|⚙️|你可以在这里设置密码。|Bạn có thể đặt mật khẩu ở đây.
设备|shèbèi|d|thiết bị||医院买了一批新设备。|Bệnh viện mua một loạt thiết bị mới.
发明|fāmíng|v|phát minh|💡|是谁发明了电灯？|Ai đã phát minh ra đèn điện?
研发|yánfā|v|nghiên cứu và phát triển||公司正在研发新产品。|Công ty đang nghiên cứu phát triển sản phẩm mới.
研制|yánzhì|v|nghiên cứu chế tạo||他们研制出了一种新药。|Họ đã nghiên cứu chế tạo ra một loại thuốc mới.
创新|chuàngxīn|v|đổi mới sáng tạo|💡|企业要不断创新。|Doanh nghiệp phải không ngừng đổi mới.
先进|xiānjìn|a|tiên tiến||这家工厂的技术很先进。|Công nghệ của nhà máy này rất tiên tiến.
现代化|xiàndàihuà|v|hiện đại hóa||这是一家现代化的医院。|Đây là một bệnh viện hiện đại.
开通|kāitōng|v|khai thông, mở (dịch vụ, tuyến)||新的地铁线路开通了。|Tuyến tàu điện ngầm mới đã khai thông.
更新|gēngxīn|v|cập nhật, đổi mới|🔄|这个网站每天更新。|Trang web này cập nhật hằng ngày.
升级|shēngjí|v|nâng cấp, lên cấp|⏫|我的手机系统升级了。|Hệ thống điện thoại của tôi đã nâng cấp.
# Thể thao và thi đấu
比分|bǐfēn|d|tỷ số|🔢|现在的比分是二比一。|Tỷ số hiện tại là 2-1.
决赛|juésài|d|trận chung kết|🏆|我们队进入了决赛。|Đội chúng tôi vào chung kết.
赛场|sàichǎng|d|sân thi đấu|🏟️|赛场上，观众们非常热情。|Trên sân thi đấu, khán giả vô cùng nhiệt tình.
胜利|shènglì|v|thắng lợi, chiến thắng|✌️|我们终于胜利了！|Cuối cùng chúng ta đã thắng!
胜|shèng|v|thắng||这场比赛我们二比零胜了。|Trận này chúng tôi thắng 2-0.
领先|lǐngxiān|v|dẫn trước, dẫn đầu||我们队领先三分。|Đội chúng tôi dẫn trước ba điểm.
纪录|jìlù|d|kỷ lục|🥇|他打破了世界纪录。|Anh ấy phá kỷ lục thế giới.
打破|dǎpò|v|phá vỡ, đập vỡ||谁能打破这个纪录？|Ai có thể phá kỷ lục này?
跑道|pǎodào|d|đường chạy; đường băng|🏃|学校有四百米的跑道。|Trường có đường chạy 400 mét.
跳高|tiàogāo|v|nhảy cao|🤸|他跳高得了第一名。|Cậu ấy đứng nhất môn nhảy cao.
跳远|tiàoyuǎn|v|nhảy xa|🏃|我不擅长跳远。|Tôi không giỏi nhảy xa.
激烈|jīliè|a|quyết liệt, gay gắt|🔥|这场比赛非常激烈。|Trận đấu này vô cùng quyết liệt.
开幕|kāimù|v|khai mạc|🎉|运动会今天上午开幕。|Đại hội thể thao khai mạc sáng nay.
开幕式|kāimùshì|d|lễ khai mạc|🎆|开幕式的表演很精彩。|Màn biểu diễn ở lễ khai mạc rất đặc sắc.
闭幕式|bìmùshì|d|lễ bế mạc|🎇|闭幕式晚上八点开始。|Lễ bế mạc bắt đầu lúc tám giờ tối.
队伍|duìwu|d|đội ngũ, hàng người||买票的队伍很长。|Hàng người mua vé rất dài.
团队|tuánduì|d|đội, nhóm|👥|我们是一个年轻的团队。|Chúng tôi là một đội ngũ trẻ.
鼓掌|gǔzhǎng|v|vỗ tay|👏|大家为他鼓掌。|Mọi người vỗ tay cho anh ấy.
掌声|zhǎngshēng|d|tiếng vỗ tay|👏|台下响起了热烈的掌声。|Dưới sân khấu vang lên tràng vỗ tay nồng nhiệt.
失误|shīwù|d|sai sót, lỗi||他的一次失误让球队输了比赛。|Một lỗi của anh ấy khiến đội thua trận.
# Lễ Tết và giải trí
除夕|chúxī|d|đêm giao thừa, ba mươi Tết|🎆|除夕晚上我们都不睡觉。|Đêm giao thừa chúng tôi đều không ngủ.
压岁钱|yāsuìqián|d|tiền mừng tuổi|🧧|过年时孩子们都能拿到压岁钱。|Dịp Tết trẻ con đều được tiền mừng tuổi.
元旦|Yuándàn|d|Tết Dương lịch|🎊|元旦你们放几天假？|Tết Dương lịch các bạn nghỉ mấy ngày?
国庆|guóqìng|d|Quốc khánh|🇨🇳|国庆的时候去旅行的人很多。|Dịp Quốc khánh rất đông người đi du lịch.
纪念日|jìniànrì|d|ngày kỷ niệm|📅|今天是我们的结婚纪念日。|Hôm nay là kỷ niệm ngày cưới của chúng tôi.
周年|zhōunián|d|kỷ niệm (tròn năm)|🎂|今年是学校成立一百周年。|Năm nay là kỷ niệm 100 năm thành lập trường.
纪念|jìniàn|v|kỷ niệm, tưởng niệm||这张照片送给你做个纪念。|Tặng bạn tấm ảnh này làm kỷ niệm.
迎接|yíngjiē|v|đón, chào đón||人们准备迎接新年。|Mọi người chuẩn bị đón năm mới.
迎|yíng|v|đón||大家高兴地迎上去。|Mọi người vui vẻ ra đón.
恭喜|gōngxǐ|v|chúc mừng|🎉|恭喜你考上了大学！|Chúc mừng bạn đỗ đại học!
光临|guānglín|v|ghé thăm (kính ngữ)||欢迎光临！您几位？|Hoan nghênh quý khách! Quý khách đi mấy người ạ?
娱乐|yúlè|d|giải trí|🎡|这里有很多娱乐活动。|Ở đây có nhiều hoạt động giải trí.
休闲|xiūxián|v|thư giãn, nhàn rỗi|🛋️|公园是休闲的好地方。|Công viên là nơi thư giãn tốt.
气球|qìqiú|d|bóng bay|🎈|孩子手里拿着一个红色的气球。|Đứa bé cầm trên tay một quả bóng bay đỏ.
告别|gàobié|v|từ biệt|👋|他告别了父母，去了国外。|Anh ấy từ biệt bố mẹ, ra nước ngoài.
看望|kànwàng|v|đến thăm||周末我去医院看望朋友。|Cuối tuần tôi đến bệnh viện thăm bạn.
拥抱|yōngbào|v|ôm|🤗|妈妈给了我一个拥抱。|Mẹ ôm tôi một cái.
握手|wòshǒu|v|bắt tay|🤝|见面的时候，他们互相握手。|Khi gặp mặt, họ bắt tay nhau.
赠送|zèngsòng|v|tặng, biếu|🎁|买手机赠送一个手机套。|Mua điện thoại tặng một chiếc ốp.
赠|zèng|v|tặng||这本书是作者赠给我的。|Quyển sách này là tác giả tặng tôi.
# Kinh doanh và tiền bạc
商业|shāngyè|d|thương mại, kinh doanh|🏬|这里是城市的商业中心。|Đây là trung tâm thương mại của thành phố.
商务|shāngwù|d|thương vụ, công việc kinh doanh|💼|他经常去国外参加商务活动。|Anh ấy thường ra nước ngoài dự hoạt động kinh doanh.
商家|shāngjiā|d|người bán, cửa hàng|🏪|很多商家都在搞活动。|Nhiều cửa hàng đang có chương trình khuyến mãi.
电商|diànshāng|d|thương mại điện tử|🛒|电商改变了人们的购物习惯。|Thương mại điện tử đã thay đổi thói quen mua sắm.
企业|qǐyè|d|doanh nghiệp|🏢|这是一家很大的企业。|Đây là một doanh nghiệp rất lớn.
行业|hángyè|d|ngành nghề||这个行业竞争很激烈。|Ngành này cạnh tranh rất gay gắt.
产业|chǎnyè|d|ngành sản xuất, ngành công nghiệp||旅游是当地的重要产业。|Du lịch là ngành quan trọng của địa phương.
工业|gōngyè|d|công nghiệp|🏭|这个城市的工业很发达。|Công nghiệp của thành phố này rất phát triển.
农业|nóngyè|d|nông nghiệp|🌾|这个国家重视农业。|Đất nước này coi trọng nông nghiệp.
产|chǎn|v|sản xuất, cho ra||这个地方产茶叶。|Nơi này sản xuất trà.
产量|chǎnliàng|d|sản lượng|📈|今年水果的产量很高。|Năm nay sản lượng trái cây rất cao.
产品|chǎnpǐn|d|sản phẩm|📦|我们的产品质量很好。|Sản phẩm của chúng tôi chất lượng rất tốt.
生产|shēngchǎn|v|sản xuất|🏭|这家工厂生产汽车。|Nhà máy này sản xuất ô tô.
加工|jiāgōng|v|gia công, chế biến||工厂把水果加工以后再出售。|Nhà máy chế biến trái cây rồi mới bán.
制造|zhìzào|v|chế tạo, sản xuất|⚙️|这种飞机是中国制造的。|Loại máy bay này do Trung Quốc chế tạo.
制作|zhìzuò|v|làm, chế tác||妈妈教我制作点心。|Mẹ dạy tôi làm bánh.
造|zào|v|làm ra, chế tạo||他用木头造了一条小船。|Anh ấy dùng gỗ làm một chiếc thuyền nhỏ.
经营|jīngyíng|v|kinh doanh, điều hành||他们夫妻俩经营一家小饭馆。|Hai vợ chồng họ kinh doanh một quán ăn nhỏ.
营业|yíngyè|v|mở cửa bán hàng|🕘|超市从早上八点开始营业。|Siêu thị mở cửa từ tám giờ sáng.
开业|kāiyè|v|khai trương|🎊|楼下的饭店昨天刚开业。|Nhà hàng dưới lầu hôm qua mới khai trương.
业务|yèwù|d|nghiệp vụ, công việc chuyên môn||他对公司的业务很熟悉。|Anh ấy rất rành nghiệp vụ công ty.
客户|kèhù|d|khách hàng|🤝|下午我要去见一个客户。|Chiều nay tôi phải đi gặp một khách hàng.
品牌|pǐnpái|d|thương hiệu|🏷️|这个品牌的鞋很舒服。|Giày của thương hiệu này đi rất thoải mái.
名牌|míngpái|d|hàng hiệu, thương hiệu nổi tiếng|👜|她不喜欢买名牌。|Cô ấy không thích mua hàng hiệu.
货物|huòwù|d|hàng hóa|📦|这些货物要运到国外。|Số hàng này phải chở ra nước ngoài.
交易|jiāoyì|d|giao dịch||这笔交易对双方都有好处。|Giao dịch này có lợi cho cả hai bên.
买卖|mǎimai|d|việc buôn bán||他家做水果买卖。|Nhà anh ấy buôn bán trái cây.
销售|xiāoshòu|v|bán hàng, tiêu thụ||他负责销售工作。|Anh ấy phụ trách công việc bán hàng.
销量|xiāoliàng|d|doanh số, lượng bán ra|📊|这个月的销量比上个月高。|Doanh số tháng này cao hơn tháng trước.
出售|chūshòu|v|bán ra||这套房子正在出售。|Căn nhà này đang rao bán.
售价|shòujià|d|giá bán|🏷️|这台电脑的售价是五千元。|Giá bán máy tính này là 5.000 tệ.
促销|cùxiāo|v|khuyến mãi|🛍️|商场周末有促销活动。|Trung tâm thương mại cuối tuần có khuyến mãi.
优惠|yōuhuì|a|ưu đãi||学生买票有优惠。|Học sinh mua vé được ưu đãi.
折扣|zhékòu|d|chiết khấu, giảm giá|🏷️|这件衣服有折扣吗？|Chiếc áo này có giảm giá không?
涨价|zhǎngjià|v|tăng giá|📈|牛肉最近又涨价了。|Dạo này thịt bò lại tăng giá.
涨|zhǎng|v|(giá, nước) lên, tăng||最近油又涨了。|Dạo này xăng dầu lại lên giá.
上涨|shàngzhǎng|v|tăng lên (giá, mực nước)|📈|河水上涨了两米。|Nước sông dâng lên hai mét.
物价|wùjià|d|giá cả|💹|这里的物价不算高。|Giá cả ở đây không tính là cao.
消费|xiāofèi|v|tiêu dùng, chi tiêu|💳|年轻人喜欢在网上消费。|Giới trẻ thích tiêu dùng trên mạng.
消费者|xiāofèizhě|d|người tiêu dùng|🛒|消费者有权利了解产品质量。|Người tiêu dùng có quyền biết chất lượng sản phẩm.
花费|huāfèi|v|tiêu tốn||他花费了三年时间写这本书。|Ông mất ba năm viết quyển sách này.
成本|chéngběn|d|giá thành, chi phí||这样做成本太高了。|Làm thế này chi phí cao quá.
利润|lìrùn|d|lợi nhuận|💰|公司今年的利润增加了百分之十。|Lợi nhuận công ty năm nay tăng 10%.
资金|zījīn|d|vốn, tiền vốn|💵|我们现在缺少资金。|Hiện giờ chúng tôi thiếu vốn.
存款|cúnkuǎn|d|tiền gửi (ngân hàng)|🏦|他在银行有一些存款。|Anh ấy có ít tiền gửi ở ngân hàng.
人民币|rénmínbì|d|nhân dân tệ|💴|我想换一千块人民币。|Tôi muốn đổi 1.000 nhân dân tệ.
汇率|huìlǜ|d|tỷ giá|💱|今天的汇率是多少？|Tỷ giá hôm nay là bao nhiêu?
税|shuì|d|thuế|🧾|每个公司都要交税。|Công ty nào cũng phải nộp thuế.
欠|qiàn|v|nợ, thiếu||他还欠我两百块钱。|Anh ấy còn nợ tôi 200 tệ.
赔|péi|v|đền, bồi thường; lỗ vốn||手机是我弄坏的，我赔你一个新的。|Điện thoại do tôi làm hỏng, tôi đền bạn cái mới.
亏|kuī|v|lỗ; thiệt thòi|📉|这次生意亏了很多钱。|Vụ làm ăn này lỗ nhiều tiền.
罚|fá|v|phạt||他迟到了，罚他唱一首歌。|Anh ấy đến muộn, phạt hát một bài.
罚款|fákuǎn|v|phạt tiền; tiền phạt|🧾|在这里停车会被罚款。|Đỗ xe ở đây sẽ bị phạt tiền.
捐|juān|v|quyên góp|🎗️|他给学校捐了很多书。|Anh ấy quyên góp nhiều sách cho trường.
挣|zhèng|v|kiếm (tiền)|💰|他努力工作，想多挣点钱。|Anh ấy chăm chỉ làm việc, muốn kiếm thêm tiền.
保险|bǎoxiǎn|d|bảo hiểm; chắc chắn, an toàn|☂️|出国旅行最好买一份保险。|Du lịch nước ngoài tốt nhất nên mua bảo hiểm.
进口|jìnkǒu|v|nhập khẩu|🚢|这些水果是从国外进口的。|Số trái cây này nhập khẩu từ nước ngoài.
引进|yǐnjìn|v|đưa vào, du nhập||公司引进了国外的先进技术。|Công ty đưa công nghệ tiên tiến nước ngoài vào.
# Mua hàng và vận chuyển
包装|bāozhuāng|d|bao bì, đóng gói|🎁|这个礼物的包装很漂亮。|Bao bì món quà này rất đẹp.
包裹|bāoguǒ|d|bưu kiện, gói hàng|📦|你有一个包裹到了。|Bạn có một bưu kiện đến rồi.
运|yùn|v|chở, vận chuyển|🚚|家具什么时候能运到？|Khi nào đồ nội thất chở đến nơi?
运输|yùnshū|v|vận tải, vận chuyển|🚛|运输的时候要小心玻璃。|Khi vận chuyển phải cẩn thận đồ thủy tinh.
运费|yùnfèi|d|phí vận chuyển|🚚|这件商品不收运费。|Món hàng này không tính phí vận chuyển.
配送|pèisòng|v|giao hàng|🛵|超市可以免费配送。|Siêu thị có thể giao hàng miễn phí.
邮寄|yóujì|v|gửi bưu điện|📮|我把书邮寄给他了。|Tôi đã gửi sách cho anh ấy qua bưu điện.
邮票|yóupiào|d|tem|✉️|他从小就喜欢收集邮票。|Từ nhỏ anh ấy đã thích sưu tầm tem.
信封|xìnfēng|d|phong bì|✉️|信封上没有写地址。|Trên phong bì không ghi địa chỉ.
名片|míngpiàn|d|danh thiếp|📇|这是我的名片，请多关照。|Đây là danh thiếp của tôi, mong được giúp đỡ.
退|tuì|v|trả lại; lùi||鞋太小了，我想退了。|Giày nhỏ quá, tôi muốn trả lại.
退还|tuìhuán|v|hoàn trả||押金会在三天内退还给您。|Tiền cọc sẽ được hoàn lại trong ba ngày.
拆|chāi|v|tháo, mở, dỡ|📦|他高兴地拆开了礼物。|Anh ấy vui vẻ mở món quà.
挑|tiāo|v|chọn; bắt bẻ||你挑一个喜欢的吧。|Bạn chọn một cái mình thích đi.
挑选|tiāoxuǎn|v|lựa chọn||她认真地挑选礼物。|Cô ấy chọn quà rất kỹ.
预订|yùdìng|v|đặt trước|📅|我已经预订了酒店。|Tôi đã đặt khách sạn.
预约|yùyuē|v|hẹn trước, đặt lịch|🗓️|看医生需要提前预约。|Khám bác sĩ cần hẹn trước.
好评|hǎopíng|d|đánh giá tốt|⭐|这家店有很多好评。|Cửa hàng này có nhiều đánh giá tốt.
试用|shìyòng|v|dùng thử||这个软件可以免费试用一个月。|Phần mềm này được dùng thử miễn phí một tháng.
客服|kèfú|d|chăm sóc khách hàng|🎧|有问题请联系客服。|Có vấn đề xin liên hệ bộ phận chăm sóc khách hàng.
一次性|yícìxìng|a|dùng một lần|🥢|少用一次性筷子。|Hạn chế dùng đũa dùng một lần.
二手|èrshǒu|a|đồ cũ, đã qua sử dụng||他买了一辆二手车。|Anh ấy mua một chiếc xe cũ.
高档|gāodàng|a|cao cấp, hạng sang||这是一家高档餐厅。|Đây là nhà hàng hạng sang.
优质|yōuzhì|a|chất lượng cao||我们为顾客提供优质服务。|Chúng tôi cung cấp dịch vụ chất lượng cao cho khách hàng.
优良|yōuliáng|a|tốt, ưu tú||这种大米品质优良。|Loại gạo này có phẩm chất tốt.
品质|pǐnzhì|d|phẩm chất, chất lượng||他有很多优秀的品质。|Anh ấy có nhiều phẩm chất tốt đẹp.
品种|pǐnzhǒng|d|giống, chủng loại||这里的苹果品种很多。|Ở đây có nhiều giống táo.
种类|zhǒnglèi|d|chủng loại||商店里饮料的种类很多。|Trong cửa hàng có rất nhiều loại đồ uống.
类型|lèixíng|d|loại hình, kiểu||你喜欢什么类型的电影？|Bạn thích thể loại phim nào?
类|lèi|d|loại||这类书很受孩子欢迎。|Loại sách này rất được trẻ em thích.
# Công việc và sự nghiệp
职场|zhíchǎng|d|nơi công sở|💼|刚进入职场的人要多学习。|Người mới đi làm phải học hỏi nhiều.
事业|shìyè|d|sự nghiệp||他的事业很成功。|Sự nghiệp của anh ấy rất thành công.
从事|cóngshì|v|làm (nghề, lĩnh vực)||他从事教育工作二十年了。|Ông làm công tác giáo dục hai mươi năm rồi.
担任|dānrèn|v|đảm nhiệm||她担任我们班的班长。|Cô ấy làm lớp trưởng lớp tôi.
就业|jiùyè|v|có việc làm||大学生就业越来越难。|Sinh viên ngày càng khó tìm việc.
创业|chuàngyè|v|khởi nghiệp|🚀|他辞职以后自己创业了。|Sau khi nghỉ việc, anh ấy tự khởi nghiệp.
实习|shíxí|v|thực tập||我在一家银行实习。|Tôi đang thực tập ở một ngân hàng.
辞职|cízhí|v|từ chức, xin nghỉ việc||他上个月辞职了。|Tháng trước anh ấy xin nghỉ việc.
离职|lízhí|v|thôi việc||他离职以后去了别的公司。|Thôi việc xong anh ấy sang công ty khác.
失业|shīyè|v|thất nghiệp||工厂关门了，很多人失业了。|Nhà máy đóng cửa, nhiều người thất nghiệp.
退休|tuìxiū|v|nghỉ hưu|🌴|爸爸明年就要退休了。|Sang năm bố tôi nghỉ hưu.
聘请|pìnqǐng|v|mời làm, thuê||学校聘请了两位外国老师。|Trường mời hai giáo viên nước ngoài.
简历|jiǎnlì|d|sơ yếu lý lịch, CV|📄|请把简历发到这个邮箱。|Hãy gửi CV vào hộp thư này.
待遇|dàiyù|d|đãi ngộ||这家公司待遇很好。|Công ty này đãi ngộ rất tốt.
奖励|jiǎnglì|v|khen thưởng|🏅|公司奖励了优秀员工。|Công ty khen thưởng nhân viên ưu tú.
领取|lǐngqǔ|v|nhận, lĩnh||请到前台领取礼物。|Xin đến quầy lễ tân nhận quà.
机构|jīgòu|d|cơ quan, tổ chức||这是一家教育机构。|Đây là một tổ chức giáo dục.
总部|zǒngbù|d|trụ sở chính|🏢|公司总部在上海。|Trụ sở chính của công ty ở Thượng Hải.
设立|shèlì|v|thành lập, lập ra||公司在国外设立了三个办公室。|Công ty lập ba văn phòng ở nước ngoài.
成立|chénglì|v|thành lập||这家公司成立三十年了。|Công ty này thành lập ba mươi năm rồi.
建立|jiànlì|v|xây dựng, thiết lập||两国建立了友好关系。|Hai nước đã thiết lập quan hệ hữu nghị.
建设|jiànshè|v|xây dựng, kiến thiết||大家一起建设我们的家乡。|Mọi người cùng xây dựng quê hương.
建|jiàn|v|xây|🏗️|学校建了一个新图书馆。|Trường xây một thư viện mới.
工程|gōngchéng|d|công trình|🚧|这个工程要三年才能完成。|Công trình này phải ba năm mới hoàn thành.
项目|xiàngmù|d|dự án; hạng mục||他负责这个项目。|Anh ấy phụ trách dự án này.
方案|fāng'àn|d|phương án||我们讨论了三个方案。|Chúng tôi đã thảo luận ba phương án.
合作|hézuò|v|hợp tác|🤝|希望我们合作愉快！|Mong chúng ta hợp tác vui vẻ!
合同|hétóng|d|hợp đồng|📃|请在合同上签字。|Xin ký tên vào hợp đồng.
协议|xiéyì|d|thỏa thuận||双方达成了协议。|Hai bên đã đạt được thỏa thuận.
签订|qiāndìng|v|ký kết|✍️|两家公司签订了合同。|Hai công ty đã ký kết hợp đồng.
签|qiān|v|ký||请在这儿签一下。|Mời ký vào đây.
签字|qiānzì|v|ký tên|✍️|经理还没签字。|Giám đốc vẫn chưa ký.
签名|qiānmíng|d|chữ ký; ký tên|✒️|我拿到了那位歌手的签名。|Tôi xin được chữ ký của ca sĩ đó.
批准|pīzhǔn|v|phê chuẩn, duyệt||老板批准我休假了。|Sếp đã duyệt cho tôi nghỉ phép.
登记|dēngjì|v|đăng ký, ghi danh|📝|住酒店要先登记。|Ở khách sạn phải đăng ký trước.
提交|tíjiāo|v|nộp, trình||请在周五以前提交报告。|Hãy nộp báo cáo trước thứ Sáu.
报告|bàogào|d|báo cáo|📑|我得写一份工作报告。|Tôi phải viết một bản báo cáo công việc.
手续|shǒuxù|d|thủ tục||办手续要多长时间？|Làm thủ tục mất bao lâu?
资格|zīgé|d|tư cách, điều kiện||他没有参加比赛的资格。|Anh ấy không đủ tư cách tham gia thi đấu.
册|cè|q|quyển, tập||这套书一共有五册。|Bộ sách này có tất cả năm tập.
出席|chūxí|v|dự, có mặt||校长出席了开幕式。|Hiệu trưởng đã dự lễ khai mạc.
召开|zhàokāi|v|triệu tập, tổ chức (họp)||公司明天召开大会。|Mai công ty tổ chức đại hội.
大会|dàhuì|d|đại hội, hội nghị lớn||有一千多人参加了大会。|Hơn một nghìn người tham dự đại hội.
接待|jiēdài|v|tiếp đón||他负责接待外国客人。|Anh ấy phụ trách tiếp khách nước ngoài.
访问|fǎngwèn|v|thăm, truy cập||总统下周访问越南。|Tuần sau tổng thống thăm Việt Nam.
忙碌|mánglù|a|bận rộn||忙碌了一天，终于可以休息了。|Bận rộn cả ngày, cuối cùng cũng được nghỉ.
劳动|láodòng|d|lao động||我们要尊重别人的劳动。|Chúng ta phải tôn trọng sức lao động của người khác.
人力|rénlì|d|nhân lực, sức người||这项工作需要很多人力。|Công việc này cần nhiều nhân lực.
领域|lǐngyù|d|lĩnh vực||他在医学领域很有名。|Ông rất nổi tiếng trong lĩnh vực y học.
各行各业|gèháng-gèyè|e|các ngành các nghề||各行各业都需要人才。|Ngành nghề nào cũng cần nhân tài.
业余|yèyú|a|nghiệp dư; ngoài giờ làm||业余时间他喜欢摄影。|Ngoài giờ làm anh ấy thích chụp ảnh.
# Xã hội và pháp luật
政府|zhèngfǔ|d|chính phủ, chính quyền|🏛️|政府采取了很多措施。|Chính phủ đã áp dụng nhiều biện pháp.
政治|zhèngzhì|d|chính trị||他对政治不感兴趣。|Anh ấy không hứng thú với chính trị.
制度|zhìdù|d|chế độ, quy chế||公司有严格的管理制度。|Công ty có chế độ quản lý nghiêm ngặt.
制定|zhìdìng|v|đặt ra, xây dựng (luật, chính sách)||国家制定了新的法律。|Nhà nước đã ban hành luật mới.
制订|zhìdìng|v|lập, soạn thảo (kế hoạch)||我们正在制订学习计划。|Chúng tôi đang lập kế hoạch học tập.
改革|gǎigé|v|cải cách||教育改革很受关注。|Cải cách giáo dục rất được quan tâm.
开放|kāifàng|v|mở cửa; cởi mở||图书馆周末也开放。|Thư viện mở cửa cả cuối tuần.
权利|quánlì|d|quyền lợi, quyền||每个孩子都有上学的权利。|Trẻ em nào cũng có quyền đến trường.
权|quán|d|quyền||你没有权决定这件事。|Bạn không có quyền quyết định việc này.
义务|yìwù|d|nghĩa vụ; tình nguyện||照顾父母是子女的义务。|Chăm sóc cha mẹ là nghĩa vụ của con cái.
利益|lìyì|d|lợi ích||不要只考虑个人利益。|Đừng chỉ nghĩ đến lợi ích cá nhân.
合法|héfǎ|a|hợp pháp||这样做合法吗？|Làm như vậy có hợp pháp không?
违法|wéifǎ|v|phạm pháp||酒后开车是违法的。|Lái xe sau khi uống rượu là phạm pháp.
违反|wéifǎn|v|vi phạm||他违反了交通规则。|Anh ấy vi phạm luật giao thông.
遵守|zūnshǒu|v|tuân thủ||人人都要遵守法律。|Ai cũng phải tuân thủ pháp luật.
规则|guīzé|d|quy tắc, luật lệ||请先说明一下比赛规则。|Xin hãy giải thích luật thi đấu trước.
原则|yuánzé|d|nguyên tắc||这是我做人的原则。|Đây là nguyên tắc sống của tôi.
证据|zhèngjù|d|chứng cứ, bằng chứng|🔍|警察找到了新的证据。|Cảnh sát đã tìm thấy chứng cứ mới.
报警|bàojǐng|v|báo cảnh sát|🚨|钱包丢了，快报警吧。|Mất ví rồi, mau báo cảnh sát đi.
事件|shìjiàn|d|sự kiện, vụ việc||这个事件引起了大家的关注。|Vụ việc này thu hút sự quan tâm của mọi người.
事故|shìgù|d|tai nạn, sự cố|⚠️|雨天容易发生交通事故。|Trời mưa dễ xảy ra tai nạn giao thông.
措施|cuòshī|d|biện pháp||必须马上采取措施。|Phải áp dụng biện pháp ngay lập tức.
采取|cǎiqǔ|v|áp dụng, thực hiện (biện pháp)||医院采取了新的治疗方法。|Bệnh viện áp dụng phương pháp điều trị mới.
采用|cǎiyòng|v|sử dụng, dùng||老师采用了我的建议。|Thầy đã dùng đề xuất của tôi.
执行|zhíxíng|v|chấp hành, thi hành||大家要按计划执行。|Mọi người phải làm theo kế hoạch.
实施|shíshī|v|thực thi, triển khai||这个计划下个月开始实施。|Kế hoạch này bắt đầu triển khai từ tháng sau.
实行|shíxíng|v|thi hành, thực hiện||学校实行了新的制度。|Trường đã thực hiện chế độ mới.
公平|gōngpíng|a|công bằng|⚖️|这样对他不公平。|Như vậy không công bằng với anh ấy.
自由|zìyóu|a|tự do|🕊️|孩子需要自由的时间。|Trẻ con cần thời gian tự do.
独立|dúlì|v|độc lập||孩子长大了，应该学会独立。|Con lớn rồi, nên học cách tự lập.
繁荣|fánróng|a|phồn vinh, thịnh vượng||这里的经济越来越繁荣。|Kinh tế nơi đây ngày càng phồn vinh.
富|fù|a|giàu|💰|他家以前很穷，现在富了。|Nhà anh ấy trước rất nghèo, giờ giàu rồi.
富有|fùyǒu|a|giàu có; giàu (tính chất)||他很富有，但是生活很简单。|Ông ấy rất giàu nhưng sống giản dị.
穷|qióng|a|nghèo||他小时候家里很穷。|Hồi nhỏ nhà anh ấy rất nghèo.
艰苦|jiānkǔ|a|gian khổ||那里的生活条件很艰苦。|Điều kiện sống ở đó rất gian khổ.
发达|fādá|a|phát triển||这个国家科技很发达。|Khoa học công nghệ nước này rất phát triển.
时代|shídài|d|thời đại||我们生活在网络时代。|Chúng ta sống trong thời đại internet.
组织|zǔzhī|v|tổ chức||学校组织学生去参观博物馆。|Trường tổ chức cho học sinh tham quan bảo tàng.
集体|jítǐ|d|tập thể|👥|他喜欢参加集体活动。|Anh ấy thích tham gia hoạt động tập thể.
团|tuán|d|đoàn; nắm tròn||我们跟旅游团一起去的。|Chúng tôi đi cùng đoàn du lịch.
代表|dàibiǎo|d|đại diện; đại biểu||我代表公司感谢大家。|Tôi thay mặt công ty cảm ơn mọi người.
贡献|gòngxiàn|v|cống hiến, đóng góp||他为国家做出了很大贡献。|Ông đã đóng góp to lớn cho đất nước.
伟大|wěidà|a|vĩ đại||母亲的爱是最伟大的。|Tình yêu của mẹ là vĩ đại nhất.
奋斗|fèndòu|v|phấn đấu||他为了梦想努力奋斗。|Anh ấy nỗ lực phấn đấu vì ước mơ.
# Mục tiêu và thành quả
成就|chéngjiù|d|thành tựu|🏆|他在科研方面有很大成就。|Ông có thành tựu lớn trong nghiên cứu khoa học.
成果|chéngguǒ|d|thành quả, kết quả||这是大家共同努力的成果。|Đây là thành quả nỗ lực chung của mọi người.
收获|shōuhuò|d|thu hoạch, điều gặt hái|🌾|这次旅行让我收获很大。|Chuyến đi này cho tôi gặt hái rất nhiều.
前途|qiántú|d|tiền đồ, tương lai||这个年轻人很有前途。|Chàng trai trẻ này rất có tương lai.
未来|wèilái|d|tương lai|🔮|孩子是国家的未来。|Trẻ em là tương lai của đất nước.
挑战|tiǎozhàn|d|thách thức|🧗|这个工作对我是一个挑战。|Công việc này là một thách thức với tôi.
尝试|chángshì|v|thử, thử sức||你应该尝试一下新的方法。|Bạn nên thử phương pháp mới xem.
实现|shíxiàn|v|thực hiện, đạt được (ước mơ)||他终于实现了自己的理想。|Cuối cùng anh ấy đã thực hiện được lý tưởng của mình.
达成|dáchéng|v|đạt được (thỏa thuận)||大家很快达成了一致。|Mọi người nhanh chóng đi đến thống nhất.
争取|zhēngqǔ|v|cố gắng giành lấy||我要争取拿到第一名。|Tôi phải cố giành hạng nhất.
争|zhēng|v|tranh, giành||兄弟俩总是争玩具。|Hai anh em cứ tranh nhau đồ chơi.
追求|zhuīqiú|v|theo đuổi||每个人都追求幸福的生活。|Ai cũng theo đuổi cuộc sống hạnh phúc.
追|zhuī|v|đuổi theo; theo đuổi||小狗在后面追我。|Chú chó đuổi theo sau tôi.
克服|kèfú|v|khắc phục, vượt qua||我们一起克服困难。|Chúng ta cùng vượt qua khó khăn.
尽力|jìnlì|v|cố hết sức||我会尽力帮你的。|Tôi sẽ cố hết sức giúp bạn.
全力|quánlì|d|toàn lực||公司全力支持这个项目。|Công ty dốc toàn lực ủng hộ dự án này.
付出|fùchū|v|bỏ ra, cống hiến||为了家庭，她付出了很多。|Vì gia đình, cô ấy đã hy sinh rất nhiều.
承担|chéngdān|v|gánh vác, chịu||你要承担自己的责任。|Bạn phải gánh vác trách nhiệm của mình.
承受|chéngshòu|v|chịu đựng||他承受着很大的压力。|Anh ấy đang chịu áp lực rất lớn.
负担|fùdān|d|gánh nặng||我不想成为父母的负担。|Tôi không muốn trở thành gánh nặng của bố mẹ.
决心|juéxīn|d|quyết tâm||他下决心学好汉语。|Anh ấy quyết tâm học giỏi tiếng Trung.
前进|qiánjìn|v|tiến lên|⏩|队伍在雪中慢慢前进。|Đoàn người chầm chậm tiến lên trong tuyết.
参与|cānyù|v|tham gia, tham dự vào||欢迎大家参与讨论。|Hoan nghênh mọi người tham gia thảo luận.
配合|pèihé|v|phối hợp||请大家配合我们的工作。|Mong mọi người phối hợp với công việc của chúng tôi.
推广|tuīguǎng|v|phổ biến rộng, quảng bá||这种方法值得推广。|Phương pháp này đáng được nhân rộng.
推动|tuīdòng|v|thúc đẩy||科技推动了社会的发展。|Khoa học công nghệ thúc đẩy xã hội phát triển.
推进|tuījìn|v|đẩy mạnh, xúc tiến||我们要继续推进改革。|Chúng ta phải tiếp tục đẩy mạnh cải cách.
促进|cùjìn|v|thúc đẩy||运动能促进身体健康。|Vận động có thể thúc đẩy sức khỏe.
开展|kāizhǎn|v|triển khai, tiến hành||学校开展了很多课外活动。|Trường triển khai nhiều hoạt động ngoại khóa.
开发|kāifā|v|khai thác, phát triển||他们开发了一个新软件。|Họ đã phát triển một phần mềm mới.
发挥|fāhuī|v|phát huy||比赛时他发挥得很好。|Khi thi đấu anh ấy thể hiện rất tốt.
发起|fāqǐ|v|khởi xướng, phát động||他发起了这次捐书活动。|Anh ấy phát động hoạt động quyên góp sách lần này.
# Động tác bằng tay và cơ thể
插|chā|v|cắm, chen vào|🔌|这些花插在哪里好？|Những bông hoa này cắm ở đâu thì đẹp?
抽|chōu|v|rút ra; hút||他从书架上抽出一本书。|Anh ấy rút một quyển sách từ trên giá.
催|cuī|v|giục||别催我，马上就好。|Đừng giục tôi, xong ngay đây.
挡|dǎng|v|chắn, cản||你挡住我了，我看不见。|Bạn chắn mất rồi, tôi không nhìn thấy.
登|dēng|v|leo lên; đăng (báo)|🧗|爬了三个小时，我们终于登上了山。|Leo ba tiếng, cuối cùng chúng tôi cũng lên tới núi.
递|dì|v|đưa, chuyển||请把盐递给我。|Đưa giúp tôi lọ muối.
调|diào|v|điều (người), đổi chỗ; (tiáo) điều chỉnh||他被调到上海工作了。|Anh ấy được điều đến Thượng Hải làm việc.
动手|dòngshǒu|v|bắt tay vào làm; động chân tay||大家一起动手打扫教室吧。|Mọi người cùng bắt tay dọn lớp học nào.
躲|duǒ|v|trốn, tránh|🙈|小猫躲在床下面。|Mèo con trốn dưới gầm giường.
翻|fān|v|lật, giở; lục||请把书翻到第十页。|Hãy mở sách ra trang mười.
扶|fú|v|dìu, đỡ||他扶着奶奶上楼。|Anh ấy dìu bà lên lầu.
盖|gài|v|đậy, đắp; xây; cái nắp||请把盒子盖上。|Hãy đậy hộp lại.
滚|gǔn|v|lăn; cút|⚽|球滚到桌子下面去了。|Quả bóng lăn xuống gầm bàn rồi.
划|huá|v|chèo; rạch, xước|🚣|我们在湖上划船。|Chúng tôi chèo thuyền trên hồ.
挥|huī|v|vẫy, vung|👋|他向我挥了挥手。|Anh ấy vẫy tay với tôi.
挤|jǐ|v|chen, ép, vắt; chật|🚇|早上的地铁特别挤。|Tàu điện ngầm buổi sáng đông nghẹt.
捡|jiǎn|v|nhặt||他在路上捡到一个钱包。|Anh ấy nhặt được một cái ví trên đường.
剪|jiǎn|v|cắt (bằng kéo)|✂️|我想把头发剪短一点儿。|Tôi muốn cắt tóc ngắn hơn một chút.
靠|kào|v|dựa vào; gần||他靠着墙站着。|Anh ấy đứng dựa vào tường.
靠近|kàojìn|v|lại gần||别靠近那条狗。|Đừng lại gần con chó đó.
摸|mō|v|sờ, vuốt||妈妈摸了摸孩子的头。|Mẹ xoa đầu con.
碰|pèng|v|chạm, đụng||不要碰，很热！|Đừng chạm vào, nóng lắm!
骗|piàn|v|lừa||他没有骗你，这是真的。|Anh ấy không lừa bạn đâu, đây là thật.
拼|pīn|v|ghép; liều, gắng hết sức|🧩|他为了工作太拼了。|Anh ấy làm việc bán mạng quá.
抢|qiǎng|v|cướp, giành||弟弟抢走了我的玩具。|Em trai giành mất đồ chơi của tôi.
洒|sǎ|v|rắc, vãi, đổ||我不小心把咖啡洒了。|Tôi lỡ làm đổ cà phê rồi.
扇|shān|v|quạt; (shàn) cánh (cửa)||天太热，他一直在扇扇子。|Trời nóng quá, anh ấy quạt liên tục.
伸|shēn|v|duỗi, thò ra||请把手伸出来。|Hãy đưa tay ra.
摔|shuāi|v|ngã; ném vỡ|🤕|他骑车的时候摔了。|Anh ấy bị ngã khi đi xe đạp.
碎|suì|v|vỡ vụn; vụn||杯子掉在地上，碎了。|Cái cốc rơi xuống đất, vỡ rồi.
填|tián|v|điền vào; lấp|✏️|请先填一下这张表。|Hãy điền vào bảng này trước.
贴|tiē|v|dán||别在墙上贴东西。|Đừng dán đồ lên tường.
投|tóu|v|ném; bỏ (phiếu), đầu tư||他把球投给了我。|Anh ấy ném bóng cho tôi.
围|wéi|v|vây quanh, quây||大家围着老师问问题。|Mọi người vây quanh thầy hỏi bài.
握|wò|v|nắm, cầm chặt||他紧紧握着我的手。|Anh ấy nắm chặt tay tôi.
移|yí|v|dời, dịch||把桌子移到窗户旁边。|Dịch cái bàn đến cạnh cửa sổ.
移动|yídòng|v|di chuyển, di động||前面的车开始慢慢移动了。|Xe phía trước bắt đầu nhích dần.
摇|yáo|v|lắc, vẫy||他摇了摇头，没有说话。|Anh ấy lắc đầu, không nói gì.
抓|zhuā|v|bắt, túm, nắm||警察抓到了那个人。|Cảnh sát đã bắt được người đó.
撞|zhuàng|v|đâm, va|💥|两辆车撞在一起了。|Hai chiếc xe đâm vào nhau.
堆|duī|q|đống; chất đống||桌子上有一堆书。|Trên bàn có một đống sách.
藏|cáng|v|giấu, trốn||他把礼物藏在柜子里。|Anh ấy giấu quà trong tủ.
沉|chén|a|nặng; chìm||这个箱子太沉了。|Cái va li này nặng quá.
冲|chōng|v|lao, xông; xối, pha|💨|他冲进教室，差点儿撞到老师。|Cậu ấy lao vào lớp, suýt đâm phải thầy.
行动|xíngdòng|v|hành động||别只说不做，快行动吧！|Đừng chỉ nói mà không làm, hành động đi!
行为|xíngwéi|d|hành vi||这种行为让人生气。|Hành vi này làm người ta tức giận.
操作|cāozuò|v|thao tác, vận hành||这台机器操作很简单。|Máy này thao tác rất đơn giản.
搞|gǎo|v|làm, làm cho||我把时间搞错了。|Tôi nhầm giờ mất rồi.
# Chờ đợi, giữ gìn và tiếp xúc
等待|děngdài|v|chờ đợi|⏳|病人在外面等待检查。|Bệnh nhân đang chờ khám bên ngoài.
等候|děnghòu|v|đợi, chờ (lịch sự)||请您在这儿等候。|Xin ông chờ ở đây.
期待|qīdài|v|mong đợi||我很期待这次旅行。|Tôi rất mong chờ chuyến đi này.
守|shǒu|v|giữ, canh giữ||妈妈一夜守在孩子身边。|Mẹ túc trực bên con cả đêm.
保|bǎo|v|giữ, bảo vệ; bảo đảm||这种包装能保鲜一个月。|Loại bao bì này giữ tươi được một tháng.
保持|bǎochí|v|giữ, duy trì||请保持安静。|Xin giữ trật tự.
保存|bǎocún|v|bảo quản, lưu lại|💾|关电脑以前，别忘了保存文件。|Trước khi tắt máy đừng quên lưu tệp.
保留|bǎoliú|v|giữ lại, bảo lưu||这里保留了很多古老的建筑。|Nơi đây giữ lại nhiều công trình cổ.
存放|cúnfàng|v|cất giữ, gửi||行李可以存放在前台。|Hành lý có thể gửi ở quầy lễ tân.
维持|wéichí|v|duy trì||警察在这里维持交通。|Cảnh sát ở đây giữ trật tự giao thông.
关闭|guānbì|v|đóng, tắt|🚪|请关闭手机。|Xin tắt điện thoại.
丢失|diūshī|v|đánh mất||他丢失了重要的文件。|Anh ấy làm mất tài liệu quan trọng.
寻找|xúnzhǎo|v|tìm kiếm|🔍|他一直在寻找自己的亲生父母。|Anh ấy vẫn luôn tìm bố mẹ đẻ của mình.
收集|shōují|v|thu thập, sưu tầm||他们收集了很多材料。|Họ đã thu thập nhiều tài liệu.
接触|jiēchù|v|tiếp xúc||我很少接触这方面的工作。|Tôi ít tiếp xúc với công việc mảng này.
接近|jiējìn|v|tiếp cận, gần||他的汉语水平接近中国人。|Tiếng Trung của anh ấy gần bằng người Trung Quốc.
接收|jiēshōu|v|nhận, tiếp nhận||手机信号不好，接收不到短信。|Sóng điện thoại kém, không nhận được tin nhắn.
交往|jiāowǎng|v|giao du, qua lại; hẹn hò||他们交往三年了。|Họ quen nhau ba năm rồi.
交换|jiāohuàn|v|trao đổi|🔁|他们交换了电话号码。|Họ đã trao đổi số điện thoại.
相处|xiāngchǔ|v|chung sống, đối xử với nhau||他很好相处。|Anh ấy rất dễ gần.
互动|hùdòng|v|tương tác||老师上课时喜欢跟学生互动。|Khi lên lớp thầy thích tương tác với học sinh.
分享|fēnxiǎng|v|chia sẻ||她跟我们分享了学习方法。|Cô ấy chia sẻ với chúng tôi cách học.
共享|gòngxiǎng|v|dùng chung, chia sẻ|🚲|城市里有很多共享自行车。|Trong thành phố có nhiều xe đạp công cộng.
陪伴|péibàn|v|đồng hành, ở bên||孩子最需要父母的陪伴。|Trẻ con cần nhất là có bố mẹ ở bên.
碰见|pèngjiàn|v|tình cờ gặp||我在路上碰见了老同学。|Tôi tình cờ gặp bạn học cũ trên đường.
派|pài|v|cử, phái||公司派他去国外工作。|Công ty cử anh ấy ra nước ngoài làm việc.
领|lǐng|v|dẫn; nhận||老师领着孩子们过马路。|Cô giáo dẫn bọn trẻ qua đường.
评|píng|v|bình xét, đánh giá||他被评为优秀学生。|Cậu ấy được bình chọn là học sinh ưu tú.
请求|qǐngqiú|v|thỉnh cầu, xin||他请求老师再给一次机会。|Cậu ấy xin thầy cho thêm một cơ hội.
忍|rěn|v|nhịn, chịu||疼的时候别忍着，告诉医生。|Khi đau đừng cố nhịn, hãy nói bác sĩ.
赏|shǎng|v|ngắm, thưởng thức; thưởng|🌕|晚上我们一起去湖边赏月。|Buổi tối chúng tôi cùng ra bờ hồ ngắm trăng.
舍不得|shěbude|v|không nỡ, tiếc||快毕业了，我舍不得离开大家。|Sắp tốt nghiệp rồi, tôi không nỡ xa mọi người.
舍得|shěde|v|nỡ, chịu bỏ ra||他很舍得给孩子花钱。|Anh ấy rất chịu chi tiền cho con.
刺激|cìjī|v|kích thích; gây sốc|🎢|这个运动又危险又刺激。|Môn này vừa nguy hiểm vừa kích thích.
闹|nào|v|quậy, làm ồn; ầm ĩ||别闹了，爸爸在休息。|Đừng nghịch nữa, bố đang nghỉ.
威胁|wēixié|v|đe dọa||这种病威胁着人们的健康。|Căn bệnh này đe dọa sức khỏe con người.
阻止|zǔzhǐ|v|ngăn cản, ngăn chặn||谁也阻止不了他。|Không ai ngăn được anh ấy.
提倡|tíchàng|v|đề xướng, khuyến khích||学校提倡学生多运动。|Trường khuyến khích học sinh vận động nhiều.
推荐|tuījiàn|v|giới thiệu, tiến cử||你能给我推荐一本小说吗？|Bạn giới thiệu cho tôi một cuốn tiểu thuyết được không?
退出|tuìchū|v|rút khỏi, thoát ra||他因为受伤退出了比赛。|Anh ấy rút khỏi cuộc thi vì bị thương.
赞成|zànchéng|v|tán thành||我赞成你的看法。|Tôi tán thành ý kiến của bạn.
应对|yìngduì|v|ứng phó||我们有办法应对这种情况。|Chúng tôi có cách ứng phó với tình huống này.
对待|duìdài|v|đối xử, đối đãi||他对待工作非常认真。|Anh ấy rất nghiêm túc với công việc.
利用|lìyòng|v|lợi dụng, tận dụng||他利用周末学习汉语。|Anh ấy tận dụng cuối tuần để học tiếng Trung.
没法儿|méifǎr|v|không có cách nào||车坏了，我没法儿去上班。|Xe hỏng rồi, tôi không đi làm được.
# Tư duy và nhận thức
思考|sīkǎo|v|suy nghĩ, suy ngẫm|🤔|请你认真思考一下这个问题。|Hãy suy nghĩ kỹ về vấn đề này.
思维|sīwéi|d|tư duy|🧠|孩子的思维方式跟大人不同。|Cách tư duy của trẻ khác người lớn.
思想|sīxiǎng|d|tư tưởng||他的思想影响了很多人。|Tư tưởng của ông ảnh hưởng đến nhiều người.
观点|guāndiǎn|d|quan điểm||他的观点跟我差不多。|Quan điểm của anh ấy gần giống tôi.
观念|guānniàn|d|quan niệm||老人的观念跟我们不一样。|Quan niệm của người già khác chúng ta.
观察|guānchá|v|quan sát|🔭|她喜欢观察小动物。|Cô ấy thích quan sát các con vật nhỏ.
概念|gàiniàn|d|khái niệm||这个概念不太容易理解。|Khái niệm này không dễ hiểu lắm.
道理|dàolǐ|d|đạo lý, lý lẽ||你说得很有道理。|Bạn nói rất có lý.
理由|lǐyóu|d|lý do||请告诉我你迟到的理由。|Hãy cho tôi biết lý do bạn đến muộn.
逻辑|luójí|d|logic||他说话没有逻辑。|Anh ấy nói chuyện không có logic.
结论|jiélùn|d|kết luận||你们讨论出结论了吗？|Các bạn đã thảo luận ra kết luận chưa?
意识|yìshí|v|nhận ra; ý thức||他意识到自己错了。|Anh ấy nhận ra mình sai.
疑问|yíwèn|d|nghi vấn, thắc mắc|❓|如果有疑问，可以问我。|Nếu có thắc mắc, cứ hỏi tôi.
体会|tǐhuì|v|thấm thía, cảm nhận||有了孩子才能体会父母的辛苦。|Có con rồi mới thấm nỗi vất vả của bố mẹ.
体验|tǐyàn|v|trải nghiệm||我想体验一下农村生活。|Tôi muốn trải nghiệm cuộc sống nông thôn.
分析|fēnxī|v|phân tích|📊|我们一起分析一下原因。|Chúng ta cùng phân tích nguyên nhân.
统计|tǒngjì|v|thống kê|📈|请统计一下参加的人数。|Hãy thống kê số người tham gia.
计算|jìsuàn|v|tính toán|🧮|他正在计算这个月花了多少钱。|Anh ấy đang tính tháng này tiêu bao nhiêu tiền.
记录|jìlù|v|ghi chép; bản ghi|📝|她每天记录孩子的变化。|Ngày nào cô ấy cũng ghi lại thay đổi của con.
记载|jìzǎi|v|ghi lại (sử sách)||这本书记载了当地的历史。|Quyển sách này ghi lại lịch sử địa phương.
录|lù|v|ghi (âm, hình)|⏺️|我把他唱的歌录下来了。|Tôi đã thu lại bài anh ấy hát.
录音|lùyīn|v|ghi âm|🎙️|请听录音，回答问题。|Hãy nghe băng rồi trả lời câu hỏi.
预测|yùcè|v|dự đoán|🔮|谁也预测不了比赛结果。|Không ai đoán trước được kết quả trận đấu.
预计|yùjì|v|dự kiến||飞机预计下午三点到达。|Máy bay dự kiến đến lúc ba giờ chiều.
评价|píngjià|v|đánh giá||大家对这部电影评价很高。|Mọi người đánh giá rất cao bộ phim này.
测|cè|v|đo, kiểm tra|🌡️|护士给我测了体温。|Y tá đo thân nhiệt cho tôi.
测试|cèshì|v|kiểm tra, thử||新产品正在测试。|Sản phẩm mới đang được thử nghiệm.
确定|quèdìng|v|xác định, chắc chắn||时间还没有确定。|Thời gian vẫn chưa xác định.
确认|quèrèn|v|xác nhận|✅|请确认一下您的地址。|Xin xác nhận địa chỉ của ông.
确保|quèbǎo|v|đảm bảo chắc chắn||我们要确保孩子的安全。|Chúng ta phải đảm bảo an toàn cho trẻ.
认|rèn|v|nhận ra, nhận; thừa nhận||他认出了二十年前的老师。|Anh ấy nhận ra người thầy hai mươi năm trước.
当成|dàngchéng|v|coi như, xem là||她把我当成自己的女儿。|Bà coi tôi như con gái mình.
当作|dàngzuò|v|coi như||他把学校当作自己的家。|Anh ấy coi trường như nhà mình.
看作|kànzuò|v|xem như||我把他看作我的哥哥。|Tôi xem anh ấy như anh trai.
视为|shìwéi|v|xem là (văn viết)||他把工作视为最重要的事。|Anh ấy xem công việc là điều quan trọng nhất.
忽视|hūshì|v|coi nhẹ, bỏ qua||不要忽视身体发出的信号。|Đừng bỏ qua tín hiệu cơ thể phát ra.
注重|zhùzhòng|v|chú trọng||现在的人越来越注重健康。|Con người bây giờ ngày càng chú trọng sức khỏe.
讲究|jiǎngjiu|v|cầu kỳ, chú trọng||他对吃非常讲究。|Anh ấy rất cầu kỳ chuyện ăn uống.
参考|cānkǎo|v|tham khảo||这些材料可以参考一下。|Những tài liệu này có thể tham khảo.
满足|mǎnzú|v|thỏa mãn, đáp ứng||公司不能满足他的要求。|Công ty không đáp ứng được yêu cầu của anh ấy.
念|niàn|v|đọc (thành tiếng); học||请大声念一遍。|Hãy đọc to một lượt.
善于|shànyú|v|giỏi về, khéo||她善于跟孩子沟通。|Cô ấy giỏi giao tiếp với trẻ em.
擅长|shàncháng|v|sở trường, giỏi||他最擅长做鱼。|Anh ấy giỏi nhất món cá.
敢于|gǎnyú|v|dám, có can đảm||年轻人要敢于尝试。|Người trẻ phải dám thử.
把握|bǎwò|v|nắm bắt; sự chắc chắn||机会来了就要好好把握。|Cơ hội đến thì phải nắm bắt cho tốt.
技能|jìnéng|d|kỹ năng||学会游泳是一项重要技能。|Biết bơi là một kỹ năng quan trọng.
本领|běnlǐng|d|bản lĩnh, tài năng||他有很多本领。|Anh ấy có nhiều tài.
手段|shǒuduàn|d|thủ đoạn, phương tiện||网络是重要的交流手段。|Mạng là phương tiện giao lưu quan trọng.
明确|míngquè|a|rõ ràng, xác định||你要有明确的目标。|Bạn phải có mục tiêu rõ ràng.
客观|kèguān|a|khách quan||他的评价很客观。|Đánh giá của anh ấy rất khách quan.
主观|zhǔguān|a|chủ quan||这只是你的主观看法。|Đây chỉ là cách nhìn chủ quan của bạn.
秘密|mìmì|d|bí mật|🤫|这是我们俩的秘密。|Đây là bí mật của hai chúng ta.
神秘|shénmì|a|thần bí, bí ẩn|🔮|沙漠给人一种神秘的感觉。|Sa mạc cho người ta cảm giác bí ẩn.
奇迹|qíjì|d|kỳ tích, phép màu|✨|他能活下来真是个奇迹。|Anh ấy sống sót được đúng là kỳ tích.
# Phát triển và biến đổi
变动|biàndòng|v|biến động, thay đổi||会议时间有变动。|Giờ họp có thay đổi.
转变|zhuǎnbiàn|v|chuyển biến||他的态度有了很大转变。|Thái độ của anh ấy đã chuyển biến lớn.
改进|gǎijìn|v|cải tiến||这个方法还需要改进。|Phương pháp này vẫn cần cải tiến.
改善|gǎishàn|v|cải thiện||人们的生活条件改善了很多。|Điều kiện sống của người dân đã cải thiện nhiều.
改正|gǎizhèng|v|sửa chữa (lỗi)||请改正作业中的错误。|Hãy sửa lỗi trong bài tập.
修改|xiūgǎi|v|sửa đổi, chỉnh sửa|✏️|这篇文章我修改了三遍。|Bài viết này tôi đã sửa ba lần.
调整|tiáozhěng|v|điều chỉnh||我们需要调整一下计划。|Chúng ta cần điều chỉnh kế hoạch một chút.
完善|wánshàn|v|hoàn thiện; đầy đủ||公司的制度还不够完善。|Chế độ của công ty vẫn chưa đủ hoàn thiện.
提升|tíshēng|v|nâng cao; thăng chức||看书可以提升写作能力。|Đọc sách có thể nâng cao khả năng viết.
上升|shàngshēng|v|tăng lên, đi lên|📈|气温明天会上升。|Nhiệt độ mai sẽ tăng.
升|shēng|v|lên, thăng; (lượng từ) lít|⬆️|太阳升起来了。|Mặt trời mọc rồi.
增|zēng|v|tăng, thêm||今年公司的员工只增不减。|Năm nay nhân viên công ty chỉ tăng không giảm.
增进|zēngjìn|v|tăng thêm, thắt chặt||旅行可以增进朋友的感情。|Du lịch có thể thắt chặt tình cảm bạn bè.
增强|zēngqiáng|v|tăng cường||运动能增强体力。|Vận động có thể tăng cường thể lực.
扩大|kuòdà|v|mở rộng||学校的规模扩大了一倍。|Quy mô trường đã mở rộng gấp đôi.
缩短|suōduǎn|v|rút ngắn||新铁路缩短了两地的距离。|Đường sắt mới rút ngắn khoảng cách hai nơi.
缩小|suōxiǎo|v|thu nhỏ||请把图片缩小一点儿。|Hãy thu nhỏ bức ảnh một chút.
延长|yáncháng|v|kéo dài||会议时间延长了一个小时。|Cuộc họp kéo dài thêm một tiếng.
加深|jiāshēn|v|làm sâu thêm||交流可以加深理解。|Giao lưu có thể hiểu nhau sâu hơn.
加速|jiāsù|v|tăng tốc|⏩|前面的车突然加速了。|Chiếc xe phía trước bỗng tăng tốc.
成长|chéngzhǎng|v|trưởng thành, lớn lên|🌱|父母陪伴着孩子成长。|Bố mẹ ở bên con lớn lên.
成熟|chéngshú|a|chín; chín chắn, trưởng thành||他比别的孩子成熟。|Cậu ấy chín chắn hơn những đứa trẻ khác.
形成|xíngchéng|v|hình thành||好习惯不是一天形成的。|Thói quen tốt không hình thành trong một ngày.
构成|gòuchéng|v|cấu thành, tạo nên||这几部分构成了一个整体。|Mấy phần này tạo thành một chỉnh thể.
组成|zǔchéng|v|tạo thành, gồm||这个队由十个人组成。|Đội này gồm mười người.
组合|zǔhé|v|kết hợp, tổ hợp; nhóm||这几种颜色组合在一起真好看。|Mấy màu này kết hợp với nhau thật đẹp.
结合|jiéhé|v|kết hợp||学习要跟生活结合起来。|Học tập phải kết hợp với cuộc sống.
联合|liánhé|v|liên hợp, phối hợp||三所大学联合举办了这次活动。|Ba trường đại học phối hợp tổ chức hoạt động này.
连接|liánjiē|v|nối, kết nối|🔗|这座桥连接着两个城市。|Cây cầu này nối hai thành phố.
统一|tǒngyī|v|thống nhất||大家的意见还没有统一。|Ý kiến mọi người vẫn chưa thống nhất.
综合|zōnghé|v|tổng hợp||我们综合了大家的意见。|Chúng tôi đã tổng hợp ý kiến của mọi người.
集合|jíhé|v|tập hợp|📍|明天早上七点在学校门口集合。|Bảy giờ sáng mai tập trung ở cổng trường.
集中|jízhōng|v|tập trung||我今天很累，注意力不集中。|Hôm nay tôi mệt quá, không tập trung được.
分离|fēnlí|v|tách rời, chia lìa||他们夫妻分离了十年。|Vợ chồng họ xa cách nhau mười năm.
分布|fēnbù|v|phân bố||熊猫主要分布在中国的山区。|Gấu trúc chủ yếu phân bố ở vùng núi Trung Quốc.
分类|fēnlèi|v|phân loại|🗂️|请把这些书分类放好。|Hãy phân loại số sách này rồi xếp gọn.
分配|fēnpèi|v|phân phối, phân công||老师给每个人分配了任务。|Thầy phân công nhiệm vụ cho từng người.
排列|páiliè|v|sắp xếp, xếp thứ tự||请按时间排列这些照片。|Hãy sắp xếp những tấm ảnh này theo thời gian.
代替|dàitì|v|thay thế||没有人能代替妈妈。|Không ai thay thế được mẹ.
替|tì|v|thay, thay cho; giúp||你忙吧，我替你去。|Bạn cứ bận đi, tôi đi thay bạn.
更换|gēnghuàn|v|thay, đổi||这台电脑需要更换电池。|Máy tính này cần thay pin.
带动|dàidòng|v|kéo theo, thúc đẩy||旅游带动了当地经济。|Du lịch kéo theo kinh tế địa phương.
促使|cùshǐ|v|khiến cho, thúc đẩy||是什么促使你学汉语的？|Điều gì thúc đẩy bạn học tiếng Trung?
使得|shǐde|v|khiến cho||大雪使得火车晚点了。|Tuyết lớn khiến tàu hỏa trễ giờ.
令|lìng|v|làm cho, khiến||这个结果令人吃惊。|Kết quả này khiến người ta kinh ngạc.
导致|dǎozhì|v|dẫn đến (kết quả xấu)||熬夜会导致很多健康问题。|Thức khuya dẫn đến nhiều vấn đề sức khỏe.
造成|zàochéng|v|gây ra||这次地震造成了很大的损失。|Trận động đất này gây ra thiệt hại lớn.
创造|chuàngzào|v|sáng tạo, tạo ra||人们用双手创造美好生活。|Con người dùng đôi tay tạo ra cuộc sống tốt đẹp.
设计|shèjì|v|thiết kế|📐|这件衣服是她自己设计的。|Chiếc áo này do chính cô ấy thiết kế.
处理|chǔlǐ|v|xử lý||这件事我来处理。|Việc này để tôi xử lý.
运用|yùnyòng|v|vận dụng||要学会运用这些知识。|Phải học cách vận dụng những kiến thức này.
应用|yìngyòng|v|ứng dụng, áp dụng||这种技术应用得很广。|Công nghệ này được ứng dụng rất rộng.
普及|pǔjí|v|phổ cập, phổ biến||智能手机已经普及了。|Điện thoại thông minh đã phổ biến rồi.
控制|kòngzhì|v|kiểm soát, khống chế||他控制不住自己的情绪。|Anh ấy không kiềm chế được cảm xúc của mình.
限制|xiànzhì|v|hạn chế, giới hạn|🚫|这里限制车速。|Ở đây hạn chế tốc độ xe.
防|fáng|v|phòng, đề phòng||这件外套可以防水。|Chiếc áo khoác này chống được nước.
防止|fángzhǐ|v|ngăn ngừa||为了防止丢失，请写上名字。|Để tránh thất lạc, xin ghi tên vào.
避免|bìmiǎn|v|tránh||早点出门可以避免堵车。|Ra khỏi nhà sớm có thể tránh tắc đường.
打断|dǎduàn|v|ngắt lời, cắt ngang||对不起，打断您一下。|Xin lỗi, cho tôi ngắt lời một chút.
断|duàn|v|đứt, gãy; cắt đứt||他的腿摔断了。|Anh ấy ngã gãy chân.
消失|xiāoshī|v|biến mất|💨|太阳出来后，雾就消失了。|Mặt trời lên, sương mù liền biến mất.
止|zhǐ|v|dừng, ngừng||这种药可以止疼。|Thuốc này có thể giảm đau.
提起|tíqǐ|v|nhắc đến; nhấc lên||一提起孩子，她就笑了。|Hễ nhắc đến con là cô ấy cười.
危害|wēihài|v|gây hại; tác hại||抽烟危害身体健康。|Hút thuốc có hại cho sức khỏe.
损害|sǔnhài|v|tổn hại||长时间看手机会损害眼睛。|Xem điện thoại lâu sẽ hại mắt.
损失|sǔnshī|d|tổn thất, thiệt hại||这次大雨让农民损失很大。|Trận mưa lớn này khiến nông dân thiệt hại nặng.
# Thời điểm và thời đoạn
半夜|bànyè|d|nửa đêm|🌃|他半夜才回家。|Nửa đêm anh ấy mới về nhà.
傍晚|bàngwǎn|d|chạng vạng, chiều tối|🌆|傍晚的天空特别美。|Bầu trời lúc chiều tối đẹp lạ thường.
夜间|yèjiān|d|ban đêm|🌙|夜间开车要特别注意安全。|Lái xe ban đêm phải đặc biệt chú ý an toàn.
今日|jīnrì|d|hôm nay (văn viết)|📅|今日新闻就到这里。|Tin tức hôm nay xin dừng tại đây.
近日|jìnrì|d|mấy ngày gần đây||近日气温变化很大。|Mấy ngày gần đây nhiệt độ thay đổi nhiều.
近期|jìnqī|d|thời gian gần đây, sắp tới||公司近期会有一些变动。|Công ty sắp tới sẽ có vài thay đổi.
近年来|jìnnián lái|e|những năm gần đây||近年来，这里的变化非常大。|Những năm gần đây, nơi này thay đổi rất lớn.
如今|rújīn|d|ngày nay, giờ đây||如今，网上购物已经很普遍了。|Ngày nay, mua sắm trên mạng đã rất phổ biến.
当前|dāngqián|d|hiện nay, trước mắt||当前最重要的是解决这个问题。|Điều quan trọng nhất trước mắt là giải quyết vấn đề này.
当年|dāngnián|d|năm đó, hồi ấy||当年我们都很年轻。|Hồi ấy chúng tôi đều còn rất trẻ.
从前|cóngqián|d|ngày trước, ngày xưa||从前，山里住着一位老人。|Ngày xưa, trong núi có một ông lão sinh sống.
此前|cǐqián|d|trước đó||此前他在银行工作。|Trước đó anh ấy làm ở ngân hàng.
此后|cǐhòu|d|sau đó, từ đó về sau||此后，我再也没见过他。|Từ đó về sau, tôi không gặp lại anh ấy nữa.
此时|cǐshí|d|lúc này||此时外面正下着大雨。|Lúc này bên ngoài đang mưa to.
随后|suíhòu|f|ngay sau đó||你先走，我随后就到。|Bạn đi trước đi, tôi đến ngay sau.
以来|yǐlái|d|từ ... đến nay||开学以来，他一次也没迟到过。|Từ khi khai giảng đến nay, cậu ấy chưa muộn lần nào.
期间|qījiān|d|trong thời gian, trong dịp||放假期间，学校不开门。|Trong kỳ nghỉ, trường không mở cửa.
时期|shíqī|d|thời kỳ||这是他一生中最困难的时期。|Đây là thời kỳ khó khăn nhất đời ông.
时刻|shíkè|d|thời khắc; luôn luôn||这是一个重要的时刻。|Đây là một thời khắc quan trọng.
阶段|jiēduàn|d|giai đoạn||学习汉语可以分几个阶段。|Học tiếng Trung có thể chia thành mấy giai đoạn.
年初|niánchū|d|đầu năm||他是今年年初来北京的。|Anh ấy đến Bắc Kinh hồi đầu năm nay.
年代|niándài|d|niên đại, thập niên||这些是八十年代的照片。|Đây là những bức ảnh thập niên tám mươi.
季度|jìdù|d|quý (ba tháng)|📆|第一季度的销量很好。|Doanh số quý một rất tốt.
初|chū|d|đầu, ban đầu; mùng||我们九月初开学。|Đầu tháng chín chúng tôi khai giảng.
初期|chūqī|d|thời kỳ đầu||这种病初期很难发现。|Bệnh này thời kỳ đầu rất khó phát hiện.
早期|zǎoqī|d|giai đoạn đầu, thời kỳ đầu||这是他早期的作品。|Đây là tác phẩm thời kỳ đầu của ông.
中期|zhōngqī|d|giữa kỳ, trung kỳ||项目已经进入中期了。|Dự án đã bước vào giai đoạn giữa.
最初|zuìchū|d|ban đầu, lúc đầu||最初，我一个汉字也不认识。|Lúc đầu tôi không biết một chữ Hán nào.
短期|duǎnqī|a|ngắn hạn||他来中国参加短期学习。|Anh ấy sang Trung Quốc học ngắn hạn.
长期|chángqī|a|dài hạn, lâu dài||长期不运动对身体不好。|Lâu ngày không vận động không tốt cho sức khỏe.
长久|chángjiǔ|a|lâu dài||祝你们的友谊长久。|Chúc tình bạn của các bạn lâu bền.
久远|jiǔyuǎn|a|xa xưa||这个故事年代久远。|Câu chuyện này có từ rất xa xưa.
早晚|zǎowǎn|f|sớm muộn; sáng tối||他早晚会明白的。|Sớm muộn gì anh ấy cũng sẽ hiểu.
早已|zǎoyǐ|f|đã từ lâu, từ lâu đã||这件事我早已忘了。|Việc này tôi đã quên từ lâu.
至今|zhìjīn|f|cho đến nay||我至今还记得他说的话。|Đến nay tôi vẫn nhớ lời anh ấy nói.
曾|céng|f|từng (văn viết)||他曾在国外生活过。|Anh ấy từng sống ở nước ngoài.
曾经|céngjīng|f|từng, đã từng||我曾经学过钢琴。|Tôi đã từng học piano.
即将|jíjiāng|f|sắp, sắp sửa||比赛即将开始。|Trận đấu sắp bắt đầu.
从不|cóng bù|e|không bao giờ||他从不迟到。|Anh ấy không bao giờ đến muộn.
改天|gǎitiān|f|hôm khác||今天没空，改天再聊吧。|Hôm nay không rảnh, hôm khác nói chuyện tiếp nhé.
到期|dàoqī|v|đến hạn, hết hạn||我的签证下个月到期。|Thị thực của tôi tháng sau hết hạn.
约定|yuēdìng|v|hẹn, giao ước||我们约定明年再见。|Chúng tôi hẹn sang năm gặp lại.
# Tốc độ và nhịp điệu
立即|lìjí|f|lập tức, ngay||收到短信后，请立即回复。|Nhận được tin nhắn xin trả lời ngay.
立刻|lìkè|f|lập tức, tức khắc||听到消息，他立刻出发了。|Nghe tin, anh ấy lập tức lên đường.
连忙|liánmáng|f|vội vàng||看见老人上车，他连忙站了起来。|Thấy cụ già lên xe, anh ấy vội đứng dậy.
急忙|jímáng|f|vội vã, hối hả||他急忙跑出了教室。|Cậu ấy vội vã chạy ra khỏi lớp.
尽快|jǐnkuài|f|càng nhanh càng tốt||请尽快给我回电话。|Hãy gọi lại cho tôi càng sớm càng tốt.
抓紧|zhuājǐn|v|tranh thủ, khẩn trương||时间不多了，抓紧吧！|Không còn nhiều thời gian, khẩn trương lên!
迅速|xùnsù|a|nhanh chóng|⚡|警察迅速赶到了现场。|Cảnh sát nhanh chóng đến hiện trường.
缓慢|huǎnmàn|a|chậm chạp|🐢|老人缓慢地走上台阶。|Cụ già chậm rãi bước lên bậc thềm.
高效|gāoxiào|a|hiệu quả cao||这是一个高效的团队。|Đây là một đội ngũ làm việc hiệu quả.
效率|xiàolǜ|d|hiệu suất, năng suất||早上我的工作效率最高。|Buổi sáng năng suất làm việc của tôi cao nhất.
渐渐|jiànjiàn|f|dần dần||天气渐渐冷了。|Thời tiết dần dần lạnh rồi.
逐步|zhúbù|f|từng bước||这些问题会逐步解决。|Những vấn đề này sẽ được giải quyết từng bước.
逐渐|zhújiàn|f|dần dần, từ từ||他逐渐习惯了这里的生活。|Anh ấy dần quen với cuộc sống ở đây.
陆续|lùxù|f|lần lượt, lục tục||客人陆续到了。|Khách lần lượt đến.
先后|xiānhòu|f|lần lượt, trước sau||他先后去过三个国家。|Anh ấy lần lượt đến ba nước.
连续|liánxù|v|liên tục||已经连续下了三天雨。|Mưa liên tục ba ngày rồi.
持续|chíxù|v|kéo dài liên tục||高温天气还会持续一周。|Thời tiết nóng còn kéo dài một tuần nữa.
时常|shícháng|f|thường xuyên||他时常想起小时候的事。|Anh ấy thường nhớ chuyện hồi nhỏ.
定期|dìngqī|a|định kỳ||老人要定期检查身体。|Người già phải khám sức khỏe định kỳ.
随时|suíshí|f|bất cứ lúc nào||有问题随时联系我。|Có vấn đề gì cứ liên hệ tôi bất cứ lúc nào.
随手|suíshǒu|f|tiện tay||出门请随手关灯。|Ra ngoài xin tiện tay tắt đèn.
随意|suíyì|a|tùy ý, tự nhiên||大家随意坐吧。|Mọi người cứ ngồi tự nhiên.
重复|chóngfù|v|lặp lại|🔁|请重复一遍我说的话。|Hãy lặp lại lời tôi nói.
反复|fǎnfù|f|lặp đi lặp lại||这篇课文他反复读了十遍。|Bài khóa này cậu ấy đọc đi đọc lại mười lần.
始终|shǐzhōng|f|từ đầu đến cuối, luôn luôn||他始终没有放弃。|Từ đầu đến cuối anh ấy không bỏ cuộc.
依然|yīrán|f|vẫn, vẫn như cũ||十年过去了，她依然那么年轻。|Mười năm trôi qua, cô ấy vẫn trẻ như thế.
首次|shǒucì|f|lần đầu tiên||这是他首次参加国际比赛。|Đây là lần đầu anh ấy thi đấu quốc tế.
临时|línshí|a|tạm thời; đột xuất||会议临时取消了。|Cuộc họp bị hủy đột xuất.
偶然|ǒurán|a|ngẫu nhiên, tình cờ||他们是在火车上偶然认识的。|Họ tình cờ quen nhau trên tàu hỏa.
# Kích thước, số đo và số lượng
长度|chángdù|d|chiều dài|📏|这条河的长度是多少？|Con sông này dài bao nhiêu?
高度|gāodù|d|chiều cao, độ cao; ở mức cao|📐|飞机的飞行高度是一万米。|Độ cao bay của máy bay là 10.000 mét.
宽度|kuāndù|d|chiều rộng||请量一下桌子的宽度。|Hãy đo chiều rộng cái bàn.
厚度|hòudù|d|độ dày||冰的厚度达到了十厘米。|Lớp băng dày đến mười xăng-ti-mét.
深度|shēndù|d|độ sâu; chiều sâu||这个湖的深度超过一百米。|Hồ này sâu hơn một trăm mét.
面积|miànjī|d|diện tích||这套房子的面积是八十平方米。|Căn nhà này diện tích 80 mét vuông.
重量|zhòngliàng|d|trọng lượng, cân nặng|⚖️|这个箱子的重量是多少？|Cái thùng này nặng bao nhiêu?
轻重|qīngzhòng|d|nặng nhẹ; mức độ quan trọng||孩子说话不知道轻重，别生气。|Trẻ con nói năng không biết nặng nhẹ, đừng giận.
厘米|límǐ|q|xăng-ti-mét|📏|弟弟今年长高了五厘米。|Năm nay em trai cao thêm 5 cm.
吨|dūn|q|tấn||这辆车能运五吨货。|Chiếc xe này chở được năm tấn hàng.
度|dù|q|độ (nhiệt độ, góc)|🌡️|今天最高气温三十八度。|Hôm nay nhiệt độ cao nhất 38 độ.
程度|chéngdù|d|mức độ, trình độ||每个学生的汉语程度不同。|Trình độ tiếng Trung của mỗi học sinh khác nhau.
强度|qiángdù|d|cường độ, độ mạnh||今天的训练强度很大。|Cường độ tập luyện hôm nay rất lớn.
难度|nándù|d|độ khó||这次考试难度不大。|Bài thi lần này độ khó không cao.
音量|yīnliàng|d|âm lượng|🔊|请把音量调小一点儿。|Hãy vặn nhỏ âm lượng một chút.
含量|hánliàng|d|hàm lượng||这种饮料糖的含量很高。|Loại đồ uống này hàm lượng đường rất cao.
热量|rèliàng|d|nhiệt lượng, calo|🔥|炸的东西热量很高。|Đồ chiên rất nhiều calo.
水分|shuǐfèn|d|lượng nước, hơi nước|💧|这种水果水分很多。|Loại quả này rất nhiều nước.
规模|guīmó|d|quy mô||这家公司的规模不大。|Quy mô công ty này không lớn.
比例|bǐlì|d|tỷ lệ||班里男生和女生的比例是二比一。|Tỷ lệ nam nữ trong lớp là 2:1.
总数|zǒngshù|d|tổng số|🔢|学生总数超过了一万。|Tổng số học sinh vượt quá mười nghìn.
总共|zǒnggòng|f|tổng cộng||我们总共花了三百元。|Chúng tôi tiêu tổng cộng 300 tệ.
亿|yì|m|trăm triệu|💯|中国有十四亿人。|Trung Quốc có 1,4 tỷ người.
平均|píngjūn|v|trung bình, bình quân||我每天平均睡七个小时。|Trung bình mỗi ngày tôi ngủ bảy tiếng.
大于|dàyú|v|lớn hơn|➡️|五大于三。|Năm lớn hơn ba.
小于|xiǎoyú|v|nhỏ hơn|⬅️|三小于五。|Ba nhỏ hơn năm.
等于|děngyú|v|bằng, tương đương với|🟰|一加一等于二。|Một cộng một bằng hai.
超|chāo|v|vượt, quá; siêu||你的行李超重了。|Hành lý của bạn quá cân rồi.
超出|chāochū|v|vượt ra ngoài, vượt quá||这个价格超出了我们的计划。|Mức giá này vượt quá kế hoạch của chúng tôi.
占|zhàn|v|chiếm||女生占百分之六十。|Nữ chiếm 60%.
将近|jiāngjìn|f|gần (số lượng)||他在这里住了将近十年。|Anh ấy sống ở đây gần mười năm.
众多|zhòngduō|a|đông, nhiều||中国人口众多。|Trung Quốc dân số đông.
无数|wúshù|a|vô số||天上有无数的星星。|Trên trời có vô số ngôi sao.
无限|wúxiàn|a|vô hạn|♾️|年轻人有无限的可能。|Người trẻ có khả năng vô hạn.
有限|yǒuxiàn|a|có hạn||我们的时间有限。|Thời gian của chúng ta có hạn.
不足|bùzú|v|không đủ; thiếu sót||睡眠不足会影响工作。|Thiếu ngủ sẽ ảnh hưởng công việc.
足够|zúgòu|v|đủ, đầy đủ||我们有足够的时间。|Chúng ta có đủ thời gian.
充足|chōngzú|a|đầy đủ, dồi dào||这个房间阳光充足。|Phòng này tràn đầy ánh nắng.
充分|chōngfèn|a|đầy đủ, trọn vẹn||考试以前要做好充分的准备。|Trước khi thi phải chuẩn bị đầy đủ.
缺乏|quēfá|v|thiếu, thiếu hụt||他缺乏工作经验。|Anh ấy thiếu kinh nghiệm làm việc.
大批|dàpī|a|số lượng lớn, hàng loạt||商店来了大批新货。|Cửa hàng về một lượng lớn hàng mới.
# Lượng từ và đơn vị
朵|duǒ|q|bông, đóa, đám (hoa, mây)|🌸|她头上戴着一朵小花。|Trên đầu cô ấy cài một bông hoa nhỏ.
颗|kē|q|hạt, viên, ngôi (sao)|⭐|天空中有一颗很亮的星星。|Trên trời có một ngôi sao rất sáng.
根|gēn|q|sợi, que, cây (vật dài); rễ||他吃了两根香蕉。|Anh ấy ăn hai quả chuối.
束|shù|q|bó|💐|我买了一束鲜花送给妈妈。|Tôi mua một bó hoa tươi tặng mẹ.
匹|pǐ|q|con (ngựa); cuộn (vải)|🐎|草地上有一匹白马。|Trên bãi cỏ có một con ngựa trắng.
批|pī|q|đợt, lô; phê duyệt||第一批学生已经到了。|Đợt học sinh đầu tiên đã đến.
群|qún|q|bầy, đàn, nhóm|🐑|公园里有一群孩子在跑步。|Trong công viên có một nhóm trẻ con đang chạy bộ.
副|fù|q|cặp, bộ (kính, găng); phó||我想换一副新眼镜。|Tôi muốn đổi một cặp kính mới.
架|jià|q|chiếc (máy bay, đàn); giá đỡ||他家有一架钢琴。|Nhà anh ấy có một cây đàn piano.
支|zhī|q|cây (bút), bài, đội||我想买一支铅笔。|Tôi muốn mua một cây bút chì.
伙|huǒ|q|bọn, tốp (người)||那伙年轻人正在唱歌。|Tốp thanh niên kia đang hát.
届|jiè|q|khóa, kỳ (theo lần)||我们是同一届的学生。|Chúng tôi là sinh viên cùng khóa.
阵|zhèn|q|cơn, trận, hồi||外面突然下了一阵雨。|Bên ngoài bỗng đổ một cơn mưa.
套|tào|q|bộ, căn (nhà); vỏ bọc||这套家具多少钱？|Bộ nội thất này bao nhiêu tiền?
级|jí|q|cấp, bậc||他通过了汉语水平考试五级。|Anh ấy đã đỗ HSK cấp 5.
集|jí|q|tập (phim)|📺|这个电视剧一共有四十集。|Bộ phim truyền hình này có 40 tập.
单|dān|a|đơn, lẻ; tờ đơn||我想要一个单人间。|Tôi muốn một phòng đơn.
代|dài|d|đời, thế hệ; thay||他们家三代都是医生。|Nhà họ ba đời đều là bác sĩ.
甲|jiǎ|d|giáp, thứ nhất; bên A||请听甲和乙的对话。|Hãy nghe hội thoại của A và B.
乙|yǐ|d|ất, thứ hai; bên B||甲队比乙队多一分。|Đội A hơn đội B một điểm.
品|pǐn|x|vật phẩm, hàng (hậu tố); nếm||这里不卖食品。|Ở đây không bán thực phẩm.
式|shì|x|kiểu, dạng (hậu tố)||他家的家具都是中式的。|Nội thất nhà anh ấy đều kiểu Trung Quốc.
化|huà|x|hóa, trở nên (hậu tố)||工厂实现了自动化。|Nhà máy đã thực hiện tự động hóa.
力|lì|x|sức, lực (hậu tố)||孩子的想象力非常丰富。|Trí tưởng tượng của trẻ con rất phong phú.
系|xì|d|khoa (đại học); (jì) buộc, thắt||他是中文系的学生。|Anh ấy là sinh viên khoa tiếng Trung.
某|mǒu|r|nào đó||某一天，他突然消失了。|Một ngày nọ, anh ấy đột nhiên biến mất.
洞|dòng|d|lỗ, hang|🕳️|我的衣服破了一个洞。|Áo tôi bị thủng một lỗ.
# Hình dáng, cảm giác và trạng thái
薄|báo|a|mỏng||这本书很薄，一天就能看完。|Quyển sách này rất mỏng, một ngày là đọc xong.
宽|kuān|a|rộng (bề ngang)||这条路很宽。|Con đường này rất rộng.
窄|zhǎi|a|hẹp||这条胡同太窄，车进不去。|Ngõ này hẹp quá, xe không vào được.
浅|qiǎn|a|nông; nhạt, dễ||河水很浅，可以走过去。|Nước sông rất nông, có thể lội qua.
弯|wān|a|cong; khúc cong||月亮弯弯的，像一只小船。|Trăng cong cong như con thuyền nhỏ.
直|zhí|a|thẳng; cứ, liên tục||她的头发又长又直。|Tóc cô ấy vừa dài vừa thẳng.
平|píng|a|bằng phẳng; hòa||这条路不太平。|Đường này không được bằng phẳng lắm.
齐|qí|a|đều, đủ||人都到齐了，开始吧。|Mọi người đến đủ rồi, bắt đầu thôi.
整齐|zhěngqí|a|gọn gàng, ngay ngắn||他的房间又干净又整齐。|Phòng anh ấy vừa sạch vừa gọn.
软|ruǎn|a|mềm|🧸|这张床太软了。|Cái giường này mềm quá.
硬|yìng|a|cứng||这块饼太硬，奶奶咬不动。|Cái bánh này cứng quá, bà không cắn nổi.
滑|huá|a|trơn; trượt|⛸️|下雪了，路很滑。|Tuyết rơi, đường rất trơn.
湿|shī|a|ướt, ẩm|💦|衣服都湿了，快去换。|Quần áo ướt hết rồi, mau đi thay.
弱|ruò|a|yếu||她刚出院，身体还很弱。|Cô ấy mới xuất viện, người còn rất yếu.
紧|jǐn|a|chặt, gấp, căng||这双鞋有点儿紧。|Đôi giày này hơi chật.
静|jìng|a|yên tĩnh||夜里静得没有一点声音。|Ban đêm tĩnh lặng không một tiếng động.
闲|xián|a|rảnh rỗi||退休以后，他闲不下来。|Nghỉ hưu rồi mà ông không chịu ngồi yên.
糟|zāo|a|hỏng, tệ|😖|糟了，我忘带钥匙了！|Hỏng rồi, tôi quên mang chìa khóa!
糟糕|zāogāo|a|tồi tệ, hỏng bét||今天的天气真糟糕。|Thời tiết hôm nay tệ thật.
怪|guài|a|kỳ lạ; trách||这个菜的味道有点儿怪。|Món này vị hơi lạ.
高大|gāodà|a|cao lớn||他长得又高大又帅。|Anh ấy vừa cao lớn vừa đẹp trai.
巨大|jùdà|a|to lớn, khổng lồ||科技给生活带来了巨大的变化。|Công nghệ mang lại thay đổi to lớn cho cuộc sống.
大型|dàxíng|a|cỡ lớn, quy mô lớn||这是一家大型超市。|Đây là một siêu thị lớn.
小型|xiǎoxíng|a|cỡ nhỏ||下个月有一个小型展览。|Tháng sau có một triển lãm nhỏ.
新型|xīnxíng|a|kiểu mới||这是一种新型材料。|Đây là một loại vật liệu mới.
全新|quánxīn|a|hoàn toàn mới||我们开始了全新的生活。|Chúng tôi bắt đầu một cuộc sống hoàn toàn mới.
舒适|shūshì|a|thoải mái, dễ chịu|🛋️|宾馆的环境很舒适。|Môi trường khách sạn rất dễ chịu.
温暖|wēnnuǎn|a|ấm áp|☀️|他的关心让我感到很温暖。|Sự quan tâm của anh ấy khiến tôi thấy rất ấm áp.
平安|píng'ān|a|bình an||祝您全家平安！|Chúc cả nhà ông bình an!
安|ān|a|yên, yên ổn||听不到孩子的消息，她心里不安。|Không có tin con, lòng bà không yên.
模糊|móhu|a|mơ hồ, mờ||照片太模糊，看不清楚。|Ảnh mờ quá, nhìn không rõ.
生动|shēngdòng|a|sinh động||他讲的故事很生动。|Câu chuyện anh ấy kể rất sinh động.
动人|dòngrén|a|cảm động, làm rung động||她唱了一首动人的歌。|Cô ấy hát một bài hát lay động lòng người.
热烈|rèliè|a|nồng nhiệt, sôi nổi||大家热烈地讨论起来。|Mọi người thảo luận sôi nổi.
强烈|qiángliè|a|mãnh liệt, mạnh mẽ||夏天的阳光很强烈。|Ánh nắng mùa hè rất gắt.
强大|qiángdà|a|hùng mạnh||这支球队非常强大。|Đội bóng này rất mạnh.
丰富多彩|fēngfù-duōcǎi|e|phong phú đa dạng||我的大学生活丰富多彩。|Cuộc sống đại học của tôi rất phong phú.
状况|zhuàngkuàng|d|tình trạng||爷爷的身体状况很好。|Tình trạng sức khỏe của ông rất tốt.
状态|zhuàngtài|d|trạng thái||他今天的状态不错。|Trạng thái hôm nay của anh ấy khá tốt.
稳定|wěndìng|a|ổn định||他有一份稳定的工作。|Anh ấy có một công việc ổn định.
固定|gùdìng|v|cố định||我们每周有固定的休息时间。|Mỗi tuần chúng tôi có thời gian nghỉ cố định.
平衡|pínghéng|a|cân bằng|⚖️|工作和生活要平衡。|Công việc và cuộc sống phải cân bằng.
# Đánh giá và nhận xét
宝贵|bǎoguì|a|quý báu||谢谢您的宝贵意见。|Cảm ơn ý kiến quý báu của ông.
珍贵|zhēnguì|a|quý giá|💎|这张老照片非常珍贵。|Tấm ảnh cũ này vô cùng quý giá.
出色|chūsè|a|xuất sắc||她是一名出色的演员。|Cô ấy là một diễn viên xuất sắc.
突出|tūchū|a|nổi bật; làm nổi bật||他的成绩非常突出。|Thành tích của anh ấy rất nổi bật.
完美|wánměi|a|hoàn hảo|💯|世界上没有完美的人。|Trên đời không có ai hoàn hảo.
完整|wánzhěng|a|hoàn chỉnh, đầy đủ||请用完整的句子回答问题。|Hãy trả lời bằng câu hoàn chỉnh.
良好|liánghǎo|a|tốt đẹp, tốt||他从小养成了良好的习惯。|Từ nhỏ anh ấy đã hình thành thói quen tốt.
最佳|zuìjiā|a|tốt nhất, tối ưu|🥇|她获得了最佳女演员奖。|Cô ấy đoạt giải nữ diễn viên xuất sắc nhất.
超级|chāojí|a|siêu, siêu cấp||他是一个超级球迷。|Anh ấy là một fan bóng đá cuồng nhiệt.
独特|dútè|a|độc đáo||这种茶有独特的香味。|Loại trà này có mùi thơm độc đáo.
特殊|tèshū|a|đặc biệt, đặc thù||这是一种特殊情况。|Đây là một trường hợp đặc biệt.
特有|tèyǒu|a|đặc hữu, riêng có||熊猫是中国特有的动物。|Gấu trúc là loài vật chỉ có ở Trung Quốc.
特色|tèsè|d|đặc sắc, nét riêng||这家餐厅的菜很有特色。|Món ăn nhà hàng này rất có nét riêng.
特征|tèzhēng|d|đặc trưng||请说出这种动物的特征。|Hãy nêu đặc trưng của loài vật này.
长处|chángchù|d|sở trường, điểm mạnh||每个人都有自己的长处。|Mỗi người đều có điểm mạnh riêng.
短处|duǎnchù|d|sở đoản, điểm yếu||他知道自己的短处。|Anh ấy biết điểm yếu của mình.
优势|yōushì|d|ưu thế, lợi thế||会汉语是我的优势。|Biết tiếng Trung là lợi thế của tôi.
毛病|máobìng|d|tật, lỗi; trục trặc||这台电脑又出毛病了。|Cái máy tính này lại trục trặc rồi.
实力|shílì|d|thực lực||这两个队的实力差不多。|Thực lực hai đội này xấp xỉ nhau.
实用|shíyòng|a|thực dụng, thiết thực||这个礼物很实用。|Món quà này rất thiết thực.
合理|hélǐ|a|hợp lý||这个价格很合理。|Mức giá này rất hợp lý.
适当|shìdàng|a|thích hợp, vừa phải||你应该适当地休息一下。|Bạn nên nghỉ ngơi hợp lý một chút.
适用|shìyòng|a|áp dụng được, phù hợp||这个办法在这里不适用。|Cách này không áp dụng được ở đây.
必要|bìyào|a|cần thiết||没有必要为这件事生气。|Không cần thiết phải giận vì việc này.
重大|zhòngdà|a|trọng đại, to lớn||这是一个重大的决定。|Đây là một quyết định trọng đại.
紧急|jǐnjí|a|khẩn cấp|🚨|情况紧急，快叫医生！|Tình hình khẩn cấp, mau gọi bác sĩ!
真实|zhēnshí|a|chân thực, thật||这部电影讲的是真实的故事。|Bộ phim này kể một câu chuyện có thật.
明显|míngxiǎn|a|rõ ràng, rõ rệt||他最近有明显的进步。|Dạo này cậu ấy tiến bộ rõ rệt.
难得|nándé|a|hiếm có, khó có được||这是一个难得的机会。|Đây là một cơ hội hiếm có.
过分|guòfèn|a|quá đáng||你这样说太过分了！|Bạn nói thế thật quá đáng!
过度|guòdù|a|quá mức, quá độ||过度运动会伤害身体。|Vận động quá mức sẽ hại cơ thể.
熟练|shúliàn|a|thành thạo||她能熟练地使用电脑。|Cô ấy sử dụng máy tính thành thạo.
不良|bùliáng|a|không tốt, xấu||抽烟是一种不良习惯。|Hút thuốc là một thói quen xấu.
不利|búlì|a|bất lợi||这个消息对我们不利。|Tin này bất lợi cho chúng ta.
有利|yǒulì|a|có lợi||这个决定对大家都有利。|Quyết định này có lợi cho tất cả mọi người.
有力|yǒulì|a|mạnh mẽ, có sức||他的手很大、很有力。|Tay anh ấy to và khỏe.
有益|yǒuyì|a|có ích||听听别人的意见是有益的。|Nghe ý kiến người khác là điều có ích.
有害|yǒu hài|e|có hại||长时间坐着对身体有害。|Ngồi lâu có hại cho cơ thể.
有助于|yǒuzhùyú|v|giúp ích cho||听音乐有助于睡眠。|Nghe nhạc giúp dễ ngủ.
便利|biànlì|a|tiện lợi||这里的交通十分便利。|Giao thông ở đây rất tiện lợi.
无效|wúxiào|v|không có hiệu lực||过期的票是无效的。|Vé quá hạn là không có hiệu lực.
不得了|bùdéliǎo|a|ghê gớm; (…得不得了) vô cùng||他高兴得不得了。|Anh ấy vui không tả được.
不要紧|búyàojǐn|a|không sao, không hề gì||不要紧，下次注意就行。|Không sao, lần sau chú ý là được.
# Mức độ sâu rộng
深厚|shēnhòu|a|sâu nặng, sâu đậm||他们有着深厚的友谊。|Họ có tình bạn sâu đậm.
深刻|shēnkè|a|sâu sắc||这本书给我留下了深刻的印象。|Quyển sách này để lại cho tôi ấn tượng sâu sắc.
深入|shēnrù|v|đi sâu vào||我们需要深入了解这个问题。|Chúng ta cần tìm hiểu sâu vấn đề này.
深远|shēnyuǎn|a|sâu xa||这件事的影响十分深远。|Ảnh hưởng của việc này vô cùng sâu xa.
长远|chángyuǎn|a|lâu dài, xa||我们要有长远的计划。|Chúng ta phải có kế hoạch lâu dài.
广|guǎng|a|rộng||他的兴趣很广。|Sở thích của anh ấy rất rộng.
广大|guǎngdà|a|rộng lớn; đông đảo||这个活动受到广大学生的欢迎。|Hoạt động này được đông đảo học sinh yêu thích.
广泛|guǎngfàn|a|rộng rãi||大家对这个问题进行了广泛讨论。|Mọi người thảo luận rộng rãi về vấn đề này.
全面|quánmiàn|a|toàn diện||我们要全面地看问题。|Chúng ta phải nhìn vấn đề một cách toàn diện.
具体|jùtǐ|a|cụ thể||请说得具体一点儿。|Xin nói cụ thể hơn một chút.
彻底|chèdǐ|a|triệt để, hoàn toàn||问题已经彻底解决了。|Vấn đề đã được giải quyết triệt để.
紧密|jǐnmì|a|chặt chẽ||两家公司合作紧密。|Hai công ty hợp tác chặt chẽ.
密切|mìqiè|a|mật thiết||他们的关系很密切。|Quan hệ của họ rất mật thiết.
绝对|juéduì|f|tuyệt đối||这件事绝对不能告诉她。|Việc này tuyệt đối không được nói với cô ấy.
相对|xiāngduì|f|tương đối; đối diện nhau||这里的房租相对便宜。|Tiền thuê nhà ở đây tương đối rẻ.
相当|xiāngdāng|f|khá, tương đối; tương đương||这次考试相当难。|Bài thi lần này khá khó.
相似|xiāngsì|a|giống nhau, tương tự||他们俩的性格很相似。|Tính cách hai người họ rất giống nhau.
类似|lèisì|v|tương tự||我也有过类似的经历。|Tôi cũng từng có trải nghiệm tương tự.
同|tóng|a|cùng, giống; với||我们俩同岁。|Hai chúng tôi cùng tuổi.
同一|tóngyī|a|cùng một||我们住在同一个小区。|Chúng tôi sống cùng một khu.
一致|yízhì|a|nhất trí, thống nhất||大家的看法完全一致。|Ý kiến mọi người hoàn toàn nhất trí.
唯一|wéiyī|a|duy nhất|☝️|他是我唯一的朋友。|Anh ấy là người bạn duy nhất của tôi.
单一|dānyī|a|đơn nhất, đơn điệu||这里的食品种类太单一了。|Thực phẩm ở đây chủng loại đơn điệu quá.
个别|gèbié|a|cá biệt, một vài||只有个别同学没来。|Chỉ có một vài bạn không đến.
私人|sīrén|d|riêng tư, tư nhân|🔐|这是私人问题，我不想回答。|Đây là vấn đề riêng tư, tôi không muốn trả lời.
原|yuán|a|ban đầu, vốn có||飞机没有按原计划起飞。|Máy bay không cất cánh theo kế hoạch ban đầu.
原有|yuán yǒu|e|vốn có, sẵn có||我们保留了房子原有的样子。|Chúng tôi giữ nguyên dáng vẻ vốn có của ngôi nhà.
极其|jíqí|f|vô cùng, cực kỳ||这个问题极其复杂。|Vấn đề này cực kỳ phức tạp.
格外|géwài|f|đặc biệt, hết sức||过年时，街上格外热闹。|Dịp Tết, phố xá đặc biệt nhộn nhịp.
过于|guòyú|f|quá, quá mức||你不要过于担心。|Bạn đừng quá lo lắng.
较|jiào|f|tương đối, khá; so với||这里的气温较高。|Nhiệt độ ở đây khá cao.
尽量|jǐnliàng|f|cố hết sức, trong khả năng||我尽量早来。|Tôi sẽ cố gắng đến sớm.
进一步|jìnyíbù|f|thêm một bước, hơn nữa||我们需要进一步了解情况。|Chúng ta cần tìm hiểu thêm tình hình.
整整|zhěngzhěng|f|tròn, suốt||他睡了整整十个小时。|Anh ấy ngủ suốt mười tiếng.
大多|dàduō|f|phần lớn||来参观的大多是学生。|Người đến tham quan phần lớn là học sinh.
通常|tōngcháng|f|thông thường||我通常七点起床。|Tôi thường dậy lúc bảy giờ.
大力|dàlì|f|ra sức, mạnh mẽ||国家大力发展农业。|Nhà nước ra sức phát triển nông nghiệp.
# Sự việc và khía cạnh
大事|dàshì|d|việc lớn||结婚是人生大事。|Kết hôn là việc lớn của đời người.
事实|shìshí|d|sự thật||事实不是你想的那样。|Sự thật không như bạn nghĩ.
事物|shìwù|d|sự vật||孩子对新事物很感兴趣。|Trẻ con rất hứng thú với sự vật mới.
现实|xiànshí|d|hiện thực; thực tế||理想和现实总是有距离。|Lý tưởng và hiện thực luôn có khoảng cách.
现象|xiànxiàng|d|hiện tượng||这是一种很普遍的现象。|Đây là một hiện tượng rất phổ biến.
现状|xiànzhuàng|d|hiện trạng||他对自己的现状很满意。|Anh ấy rất hài lòng với tình trạng hiện tại của mình.
现场|xiànchǎng|d|hiện trường, tại chỗ||记者很快来到了事故现场。|Phóng viên nhanh chóng đến hiện trường tai nạn.
在场|zàichǎng|v|có mặt tại đó||当时我不在场。|Lúc đó tôi không có mặt.
情景|qíngjǐng|d|cảnh tượng, tình cảnh||我永远忘不了那时的情景。|Tôi mãi không quên cảnh tượng khi ấy.
形势|xíngshì|d|tình thế, tình hình||现在的经济形势很好。|Tình hình kinh tế hiện nay rất tốt.
形式|xíngshì|d|hình thức||内容比形式更重要。|Nội dung quan trọng hơn hình thức.
模式|móshì|d|mô hình, kiểu||这种教学模式很新。|Mô hình dạy học này rất mới.
结构|jiégòu|d|kết cấu, cấu trúc||这个句子的结构很复杂。|Cấu trúc câu này rất phức tạp.
规律|guīlǜ|d|quy luật; điều độ||他的生活很有规律。|Cuộc sống của anh ấy rất điều độ.
趋势|qūshì|d|xu thế, xu hướng|📈|网上教学是未来的趋势。|Dạy học trực tuyến là xu thế tương lai.
本质|běnzhì|d|bản chất||我们要看到问题的本质。|Chúng ta phải thấy được bản chất vấn đề.
性质|xìngzhì|d|tính chất||这两件事的性质不同。|Tính chất hai việc này khác nhau.
意义|yìyì|d|ý nghĩa||这次活动很有意义。|Hoạt động lần này rất có ý nghĩa.
价值|jiàzhí|d|giá trị||这本书很有价值。|Quyển sách này rất có giá trị.
因素|yīnsù|d|nhân tố, yếu tố||天气是重要的因素。|Thời tiết là một yếu tố quan trọng.
成分|chéngfèn|d|thành phần||这种药的主要成分是什么？|Thành phần chính của thuốc này là gì?
物质|wùzhì|d|vật chất, chất||这种物质对人体有害。|Chất này có hại cho cơ thể người.
环节|huánjié|d|khâu, mắt xích||每个环节都不能出问题。|Khâu nào cũng không được để xảy ra vấn đề.
细节|xìjié|d|chi tiết|🔍|他很注重细节。|Anh ấy rất chú trọng chi tiết.
角度|jiǎodù|d|góc độ|📐|换个角度想，就不生气了。|Nghĩ theo góc độ khác thì hết giận ngay.
整体|zhěngtǐ|d|chỉnh thể, tổng thể||房间整体看起来很舒服。|Nhìn tổng thể căn phòng rất dễ chịu.
总体|zǒngtǐ|d|tổng thể||总体来说，我很满意。|Nhìn chung, tôi rất hài lòng.
全体|quántǐ|d|toàn thể||全体同学请到操场集合。|Toàn thể học sinh xin tập trung ở sân trường.
空间|kōngjiān|d|không gian|🌌|孩子需要自己的空间。|Trẻ con cần không gian riêng.
背景|bèijǐng|d|bối cảnh, nền||照片的背景是一座山。|Nền của bức ảnh là một ngọn núi.
主题|zhǔtí|d|chủ đề||这次会议的主题是环保。|Chủ đề hội nghị lần này là bảo vệ môi trường.
名称|míngchēng|d|tên gọi||请写上公司的名称。|Hãy ghi tên công ty.
标志|biāozhì|d|ký hiệu, biểu tượng; đánh dấu|🚏|路边有禁止停车的标志。|Bên đường có biển cấm đỗ xe.
来源|láiyuán|d|nguồn gốc, nguồn||他的收入来源很稳定。|Nguồn thu nhập của anh ấy rất ổn định.
后果|hòuguǒ|d|hậu quả||酒后开车的后果很严重。|Hậu quả của việc lái xe sau khi uống rượu rất nghiêm trọng.
风险|fēngxiǎn|d|rủi ro|⚠️|做生意总是有风险的。|Làm ăn lúc nào cũng có rủi ro.
矛盾|máodùn|d|mâu thuẫn||他们夫妻之间有一些矛盾。|Vợ chồng họ có một số mâu thuẫn.
差别|chābié|d|khác biệt||这两种手机差别不大。|Hai loại điện thoại này không khác nhau nhiều.
差距|chājù|d|khoảng cách, chênh lệch||我和他的水平还有差距。|Trình độ của tôi vẫn còn khoảng cách với anh ấy.
根本|gēnběn|f|hoàn toàn (không); căn bản||我根本不认识他。|Tôi hoàn toàn không quen anh ta.
依据|yījù|d|căn cứ; dựa theo||你这样说有什么依据？|Bạn nói vậy có căn cứ gì?
需求|xūqiú|d|nhu cầu||我们要满足客户的需求。|Chúng ta phải đáp ứng nhu cầu khách hàng.
用途|yòngtú|d|công dụng||手机的用途越来越多。|Điện thoại ngày càng nhiều công dụng.
功能|gōngnéng|d|chức năng||这个手表有很多功能。|Chiếc đồng hồ này có nhiều chức năng.
工具|gōngjù|d|công cụ, dụng cụ|🧰|词典是学习语言的好工具。|Từ điển là công cụ tốt để học ngoại ngữ.
平台|píngtái|d|nền tảng, sân thượng||这是一个学习汉语的网上平台。|Đây là một nền tảng học tiếng Trung trực tuyến.
信用|xìnyòng|d|chữ tín, tín dụng|💳|做生意要讲信用。|Làm ăn phải giữ chữ tín.
力量|lìliàng|d|sức mạnh, lực lượng|💪|知识就是力量。|Tri thức là sức mạnh.
响声|xiǎngshēng|d|tiếng động, tiếng vang||外面传来很大的响声。|Bên ngoài vọng vào một tiếng động lớn.
脚步|jiǎobù|d|bước chân|👣|他听见了妈妈的脚步声。|Cậu bé nghe thấy tiếng bước chân của mẹ.
上下|shàngxià|d|trên dưới; khoảng||他看起来四十岁上下。|Trông anh ấy khoảng bốn mươi tuổi.
# Tồn tại, chứa đựng và liên quan
存在|cúnzài|v|tồn tại||这个计划还存在很多问题。|Kế hoạch này vẫn tồn tại nhiều vấn đề.
含|hán|v|chứa; ngậm||这种饮料不含糖。|Đồ uống này không chứa đường.
含有|hányǒu|v|có chứa||茶叶中含有多种营养。|Trong trà có chứa nhiều chất dinh dưỡng.
包含|bāohán|v|bao hàm, chứa đựng||这句诗包含着很深的意思。|Câu thơ này chứa đựng ý nghĩa sâu xa.
包括|bāokuò|v|bao gồm||房租包括水电费吗？|Tiền thuê nhà có bao gồm điện nước không?
在内|zàinèi|d|kể cả, bao gồm trong đó||连我在内一共八个人。|Kể cả tôi là tất cả tám người.
充满|chōngmǎn|v|tràn đầy||教室里充满了笑声。|Lớp học tràn ngập tiếng cười.
具有|jùyǒu|v|có (tính chất, ý nghĩa)||这座城市具有悠久的历史。|Thành phố này có lịch sử lâu đời.
具备|jùbèi|v|có đủ, hội đủ||他具备当老师的条件。|Anh ấy có đủ điều kiện làm giáo viên.
拥有|yōngyǒu|v|sở hữu, có||他拥有一家大公司。|Anh ấy sở hữu một công ty lớn.
属于|shǔyú|v|thuộc về||这些书属于图书馆。|Những quyển sách này thuộc về thư viện.
处于|chǔyú|v|ở vào (trạng thái)||比赛处于最紧张的阶段。|Trận đấu đang ở giai đoạn căng thẳng nhất.
在于|zàiyú|v|nằm ở, ở chỗ||生命在于运动。|Sự sống nằm ở vận động.
出自|chūzì|v|bắt nguồn từ, trích từ||这首诗出自一本古书。|Bài thơ này trích từ một quyển sách cổ.
相关|xiāngguān|v|liên quan với nhau||我正在找相关的材料。|Tôi đang tìm tài liệu liên quan.
无关|wúguān|v|không liên quan||这件事与你无关。|Việc này không liên quan đến bạn.
不符|bùfú|v|không khớp||他说的和事实不符。|Lời anh ấy nói không khớp sự thật.
体现|tǐxiàn|v|thể hiện||这件小事体现了他的品质。|Việc nhỏ này thể hiện phẩm chất của anh ấy.
表明|biǎomíng|v|cho thấy, bày tỏ rõ||调查表明，年轻人睡得越来越晚。|Khảo sát cho thấy người trẻ ngủ ngày càng muộn.
显示|xiǎnshì|v|hiển thị, cho thấy||屏幕上显示着时间。|Trên màn hình hiển thị thời gian.
显得|xiǎnde|v|trông có vẻ||穿黑色衣服显得瘦。|Mặc đồ đen trông gầy hơn.
反映|fǎnyìng|v|phản ánh||这部小说反映了当时的社会。|Cuốn tiểu thuyết này phản ánh xã hội khi đó.
反应|fǎnyìng|d|phản ứng||听到这个消息，他没有什么反应。|Nghe tin này, anh ấy không có phản ứng gì.
意味着|yìwèizhe|v|có nghĩa là||放弃意味着失败。|Bỏ cuộc có nghĩa là thất bại.
似的|shìde|u|giống như, tựa như||他高兴得像个孩子似的。|Anh ấy vui như một đứa trẻ.
如同|rútóng|v|giống như||她对我如同亲姐姐。|Chị ấy đối với tôi như chị ruột.
如|rú|v|như; nếu||时间如流水。|Thời gian trôi như nước chảy.
正如|zhèngrú|v|đúng như||正如你所说，他很优秀。|Đúng như bạn nói, anh ấy rất xuất sắc.
如下|rúxià|v|như sau||具体要求如下。|Yêu cầu cụ thể như sau.
面临|miànlín|v|đối mặt với, đứng trước||公司面临很大的困难。|Công ty đang đối mặt với khó khăn lớn.
面向|miànxiàng|v|hướng tới, quay mặt về||这个活动面向全体学生。|Hoạt động này dành cho toàn thể học sinh.
向上|xiàngshàng|v|hướng lên trên; vươn lên||他每天都在努力向上。|Ngày nào anh ấy cũng nỗ lực vươn lên.
围绕|wéirào|v|xoay quanh||请围绕这个主题写一篇文章。|Hãy viết một bài xoay quanh chủ đề này.
展开|zhǎnkāi|v|mở ra, triển khai||双方展开了激烈的讨论。|Hai bên đã có cuộc thảo luận sôi nổi.
投入|tóurù|v|đầu tư vào; nhập tâm||他把很多时间投入到工作中。|Anh ấy đầu tư nhiều thời gian cho công việc.
补充|bǔchōng|v|bổ sung||运动后要及时补充水分。|Sau khi vận động phải bổ sung nước kịp thời.
对比|duìbǐ|v|so sánh, đối chiếu||把这两张照片对比一下。|Hãy so sánh hai bức ảnh này.
配|pèi|v|xứng, hợp; phối||这双鞋配这条裤子很好看。|Đôi giày này đi với chiếc quần này rất đẹp.
合|hé|v|hợp; gộp, khép||这双鞋很合脚。|Đôi giày này rất vừa chân.
结|jié|v|thắt, kết; kết (quả)||湖面上结了一层冰。|Mặt hồ đóng một lớp băng.
顺|shùn|v|thuận, xuôi theo||顺着这条路走就到了。|Đi dọc theo đường này là đến.
隔|gé|v|cách, ngăn cách||我们两家只隔一条马路。|Hai nhà chúng tôi chỉ cách nhau một con đường.
距|jù|v|cách (khoảng cách)||学校距我家五百米。|Trường cách nhà tôi năm trăm mét.
需|xū|v|cần||入住酒店需带护照。|Nhận phòng khách sạn cần mang hộ chiếu.
必需|bìxū|v|thiết yếu, không thể thiếu||水是生活必需品。|Nước là nhu yếu phẩm của cuộc sống.
急需|jíxū|v|cần gấp||病人急需手术。|Bệnh nhân cần phẫu thuật gấp.
依靠|yīkào|v|dựa vào||不能什么事都依靠父母。|Không thể việc gì cũng dựa vào bố mẹ.
凭借|píngjiè|v|nhờ vào, dựa vào||他凭借自己的努力获得了成功。|Anh ấy thành công nhờ nỗ lực của bản thân.
作出|zuòchū|v|đưa ra (quyết định)||他终于作出了决定。|Cuối cùng anh ấy đã đưa ra quyết định.
用力|yònglì|v|dùng sức|💪|他用力推开了门。|Anh ấy dùng sức đẩy cửa ra.
难以|nányǐ|v|khó mà||这个结果让人难以接受。|Kết quả này khiến người ta khó chấp nhận.
应当|yīngdāng|v|nên, cần phải||我们应当尊重老人。|Chúng ta nên kính trọng người già.
# Phó từ chỉ thái độ
必|bì|f|ắt, nhất định; phải||参加考试的人必带身份证。|Người dự thi phải mang theo chứng minh thư.
必然|bìrán|a|tất nhiên, tất yếu||不努力必然会失败。|Không cố gắng thì tất yếu sẽ thất bại.
毕竟|bìjìng|f|suy cho cùng, dù sao||别骂他，他毕竟还是个孩子。|Đừng mắng nó, dù sao nó vẫn là trẻ con.
的确|díquè|f|đích thực, quả thật||这个菜的确好吃。|Món này quả thật ngon.
果然|guǒrán|f|quả nhiên||他说会下雨，果然下了。|Anh ấy bảo sẽ mưa, quả nhiên mưa thật.
居然|jūrán|f|không ngờ lại||他居然忘了自己的生日。|Không ngờ anh ấy lại quên sinh nhật mình.
简直|jiǎnzhí|f|quả là, thật là||这里的风景简直太美了。|Phong cảnh ở đây quả là quá đẹp.
显然|xiǎnrán|a|hiển nhiên, rõ ràng||他显然不知道这件事。|Rõ ràng anh ấy không biết việc này.
仿佛|fǎngfú|f|dường như, tựa như||他仿佛变了一个人。|Anh ấy dường như đã thành một người khác.
似乎|sìhū|f|hình như, dường như||她似乎有点儿不高兴。|Hình như cô ấy hơi không vui.
或许|huòxǔ|f|có lẽ||或许他今天不来了。|Có lẽ hôm nay anh ấy không đến.
说不定|shuōbudìng|f|không chừng, có khi||说不定他已经到家了。|Không chừng anh ấy đã về đến nhà rồi.
反正|fǎnzhèng|f|dù sao, đằng nào cũng||反正没事，我们出去走走吧。|Đằng nào cũng rảnh, chúng ta ra ngoài đi dạo đi.
反而|fǎn'ér|f|trái lại, ngược lại||吃了药，病反而更重了。|Uống thuốc rồi, bệnh trái lại còn nặng thêm.
反|fǎn|a|ngược, trái|🔄|你的衣服穿反了。|Bạn mặc áo ngược rồi.
刚好|gānghǎo|f|vừa vặn, vừa khéo||这双鞋我穿刚好。|Đôi giày này tôi đi vừa vặn.
悄悄|qiāoqiāo|f|lặng lẽ, khe khẽ|🤫|他悄悄地离开了教室。|Anh ấy lặng lẽ rời lớp học.
亲自|qīnzì|f|đích thân||校长亲自来看望学生。|Hiệu trưởng đích thân đến thăm học sinh.
亲|qīn|a|ruột thịt; thơm, hôn||他是我的亲弟弟。|Cậu ấy là em trai ruột của tôi.
独自|dúzì|f|một mình||她独自去了很多国家旅行。|Cô ấy một mình đi du lịch nhiều nước.
单独|dāndú|f|riêng, một mình||我想单独跟你谈谈。|Tôi muốn nói chuyện riêng với bạn.
主动|zhǔdòng|a|chủ động||他主动帮老人拿行李。|Anh ấy chủ động xách hành lý giúp cụ già.
轻易|qīngyì|f|dễ dàng, tùy tiện||不要轻易放弃。|Đừng dễ dàng bỏ cuộc.
分别|fēnbié|f|lần lượt, riêng; chia tay||我分别给他们俩打了电话。|Tôi lần lượt gọi điện cho từng người.
纷纷|fēnfēn|f|tới tấp, đua nhau||大家纷纷举手发言。|Mọi người đua nhau giơ tay phát biểu.
一旦|yídàn|f|một khi||一旦决定了，就不要后悔。|Một khi đã quyết định thì đừng hối hận.
事先|shìxiān|f|trước, từ trước||你应该事先告诉我。|Bạn đáng lẽ phải nói trước với tôi.
意外|yìwài|a|bất ngờ, ngoài ý muốn||他的回答让我很意外。|Câu trả lời của anh ấy làm tôi rất bất ngờ.
# Nối câu và cảm thán
不然|bùrán|c|nếu không thì||快走吧，不然要迟到了。|Đi mau lên, không thì muộn mất.
要不|yàobù|c|hay là; nếu không||要不我们坐地铁去吧。|Hay là chúng ta đi tàu điện ngầm đi.
要不是|yàobúshì|c|nếu không phải, nếu không nhờ||要不是你帮忙，我就迟到了。|Nếu không nhờ bạn giúp thì tôi đã đến muộn rồi.
假如|jiǎrú|c|giả như, nếu như||假如我有时间，我一定去。|Nếu có thời gian, tôi nhất định đi.
万一|wànyī|c|nhỡ, lỡ như||万一下雨怎么办？|Nhỡ trời mưa thì làm thế nào?
哪怕|nǎpà|c|dù cho, dẫu||哪怕再忙，他也每天运动。|Dù bận đến đâu, ngày nào anh ấy cũng vận động.
从而|cóng'ér|c|từ đó, do đó||我们改变了方法，从而提高了效率。|Chúng tôi đổi phương pháp, từ đó nâng cao hiệu suất.
因而|yīn'ér|c|vì thế, do đó||他经常锻炼，因而很少生病。|Anh ấy thường tập luyện, vì thế ít ốm.
由此|yóu cǐ|e|từ đó||由此可以看出，他很聪明。|Từ đó có thể thấy anh ấy rất thông minh.
可见|kějiàn|c|có thể thấy là||他又没来，可见他不感兴趣。|Anh ấy lại không đến, đủ thấy là không hứng thú.
总之|zǒngzhī|c|tóm lại||总之，健康是最重要的。|Tóm lại, sức khỏe là quan trọng nhất.
或是|huòshì|c|hoặc là||你可以打电话，或是发邮件。|Bạn có thể gọi điện hoặc gửi email.
及|jí|c|và (văn viết)||请写上姓名及电话号码。|Hãy ghi họ tên và số điện thoại.
以及|yǐjí|c|cùng với, và||商店里卖水果、蔬菜以及日用品。|Cửa hàng bán trái cây, rau củ và đồ dùng hằng ngày.
以|yǐ|p|bằng, lấy; để||他以优秀的成绩毕业了。|Anh ấy tốt nghiệp với thành tích xuất sắc.
凭|píng|p|dựa vào, căn cứ vào||请凭票进入。|Xin vào cửa bằng vé.
据|jù|p|theo, căn cứ vào||据调查，喜欢这个品牌的人很多。|Theo khảo sát, rất nhiều người thích thương hiệu này.
据说|jùshuō|v|nghe nói, nghe đồn||据说这座桥有一千年历史了。|Nghe nói cây cầu này có nghìn năm lịch sử rồi.
针对|zhēnduì|v|nhằm vào||这本书是针对初级学生写的。|Quyển sách này viết cho học sinh sơ cấp.
自从|zìcóng|p|từ khi||自从来到中国，他胖了很多。|Từ khi đến Trung Quốc, anh ấy béo lên nhiều.
沿|yán|p|dọc theo||我们沿着河边散步。|Chúng tôi đi dạo dọc bờ sông.
朝|cháo|p|về phía, hướng về||他朝我笑了笑。|Anh ấy cười với tôi.
至|zhì|v|đến, tới||营业时间是九点至十八点。|Giờ mở cửa là từ 9 đến 18 giờ.
随|suí|v|theo, đi theo||孩子随父母去了国外。|Đứa bé theo bố mẹ ra nước ngoài.
便|biàn|f|liền, thì, bèn (văn viết)||吃完晚饭，他便出去散步了。|Ăn tối xong, anh ấy liền ra ngoài đi dạo.
所|suǒ|q|ngôi, trường (lượng từ); (trợ từ) điều mà||这所学校很有名。|Ngôi trường này rất nổi tiếng.
其|qí|r|của nó, của họ; đó||每个人都有其优点和缺点。|Mỗi người đều có ưu điểm và khuyết điểm của mình.
其余|qíyú|r|còn lại||我只认识小王，其余的人都不认识。|Tôi chỉ quen Tiểu Vương, những người còn lại đều không quen.
如此|rúcǐ|r|như thế, như vậy||没想到事情会如此顺利。|Không ngờ mọi việc lại thuận lợi như thế.
如何|rúhé|r|như thế nào||你觉得这个计划如何？|Bạn thấy kế hoạch này thế nào?
哎|āi|e|này, ơi (gọi, nhắc)||哎，你等等我！|Này, đợi tôi với!
哎呀|āiyā|e|ái chà, ôi trời|😲|哎呀，我忘记关门了！|Ôi trời, tôi quên đóng cửa rồi!
唉|ài|e|haizz (thở dài)|😮‍💨|唉，这次又没考好。|Haizz, lần này lại thi không tốt.
哈|hā|e|ha, ha ha|😆|哈，我猜对了！|Ha, tôi đoán đúng rồi!
哦|ò|e|à, ồ (hiểu ra)|💡|哦，原来是这样！|À, hóa ra là thế!
呀|yā|e|a, ôi (ngạc nhiên)|😮|呀，下雪了！|Ôi, tuyết rơi rồi!
`

export const HSK6 = `
# Gia đình và cuộc đời
夫人|fūrén|d|phu nhân, bà (kính trọng)|👩|总统和夫人一起出席了宴会。|Tổng thống và phu nhân cùng dự tiệc.
媳妇|xífu|d|con dâu; vợ (khẩu ngữ)|👰|他媳妇是一名护士。|Vợ anh ấy là y tá.
姑姑|gūgu|d|cô (em, chị gái của bố)|👩|姑姑是我爸爸的妹妹。|Cô là em gái của bố tôi.
姨|yí|d|dì (chị, em gái của mẹ)|👩|小姨比妈妈小八岁。|Dì út kém mẹ tám tuổi.
舅舅|jiùjiu|d|cậu (anh, em trai của mẹ)|👨|舅舅是我妈妈的弟弟。|Cậu là em trai của mẹ tôi.
侄子|zhízi|d|cháu trai (con của anh em trai)|👦|我侄子今年刚上小学。|Cháu trai tôi năm nay mới vào tiểu học.
外甥|wàisheng|d|cháu trai (con của chị em gái)|👦|姐姐的儿子是我的外甥。|Con trai của chị gái là cháu trai tôi.
婴儿|yīng'ér|d|trẻ sơ sinh|👶|婴儿每天要睡十几个小时。|Trẻ sơ sinh mỗi ngày phải ngủ hơn mười tiếng.
娃娃|wáwa|d|em bé; búp bê|🪆|妹妹抱着娃娃睡着了。|Em gái ôm búp bê ngủ thiếp đi.
少儿|shào'ér|d|thiếu nhi|🧒|他在电视台主持少儿节目。|Anh ấy dẫn chương trình thiếu nhi trên đài truyền hình.
老太太|lǎotàitai|d|bà cụ|👵|一位老太太坐在门口晒太阳。|Một bà cụ ngồi sưởi nắng trước cửa.
长辈|zhǎngbèi|d|bậc bề trên, trưởng bối||过年要先给长辈拜年。|Ngày Tết phải chúc Tết bề trên trước.
祖先|zǔxiān|d|tổ tiên||我们的祖先很早就会种水稻。|Tổ tiên chúng ta từ rất sớm đã biết trồng lúa.
后代|hòudài|d|đời sau, con cháu||我们要把美好的环境留给后代。|Chúng ta phải để lại môi trường tốt đẹp cho đời sau.
后人|hòurén|d|hậu thế, con cháu đời sau||他的故事一直被后人传说。|Câu chuyện của ông vẫn được hậu thế truyền tụng.
家属|jiāshǔ|d|người nhà, thân nhân||医生正在跟病人家属谈话。|Bác sĩ đang nói chuyện với người nhà bệnh nhân.
亲属|qīnshǔ|d|người thân thuộc||只有亲属才能进病房看望。|Chỉ người thân mới được vào phòng bệnh thăm.
婚姻|hūnyīn|d|hôn nhân|💍|他们的婚姻很幸福。|Hôn nhân của họ rất hạnh phúc.
订婚|dìnghūn|v|đính hôn|💍|他们上个月订婚了。|Tháng trước họ đã đính hôn.
求婚|qiúhūn|v|cầu hôn|💐|他在海边向女朋友求婚。|Anh ấy cầu hôn bạn gái bên bờ biển.
戒指|jièzhi|d|nhẫn|💍|他送给她一个结婚戒指。|Anh ấy tặng cô ấy một chiếc nhẫn cưới.
娶|qǔ|v|lấy (vợ)|🤵|他娶了一个越南姑娘。|Anh ấy lấy một cô gái Việt Nam.
嫁|jià|v|lấy chồng, gả|👰|她嫁给了自己的大学同学。|Cô ấy lấy bạn đại học của mình.
怀孕|huáiyùn|v|mang thai|🤰|她怀孕五个月了。|Cô ấy mang thai năm tháng rồi.
诞生|dànshēng|v|ra đời, chào đời||一个新的生命诞生了。|Một sinh mệnh mới đã chào đời.
岁数|suìshu|d|tuổi (người lớn tuổi)||您今年多大岁数了？|Năm nay cụ bao nhiêu tuổi rồi ạ?
岁月|suìyuè|d|năm tháng, thời gian||岁月在他脸上留下了痕迹。|Năm tháng để lại dấu vết trên gương mặt ông.
时光|shíguāng|d|thời gian, quãng thời gian||大学时光让人难忘。|Quãng thời gian đại học thật khó quên.
青春|qīngchūn|d|thanh xuân, tuổi trẻ|🌸|青春只有一次，要好好珍惜。|Thanh xuân chỉ có một lần, phải biết trân trọng.
青春期|qīngchūnqī|d|tuổi dậy thì||青春期的孩子情绪变化很大。|Trẻ ở tuổi dậy thì cảm xúc thay đổi nhiều.
未成年人|wèichéngniánrén|d|người chưa thành niên|🔞|这里不卖酒给未成年人。|Ở đây không bán rượu cho người chưa thành niên.
一辈子|yíbèizi|d|cả đời||他当了一辈子老师。|Ông làm thầy giáo cả đời.
终身|zhōngshēn|d|suốt đời, trọn đời||学习是终身的事。|Học tập là việc suốt đời.
寿命|shòumìng|d|tuổi thọ||人的平均寿命越来越长。|Tuổi thọ trung bình của con người ngày càng dài.
长寿|chángshòu|a|trường thọ, sống lâu|🎂|这个村庄有很多长寿老人。|Ngôi làng này có nhiều cụ già sống thọ.
衰老|shuāilǎo|a|già yếu, lão hóa||经常锻炼可以减慢衰老。|Thường xuyên tập luyện có thể làm chậm lão hóa.
死亡|sǐwáng|v|tử vong, chết||这种病的死亡率不高。|Tỷ lệ tử vong của bệnh này không cao.
自杀|zìshā|v|tự sát||我们要帮助有自杀想法的人。|Chúng ta phải giúp đỡ những người có ý định tự sát.
养老|yǎnglǎo|v|dưỡng lão, an dưỡng tuổi già||父母想回老家养老。|Bố mẹ muốn về quê an dưỡng tuổi già.
养老院|yǎnglǎoyuàn|d|viện dưỡng lão|🏥|他每个月去养老院看望老人。|Tháng nào anh ấy cũng đến viện dưỡng lão thăm các cụ.
团圆|tuányuán|v|đoàn viên, sum họp|🏮|除夕是家人团圆的日子。|Giao thừa là ngày cả nhà sum họp.
# Kiểu người và vai trò
人士|rénshì|d|nhân sĩ, người (trong giới)||很多知名人士参加了活动。|Nhiều nhân sĩ nổi tiếng tham dự hoạt động.
众人|zhòngrén|d|mọi người, đám đông||众人都把目光投向了他。|Mọi người đều đổ dồn ánh mắt về anh ấy.
大伙儿|dàhuǒr|r|mọi người (khẩu ngữ)||大伙儿一起帮忙吧！|Mọi người cùng giúp một tay nào!
人家|rénjia|r|người ta; tôi (nũng nịu)||人家不愿意，你就别勉强了。|Người ta không muốn thì bạn đừng ép nữa.
自我|zìwǒ|r|tự mình, bản thân||请先做一下自我介绍。|Xin hãy tự giới thiệu trước.
个体|gètǐ|d|cá thể||每个个体都有自己的特点。|Mỗi cá thể đều có đặc điểm riêng.
同伴|tóngbàn|d|bạn cùng đi, đồng bạn|🧑‍🤝‍🧑|他和同伴走散了。|Anh ấy bị lạc mất bạn đồng hành.
同行|tóngháng|d|người cùng nghề||他在同行中很有名气。|Ông rất có tiếng trong giới đồng nghiệp.
师父|shīfu|d|sư phụ, thầy dạy nghề|🥋|他跟师父学了三年武术。|Anh ấy học võ với sư phụ ba năm.
徒弟|túdì|d|đồ đệ, học trò học nghề||老厨师收了两个徒弟。|Đầu bếp già nhận hai đồ đệ.
导师|dǎoshī|d|giáo sư hướng dẫn|👨‍🏫|导师给我的论文提了很多意见。|Giáo sư hướng dẫn góp ý nhiều cho luận văn của tôi.
学员|xuéyuán|d|học viên||这个班有二十名学员。|Lớp này có hai mươi học viên.
高手|gāoshǒu|d|cao thủ|🥇|他是电脑高手。|Anh ấy là cao thủ máy tính.
大师|dàshī|d|bậc thầy, đại sư||他是有名的国画大师。|Ông là bậc thầy quốc họa nổi tiếng.
天才|tiāncái|d|thiên tài|🧠|这个孩子是个音乐天才。|Đứa trẻ này là thiên tài âm nhạc.
英雄|yīngxióng|d|anh hùng|🦸|他是人们心目中的英雄。|Anh là người hùng trong lòng mọi người.
偶像|ǒuxiàng|d|thần tượng|🤩|这位歌手是我的偶像。|Ca sĩ này là thần tượng của tôi.
榜样|bǎngyàng|d|tấm gương, gương mẫu||父母是孩子最好的榜样。|Bố mẹ là tấm gương tốt nhất của con.
模特儿|mótèr|d|người mẫu|💃|她在上海当模特儿。|Cô ấy làm người mẫu ở Thượng Hải.
艺人|yìrén|d|nghệ sĩ, nghệ nhân biểu diễn|🎤|很多艺人参加了这次公益演出。|Nhiều nghệ sĩ tham gia buổi diễn từ thiện này.
主播|zhǔbō|d|phát thanh viên; streamer|🎙️|她是一位新闻主播。|Cô ấy là phát thanh viên thời sự.
主角|zhǔjué|d|nhân vật chính, vai chính|🌟|这部电影的主角是一个孩子。|Nhân vật chính của bộ phim là một đứa trẻ.
主管|zhǔguǎn|d|người phụ trách, quản lý||他是销售部的主管。|Anh ấy là quản lý bộ phận bán hàng.
助理|zhùlǐ|d|trợ lý||经理助理负责安排行程。|Trợ lý giám đốc phụ trách sắp xếp lịch trình.
助手|zhùshǒu|d|trợ thủ, phụ tá||他是我工作上的好助手。|Anh ấy là trợ thủ đắc lực của tôi trong công việc.
顾问|gùwèn|d|cố vấn||公司请他当法律顾问。|Công ty mời ông làm cố vấn pháp luật.
会计|kuàijì|d|kế toán|🧮|妈妈在一家工厂当会计。|Mẹ làm kế toán ở một nhà máy.
总裁|zǒngcái|d|tổng giám đốc, chủ tịch tập đoàn|👔|他三十岁就当上了公司总裁。|Mới ba mươi tuổi anh ấy đã làm tổng giám đốc.
职员|zhíyuán|d|nhân viên văn phòng||她是银行的普通职员。|Cô ấy là nhân viên bình thường của ngân hàng.
白领|báilǐng|d|dân văn phòng|👩‍💻|这附近住着很多白领。|Quanh đây có nhiều dân văn phòng sinh sống.
上级|shàngjí|d|cấp trên||这件事需要向上级报告。|Việc này cần báo cáo lên cấp trên.
官|guān|d|quan, quan chức||他爷爷以前当过官。|Ông của anh ấy trước kia từng làm quan.
官员|guānyuán|d|quan chức||政府官员参加了开幕式。|Quan chức chính phủ dự lễ khai mạc.
大臣|dàchén|d|đại thần, bộ trưởng (nước quân chủ)||皇帝和大臣们商量国家大事。|Hoàng đế bàn việc nước với các đại thần.
大使|dàshǐ|d|đại sứ||新大使下个月到越南工作。|Đại sứ mới tháng sau sang Việt Nam làm việc.
皇帝|huángdì|d|hoàng đế|👑|古代的皇帝住在宫里。|Hoàng đế thời xưa sống trong cung.
国王|guówáng|d|quốc vương, vua|🤴|国王把女儿嫁给了他。|Nhà vua gả con gái cho chàng.
王子|wángzǐ|d|hoàng tử|🤴|王子终于找到了公主。|Cuối cùng hoàng tử đã tìm thấy công chúa.
公主|gōngzhǔ|d|công chúa|👸|女儿最喜欢听公主的故事。|Con gái thích nghe chuyện công chúa nhất.
总理|zǒnglǐ|d|thủ tướng||两国总理进行了会见。|Thủ tướng hai nước đã hội kiến.
军人|jūnrén|d|quân nhân|🪖|他父亲是一名军人。|Bố anh ấy là quân nhân.
将军|jiāngjūn|d|tướng quân, vị tướng|🎖️|这位将军获得过很多胜利。|Vị tướng này từng giành nhiều thắng lợi.
士兵|shìbīng|d|binh sĩ|💂|士兵们在雪地里训练。|Binh sĩ huấn luyện trong tuyết.
兵|bīng|d|lính, binh|🪖|他年轻时当过兵。|Hồi trẻ ông từng đi lính.
公安|gōng'ān|d|công an|👮|公安很快找到了小偷儿。|Công an nhanh chóng tìm ra tên trộm.
法官|fǎguān|d|thẩm phán|⚖️|法官宣布了最后的决定。|Thẩm phán tuyên bố quyết định cuối cùng.
公民|gōngmín|d|công dân||每个公民都要遵守法律。|Mọi công dân đều phải tuân thủ pháp luật.
群众|qúnzhòng|d|quần chúng||我们要多听听群众的意见。|Chúng ta phải lắng nghe ý kiến quần chúng nhiều hơn.
民众|mínzhòng|d|dân chúng||民众对新政策很满意。|Dân chúng rất hài lòng với chính sách mới.
公众|gōngzhòng|d|công chúng||博物馆免费向公众开放。|Bảo tàng mở cửa miễn phí cho công chúng.
移民|yímín|v|di cư; người di cư|🧳|他们全家移民到了国外。|Cả nhà họ di cư ra nước ngoài.
患者|huànzhě|d|bệnh nhân, người bệnh|🤒|医院里患者很多。|Trong bệnh viện có rất nhiều bệnh nhân.
伤员|shāngyuán|d|người bị thương|🚑|伤员已经被送到医院。|Người bị thương đã được đưa đến bệnh viện.
盲人|mángrén|d|người mù|🧑‍🦯|这条狗能给盲人带路。|Chú chó này có thể dẫn đường cho người mù.
骗子|piànzi|d|kẻ lừa đảo||别相信他，他是个骗子。|Đừng tin hắn, hắn là kẻ lừa đảo.
小偷儿|xiǎotōur|d|kẻ trộm|🥷|警察抓住了小偷儿。|Cảnh sát bắt được tên trộm.
游人|yóurén|d|du khách|📸|湖边的游人越来越多。|Du khách bên hồ ngày càng đông.
# Tính cách và thái độ
大方|dàfang|a|hào phóng; tự nhiên, không gò bó||他对朋友很大方。|Anh ấy rất hào phóng với bạn bè.
小气|xiǎoqi|a|keo kiệt; nhỏ nhen||他太小气了，从不请客。|Anh ta keo kiệt quá, chẳng bao giờ mời ai.
老实|lǎoshi|a|thật thà; ngoan ngoãn||他是个老实人，不会骗你。|Anh ấy là người thật thà, không lừa bạn đâu.
诚信|chéngxìn|a|trung thực, giữ chữ tín||做生意要讲诚信。|Làm ăn phải giữ chữ tín.
谦虚|qiānxū|a|khiêm tốn||他虽然成绩好，但是很谦虚。|Tuy thành tích tốt nhưng cậu ấy rất khiêm tốn.
温柔|wēnróu|a|dịu dàng||她说话的声音很温柔。|Giọng nói của cô ấy rất dịu dàng.
温和|wēnhé|a|ôn hòa, hiền hòa||他性格温和，从不发脾气。|Tính anh ấy ôn hòa, không bao giờ nổi nóng.
勤劳|qínláo|a|cần cù||这里的农民非常勤劳。|Nông dân ở đây rất cần cù.
顽强|wánqiáng|a|ngoan cường, bền bỉ||他顽强地跟疾病斗争。|Anh ấy ngoan cường chiến đấu với bệnh tật.
朴素|pǔsù|a|giản dị, mộc mạc||她穿得很朴素。|Cô ấy ăn mặc rất giản dị.
淘气|táoqì|a|nghịch ngợm|😜|这个男孩儿太淘气了。|Cậu bé này nghịch quá.
听话|tīnghuà|a|nghe lời, ngoan||孩子很听话，不用我担心。|Đứa bé rất ngoan, tôi không phải lo.
马虎|mǎhu|a|cẩu thả, qua loa||他做事太马虎，总是出错。|Anh ấy làm việc cẩu thả quá, cứ sai suốt.
细致|xìzhì|a|tỉ mỉ, kỹ càng||护士照顾病人很细致。|Y tá chăm sóc bệnh nhân rất tỉ mỉ.
周到|zhōudào|a|chu đáo||这家酒店的服务很周到。|Dịch vụ khách sạn này rất chu đáo.
好客|hàokè|a|hiếu khách||这里的人热情好客。|Người dân nơi đây nhiệt tình hiếu khách.
好学|hàoxué|a|hiếu học, ham học|📚|她从小就聪明好学。|Từ nhỏ cô ấy đã thông minh ham học.
上进|shàngjìn|v|cầu tiến, vươn lên||他是个很上进的年轻人。|Anh ấy là người trẻ rất cầu tiến.
用功|yònggōng|a|chăm học||快考试了，他学习更用功了。|Sắp thi rồi, cậu ấy học càng chăm hơn.
用心|yòngxīn|a|dụng tâm, chú tâm||只要用心学，就能学会。|Chỉ cần chú tâm học là học được.
专注|zhuānzhù|a|tập trung, chuyên chú||他写作的时候非常专注。|Khi viết, anh ấy vô cùng tập trung.
坚定|jiāndìng|a|kiên định||他坚定地说：“我一定要去。”|Anh ấy kiên định nói: “Tôi nhất định phải đi.”
坚决|jiānjué|a|kiên quyết||妈妈坚决反对我一个人去旅行。|Mẹ kiên quyết phản đối tôi đi du lịch một mình.
勇于|yǒngyú|v|dám, có can đảm||我们要勇于承认错误。|Chúng ta phải dám thừa nhận sai lầm.
高尚|gāoshàng|a|cao thượng||医生是一个高尚的职业。|Bác sĩ là một nghề cao quý.
杰出|jiéchū|a|kiệt xuất||他是一位杰出的科学家。|Ông là một nhà khoa học kiệt xuất.
天真|tiānzhēn|a|ngây thơ||孩子的笑容天真可爱。|Nụ cười trẻ thơ ngây thơ đáng yêu.
单纯|dānchún|a|đơn thuần, trong sáng||她很单纯，容易相信别人。|Cô ấy rất đơn thuần, dễ tin người.
多才多艺|duōcái-duōyì|e|đa tài đa nghệ|🎨|她唱歌、跳舞都会，真是多才多艺。|Cô ấy hát múa đều giỏi, đúng là đa tài đa nghệ.
才华|cáihuá|d|tài hoa, tài năng||他是个很有才华的导演。|Anh ấy là một đạo diễn rất có tài.
才能|cáinéng|d|tài năng, năng lực||她有音乐方面的才能。|Cô ấy có tài năng về âm nhạc.
特长|tècháng|d|sở trường, năng khiếu||你有什么特长？|Bạn có sở trường gì?
素质|sùzhì|d|tố chất, phẩm chất||这份工作对个人素质要求很高。|Công việc này yêu cầu tố chất cá nhân rất cao.
气质|qìzhì|d|khí chất, phong thái||她长得漂亮，气质也很好。|Cô ấy xinh đẹp, khí chất cũng rất tốt.
道德|dàodé|d|đạo đức||这样做是不道德的。|Làm như vậy là vô đạo đức.
自律|zìlǜ|v|tự kỷ luật||他非常自律，每天五点起床。|Anh ấy rất kỷ luật, ngày nào cũng dậy lúc năm giờ.
自愿|zìyuàn|v|tự nguyện||大家自愿参加这次活动。|Mọi người tự nguyện tham gia hoạt động này.
理性|lǐxìng|a|lý trí||购物时要保持理性。|Khi mua sắm phải giữ lý trí.
严厉|yánlì|a|nghiêm khắc|😠|父亲对我们很严厉。|Bố rất nghiêm khắc với chúng tôi.
踏实|tāshi|a|chắc chắn, yên tâm; thực tế||他工作很踏实。|Anh ấy làm việc rất chắc chắn.
规矩|guīju|d|phép tắc, quy củ||每个家都有自己的规矩。|Mỗi nhà đều có phép tắc riêng.
面子|miànzi|d|thể diện, sĩ diện||他很爱面子。|Anh ấy rất sĩ diện.
弱点|ruòdiǎn|d|điểm yếu||每个人都有弱点。|Ai cũng có điểm yếu.
# Vui buồn và cảm nhận
欢乐|huānlè|a|vui vẻ, hân hoan|🎉|节日里到处都是欢乐的笑声。|Ngày lễ khắp nơi đều là tiếng cười hân hoan.
痛快|tòngkuài|a|sảng khoái, thỏa thích||这场球踢得真痛快！|Trận bóng này đá thật đã!
悲伤|bēishāng|a|đau buồn|😢|失去亲人让他非常悲伤。|Mất người thân khiến anh ấy vô cùng đau buồn.
悲观|bēiguān|a|bi quan||别那么悲观，会有办法的。|Đừng bi quan thế, sẽ có cách thôi.
悲剧|bēijù|d|bi kịch|🎭|这是一个让人伤心的悲剧。|Đây là một bi kịch khiến người ta đau lòng.
喜剧|xǐjù|d|hài kịch|😂|周末我们去看了一部喜剧。|Cuối tuần chúng tôi đi xem một vở hài kịch.
喜事|xǐshì|d|việc vui, chuyện hỷ|🎊|他家最近有喜事。|Dạo này nhà anh ấy có chuyện vui.
愤怒|fènnù|a|phẫn nộ|😡|听到这个消息，大家都很愤怒。|Nghe tin này, mọi người đều phẫn nộ.
恨|hèn|v|hận, ghét||我恨自己没有告诉她真相。|Tôi hận mình đã không nói cho cô ấy sự thật.
恐惧|kǒngjù|a|sợ hãi|😨|孩子的眼里充满了恐惧。|Trong mắt đứa trẻ đầy vẻ sợ hãi.
吓|xià|v|dọa, làm giật mình|👻|你吓了我一跳！|Bạn làm tôi giật cả mình!
惊讶|jīngyà|a|kinh ngạc|😮|他惊讶地看着我。|Anh ấy kinh ngạc nhìn tôi.
惊人|jīngrén|a|kinh người, đáng kinh ngạc||这里的发展速度非常惊人。|Tốc độ phát triển ở đây thật đáng kinh ngạc.
大吃一惊|dàchī-yìjīng|e|giật mình kinh ngạc|😱|听到这个价格，我大吃一惊。|Nghe giá này, tôi giật mình kinh ngạc.
尴尬|gāngà|a|ngượng ngùng, khó xử|😅|叫错了名字，我觉得很尴尬。|Gọi nhầm tên, tôi thấy ngượng quá.
焦虑|jiāolǜ|a|lo âu|😰|快考试了，她越来越焦虑。|Sắp thi rồi, cô ấy ngày càng lo âu.
担忧|dānyōu|v|lo lắng, lo ngại||父母为他的健康担忧。|Bố mẹ lo lắng cho sức khỏe của anh ấy.
发愁|fāchóu|v|lo buồn, rầu rĩ||他正为找工作发愁。|Anh ấy đang rầu vì chuyện tìm việc.
愁|chóu|v|lo, sầu|😟|别愁了，钱的事我来想办法。|Đừng lo nữa, chuyện tiền để tôi tính.
不安|bù'ān|a|bất an||他心里感到很不安。|Trong lòng anh ấy cảm thấy rất bất an.
不耐烦|bú nàifán|e|mất kiên nhẫn, sốt ruột|😒|他等得有点儿不耐烦了。|Anh ấy đợi đến hơi sốt ruột rồi.
灰心|huīxīn|a|nản lòng||失败了也不要灰心。|Thất bại cũng đừng nản lòng.
绝望|juéwàng|v|tuyệt vọng||他从来没有绝望过。|Anh ấy chưa bao giờ tuyệt vọng.
孤独|gūdú|a|cô độc||一个人在国外，难免感到孤独。|Một mình ở nước ngoài, khó tránh khỏi cô đơn.
寂寞|jìmò|a|cô đơn, vắng lặng||孩子们都走了，老人很寂寞。|Con cái đi cả rồi, ông cụ rất cô đơn.
委屈|wěiqu|a|tủi thân, oan ức|🥺|她觉得很委屈，忍不住哭了。|Cô ấy thấy tủi thân, không kìm được mà khóc.
感激|gǎnjī|v|cảm kích, biết ơn|🙏|我非常感激您的帮助。|Tôi vô cùng cảm kích sự giúp đỡ của ông.
激情|jīqíng|d|đam mê, nhiệt huyết|🔥|他对工作充满激情。|Anh ấy tràn đầy nhiệt huyết với công việc.
冲动|chōngdòng|a|bốc đồng||别冲动，先冷静一下。|Đừng bốc đồng, bình tĩnh lại đã.
自豪|zìháo|a|tự hào||我为自己的祖国感到自豪。|Tôi tự hào về tổ quốc mình.
佩服|pèifú|v|khâm phục||大家都很佩服他的勇气。|Mọi người đều khâm phục lòng can đảm của anh ấy.
崇拜|chóngbài|v|sùng bái, ngưỡng mộ||弟弟从小就崇拜这位英雄。|Em trai từ nhỏ đã ngưỡng mộ người anh hùng này.
渴望|kěwàng|v|khát khao||孩子们渴望得到父母的关爱。|Trẻ em khát khao được bố mẹ yêu thương.
盼望|pànwàng|v|mong ngóng||孩子们盼望着过年。|Bọn trẻ mong ngóng đến Tết.
期望|qīwàng|v|kỳ vọng||父母对他期望很高。|Bố mẹ kỳ vọng rất cao ở anh ấy.
向往|xiàngwǎng|v|hướng tới, ao ước||她一直向往自由的生活。|Cô ấy luôn ao ước cuộc sống tự do.
心愿|xīnyuàn|d|tâm nguyện||他最大的心愿是全家团圆。|Tâm nguyện lớn nhất của ông là cả nhà sum họp.
欲望|yùwàng|d|ham muốn||人的欲望总是难以满足。|Ham muốn của con người luôn khó thỏa mãn.
怀念|huáiniàn|v|hoài niệm, nhớ||我很怀念在北京的日子。|Tôi rất nhớ những ngày ở Bắc Kinh.
思念|sīniàn|v|nhớ nhung||他把对家人的思念写进了诗里。|Ông viết nỗi nhớ gia đình vào trong thơ.
心疼|xīnténg|v|xót, thương||看到儿子瘦了，妈妈很心疼。|Thấy con trai gầy đi, mẹ rất xót.
可怜|kělián|a|đáng thương||这只小猫真可怜。|Chú mèo con này thật đáng thương.
关爱|guān'ài|v|quan tâm yêu thương||我们应该多关爱老人。|Chúng ta nên quan tâm yêu thương người già nhiều hơn.
关怀|guānhuái|v|quan tâm, chăm lo||感谢老师对我们的关怀。|Cảm ơn thầy đã quan tâm đến chúng em.
在意|zàiyì|v|để ý, bận lòng||别在意他说的话。|Đừng để ý lời anh ấy nói.
无所谓|wúsuǒwèi|v|sao cũng được, không quan trọng|🤷|去哪儿吃我都无所谓。|Đi đâu ăn tôi cũng sao cũng được.
好感|hǎogǎn|d|thiện cảm||我对他很有好感。|Tôi rất có thiện cảm với anh ấy.
心灵|xīnlíng|d|tâm hồn||音乐能让心灵安静下来。|Âm nhạc có thể khiến tâm hồn lắng lại.
心底|xīndǐ|d|đáy lòng||我从心底感谢你。|Tôi cảm ơn bạn từ đáy lòng.
心目|xīnmù|d|trong lòng, trong mắt||在我心目中，他是最好的老师。|Trong lòng tôi, thầy là người thầy tốt nhất.
笑容|xiàoróng|d|nụ cười|😊|她的脸上总是带着笑容。|Trên mặt cô ấy lúc nào cũng nở nụ cười.
感想|gǎnxiǎng|d|cảm tưởng, cảm nghĩ||看完电影，你有什么感想？|Xem phim xong, bạn có cảm nghĩ gì?
亲密|qīnmì|a|thân mật||她们是最亲密的朋友。|Họ là đôi bạn thân thiết nhất.
心爱|xīn'ài|a|yêu quý, yêu dấu||他把心爱的玩具送给了弟弟。|Cậu bé tặng em trai món đồ chơi yêu quý.
# Tình hình và xu hướng
局面|júmiàn|d|cục diện, tình thế||现在的局面对我们有利。|Cục diện hiện nay có lợi cho chúng ta.
情形|qíngxing|d|tình hình, tình cảnh||当时的情形我还记得。|Tình cảnh lúc đó tôi vẫn còn nhớ.
气氛|qìfēn|d|không khí, bầu không khí||晚会的气氛非常热烈。|Không khí dạ hội vô cùng sôi nổi.
氛围|fēnwéi|d|bầu không khí, môi trường||这里的学习氛围很好。|Bầu không khí học tập ở đây rất tốt.
气味|qìwèi|d|mùi||房间里有一种奇怪的气味。|Trong phòng có một mùi lạ.
活力|huólì|d|sức sống||这是一座充满活力的城市。|Đây là một thành phố tràn đầy sức sống.
生命力|shēngmìnglì|d|sức sống, sinh lực||野草的生命力很强。|Cỏ dại có sức sống rất mạnh.
活跃|huóyuè|a|sôi nổi, năng động||课堂气氛十分活跃。|Không khí lớp học rất sôi nổi.
潮流|cháoliú|d|trào lưu, xu hướng||她的打扮总是跟得上潮流。|Cách ăn mặc của cô ấy luôn theo kịp xu hướng.
主流|zhǔliú|d|dòng chính, xu hướng chủ đạo||网上学习已经成为主流。|Học trực tuyến đã trở thành xu hướng chủ đạo.
倾向|qīngxiàng|d|khuynh hướng; nghiêng về||他有过度消费的倾向。|Anh ấy có khuynh hướng tiêu dùng quá mức.
前景|qiánjǐng|d|triển vọng||这个行业的前景很好。|Triển vọng ngành này rất tốt.
潜力|qiánlì|d|tiềm năng||这个年轻人很有潜力。|Chàng trai trẻ này rất có tiềm năng.
动态|dòngtài|d|động thái, tình hình mới||他每天关注市场动态。|Ngày nào anh ấy cũng theo dõi động thái thị trường.
动力|dònglì|d|động lực||孩子是她努力工作的动力。|Con là động lực để cô ấy làm việc chăm chỉ.
动机|dòngjī|d|động cơ, mục đích||他学汉语的动机是什么？|Động cơ học tiếng Trung của anh ấy là gì?
焦点|jiāodiǎn|d|tiêu điểm||这件事成了大家关注的焦点。|Việc này trở thành tiêu điểm chú ý của mọi người.
热点|rèdiǎn|d|điểm nóng||房价一直是社会热点。|Giá nhà luôn là điểm nóng xã hội.
热度|rèdù|d|độ nóng, sức hút||这个话题的热度很高。|Chủ đề này đang rất nóng.
热门|rèmén|a|hot, được ưa chuộng|🔥|计算机是热门专业。|Tin học là ngành hot.
成效|chéngxiào|d|hiệu quả||减肥已经有了明显的成效。|Việc giảm cân đã có hiệu quả rõ rệt.
效应|xiàoyìng|d|hiệu ứng||明星效应带来了很多客人。|Hiệu ứng ngôi sao mang lại nhiều khách.
代价|dàijià|d|cái giá phải trả||他为自己的错误付出了代价。|Anh ấy đã trả giá cho sai lầm của mình.
回报|huíbào|d|sự đền đáp; báo đáp||我帮你不是为了得到回报。|Tôi giúp bạn không phải để được đền đáp.
益处|yìchù|d|lợi ích||喝茶对身体有很多益处。|Uống trà có nhiều lợi ích cho cơ thể.
用处|yòngchù|d|công dụng, tác dụng||这个旧箱子还有用处。|Cái hộp cũ này vẫn còn dùng được.
荣誉|róngyù|d|vinh dự||这是全体员工的荣誉。|Đây là vinh dự của toàn thể nhân viên.
名气|míngqi|d|tiếng tăm||这家饭店在当地很有名气。|Nhà hàng này rất có tiếng ở địa phương.
趣味|qùwèi|d|sự thú vị, hứng thú||他讲课很有趣味。|Thầy giảng bài rất thú vị.
# Bản chất và yếu tố
核心|héxīn|d|hạt nhân, cốt lõi||这是问题的核心。|Đây là cốt lõi của vấn đề.
重心|zhòngxīn|d|trọng tâm||他把生活的重心放在孩子身上。|Anh ấy đặt trọng tâm cuộc sống vào con.
实质|shízhì|d|thực chất||我们要看到问题的实质。|Chúng ta phải nhìn thấy thực chất của vấn đề.
特性|tèxìng|d|đặc tính||每种材料都有自己的特性。|Mỗi loại vật liệu đều có đặc tính riêng.
要素|yàosù|d|yếu tố||时间和地点是故事的基本要素。|Thời gian và địa điểm là yếu tố cơ bản của câu chuyện.
形态|xíngtài|d|hình thái||水有三种形态。|Nước có ba hình thái.
构造|gòuzào|d|cấu tạo||人体的构造非常复杂。|Cấu tạo cơ thể người vô cùng phức tạp.
部位|bùwèi|d|bộ phận, vị trí (cơ thể)||请指出疼痛的部位。|Hãy chỉ chỗ bị đau.
前提|qiántí|d|tiền đề, điều kiện tiên quyết||信任是合作的前提。|Tin tưởng là tiền đề của hợp tác.
前者|qiánzhě|d|cái trước, người trước||茶和咖啡，我更喜欢前者。|Trà và cà phê, tôi thích cái trước hơn.
后者|hòuzhě|d|cái sau, người sau||城市和农村，她选择了后者。|Thành phố và nông thôn, cô ấy chọn cái sau.
差异|chāyì|d|sự khác biệt||两国文化差异很大。|Văn hóa hai nước khác biệt rất lớn.
缺陷|quēxiàn|d|khiếm khuyết, lỗi||这个产品的设计有缺陷。|Thiết kế của sản phẩm này có lỗi.
难点|nándiǎn|d|điểm khó||声调是学汉语的难点。|Thanh điệu là điểm khó khi học tiếng Trung.
途径|tújìng|d|con đường, cách thức||交流是解决矛盾的好途径。|Trao đổi là cách tốt để giải quyết mâu thuẫn.
渠道|qúdào|d|kênh, nguồn||你可以通过官方渠道购买。|Bạn có thể mua qua kênh chính thức.
间隔|jiàngé|d|khoảng cách, quãng cách||两次吃药的间隔是六小时。|Khoảng cách giữa hai lần uống thuốc là sáu tiếng.
方方面面|fāngfāngmiànmiàn|d|mọi mặt||网络影响着生活的方方面面。|Mạng ảnh hưởng đến mọi mặt đời sống.
街头|jiētóu|d|đầu phố, trên đường phố|🏙️|街头有很多表演的艺人。|Trên phố có nhiều nghệ sĩ biểu diễn.
举动|jǔdòng|d|hành động, cử chỉ||他的举动让大家很惊讶。|Hành động của anh ấy khiến mọi người kinh ngạc.
例外|lìwài|d|ngoại lệ||人人都要遵守规定，没有例外。|Ai cũng phải tuân thủ quy định, không có ngoại lệ.
本身|běnshēn|r|bản thân (sự vật)||这件事本身并不复杂。|Bản thân việc này không hề phức tạp.
正面|zhèngmiàn|d|mặt trước; tích cực||请把照片贴在表格的正面。|Hãy dán ảnh vào mặt trước của biểu mẫu.
负面|fùmiàn|a|tiêu cực||这个消息带来了负面影响。|Tin này gây ảnh hưởng tiêu cực.
极端|jíduān|a|cực đoan; cực điểm||他的想法太极端了。|Suy nghĩ của anh ấy cực đoan quá.
常规|chángguī|a|thông thường, thường quy||这只是常规检查，不用担心。|Đây chỉ là kiểm tra thông thường, đừng lo.
常温|chángwēn|d|nhiệt độ thường||这种药可以常温保存。|Thuốc này bảo quản được ở nhiệt độ thường.
通用|tōngyòng|v|dùng chung, thông dụng||这张卡全国通用。|Thẻ này dùng được trên cả nước.
专用|zhuānyòng|v|chuyên dùng||这是残疾人专用停车位。|Đây là chỗ đỗ xe dành riêng cho người khuyết tật.
备用|bèiyòng|v|dự phòng||我多带了一把备用钥匙。|Tôi mang thêm một chìa khóa dự phòng.
伴随|bànsuí|v|đi kèm, theo cùng||机会总是伴随着挑战。|Cơ hội luôn đi kèm thách thức.
相连|xiānglián|v|nối liền nhau||两座岛由一座桥相连。|Hai hòn đảo nối với nhau bằng một cây cầu.
相应|xiāngyìng|a|tương ứng||我们会采取相应的措施。|Chúng tôi sẽ có biện pháp tương ứng.
对应|duìyìng|v|đối ứng, tương ứng||请找出图片对应的词语。|Hãy tìm từ tương ứng với bức tranh.
对立|duìlì|v|đối lập||他们俩的观点完全对立。|Quan điểm hai người họ hoàn toàn đối lập.
局限|júxiàn|v|giới hạn, hạn hẹp||学习不应该局限在课堂上。|Học tập không nên giới hạn trong lớp học.
限|xiàn|v|giới hạn||电梯限坐十二人。|Thang máy giới hạn mười hai người.
限于|xiànyú|v|giới hạn ở, do hạn chế||这个优惠只限于新用户。|Ưu đãi này chỉ dành cho người dùng mới.
属|shǔ|v|thuộc; cầm tinh (con giáp)|🐉|我属龙，你属什么？|Tôi tuổi Thìn, bạn tuổi gì?
命名|mìngmíng|v|đặt tên||这座桥是用他的名字命名的。|Cây cầu này được đặt theo tên ông.
闻名|wénmíng|v|nổi tiếng||这里的瓷器闻名世界。|Đồ sứ nơi đây nổi tiếng thế giới.
出名|chūmíng|a|nổi tiếng||他因为一首歌出名了。|Anh ấy nổi tiếng nhờ một bài hát.
相传|xiāngchuán|v|tương truyền||相传他活了一百多岁。|Tương truyền ông sống hơn một trăm tuổi.
众所周知|zhòngsuǒzhōuzhī|e|ai cũng biết||众所周知，抽烟有害健康。|Ai cũng biết hút thuốc có hại cho sức khỏe.
# Mức độ và tính chất
极为|jíwéi|f|vô cùng, hết sức||这个决定极为重要。|Quyết định này vô cùng quan trọng.
较为|jiàowéi|f|tương đối||这种方法较为简单。|Phương pháp này tương đối đơn giản.
特|tè|f|đặc biệt, rất (khẩu ngữ)||这家店的牛肉特好吃。|Thịt bò quán này cực ngon.
显著|xiǎnzhù|a|rõ rệt, đáng kể||他的成绩有了显著提高。|Thành tích của cậu ấy cải thiện rõ rệt.
剧烈|jùliè|a|dữ dội, mạnh||刚吃完饭不能剧烈运动。|Vừa ăn xong không được vận động mạnh.
恶劣|èliè|a|tồi tệ, khắc nghiệt||天气恶劣，飞机不能起飞。|Thời tiết xấu, máy bay không cất cánh được.
异常|yìcháng|a|bất thường; vô cùng||机器发出了异常的声音。|Máy phát ra âm thanh bất thường.
罕见|hǎnjiàn|a|hiếm thấy||这是一种罕见的疾病。|Đây là một căn bệnh hiếm gặp.
平凡|píngfán|a|bình thường, giản dị||他在平凡的岗位上做出了成绩。|Anh ấy lập thành tích ở cương vị bình thường.
漫长|màncháng|a|dài đằng đẵng||漫长的冬天终于过去了。|Mùa đông dài đằng đẵng cuối cùng đã qua.
繁忙|fánmáng|a|bận rộn||这是全国最繁忙的机场。|Đây là sân bay bận rộn nhất cả nước.
沉重|chénzhòng|a|nặng nề||他的心情十分沉重。|Lòng anh ấy vô cùng nặng trĩu.
艰难|jiānnán|a|gian nan||他们度过了一段艰难的日子。|Họ đã trải qua một quãng ngày gian nan.
艰辛|jiānxīn|a|gian khổ, vất vả||创业的过程非常艰辛。|Quá trình khởi nghiệp vô cùng vất vả.
迫切|pòqiè|a|bức thiết, cấp bách||我们迫切需要新的人才。|Chúng tôi rất cần nhân tài mới.
急切|jíqiè|a|nóng lòng, gấp gáp||他急切地想知道结果。|Anh ấy nóng lòng muốn biết kết quả.
切实|qièshí|a|thiết thực||政府要切实解决人民的困难。|Chính phủ phải giải quyết thiết thực khó khăn của người dân.
首要|shǒuyào|a|hàng đầu, quan trọng nhất||安全是首要的问题。|An toàn là vấn đề hàng đầu.
至关重要|zhìguān-zhòngyào|e|cực kỳ quan trọng||睡眠对健康至关重要。|Giấc ngủ cực kỳ quan trọng với sức khỏe.
适度|shìdù|a|vừa phải, đúng mức||适度运动有利健康。|Vận động vừa phải có lợi cho sức khỏe.
适宜|shìyí|a|thích hợp||这里的气候适宜居住。|Khí hậu ở đây thích hợp để sống.
恰当|qiàdàng|a|thích đáng, phù hợp||这个词用得不恰当。|Từ này dùng không phù hợp.
可行|kěxíng|a|khả thi||你的计划完全可行。|Kế hoạch của bạn hoàn toàn khả thi.
片面|piànmiàn|a|phiến diện||这种看法太片面了。|Cách nhìn này quá phiến diện.
间接|jiànjiē|a|gián tiếp||他间接地影响了我的决定。|Anh ấy gián tiếp ảnh hưởng đến quyết định của tôi.
被动|bèidòng|a|bị động||学习不能太被动。|Học tập không thể quá bị động.
人为|rénwéi|a|do con người gây ra||这次火灾是人为造成的。|Vụ hỏa hoạn này do con người gây ra.
外来|wàilái|a|từ ngoài đến, ngoại lai||这座城市有很多外来人口。|Thành phố này có nhiều dân nhập cư.
现存|xiàncún|v|hiện còn||这是现存最古老的塔。|Đây là ngọn tháp cổ nhất hiện còn.
原始|yuánshǐ|a|nguyên thủy, ban đầu||请保存好原始文件。|Hãy giữ kỹ tài liệu gốc.
上述|shàngshù|a|nêu trên||请根据上述材料回答问题。|Hãy trả lời câu hỏi theo tài liệu nêu trên.
浓厚|nónghòu|a|đậm đà, sâu đậm||他对历史有浓厚的兴趣。|Anh ấy có hứng thú sâu sắc với lịch sử.
严|yán|a|nghiêm, chặt||这所学校管得很严。|Trường này quản lý rất nghiêm.
狠|hěn|a|tàn nhẫn, mạnh tay||他对自己特别狠。|Anh ấy rất khắt khe với bản thân.
险|xiǎn|a|hiểm trở; suýt nữa||这条山路又窄又险。|Đường núi này vừa hẹp vừa hiểm trở.
难免|nánmiǎn|a|khó tránh khỏi||刚开始工作，难免会出错。|Mới bắt đầu làm việc, khó tránh khỏi sai sót.
勉强|miǎnqiǎng|a|miễn cưỡng, gượng ép||他勉强笑了笑。|Anh ấy gượng cười.
为难|wéinán|a|khó xử; làm khó||这件事让我很为难。|Việc này làm tôi rất khó xử.
饥饿|jī'è|a|đói|🍽️|世界上还有很多人在忍受饥饿。|Trên thế giới vẫn còn nhiều người chịu đói.
呆|dāi|a|ngây ra, đờ đẫn||他听到消息以后呆住了。|Nghe tin xong anh ấy ngây người ra.
落后|luòhòu|a|lạc hậu; tụt lại||这里的设备比较落后。|Thiết bị ở đây khá lạc hậu.
一模一样|yìmú-yíyàng|e|giống hệt nhau|👯|这对姐妹长得一模一样。|Hai chị em này trông giống hệt nhau.
初步|chūbù|a|sơ bộ, bước đầu||这只是初步的计划。|Đây chỉ là kế hoạch sơ bộ.
母|mǔ|a|(động vật) cái; mẹ||这是一只母鸡。|Đây là một con gà mái.
# Phó từ và ngữ khí
明明|míngmíng|f|rõ ràng là||明明是你错了，为什么怪我？|Rõ ràng là bạn sai, sao lại trách tôi?
毫不|háo bù|e|không hề||他毫不犹豫地答应了。|Anh ấy đồng ý không hề do dự.
毫无|háo wú|e|không có chút nào||他对这件事毫无兴趣。|Anh ấy không có chút hứng thú nào với việc này.
未必|wèibì|f|chưa chắc, không hẳn||贵的东西未必好。|Đồ đắt chưa chắc đã tốt.
无疑|wúyí|v|không nghi ngờ gì||这无疑是最好的选择。|Đây chắc chắn là lựa chọn tốt nhất.
不禁|bùjīn|f|không kìm được||听到这首歌，她不禁哭了。|Nghe bài hát này, cô ấy không kìm được bật khóc.
恰好|qiàhǎo|f|vừa vặn, vừa đúng lúc||我到的时候，他恰好在家。|Lúc tôi đến, anh ấy vừa đúng ở nhà.
恰恰|qiàqià|f|đúng là, vừa đúng||结果恰恰相反。|Kết quả lại hoàn toàn ngược lại.
白白|báibái|f|phí công, uổng||我们白白浪费了一天。|Chúng tôi phí mất cả một ngày.
处处|chùchù|f|khắp nơi, mọi chỗ||春天的公园处处都是花。|Công viên mùa xuân đâu đâu cũng là hoa.
遍地|biàndì|f|khắp nơi trên mặt đất||这里遍地都是野花。|Nơi đây khắp nơi là hoa dại.
常年|chángnián|f|quanh năm||山顶常年有雪。|Đỉnh núi quanh năm có tuyết.
大都|dàdū|f|phần lớn||来这里的大都是年轻人。|Đến đây phần lớn là người trẻ.
大致|dàzhì|f|đại khái, xấp xỉ||我大致明白了你的意思。|Tôi đại khái hiểu ý bạn rồi.
一律|yílǜ|f|nhất loạt, đều||所有商品一律八折。|Tất cả hàng hóa đồng loạt giảm 20%.
凡是|fánshì|f|phàm là, hễ là||凡是学过的词，他都记得。|Hễ từ nào đã học là cậu ấy đều nhớ.
优先|yōuxiān|v|ưu tiên||请让老人优先上车。|Xin nhường người già lên xe trước.
原本|yuánběn|f|vốn dĩ, ban đầu||我原本打算今天去的。|Tôi vốn định đi hôm nay.
干脆|gāncuì|f|dứt khoát, thôi thì||下雨了，我们干脆别出去了。|Mưa rồi, thôi thì chúng ta đừng ra ngoài nữa.
倒是|dàoshì|f|ngược lại thì, đúng là||这个主意倒是不错。|Ý này kể ra cũng hay đấy.
总算|zǒngsuàn|f|cuối cùng cũng||等了两个小时，车总算来了。|Đợi hai tiếng, cuối cùng xe cũng đến.
算是|suànshì|f|coi như là||他算是我们班最高的了。|Cậu ấy coi như cao nhất lớp tôi rồi.
算了|suànle|v|thôi, bỏ đi||算了，别跟他生气了。|Thôi bỏ đi, đừng giận anh ấy nữa.
得了|déle|v|được rồi, thôi đi||得了，别再说了。|Thôi được rồi, đừng nói nữa.
得以|déyǐ|v|nhờ đó mà được||在大家的帮助下，他的梦想得以实现。|Nhờ mọi người giúp, ước mơ của anh ấy được thực hiện.
只得|zhǐdé|f|đành phải||车坏了，我们只得走路回家。|Xe hỏng rồi, chúng tôi đành đi bộ về nhà.
只顾|zhǐgù|f|chỉ mải||他只顾玩手机，忘了吃饭。|Anh ấy chỉ mải chơi điện thoại, quên ăn cơm.
好容易|hǎoróngyì|a|mãi mới, khó khăn lắm mới||我好容易才找到这本书。|Khó khăn lắm tôi mới tìm được quyển sách này.
好不|hǎobù|f|rất, biết bao||过年的时候，街上好不热闹。|Dịp Tết, phố xá thật là nhộn nhịp.
被迫|bèipò|f|bị buộc phải||因为生病，他被迫放弃了比赛。|Vì ốm, anh ấy buộc phải bỏ cuộc thi.
看似|kànsì|v|trông có vẻ||这个问题看似简单，其实很难。|Vấn đề này trông đơn giản nhưng thật ra rất khó.
犹如|yóurú|v|giống như||这里的风光犹如图画。|Phong cảnh nơi đây như tranh vẽ.
不已|bùyǐ|v|không ngừng, vô cùng||听到这个消息，他激动不已。|Nghe tin này, anh ấy vô cùng xúc động.
不成|bùchéng|v|không được, không xong||难道你怕他不成？|Chẳng lẽ bạn sợ anh ta sao?
不宜|bùyí|v|không nên, không thích hợp||饭后不宜马上运动。|Sau khi ăn không nên vận động ngay.
不至于|búzhìyú|v|không đến mức||这是小事，不至于生气吧。|Chuyện nhỏ mà, không đến mức phải giận chứ.
肯|kěn|v|chịu, bằng lòng||他不肯告诉我真相。|Anh ấy không chịu nói cho tôi sự thật.
乐于|lèyú|v|sẵn lòng, vui vẻ||他总是乐于帮助别人。|Anh ấy luôn sẵn lòng giúp người khác.
易于|yìyú|v|dễ||这种药易于吸收。|Thuốc này dễ hấp thu.
嫌|xián|v|chê||他嫌这儿太吵，搬走了。|Anh ấy chê chỗ này ồn quá nên dọn đi rồi.
显|xiǎn|v|tỏ ra, trông có vẻ||你穿这件衣服显年轻。|Bạn mặc chiếc áo này trông trẻ ra.
理|lǐ|v|để ý, đoái hoài; lý lẽ||他生气了，不理我。|Anh ấy giận rồi, không thèm để ý tôi.
染|rǎn|v|nhuộm; nhiễm|💇|她把头发染成了红色。|Cô ấy nhuộm tóc màu đỏ.
制|zhì|v|chế tạo, làm; chế độ||这个塔是用铜制的。|Ngọn tháp này được làm bằng đồng.
免|miǎn|v|miễn, tránh||学生参观免票。|Học sinh tham quan được miễn vé.
归|guī|v|về, trở về; thuộc về||这些钱归你。|Số tiền này thuộc về bạn.
刺|cì|v|đâm, chích; cái gai|🌵|小心，花上有刺。|Cẩn thận, trên hoa có gai.
下线|xiàxiàn|v|thoát mạng, ngoại tuyến|⚫|太晚了，我要下线了。|Muộn quá rồi, tôi thoát mạng đây.
加以|jiāyǐ|v|tiến hành, thêm vào||这个问题需要加以解决。|Vấn đề này cần được giải quyết.
尽|jìn|v|dốc hết; hết||他尽了最大的努力。|Anh ấy đã dốc hết sức mình.
多亏|duōkuī|v|may nhờ||多亏你提醒，我差点儿忘了。|May nhờ bạn nhắc, suýt nữa tôi quên.
# Liên từ và trợ từ
不料|búliào|c|không ngờ||我们正要出门，不料下起了大雨。|Chúng tôi sắp ra ngoài, không ngờ trời đổ mưa to.
除非|chúfēi|c|trừ phi||除非下雨，他每天都跑步。|Trừ phi trời mưa, ngày nào anh ấy cũng chạy bộ.
即便|jíbiàn|c|cho dù||即便很忙，他也会给家里打电话。|Cho dù rất bận, anh ấy vẫn gọi điện về nhà.
就算|jiùsuàn|c|dù cho||就算失败了，我也不后悔。|Dù có thất bại, tôi cũng không hối hận.
虽|suī|c|tuy||房间虽小，但很舒服。|Phòng tuy nhỏ nhưng rất thoải mái.
要么|yàome|c|hoặc là||要么你去，要么我去。|Hoặc là bạn đi, hoặc là tôi đi.
与其|yǔqí|c|thà ... còn hơn, thay vì||与其在家等，不如去找他。|Thay vì ở nhà đợi, chi bằng đi tìm anh ấy.
以便|yǐbiàn|c|để, để tiện||请留下电话，以便联系。|Xin để lại số điện thoại để tiện liên hệ.
以免|yǐmiǎn|c|để tránh||早一点儿出门，以免迟到。|Ra khỏi nhà sớm để tránh bị muộn.
进而|jìn'ér|c|tiến thêm bước nữa, từ đó||先学好发音，进而提高口语水平。|Học tốt phát âm trước, từ đó nâng cao khả năng nói.
为此|wèicǐ|c|vì điều này||他想出国留学，为此努力学习外语。|Anh ấy muốn du học, vì vậy nỗ lực học ngoại ngữ.
为何|wèihé|f|vì sao||你为何不早说？|Vì sao bạn không nói sớm?
之所以|zhīsuǒyǐ|c|sở dĩ||他之所以成功，是因为他很努力。|Sở dĩ anh ấy thành công là vì rất nỗ lực.
则|zé|c|thì, lại (văn viết)||姐姐喜欢安静，妹妹则喜欢热闹。|Chị thích yên tĩnh, còn em thì thích náo nhiệt.
因|yīn|p|vì, do||比赛因雨取消了。|Trận đấu bị hủy vì mưa.
于|yú|p|ở, vào, tại (văn viết)||他出生于一九九八年。|Anh ấy sinh năm 1998.
趁|chèn|p|nhân lúc||趁天气好，我们出去走走吧。|Nhân lúc trời đẹp, chúng ta ra ngoài đi dạo đi.
至于|zhìyú|p|còn về, đến mức||至于去不去，你自己决定。|Còn chuyện đi hay không, bạn tự quyết.
出于|chūyú|v|xuất phát từ||他这样做是出于好心。|Anh ấy làm vậy là xuất phát từ lòng tốt.
持久|chíjiǔ|a|lâu bền||这种香水的香味很持久。|Mùi hương nước hoa này rất bền.
也好|yěhǎo|u|cũng được; dù ... cũng vậy||你去也好，不去也好，我都没意见。|Bạn đi cũng được, không đi cũng được, tôi không có ý kiến.
啦|la|u|rồi, nhé (了 + 啊)||太好啦！我们赢啦！|Tuyệt quá! Chúng ta thắng rồi!
嘛|ma|u|mà (chỉ điều hiển nhiên)||别生气嘛，我是开玩笑的。|Đừng giận mà, tôi chỉ đùa thôi.
哇|wā|e|oa, chà|🤩|哇，好漂亮啊！|Oa, đẹp quá!
嘿|hēi|e|này, ê|👋|嘿，好久不见！|Này, lâu quá không gặp!
# Bộ phận cơ thể và giác quan
脑袋|nǎodai|d|cái đầu|🧠|他摸了摸孩子的脑袋。|Anh ấy xoa đầu đứa bé.
脑子|nǎozi|d|óc, đầu óc|🧠|他脑子很聪明。|Đầu óc anh ấy rất thông minh.
头脑|tóunǎo|d|đầu óc, trí óc||遇到问题要保持头脑冷静。|Gặp vấn đề phải giữ đầu óc bình tĩnh.
面部|miànbù|d|khuôn mặt, phần mặt||他的面部受伤了。|Mặt anh ấy bị thương.
眉毛|méimao|d|lông mày|🤨|她的眉毛又黑又浓。|Lông mày cô ấy vừa đen vừa rậm.
胡子|húzi|d|râu|🧔|爷爷的胡子都白了。|Râu ông bạc trắng cả rồi.
舌头|shétou|d|lưỡi|👅|医生让我伸出舌头。|Bác sĩ bảo tôi thè lưỡi ra.
嗓子|sǎngzi|d|cổ họng, giọng|🗣️|我嗓子疼，说不出声音来。|Tôi đau họng, nói không ra tiếng.
口腔|kǒuqiāng|d|khoang miệng|🦷|要注意口腔健康。|Phải chú ý sức khỏe răng miệng.
脖子|bózi|d|cổ|🧣|他脖子上围着一条红围巾。|Cổ anh ấy quàng một chiếc khăn đỏ.
颈椎|jǐngzhuī|d|đốt sống cổ|🦴|长时间低头对颈椎不好。|Cúi đầu lâu không tốt cho đốt sống cổ.
肩膀|jiānbǎng|d|vai|🤷|他轻轻拍了拍我的肩膀。|Anh ấy vỗ nhẹ vai tôi.
手臂|shǒubì|d|cánh tay|💪|他的手臂很有力。|Cánh tay anh ấy rất khỏe.
胸|xiōng|d|ngực||他感到胸口有点儿疼。|Anh ấy thấy ngực hơi đau.
心脏|xīnzàng|d|tim|🫀|运动对心脏有好处。|Vận động tốt cho tim.
肺|fèi|d|phổi|🫁|抽烟会伤害肺。|Hút thuốc làm hại phổi.
肝|gān|d|gan||喝酒太多会伤肝。|Uống rượu quá nhiều sẽ hại gan.
肠|cháng|d|ruột||他的肠胃不太好。|Đường ruột dạ dày của anh ấy không tốt lắm.
骨头|gǔtou|d|xương|🦴|小狗在吃骨头。|Chú chó đang gặm xương.
皮|pí|d|da, vỏ|🍌|苹果皮也有营养。|Vỏ táo cũng có dinh dưỡng.
神经|shénjīng|d|thần kinh||他的神经一直很紧张。|Thần kinh anh ấy lúc nào cũng căng thẳng.
血管|xuèguǎn|d|mạch máu|🩸|老人的血管比较脆弱。|Mạch máu của người già khá yếu.
血液|xuèyè|d|máu|🩸|医生检查了他的血液。|Bác sĩ đã xét nghiệm máu của anh ấy.
血型|xuèxíng|d|nhóm máu|🩸|你是什么血型？|Bạn nhóm máu gì?
血压|xuèyā|d|huyết áp|🩺|爷爷每天都要量血压。|Ngày nào ông cũng phải đo huyết áp.
细胞|xìbāo|d|tế bào|🔬|人体有无数个细胞。|Cơ thể người có vô số tế bào.
基因|jīyīn|d|gen|🧬|孩子的基因来自父母。|Gen của con đến từ bố mẹ.
视力|shìlì|d|thị lực|👁️|长时间看电脑会影响视力。|Nhìn máy tính lâu ảnh hưởng đến thị lực.
视觉|shìjué|d|thị giác||这部电影的视觉效果非常好。|Hiệu ứng hình ảnh của bộ phim này rất tốt.
听觉|tīngjué|d|thính giác|👂|狗的听觉比人好。|Thính giác của chó tốt hơn người.
味觉|wèijué|d|vị giác|👅|感冒会影响味觉。|Cảm cúm ảnh hưởng đến vị giác.
本能|běnnéng|d|bản năng||保护孩子是母亲的本能。|Bảo vệ con là bản năng của người mẹ.
身心|shēnxīn|d|thể xác và tinh thần||运动有益于身心健康。|Vận động có ích cho sức khỏe thể chất và tinh thần.
一身|yìshēn|d|cả người; một bộ (đồ)||他跑得一身汗。|Anh ấy chạy đến ướt đẫm mồ hôi.
模样|múyàng|d|dáng vẻ, diện mạo||他还是以前的模样。|Anh ấy vẫn dáng vẻ như xưa.
外表|wàibiǎo|d|vẻ ngoài||不要只看人的外表。|Đừng chỉ nhìn vẻ ngoài của con người.
强壮|qiángzhuàng|a|cường tráng|💪|他身体很强壮，很少生病。|Anh ấy rất khỏe mạnh, hiếm khi ốm.
肥胖|féipàng|a|béo phì||肥胖会带来很多疾病。|Béo phì kéo theo nhiều bệnh tật.
肥|féi|a|béo, mỡ; rộng (quần áo)||这块肉太肥了，我不爱吃。|Miếng thịt này mỡ quá, tôi không thích ăn.
化妆|huàzhuāng|v|trang điểm|💄|她每天化妆要半个小时。|Mỗi ngày cô ấy trang điểm mất nửa tiếng.
# Bệnh tật và chữa trị
症状|zhèngzhuàng|d|triệu chứng||你有什么症状？|Bạn có triệu chứng gì?
病毒|bìngdú|d|vi rút|🦠|这种病毒传染得很快。|Loại vi rút này lây rất nhanh.
细菌|xìjūn|d|vi khuẩn|🦠|手机上有很多细菌。|Trên điện thoại có rất nhiều vi khuẩn.
传染|chuánrǎn|v|lây nhiễm|😷|感冒会传染给别人。|Cảm cúm có thể lây cho người khác.
传染病|chuánrǎnbìng|d|bệnh truyền nhiễm|🦠|春天是传染病的高峰期。|Mùa xuân là cao điểm của bệnh truyền nhiễm.
感染|gǎnrǎn|v|nhiễm (bệnh); lây (cảm xúc)||伤口感染了，要去医院。|Vết thương nhiễm trùng rồi, phải đi viện.
发炎|fāyán|v|viêm||我的嗓子发炎了。|Họng tôi bị viêm rồi.
炎症|yánzhèng|d|chứng viêm||这种药可以治疗炎症。|Thuốc này có thể trị viêm.
肺炎|fèiyán|d|viêm phổi|🫁|他得了肺炎，住院了。|Anh ấy bị viêm phổi, nhập viện rồi.
发病|fābìng|v|phát bệnh||他半夜突然发病。|Nửa đêm anh ấy đột nhiên phát bệnh.
患|huàn|v|mắc (bệnh)||他患有严重的心脏病。|Ông mắc bệnh tim nặng.
肿|zhǒng|v|sưng|🦵|我的脚肿了，不能走路。|Chân tôi sưng rồi, không đi được.
痒|yǎng|a|ngứa|🦟|被虫子咬了，特别痒。|Bị côn trùng cắn, ngứa lắm.
晕|yūn|a|chóng mặt, choáng; ngất|😵|我头有点儿晕。|Tôi hơi chóng mặt.
晕车|yùnchē|v|say xe|🤢|她一坐车就晕车。|Cứ ngồi xe là cô ấy say xe.
恶心|ěxin|a|buồn nôn; ghê tởm|🤮|我觉得有点儿恶心，想吐。|Tôi thấy hơi buồn nôn, muốn ói.
吐|tù|v|nôn; (tǔ) nhổ|🤮|他喝多了，吐了好几次。|Anh ấy uống nhiều quá, nôn mấy lần liền.
中暑|zhòngshǔ|v|say nắng|🥵|天太热，小心中暑。|Trời nóng quá, cẩn thận say nắng.
中毒|zhòngdú|v|trúng độc, ngộ độc|☠️|他们吃了坏东西，中毒了。|Họ ăn phải đồ hỏng nên bị ngộ độc.
毒|dú|d|độc, chất độc|☠️|这种花有毒，别碰。|Loại hoa này có độc, đừng chạm vào.
近视|jìnshì|a|cận thị|👓|现在近视的学生越来越多。|Bây giờ học sinh cận thị ngày càng nhiều.
残疾|cánjí|d|khuyết tật|♿|他虽然身有残疾，但很乐观。|Tuy bị khuyết tật nhưng anh ấy rất lạc quan.
轮椅|lúnyǐ|d|xe lăn|🦽|奶奶出门要坐轮椅。|Bà ra ngoài phải ngồi xe lăn.
伤口|shāngkǒu|d|vết thương|🩹|护士给他清洗伤口。|Y tá rửa vết thương cho anh ấy.
损伤|sǔnshāng|v|tổn thương, làm hại||运动不当会损伤身体。|Vận động không đúng cách sẽ hại cơ thể.
疲劳|píláo|a|mệt mỏi|😫|疲劳的时候不要开车。|Đừng lái xe khi mệt mỏi.
不适|búshì|a|khó chịu, không khỏe||如果感到不适，请马上停药。|Nếu thấy khó chịu, hãy ngừng thuốc ngay.
外科|wàikē|d|ngoại khoa|🏥|他是一名外科医生。|Anh ấy là bác sĩ ngoại khoa.
内科|nèikē|d|nội khoa|🏥|发烧应该看内科。|Sốt thì nên khám nội khoa.
儿科|érkē|d|khoa nhi|🧸|孩子生病要去儿科。|Trẻ ốm phải đến khoa nhi.
急救|jíjiù|v|sơ cứu, cấp cứu|⛑️|他学过急救知识。|Anh ấy từng học kiến thức sơ cứu.
康复|kāngfù|v|bình phục|🌿|祝你早日康复！|Chúc bạn sớm bình phục!
防治|fángzhì|v|phòng chống và điều trị||大家要重视传染病的防治。|Mọi người phải coi trọng việc phòng trị bệnh truyền nhiễm.
消毒|xiāodú|v|khử trùng|🧴|用酒精给手消毒。|Dùng cồn khử trùng tay.
酒精|jiǔjīng|d|cồn|🧪|酒精可以杀死细菌。|Cồn có thể diệt vi khuẩn.
服用|fúyòng|v|uống (thuốc)|💊|这种药每天服用三次。|Thuốc này mỗi ngày uống ba lần.
服|fú|v|uống (thuốc); phục||这种药要饭后服。|Thuốc này phải uống sau khi ăn.
医药|yīyào|d|y dược|💊|他在一家医药公司上班。|Anh ấy làm ở một công ty dược.
功效|gōngxiào|d|công hiệu, tác dụng||这种茶有减肥的功效。|Loại trà này có tác dụng giảm cân.
按摩|ànmó|v|mát xa|💆|累了可以去按摩一下。|Mệt thì có thể đi mát xa một chút.
保健|bǎojiàn|v|chăm sóc sức khỏe||老年人应该注意保健。|Người cao tuổi nên chú ý chăm sóc sức khỏe.
免疫|miǎnyì|v|miễn dịch|🛡️|睡眠好，免疫力才会强。|Ngủ tốt thì sức miễn dịch mới mạnh.
减压|jiǎnyā|v|giảm căng thẳng|🧘|听音乐是减压的好方法。|Nghe nhạc là cách giảm căng thẳng tốt.
维生素|wéishēngsù|d|vitamin|🍊|水果含有丰富的维生素。|Trái cây chứa nhiều vitamin.
蛋白质|dànbáizhì|d|chất đạm, protein|🥚|鸡蛋含有很多蛋白质。|Trứng gà có nhiều chất đạm.
脂肪|zhīfáng|d|chất béo, mỡ||这种牛奶不含脂肪。|Loại sữa này không chứa chất béo.
能量|néngliàng|d|năng lượng|⚡|早饭给我们带来一天的能量。|Bữa sáng mang lại năng lượng cho cả ngày.
发育|fāyù|v|phát triển (cơ thể)||孩子正在发育，要多喝牛奶。|Trẻ đang tuổi phát triển, phải uống nhiều sữa.
遗传|yíchuán|v|di truyền|🧬|这种病会遗传给孩子。|Bệnh này có thể di truyền cho con.
# Ẩm thực
食欲|shíyù|d|sự thèm ăn|😋|天太热，我没有食欲。|Trời nóng quá, tôi không thèm ăn.
胃口|wèikǒu|d|khẩu vị, sự ngon miệng||他今天胃口很好，吃了两碗饭。|Hôm nay anh ấy ăn rất ngon miệng, ăn hai bát cơm.
可口|kěkǒu|a|ngon miệng|😋|妈妈做的菜非常可口。|Món mẹ nấu rất ngon miệng.
口感|kǒugǎn|d|cảm giác khi ăn, độ ngon||这种面包口感很软。|Loại bánh mì này ăn rất mềm.
清淡|qīngdàn|a|thanh đạm||生病时要吃清淡一点儿。|Khi ốm nên ăn thanh đạm một chút.
脆|cuì|a|giòn||这种苹果又脆又甜。|Loại táo này vừa giòn vừa ngọt.
地道|dìdao|a|chính gốc, chuẩn vị||这家店的北京菜很地道。|Món Bắc Kinh ở quán này rất chuẩn vị.
品尝|pǐncháng|v|nếm, thưởng thức|👅|欢迎大家品尝当地美食。|Mời mọi người thưởng thức món ngon địa phương.
用餐|yòngcān|v|dùng bữa|🍽️|酒店的用餐时间是早上七点到九点。|Giờ dùng bữa của khách sạn là từ 7 đến 9 giờ sáng.
套餐|tàocān|d|suất ăn, combo|🍱|我要一份牛肉套餐。|Cho tôi một suất thịt bò.
家常|jiācháng|d|(món) cơm nhà, thường ngày|🥘|我最喜欢吃家常菜。|Tôi thích nhất là món cơm nhà.
粥|zhōu|d|cháo|🥣|早上喝一碗热粥很舒服。|Buổi sáng ăn một bát cháo nóng rất dễ chịu.
粽子|zòngzi|d|bánh ú, bánh chưng (kiểu Trung Quốc)|🫔|奶奶包的粽子特别香。|Bánh ú bà gói thơm đặc biệt.
汤圆|tāngyuán|d|bánh trôi nước|🍡|元宵节要吃汤圆。|Tết Nguyên tiêu phải ăn bánh trôi.
元宵|yuánxiāo|d|bánh trôi; rằm tháng Giêng|🏮|北方人喜欢吃元宵。|Người miền Bắc thích ăn bánh trôi.
香肠|xiāngcháng|d|xúc xích, lạp xưởng|🌭|这种香肠可以直接吃。|Loại xúc xích này ăn liền được.
薯片|shǔpiàn|d|khoai tây chiên lát, snack khoai|🥔|他一边看电影一边吃薯片。|Anh ấy vừa xem phim vừa ăn snack khoai.
糖果|tángguǒ|d|kẹo|🍬|孩子们最喜欢糖果。|Trẻ con thích kẹo nhất.
花生|huāshēng|d|lạc, đậu phộng|🥜|我对花生过敏。|Tôi bị dị ứng lạc.
辣椒|làjiāo|d|ớt|🌶️|这个菜放了很多辣椒。|Món này cho rất nhiều ớt.
酱|jiàng|d|tương, sốt||吃饺子时可以放一点儿辣椒酱。|Ăn sủi cảo có thể cho chút tương ớt.
酱油|jiàngyóu|d|xì dầu, nước tương|🍶|做这个菜要放酱油。|Nấu món này phải cho xì dầu.
醋|cù|d|giấm||我吃饺子喜欢放醋。|Tôi thích chấm giấm khi ăn sủi cảo.
面粉|miànfěn|d|bột mì|🌾|面包是用面粉做的。|Bánh mì làm từ bột mì.
奶粉|nǎifěn|d|sữa bột|🍼|孩子喝什么奶粉好？|Trẻ uống sữa bột nào thì tốt?
酒水|jiǔshuǐ|d|đồ uống, rượu nước|🍷|酒水要另外收费。|Đồ uống tính tiền riêng.
饮用水|yǐnyòngshuǐ|d|nước uống|🚰|这里缺少干净的饮用水。|Ở đây thiếu nước uống sạch.
盛|chéng|v|múc, đựng|🥣|妈妈给我盛了一碗汤。|Mẹ múc cho tôi một bát canh.
烫|tàng|a|nóng bỏng; làm bỏng, là|🔥|汤很烫，慢慢喝。|Canh nóng lắm, uống từ từ thôi.
变质|biànzhì|v|biến chất, ôi thiu||牛奶变质了，不能喝了。|Sữa bị hỏng rồi, không uống được nữa.
吞|tūn|v|nuốt||这种药要用水吞下去。|Thuốc này phải nuốt với nước.
# Quần áo và đồ trang sức
内衣|nèiyī|d|đồ lót|🩲|内衣要每天换洗。|Đồ lót phải thay giặt hằng ngày.
背心|bèixīn|d|áo ba lỗ, áo gi lê|🎽|他穿着背心跑步。|Anh ấy mặc áo ba lỗ chạy bộ.
羽绒服|yǔróngfú|d|áo phao lông vũ|🧥|北方冬天冷，得穿羽绒服。|Mùa đông miền Bắc lạnh, phải mặc áo phao.
袖子|xiùzi|d|tay áo||这件衣服的袖子太长了。|Tay áo của chiếc áo này dài quá.
布|bù|d|vải|🧵|桌子上盖着一块白布。|Trên bàn phủ một tấm vải trắng.
棉|mián|d|bông, cotton|☁️|这件衣服是纯棉的。|Chiếc áo này là cotton nguyên chất.
耳环|ěrhuán|d|hoa tai, khuyên tai|👂|她戴着一对漂亮的耳环。|Cô ấy đeo một đôi hoa tai đẹp.
项链|xiàngliàn|d|dây chuyền, vòng cổ|📿|妈妈把项链送给了女儿。|Mẹ tặng con gái sợi dây chuyền.
珍珠|zhēnzhū|d|ngọc trai|🦪|这条项链是用珍珠做的。|Chiếc vòng cổ này làm bằng ngọc trai.
珠宝|zhūbǎo|d|châu báu, trang sức|💎|商场一楼卖珠宝。|Tầng một trung tâm thương mại bán trang sức.
香水|xiāngshuǐ|d|nước hoa|🧴|这种香水味道很淡。|Mùi nước hoa này rất nhẹ.
款式|kuǎnshì|d|kiểu dáng, mẫu mã||这种款式今年很流行。|Kiểu này năm nay rất thịnh hành.
新款|xīnkuǎn|d|mẫu mới||这是今年的新款手机。|Đây là mẫu điện thoại mới năm nay.
尺寸|chǐcùn|d|kích thước, số đo|📏|请问您要多大尺寸的？|Xin hỏi ông cần cỡ bao nhiêu?
保暖|bǎonuǎn|v|giữ ấm|🧣|这双手套很保暖。|Đôi găng tay này rất ấm.
时尚|shíshàng|a|thời trang, hợp mốt|👠|她穿得很时尚。|Cô ấy ăn mặc rất thời trang.
鲜艳|xiānyàn|a|(màu) tươi, sặc sỡ|🌈|她喜欢颜色鲜艳的衣服。|Cô ấy thích quần áo màu sắc tươi sáng.
棕色|zōngsè|d|màu nâu|🟤|他有一双棕色的皮鞋。|Anh ấy có một đôi giày da màu nâu.
黄|huáng|a|vàng|🟡|秋天到了，树上的叶子都黄了。|Thu đến, lá trên cây vàng hết cả.
粉|fěn|d|bột; màu hồng|🌸|她穿了一条粉裙子。|Cô ấy mặc một chiếc váy hồng.
图案|tú'àn|d|hoa văn, họa tiết||衣服上有很多小花的图案。|Trên áo có họa tiết nhiều bông hoa nhỏ.
晾|liàng|v|phơi, hong|🧺|妈妈在阳台上晾衣服。|Mẹ phơi quần áo ngoài ban công.
# Nhà ở và vật dụng
住宅|zhùzhái|d|nhà ở, khu nhà ở|🏘️|这里要建一批新住宅。|Ở đây sắp xây một loạt nhà ở mới.
房价|fángjià|d|giá nhà, giá phòng|🏷️|大城市的房价很高。|Giá nhà ở thành phố lớn rất cao.
楼道|lóudào|d|hành lang (chung cư)||楼道里不能放东西。|Không được để đồ ở hành lang.
走廊|zǒuláng|d|hành lang||洗手间在走廊的尽头左边。|Nhà vệ sinh ở bên trái cuối hành lang.
浴室|yùshì|d|phòng tắm|🛁|浴室的地面很滑。|Sàn phòng tắm rất trơn.
隔壁|gébì|d|bên cạnh, nhà bên||隔壁住着一对老夫妻。|Nhà bên có một đôi vợ chồng già.
角落|jiǎoluò|d|góc, xó||他坐在教室的角落里。|Cậu ấy ngồi ở góc lớp.
墙壁|qiángbì|d|bức tường|🧱|墙壁上挂着一幅地图。|Trên tường treo một tấm bản đồ.
管道|guǎndào|d|đường ống||厨房的管道坏了。|Đường ống trong bếp hỏng rồi.
暖气|nuǎnqì|d|hệ thống sưởi|♨️|北方冬天房间里有暖气。|Mùa đông miền Bắc trong phòng có sưởi.
热水器|rèshuǐqì|d|bình nóng lạnh|🚿|热水器坏了，不能洗澡。|Bình nóng lạnh hỏng rồi, không tắm được.
电饭锅|diànfànguō|d|nồi cơm điện|🍚|用电饭锅做饭很方便。|Nấu cơm bằng nồi cơm điện rất tiện.
自来水|zìláishuǐ|d|nước máy|🚰|自来水不能直接喝。|Nước máy không uống trực tiếp được.
插座|chāzuò|d|ổ cắm điện|🔌|这个房间只有一个插座。|Phòng này chỉ có một ổ cắm.
电源|diànyuán|d|nguồn điện|🔌|离开前请关闭电源。|Trước khi rời đi xin ngắt nguồn điện.
开关|kāiguān|d|công tắc|💡|灯的开关在门旁边。|Công tắc đèn ở cạnh cửa.
照明|zhàomíng|v|chiếu sáng|💡|这种灯可以用来照明。|Loại đèn này dùng để chiếu sáng.
枕头|zhěntou|d|cái gối|🛏️|这个枕头太高了，不舒服。|Cái gối này cao quá, không thoải mái.
壶|hú|d|ấm, bình|🫖|请给我们来一壶绿茶。|Cho chúng tôi một ấm trà xanh.
罐|guàn|d|hộp, lon, lọ|🥫|桌子上有一罐啤酒。|Trên bàn có một lon bia.
瓷器|cíqì|d|đồ sứ|🏺|中国的瓷器很有名。|Đồ sứ Trung Quốc rất nổi tiếng.
棍|gùn|d|gậy||老人手里拿着一根棍子。|Cụ già cầm trong tay một cây gậy.
针|zhēn|d|kim; mũi tiêm|🪡|奶奶眼睛不好，看不见针。|Mắt bà kém, không nhìn thấy kim.
火柴|huǒchái|d|que diêm|🔥|他用火柴点着了火。|Anh ấy dùng diêm nhóm lửa.
胶水|jiāoshuǐ|d|keo, hồ dán||用胶水把纸粘好。|Dùng keo dán giấy lại.
胶带|jiāodài|d|băng dính||请给我一卷胶带。|Cho tôi một cuộn băng dính.
灯笼|dēnglong|d|đèn lồng|🏮|门口挂着两个红灯笼。|Trước cửa treo hai chiếc đèn lồng đỏ.
砖|zhuān|d|gạch|🧱|这面墙是用红砖建的。|Bức tường này xây bằng gạch đỏ.
水泥|shuǐní|d|xi măng|🏗️|农村也修了水泥路。|Nông thôn cũng làm đường xi măng rồi.
木材|mùcái|d|gỗ (nguyên liệu)|🪵|这些家具用的木材很好。|Gỗ làm những đồ nội thất này rất tốt.
灰尘|huīchén|d|bụi bặm||书架上都是灰尘。|Trên giá sách toàn là bụi.
清洁|qīngjié|a|sạch sẽ||请保持房间清洁。|Xin giữ phòng sạch sẽ.
清洗|qīngxǐ|v|rửa sạch, làm sạch|🧽|蔬菜要清洗干净再吃。|Rau phải rửa sạch rồi mới ăn.
清扫|qīngsǎo|v|quét dọn|🧹|工人每天早上清扫街道。|Công nhân mỗi sáng quét dọn đường phố.
清理|qīnglǐ|v|dọn dẹp, thu dọn||我把旧文件都清理了。|Tôi đã dọn hết tài liệu cũ.
洗漱|xǐshù|v|đánh răng rửa mặt|🪥|他起床以后先去洗漱。|Dậy xong anh ấy đi đánh răng rửa mặt trước.
布置|bùzhì|v|bố trí, bày biện||教室布置得很漂亮。|Lớp học được trang trí rất đẹp.
摆|bǎi|v|bày, đặt; vẫy||桌子上摆满了菜。|Trên bàn bày đầy thức ăn.
摆放|bǎifàng|v|bày đặt, sắp đặt||请把书摆放整齐。|Hãy xếp sách cho ngay ngắn.
铺|pū|v|trải, lát||床上铺着白色的床单。|Trên giường trải ga trắng.
通风|tōngfēng|v|thông gió|🌬️|打开窗户通风吧。|Mở cửa sổ cho thoáng gió đi.
家居|jiājū|d|đồ gia dụng, nội thất|🛋️|这家店卖家居用品。|Cửa hàng này bán đồ gia dụng.
家园|jiāyuán|d|quê hương, mái nhà chung|🏡|地球是我们共同的家园。|Trái Đất là mái nhà chung của chúng ta.
家家户户|jiājiāhùhù|d|nhà nhà, mọi nhà|🏘️|过年时，家家户户都贴红纸。|Dịp Tết, nhà nhà đều dán giấy đỏ.
千家万户|qiānjiā-wànhù|e|muôn nhà, mọi gia đình||网络走进了千家万户。|Mạng internet đã vào từng nhà.
衣食住行|yī-shí-zhù-xíng|e|ăn, mặc, ở, đi lại||老百姓最关心的是衣食住行。|Người dân quan tâm nhất là ăn, mặc, ở, đi lại.
# Động vật và thực vật
狮子|shīzi|d|sư tử|🦁|狮子是草原上的王。|Sư tử là vua của thảo nguyên.
狼|láng|d|chó sói|🐺|狼喜欢集体生活。|Sói thích sống theo bầy.
鲨鱼|shāyú|d|cá mập|🦈|他在海里游泳时遇到了鲨鱼。|Anh ấy gặp cá mập khi bơi ngoài biển.
老鼠|lǎoshǔ|d|chuột|🐭|家里有老鼠，得养一只猫。|Nhà có chuột, phải nuôi một con mèo.
乌龟|wūguī|d|con rùa|🐢|乌龟走得慢，但寿命很长。|Rùa đi chậm nhưng tuổi thọ rất dài.
蚂蚁|mǎyǐ|d|con kiến|🐜|地上有一群蚂蚁在搬东西。|Dưới đất có một đàn kiến đang tha đồ.
蜜蜂|mìfēng|d|con ong|🐝|花园里有很多蜜蜂。|Trong vườn hoa có rất nhiều ong.
野生|yěshēng|a|hoang dã||我们要保护野生动物。|Chúng ta phải bảo vệ động vật hoang dã.
野|yě|a|hoang, dại||路边开着一些野花。|Bên đường nở mấy bông hoa dại.
国宝|guóbǎo|d|quốc bảo|🐼|熊猫是中国的国宝。|Gấu trúc là quốc bảo của Trung Quốc.
花朵|huāduǒ|d|bông hoa, đóa hoa|🌺|春天，美丽的花朵都开了。|Mùa xuân, những đóa hoa đẹp đều nở.
兰花|lánhuā|d|hoa lan|🌸|爷爷在阳台上养兰花。|Ông trồng lan ngoài ban công.
菊花|júhuā|d|hoa cúc|🌼|秋天是看菊花的好时候。|Mùa thu là lúc đẹp để ngắm hoa cúc.
梅花|méihuā|d|hoa mai (mơ)|🌸|梅花在寒冷的冬天开放。|Hoa mai nở giữa mùa đông giá rét.
株|zhū|q|cây, gốc (cây)|🌱|院子里种着一株梅花。|Trong sân trồng một gốc mai.
枝|zhī|d|cành; (lượng từ) cành, cây|🌿|树枝上站着一只小鸟。|Trên cành cây đậu một chú chim nhỏ.
庄稼|zhuāngjia|d|hoa màu, cây nông nghiệp|🌾|今年的庄稼长得很好。|Hoa màu năm nay mọc rất tốt.
水稻|shuǐdào|d|lúa nước|🌾|越南南方种很多水稻。|Miền Nam Việt Nam trồng nhiều lúa nước.
小麦|xiǎomài|d|lúa mì|🌾|北方主要种植小麦。|Miền Bắc chủ yếu trồng lúa mì.
农田|nóngtián|d|ruộng đồng|🌾|山下是一片农田。|Dưới núi là một vùng ruộng đồng.
田|tián|d|ruộng|🌾|农民正在田里干活儿。|Nông dân đang làm việc ngoài ruộng.
农产品|nóngchǎnpǐn|d|nông sản|🥕|网上可以买到新鲜的农产品。|Trên mạng có thể mua nông sản tươi.
种地|zhòngdì|v|làm ruộng|👨‍🌾|他父母在农村种地。|Bố mẹ anh ấy làm ruộng ở quê.
播种|bōzhǒng|v|gieo hạt|🌱|春天是播种的季节。|Mùa xuân là mùa gieo hạt.
丰收|fēngshōu|v|được mùa|🌾|今年水稻又丰收了。|Năm nay lúa lại được mùa.
繁殖|fánzhí|v|sinh sôi, sinh sản||春天是动物繁殖的季节。|Mùa xuân là mùa động vật sinh sản.
培育|péiyù|v|nuôi trồng, bồi dưỡng||他培育出一种新的水稻。|Ông đã lai tạo ra một giống lúa mới.
肥沃|féiwò|a|màu mỡ||这里的土地十分肥沃。|Đất đai ở đây vô cùng màu mỡ.
土壤|tǔrǎng|d|đất, thổ nhưỡng||这种土壤适合种水果。|Loại đất này hợp trồng cây ăn quả.
泥|ní|d|bùn||下雨后，鞋上都是泥。|Mưa xong, giày dính đầy bùn.
# Cảnh vật thiên nhiên
大地|dàdì|d|mặt đất, đại địa|🌏|春天来了，大地一片绿色。|Xuân về, mặt đất phủ một màu xanh.
草原|cǎoyuán|d|thảo nguyên|🐎|草原上有很多牛羊。|Trên thảo nguyên có nhiều bò dê.
高原|gāoyuán|d|cao nguyên|🏔️|高原上的天空特别蓝。|Bầu trời trên cao nguyên xanh lạ thường.
山顶|shāndǐng|d|đỉnh núi|⛰️|从山顶可以看见大海。|Từ đỉnh núi có thể nhìn thấy biển.
山峰|shānfēng|d|ngọn núi, đỉnh núi|🏔️|远处的山峰上还有雪。|Trên đỉnh núi xa vẫn còn tuyết.
山坡|shānpō|d|sườn núi|⛰️|山坡上种满了竹子。|Trên sườn núi trồng đầy tre.
坡|pō|d|dốc||骑车上坡很累。|Đạp xe lên dốc rất mệt.
岛|dǎo|d|đảo|🏝️|这个岛上住着三百多人。|Trên đảo này có hơn ba trăm người sống.
岸|àn|d|bờ|🏖️|小船慢慢靠近了岸边。|Con thuyền nhỏ từ từ cập bờ.
两岸|liǎng'àn|d|hai bờ||河的两岸种着很多树。|Hai bờ sông trồng nhiều cây.
海岸|hǎi'àn|d|bờ biển|🏖️|这个国家的海岸线很长。|Đường bờ biển nước này rất dài.
沿海|yánhǎi|d|ven biển||沿海城市经济比较发达。|Các thành phố ven biển kinh tế khá phát triển.
海面|hǎimiàn|d|mặt biển|🌊|海面上有几只小船。|Trên mặt biển có mấy con thuyền nhỏ.
海域|hǎiyù|d|vùng biển||这片海域有很多鱼。|Vùng biển này có nhiều cá.
水面|shuǐmiàn|d|mặt nước|🌊|水面上漂着一只小船。|Trên mặt nước trôi một chiếc thuyền nhỏ.
水流|shuǐliú|d|dòng nước|💧|这里水流很急，不能游泳。|Nước ở đây chảy xiết, không được bơi.
水库|shuǐkù|d|hồ chứa nước||水库给城市提供饮用水。|Hồ chứa cung cấp nước uống cho thành phố.
井|jǐng|d|giếng||村里有一口老井。|Trong làng có một cái giếng cổ.
沟|gōu|d|mương, rãnh||小心，路边有一条沟。|Cẩn thận, bên đường có cái rãnh.
月球|yuèqiú|d|Mặt Trăng|🌕|人类已经到过月球。|Con người đã từng đến Mặt Trăng.
月光|yuèguāng|d|ánh trăng|🌙|月光照在湖面上。|Ánh trăng chiếu trên mặt hồ.
太空|tàikōng|d|vũ trụ, không gian|🚀|他的理想是去太空旅行。|Ước mơ của anh ấy là du hành vũ trụ.
天文|tiānwén|d|thiên văn|🔭|弟弟对天文很感兴趣。|Em trai rất hứng thú với thiên văn.
万物|wànwù|d|vạn vật|🌱|春天万物生长。|Mùa xuân vạn vật sinh sôi.
风光|fēngguāng|d|phong cảnh|🏞️|这里的风光十分迷人。|Phong cảnh nơi đây vô cùng mê hoặc.
景观|jǐngguān|d|cảnh quan|🏞️|这是世界有名的自然景观。|Đây là cảnh quan thiên nhiên nổi tiếng thế giới.
景象|jǐngxiàng|d|cảnh tượng, quang cảnh||市场里一片热闹的景象。|Trong chợ là quang cảnh nhộn nhịp.
地形|dìxíng|d|địa hình|🗺️|这里的地形比较复杂。|Địa hình ở đây khá phức tạp.
地质|dìzhì|d|địa chất|🪨|他在大学学的是地质。|Ở đại học anh ấy học địa chất.
海拔|hǎibá|d|độ cao so với mực nước biển|⛰️|这座山海拔三千多米。|Ngọn núi này cao hơn ba nghìn mét so với mực nước biển.
化石|huàshí|d|hóa thạch|🦕|博物馆里有很多动物化石。|Bảo tàng có nhiều hóa thạch động vật.
野外|yěwài|d|nơi hoang dã, ngoài trời|🏕️|他们在野外住了一夜。|Họ ngủ ngoài trời hoang dã một đêm.
北极|běijí|d|Bắc Cực|🐻‍❄️|北极的冰正在融化。|Băng ở Bắc Cực đang tan.
两极|liǎngjí|d|hai cực||地球的两极非常寒冷。|Hai cực Trái Đất vô cùng lạnh giá.
# Thời tiết và thiên tai
晴朗|qínglǎng|a|trời quang, nắng ráo|☀️|今天天气晴朗，适合出游。|Hôm nay trời quang, hợp đi chơi.
炎热|yánrè|a|nóng bức|🥵|炎热的夏天人们都去海边。|Mùa hè nóng bức mọi người đều đi biển.
严寒|yánhán|a|rét buốt|🥶|他们在严寒中工作。|Họ làm việc trong giá rét.
寒冬|hándōng|d|mùa đông giá rét|❄️|寒冬过去，春天就来了。|Mùa đông giá rét qua đi, mùa xuân sẽ tới.
潮湿|cháoshī|a|ẩm ướt|💧|南方的春天非常潮湿。|Mùa xuân miền Nam rất ẩm.
湿度|shīdù|d|độ ẩm|💧|今天的空气湿度很大。|Độ ẩm không khí hôm nay rất cao.
干燥|gānzào|a|khô, hanh khô|🏜️|北京的冬天很干燥。|Mùa đông Bắc Kinh rất hanh khô.
干旱|gānhàn|a|khô hạn|🏜️|干旱让农民受到很大损失。|Hạn hán khiến nông dân thiệt hại lớn.
旱灾|hànzāi|d|nạn hạn hán|🏜️|这个地区去年发生了旱灾。|Khu vực này năm ngoái bị hạn hán.
洪水|hóngshuǐ|d|lũ lụt|🌊|洪水淹没了整个村庄。|Lũ nhấn chìm cả ngôi làng.
台风|táifēng|d|bão|🌀|台风要来了，不要出门。|Bão sắp đến, đừng ra ngoài.
风力|fēnglì|d|sức gió|🌬️|今天风力很大。|Hôm nay gió rất mạnh.
风雨|fēngyǔ|d|mưa gió; gian truân|🌧️|他们一起经历了很多风雨。|Họ đã cùng nhau trải qua nhiều gian truân.
阵雨|zhènyǔ|d|mưa rào|🌦️|下午可能有阵雨。|Buổi chiều có thể có mưa rào.
打雷|dǎléi|v|sấm nổ|⛈️|外面又打雷又下雨。|Bên ngoài vừa sấm vừa mưa.
雷|léi|d|sấm|⛈️|雷声把孩子吓哭了。|Tiếng sấm làm đứa bé sợ khóc.
闪电|shǎndiàn|d|tia chớp|⚡|天空中出现一道闪电。|Trên trời xuất hiện một tia chớp.
彩虹|cǎihóng|d|cầu vồng|🌈|雨后天空出现了彩虹。|Sau mưa trên trời xuất hiện cầu vồng.
滴|dī|q|giọt; nhỏ giọt|💧|一滴水也不要浪费。|Một giọt nước cũng đừng lãng phí.
灾|zāi|d|tai họa||今年不下雨，这里又要受灾了。|Năm nay không mưa, nơi này lại sắp gặp thiên tai.
灾害|zāihài|d|thiên tai|🌪️|我们要做好应对自然灾害的准备。|Chúng ta phải chuẩn bị ứng phó với thiên tai.
灾难|zāinàn|d|thảm họa|🌋|战争给人们带来了灾难。|Chiến tranh mang lại thảm họa cho con người.
灾区|zāiqū|d|vùng bị thiên tai||很多志愿者去了灾区。|Nhiều tình nguyện viên đã đến vùng thiên tai.
受灾|shòuzāi|v|bị thiên tai||全国各地都为受灾群众捐款。|Cả nước quyên góp cho người dân bị thiên tai.
火灾|huǒzāi|d|hỏa hoạn|🔥|这次火灾没有造成伤亡。|Vụ hỏa hoạn này không gây thương vong.
消防|xiāofáng|v|phòng cháy chữa cháy|🚒|消防员很快赶到了火灾现场。|Lính cứu hỏa nhanh chóng đến hiện trường vụ cháy.
扑灭|pūmiè|v|dập tắt|🧯|大火终于被扑灭了。|Đám cháy lớn cuối cùng đã được dập tắt.
救灾|jiùzāi|v|cứu trợ thiên tai||军队参加了救灾工作。|Quân đội tham gia công tác cứu trợ thiên tai.
救援|jiùyuán|v|cứu viện|🚁|救援队正在寻找受伤的人。|Đội cứu hộ đang tìm người bị thương.
淹|yān|v|ngập, chết đuối|🌊|大雨过后，街道被淹了。|Sau trận mưa lớn, đường phố bị ngập.
淹没|yānmò|v|nhấn chìm|🌊|海水淹没了那座小岛。|Nước biển nhấn chìm hòn đảo nhỏ đó.
伤亡|shāngwáng|d|thương vong||这次事故伤亡很大。|Tai nạn này thương vong rất lớn.
爆炸|bàozhà|v|nổ|💥|工厂里发生了爆炸。|Trong nhà máy xảy ra vụ nổ.
爆发|bàofā|v|bùng nổ, bùng phát|🌋|两国之间爆发了战争。|Giữa hai nước bùng nổ chiến tranh.
爆|bào|v|nổ, bùng|💥|气球突然爆了。|Quả bóng bay đột nhiên nổ.
# Môi trường và năng lượng
生态|shēngtài|d|sinh thái|🌿|保护生态环境非常重要。|Bảo vệ môi trường sinh thái vô cùng quan trọng.
绿化|lǜhuà|v|phủ xanh|🌳|这个小区的绿化做得很好。|Cây xanh trong khu này làm rất tốt.
低碳|dītàn|a|ít các-bon|🌱|骑车上班是一种低碳生活方式。|Đạp xe đi làm là lối sống ít các-bon.
二氧化碳|èryǎnghuàtàn|d|khí các-bô-níc (CO₂)|💨|树木可以吸收二氧化碳。|Cây cối có thể hấp thụ khí CO₂.
氧气|yǎngqì|d|khí ô-xy|🫧|山上氧气比较少。|Trên núi ít ô-xy hơn.
气体|qìtǐ|d|chất khí|💨|这种气体对人体有害。|Loại khí này có hại cho cơ thể người.
液体|yètǐ|d|chất lỏng|💧|飞机上不能带太多液体。|Không được mang nhiều chất lỏng lên máy bay.
固体|gùtǐ|d|chất rắn|🧊|冰是固体，水是液体。|Băng là chất rắn, nước là chất lỏng.
物体|wùtǐ|d|vật thể||他看见一个奇怪的物体飞过去。|Anh ấy thấy một vật thể lạ bay qua.
污水|wūshuǐ|d|nước thải|🚱|工厂不能把污水排进河里。|Nhà máy không được xả nước thải xuống sông.
排放|páifàng|v|thải ra, xả||汽车排放的气体会污染空气。|Khí thải ô tô làm ô nhiễm không khí.
节能|jiénéng|v|tiết kiệm năng lượng|💡|这种节能灯很受欢迎。|Loại đèn tiết kiệm điện này rất được ưa chuộng.
能源|néngyuán|d|năng lượng, nguồn năng lượng|⚡|我们要节约能源。|Chúng ta phải tiết kiệm năng lượng.
新能源|xīnnéngyuán|d|năng lượng mới|🔋|新能源汽车越来越多。|Xe năng lượng mới ngày càng nhiều.
太阳能|tàiyángnéng|d|năng lượng mặt trời|☀️|这个手机能用太阳能充电。|Điện thoại này sạc được bằng năng lượng mặt trời.
石油|shíyóu|d|dầu mỏ|🛢️|这个国家石油很丰富。|Nước này rất giàu dầu mỏ.
天然气|tiānránqì|d|khí đốt tự nhiên|🔥|我们家用天然气做饭。|Nhà tôi nấu ăn bằng khí đốt.
煤|méi|d|than đá||以前人们冬天烧煤。|Trước đây mùa đông người ta đốt than.
燃料|ránliào|d|nhiên liệu|⛽|飞机需要大量的燃料。|Máy bay cần lượng lớn nhiên liệu.
电力|diànlì|d|điện lực, điện năng|⚡|夏天电力供应比较紧张。|Mùa hè cung ứng điện khá căng.
发电|fādiàn|v|phát điện|🔌|这里用风力发电。|Ở đây phát điện bằng sức gió.
发光|fāguāng|v|phát sáng|✨|这种虫子在夜里会发光。|Loại côn trùng này phát sáng vào ban đêm.
点燃|diǎnrán|v|châm lửa, thắp|🕯️|他用火柴点燃了木头。|Anh ấy dùng diêm châm củi.
再生|zàishēng|v|tái sinh, tái tạo|♻️|风能是可再生能源。|Năng lượng gió là năng lượng tái tạo.
天然|tiānrán|a|tự nhiên, thiên nhiên||这种饮料是用天然水果做的。|Đồ uống này làm từ trái cây tự nhiên.
有机|yǒujī|a|hữu cơ|🥬|她只买有机蔬菜。|Cô ấy chỉ mua rau hữu cơ.
融化|rónghuà|v|tan chảy|🫠|太阳出来，雪就融化了。|Mặt trời lên, tuyết liền tan.
金属|jīnshǔ|d|kim loại|🔩|这个箱子是金属做的。|Cái hộp này làm bằng kim loại.
铜|tóng|d|đồng|🥉|这面鼓是用铜做的。|Chiếc trống này làm bằng đồng.
银|yín|d|bạc|🥈|这双筷子是银的。|Đôi đũa này bằng bạc.
金子|jīnzi|d|vàng|🪙|是金子总会发光的。|Đã là vàng thì sớm muộn cũng tỏa sáng.
原材料|yuáncáiliào|d|nguyên vật liệu||原材料涨价了，成本也高了。|Nguyên vật liệu tăng giá, chi phí cũng cao lên.
原料|yuánliào|d|nguyên liệu||做蛋糕需要哪些原料？|Làm bánh kem cần những nguyên liệu nào?
材质|cáizhì|d|chất liệu||这个包的材质很好。|Chất liệu chiếc túi này rất tốt.
元素|yuánsù|d|nguyên tố, yếu tố||设计中加入了很多传统元素。|Thiết kế có thêm nhiều yếu tố truyền thống.
噪声|zàoshēng|d|tiếng ồn|🔊|工地的噪声影响了居民休息。|Tiếng ồn công trường ảnh hưởng cư dân nghỉ ngơi.
消耗|xiāohào|v|tiêu hao||跑步会消耗很多热量。|Chạy bộ tiêu hao nhiều calo.
# Địa danh và không gian
大洋洲|Dàyángzhōu|d|châu Đại Dương|🌏|他打算去大洋洲留学。|Anh ấy định đi du học châu Đại Dương.
北美洲|Běiměizhōu|d|Bắc Mỹ|🌎|北美洲在地球的西半边。|Bắc Mỹ nằm ở nửa phía tây Trái Đất.
南美洲|Nánměizhōu|d|Nam Mỹ|🌎|南美洲有世界上最大的森林。|Nam Mỹ có khu rừng lớn nhất thế giới.
南极洲|Nánjízhōu|d|châu Nam Cực|🐧|南极洲是最冷的地方。|Châu Nam Cực là nơi lạnh nhất.
州|zhōu|d|bang, châu (đơn vị hành chính)||他住在美国的一个小州。|Anh ấy sống ở một bang nhỏ của Mỹ.
祖国|zǔguó|d|tổ quốc||无论走到哪里，他都爱自己的祖国。|Dù đi đến đâu, ông vẫn yêu tổ quốc mình.
本土|běntǔ|d|bản địa, trong nước||这是一个本土品牌。|Đây là một thương hiệu nội địa.
海内外|hǎi nèiwài|e|trong và ngoài nước||这种茶在海内外都很有名。|Loại trà này nổi tiếng cả trong và ngoài nước.
都市|dūshì|d|đô thị|🌃|都市生活节奏很快。|Nhịp sống đô thị rất nhanh.
城镇|chéngzhèn|d|thành thị và thị trấn|🏘️|越来越多的农民到城镇工作。|Ngày càng nhiều nông dân ra thành thị làm việc.
镇|zhèn|d|thị trấn|🏘️|他出生在南方的一个小镇。|Anh ấy sinh ra ở một thị trấn nhỏ miền Nam.
村庄|cūnzhuāng|d|thôn làng|🏡|山脚下有一个安静的村庄。|Dưới chân núi có một ngôi làng yên tĩnh.
郊外|jiāowài|d|ngoại ô|🌳|周末我们去郊外走走。|Cuối tuần chúng ta ra ngoại ô dạo chơi.
地域|dìyù|d|vùng miền, địa vực||中国的饮食有很强的地域特色。|Ẩm thực Trung Quốc có nét vùng miền rất rõ.
一带|yídài|d|vùng, khu vực quanh||这一带的交通很方便。|Giao thông vùng này rất thuận tiện.
周边|zhōubiān|d|xung quanh, lân cận||学校周边有很多小饭馆。|Quanh trường có nhiều quán ăn nhỏ.
方位|fāngwèi|d|phương hướng, vị trí|🧭|手机可以帮你找到方位。|Điện thoại có thể giúp bạn xác định phương hướng.
内外|nèiwài|d|trong ngoài||学校内外都非常热闹。|Trong ngoài trường đều rất nhộn nhịp.
侧|cè|d|bên, phía||超市在马路的右侧。|Siêu thị ở bên phải đường.
中央|zhōngyāng|d|trung ương; ở giữa||广场中央有一棵大树。|Giữa quảng trường có một cây to.
跟前|gēnqián|d|trước mặt, sát bên||孩子跑到妈妈跟前。|Đứa bé chạy đến trước mặt mẹ.
远方|yuǎnfāng|d|phương xa||他常常想起远方的朋友。|Anh ấy thường nhớ đến bạn bè phương xa.
外界|wàijiè|d|thế giới bên ngoài||他很少跟外界联系。|Ông ít liên lạc với bên ngoài.
天下|tiānxià|d|thiên hạ, thế gian||天下没有免费的午餐。|Trên đời không có bữa trưa nào miễn phí.
遥远|yáoyuǎn|a|xa xôi||他来自一个遥远的国家。|Anh ấy đến từ một đất nước xa xôi.
广阔|guǎngkuò|a|rộng lớn, bao la||这家公司的发展前景很广阔。|Triển vọng phát triển của công ty này rất rộng mở.
空地|kòngdì|d|bãi đất trống||孩子们在空地上踢球。|Bọn trẻ đá bóng trên bãi đất trống.
场地|chǎngdì|d|sân bãi, địa điểm||比赛场地在学校后面。|Sân thi đấu ở phía sau trường.
场馆|chǎngguǎn|d|nhà thi đấu, cung (thể thao)|🏟️|这座体育场馆可以坐八千人。|Nhà thi đấu này chứa được tám nghìn người.
场合|chǎnghé|d|trường hợp, hoàn cảnh||说话要看场合。|Nói năng phải tùy hoàn cảnh.
塔|tǎ|d|tháp|🗼|这座塔有七层。|Tòa tháp này có bảy tầng.
宫|gōng|d|cung điện|🏯|皇帝的宫里有很多房间。|Trong cung của hoàng đế có rất nhiều phòng.
建筑物|jiànzhùwù|d|công trình kiến trúc, tòa nhà|🏢|这是城里最高的建筑物。|Đây là tòa nhà cao nhất thành phố.
园林|yuánlín|d|vườn cảnh, viên lâm|🎋|中国的古典园林非常优美。|Vườn cảnh cổ điển Trung Quốc rất đẹp.
古迹|gǔjì|d|di tích cổ|🏛️|这座城市有很多名胜古迹。|Thành phố này có nhiều danh lam cổ tích.
名胜|míngshèng|d|danh thắng, thắng cảnh|🏞️|我们参观了北京的名胜。|Chúng tôi đã tham quan danh thắng Bắc Kinh.
遗址|yízhǐ|d|di chỉ, di tích|🏛️|考古队发现了一处古城遗址。|Đội khảo cổ phát hiện một di chỉ thành cổ.
工地|gōngdì|d|công trường|🏗️|他在工地上干了三年。|Anh ấy làm việc ở công trường ba năm.
仓库|cāngkù|d|kho hàng|📦|仓库里放着很多货。|Trong kho để rất nhiều hàng.
店铺|diànpù|d|cửa hàng, cửa hiệu|🏪|这条街上有几十家店铺。|Phố này có mấy chục cửa hiệu.
俱乐部|jùlèbù|d|câu lạc bộ|🎾|他参加了一个足球俱乐部。|Anh ấy tham gia một câu lạc bộ bóng đá.
民宿|mínsù|d|homestay, nhà nghỉ gia đình|🏡|我们在海边订了一家民宿。|Chúng tôi đặt một homestay ven biển.
报社|bàoshè|d|tòa soạn báo|📰|他毕业后去了一家报社。|Tốt nghiệp xong anh ấy vào làm ở tòa soạn báo.
基地|jīdì|d|căn cứ, trung tâm (nghiên cứu, huấn luyện)||这里是熊猫研究基地。|Đây là trung tâm nghiên cứu gấu trúc.
# Giao thông và du lịch
机动车|jīdòngchē|d|xe cơ giới|🚗|机动车不能进入公园。|Xe cơ giới không được vào công viên.
摩托车|mótuōchē|d|xe máy|🏍️|在越南，很多人骑摩托车上班。|Ở Việt Nam, nhiều người đi làm bằng xe máy.
货车|huòchē|d|xe tải, tàu hàng|🚚|货车在夜里运送水果。|Xe tải chở trái cây vào ban đêm.
客车|kèchē|d|xe khách|🚌|这辆客车能坐五十人。|Chiếc xe khách này chở được năm mươi người.
轮船|lúnchuán|d|tàu thủy|🚢|他们坐轮船去旅行。|Họ đi du lịch bằng tàu thủy.
船只|chuánzhī|d|tàu thuyền|⛴️|台风来了，船只都回到了港口。|Bão đến, tàu thuyền đều về cảng.
艘|sōu|q|chiếc (tàu, thuyền)|🚢|码头停着三艘大船。|Ở bến đỗ ba chiếc tàu lớn.
码头|mǎtóu|d|bến tàu, bến cảng|⚓|很多人在码头等船。|Nhiều người đợi tàu ở bến.
港口|gǎngkǒu|d|cảng|⚓|这是全国最大的港口。|Đây là cảng lớn nhất cả nước.
渡|dù|v|vượt qua, qua (sông)||我们坐船渡过了大河。|Chúng tôi đi thuyền qua con sông lớn.
轮子|lúnzi|d|bánh xe||这个箱子的轮子坏了。|Bánh xe của chiếc va li này hỏng rồi.
轮|lún|q|vòng, lượt; bánh xe||第一轮比赛已经结束了。|Vòng đấu thứ nhất đã kết thúc.
轨道|guǐdào|d|đường ray; quỹ đạo|🛤️|列车在轨道上行驶。|Đoàn tàu chạy trên đường ray.
路况|lùkuàng|d|tình trạng đường sá||出发前最好查一下路况。|Trước khi đi tốt nhất nên xem tình trạng đường.
路面|lùmiàn|d|mặt đường||下雪以后，路面非常滑。|Sau khi tuyết rơi, mặt đường rất trơn.
路程|lùchéng|d|quãng đường||从这儿到机场有一个小时的路程。|Từ đây đến sân bay mất một tiếng đi đường.
人行道|rénxíngdào|d|vỉa hè|🚶|请不要在人行道上停车。|Xin đừng đỗ xe trên vỉa hè.
桥梁|qiáoliáng|d|cầu, cầu nối|🌉|语言是交流的桥梁。|Ngôn ngữ là cầu nối giao lưu.
通道|tōngdào|d|lối đi, đường thông||请走右边的安全通道。|Xin đi lối thoát hiểm bên phải.
出入|chūrù|v|ra vào||出入小区要刷卡。|Ra vào khu dân cư phải quẹt thẻ.
畅通|chàngtōng|a|thông suốt|🛣️|今天道路很畅通，没有堵车。|Hôm nay đường rất thông thoáng, không tắc.
拥挤|yōngjǐ|a|chật chội, đông đúc|🚇|上班时间地铁非常拥挤。|Giờ đi làm tàu điện ngầm vô cùng đông đúc.
高峰|gāofēng|d|đỉnh cao, cao điểm|🚦|早上八点是交通高峰。|Tám giờ sáng là giờ cao điểm giao thông.
人山人海|rénshān-rénhǎi|e|biển người, đông nghịt|👥|放假的时候，这里人山人海。|Dịp nghỉ lễ, nơi này đông nghịt người.
拐|guǎi|v|rẽ|↪️|往前走，到路口向左拐。|Đi thẳng, đến ngã tư rẽ trái.
拐弯|guǎiwān|v|rẽ, quẹo|↪️|拐弯的时候要慢一点儿。|Khi rẽ phải đi chậm lại một chút.
刹车|shāchē|v|phanh xe; cái phanh|🛑|他看见孩子，马上刹车。|Thấy đứa trẻ, anh ấy phanh ngay.
倒车|dǎochē|v|đổi xe, đổi tàu; (dàochē) lùi xe||去那儿要倒两次车，倒车很麻烦。|Đến đó phải đổi xe hai lần, đổi xe rất phiền.
时速|shísù|d|tốc độ (km/h)|🏎️|这种列车时速可以达到三百公里。|Loại tàu này có thể đạt tốc độ 300 km/h.
滑行|huáxíng|v|trượt, lăn (trên đường băng)|🛬|飞机正在跑道上滑行。|Máy bay đang lăn trên đường băng.
航空|hángkōng|d|hàng không|✈️|她在一家航空公司工作。|Cô ấy làm ở một hãng hàng không.
抵达|dǐdá|v|đến nơi (trang trọng)||代表团今天下午抵达北京。|Đoàn đại biểu chiều nay đến Bắc Kinh.
托运|tuōyùn|v|ký gửi (hành lý)|🧳|这个箱子太大，需要托运。|Vali này to quá, cần ký gửi.
运送|yùnsòng|v|vận chuyển||飞机把药品运送到灾区。|Máy bay chở thuốc men đến vùng thiên tai.
搭|dā|v|đi nhờ, đáp (xe); dựng, bắc||我可以搭你的车吗？|Tôi đi nhờ xe bạn được không?
入境|rùjìng|v|nhập cảnh|🛂|入境时要检查护照。|Khi nhập cảnh phải kiểm tra hộ chiếu.
出境|chūjìng|v|xuất cảnh|🛂|出境旅游的人越来越多。|Người đi du lịch nước ngoài ngày càng đông.
免税|miǎnshuì|v|miễn thuế|🛍️|机场里有免税商店。|Trong sân bay có cửa hàng miễn thuế.
退税|tuìshuì|v|hoàn thuế|💶|外国游客购物可以退税。|Khách nước ngoài mua hàng được hoàn thuế.
观光|guānguāng|v|tham quan, ngắm cảnh|📸|每年有很多游客来这里观光。|Mỗi năm có nhiều du khách đến đây tham quan.
出游|chūyóu|v|đi du lịch, đi chơi|🧳|春天是出游的好季节。|Mùa xuân là mùa đẹp để đi chơi.
旅程|lǚchéng|d|hành trình||这是一次难忘的旅程。|Đây là một hành trình khó quên.
旅途|lǚtú|d|dọc đường, chuyến đi||祝您旅途愉快！|Chúc ông chuyến đi vui vẻ!
穿过|chuānguò|v|đi xuyên qua||穿过公园就到我家了。|Đi xuyên qua công viên là đến nhà tôi.
远程|yuǎnchéng|a|từ xa, đường dài||医生可以给病人远程看病。|Bác sĩ có thể khám bệnh từ xa cho bệnh nhân.
一帆风顺|yìfān-fēngshùn|e|thuận buồm xuôi gió|⛵|祝你工作一帆风顺！|Chúc công việc của bạn thuận buồm xuôi gió!
# Trường học và nghiên cứu
初等|chūděng|a|sơ đẳng, bậc tiểu học||他在初等教育方面很有经验。|Ông rất có kinh nghiệm về giáo dục tiểu học.
高等|gāoděng|a|cao đẳng, bậc cao||越来越多的人接受高等教育。|Ngày càng nhiều người được học đại học.
中等|zhōngděng|a|trung bình, bậc trung||他中等身材，戴着眼镜。|Anh ấy vóc người trung bình, đeo kính.
专科|zhuānkē|d|chuyên khoa; hệ cao đẳng||这是一家儿童专科医院。|Đây là bệnh viện chuyên khoa nhi.
科目|kēmù|d|môn học, môn thi||这次考试一共有四个科目。|Kỳ thi này có tất cả bốn môn.
科|kē|d|khoa, môn||他每科成绩都很好。|Môn nào cậu ấy cũng đạt kết quả tốt.
理科|lǐkē|d|khối khoa học tự nhiên|🔬|我哥哥是学理科的。|Anh trai tôi học khối tự nhiên.
文科|wénkē|d|khối khoa học xã hội|📖|她更喜欢文科。|Cô ấy thích khối xã hội hơn.
必修|bìxiū|a|bắt buộc (môn học)||这是一门必修课。|Đây là môn học bắt buộc.
选修|xuǎnxiū|v|học tự chọn||我选修了一门书法课。|Tôi chọn học thêm một môn thư pháp.
学位|xuéwèi|d|học vị|🎓|他在国外获得了博士学位。|Anh ấy nhận học vị tiến sĩ ở nước ngoài.
学问|xuéwen|d|học vấn, kiến thức||这位老人很有学问。|Cụ già này rất có học vấn.
学会|xuéhuì|d|hội học thuật||他是语言学会的成员。|Ông là thành viên của hội ngôn ngữ học.
就读|jiùdú|v|theo học||她在一所名牌大学就读。|Cô ấy theo học một trường đại học danh tiếng.
念书|niànshū|v|học hành, đi học|📖|他小时候没有机会念书。|Hồi nhỏ ông không có cơ hội đi học.
升学|shēngxué|v|học lên cấp trên||高三学生的升学压力很大。|Học sinh lớp 12 chịu áp lực thi đại học rất lớn.
招生|zhāoshēng|v|tuyển sinh||这所学校今年不招生。|Trường này năm nay không tuyển sinh.
招收|zhāoshōu|v|tuyển, nhận (học viên)||学校每年招收两千名新生。|Trường mỗi năm nhận hai nghìn tân sinh viên.
补课|bǔkè|v|học bù, dạy bù||老师病了，下周再给我们补课。|Cô giáo ốm, tuần sau sẽ dạy bù cho chúng tôi.
补习|bǔxí|v|học thêm|📚|他周末去补习数学。|Cuối tuần cậu ấy đi học thêm Toán.
辅导|fǔdǎo|v|phụ đạo, kèm cặp||姐姐每天辅导我学习。|Chị kèm tôi học mỗi ngày.
讲解|jiǎngjiě|v|giảng giải||老师讲解得很清楚。|Thầy giảng giải rất rõ.
解答|jiědá|v|giải đáp||谢谢您解答我的问题。|Cảm ơn ông đã giải đáp câu hỏi của tôi.
传授|chuánshòu|v|truyền thụ||他把技术传授给了徒弟。|Ông truyền nghề cho học trò.
示范|shìfàn|v|làm mẫu||教练先给我们示范了一遍。|Huấn luyện viên làm mẫu cho chúng tôi một lượt trước.
朗读|lǎngdú|v|đọc to, đọc diễn cảm|📖|请大家一起朗读课文。|Mời cả lớp cùng đọc to bài khóa.
抄|chāo|v|chép||考试时不能抄别人的答案。|Khi thi không được chép đáp án của người khác.
书写|shūxiě|v|viết (chữ)|✍️|这些汉字书写起来很难。|Những chữ Hán này viết rất khó.
入门|rùmén|v|nhập môn||这本书很适合汉语入门。|Quyển sách này rất hợp để nhập môn tiếng Trung.
精通|jīngtōng|v|tinh thông||他精通三种外语。|Anh ấy tinh thông ba ngoại ngữ.
认知|rènzhī|v|nhận thức||孩子的认知能力发展得很快。|Khả năng nhận thức của trẻ phát triển rất nhanh.
文具|wénjù|d|văn phòng phẩm, đồ dùng học tập|✏️|开学前我去买文具。|Trước khi khai giảng tôi đi mua đồ dùng học tập.
钢笔|gāngbǐ|d|bút máy|🖋️|他用钢笔写信。|Anh ấy viết thư bằng bút máy.
夏令营|xiàlìngyíng|d|trại hè|🏕️|暑假我参加了一个汉语夏令营。|Kỳ nghỉ hè tôi tham gia một trại hè tiếng Trung.
课题|kètí|d|đề tài (nghiên cứu)||他们正在研究一个新课题。|Họ đang nghiên cứu một đề tài mới.
专题|zhuāntí|d|chuyên đề||今天的专题是环境保护。|Chuyên đề hôm nay là bảo vệ môi trường.
研讨|yántǎo|v|nghiên cứu thảo luận||专家们一起研讨这个问题。|Các chuyên gia cùng nghiên cứu thảo luận vấn đề này.
探讨|tàntǎo|v|tìm hiểu, bàn luận sâu||会上大家探讨了教育改革。|Trong hội nghị mọi người bàn về cải cách giáo dục.
探索|tànsuǒ|v|tìm tòi, khám phá|🔭|人类一直在探索太空。|Loài người vẫn luôn khám phá vũ trụ.
考察|kǎochá|v|khảo sát thực địa||他们去国外考察市场。|Họ ra nước ngoài khảo sát thị trường.
考古|kǎogǔ|v|khảo cổ|🏺|他从事考古工作三十年了。|Ông làm công tác khảo cổ ba mươi năm rồi.
考核|kǎohé|v|sát hạch, đánh giá||公司每年对员工进行考核。|Công ty hằng năm sát hạch nhân viên.
文献|wénxiàn|d|tài liệu, văn hiến||写论文要查很多文献。|Viết luận văn phải tra nhiều tài liệu.
著作|zhùzuò|d|tác phẩm, trước tác|📕|这是他最重要的著作。|Đây là trước tác quan trọng nhất của ông.
科普|kēpǔ|v|phổ biến khoa học|🧪|他经常给孩子们做科普。|Anh ấy thường phổ biến khoa học cho trẻ em.
原理|yuánlǐ|d|nguyên lý||请讲一下这台机器的工作原理。|Xin giảng về nguyên lý hoạt động của máy này.
定义|dìngyì|d|định nghĩa||幸福的定义是什么？|Định nghĩa của hạnh phúc là gì?
案例|ànlì|d|ca, trường hợp (điển hình)||老师用真实案例来讲课。|Thầy giảng bài bằng các trường hợp thực tế.
# Ngôn ngữ và văn bản
母语|mǔyǔ|d|tiếng mẹ đẻ|🗣️|汉语不是我的母语。|Tiếng Trung không phải tiếng mẹ đẻ của tôi.
方言|fāngyán|d|phương ngữ, tiếng địa phương||爷爷只会说方言。|Ông chỉ biết nói tiếng địa phương.
成语|chéngyǔ|d|thành ngữ||这个成语是什么意思？|Thành ngữ này nghĩa là gì?
声调|shēngdiào|d|thanh điệu|🎶|汉语有四个声调。|Tiếng Trung có bốn thanh điệu.
音节|yīnjié|d|âm tiết||这个词有两个音节。|Từ này có hai âm tiết.
言语|yányǔ|d|lời nói, ngôn từ||他用言语伤害了朋友。|Anh ấy làm tổn thương bạn bằng lời nói.
书面|shūmiàn|a|bằng văn bản, viết||请写一份书面申请。|Hãy viết một lá đơn bằng văn bản.
口头|kǒutóu|a|bằng miệng||我们只有口头约定，没有合同。|Chúng tôi chỉ hẹn miệng, không có hợp đồng.
口号|kǒuhào|d|khẩu hiệu||大家一边走一边喊口号。|Mọi người vừa đi vừa hô khẩu hiệu.
实话|shíhuà|d|lời nói thật||说实话，我不太喜欢他。|Nói thật, tôi không thích anh ta lắm.
含义|hányì|d|hàm nghĩa||这个词有几种含义。|Từ này có mấy tầng nghĩa.
内涵|nèihán|d|nội hàm, chiều sâu||这部电影很有内涵。|Bộ phim này rất có chiều sâu.
比方|bǐfang|d|ví dụ, so sánh||我给你打个比方吧。|Để tôi lấy một ví dụ cho bạn.
符号|fúhào|d|ký hiệu|#️⃣|这个符号表示禁止停车。|Ký hiệu này nghĩa là cấm đỗ xe.
要点|yàodiǎn|d|ý chính, điểm chính||请记下会议的要点。|Hãy ghi lại các ý chính của cuộc họp.
结尾|jiéwěi|d|phần kết, đoạn cuối||这个故事的结尾很感人。|Phần kết câu chuyện này rất cảm động.
开头|kāitóu|d|phần mở đầu||文章的开头写得很吸引人。|Phần mở đầu bài viết rất thu hút.
目录|mùlù|d|mục lục|📑|先看看这本书的目录。|Hãy xem mục lục của quyển sách này trước.
章|zhāng|q|chương||这本小说一共有二十章。|Cuốn tiểu thuyết này có hai mươi chương.
书籍|shūjí|d|sách vở|📚|他家里有各种各样的书籍。|Nhà ông ấy có đủ các loại sách.
散文|sǎnwén|d|tản văn||我很喜欢读他的散文。|Tôi rất thích đọc tản văn của ông.
诗歌|shīgē|d|thơ ca|📜|他从小喜欢诗歌。|Từ nhỏ ông đã thích thơ ca.
诗词|shīcí|d|thơ từ (cổ điển)|📜|古代诗词非常优美。|Thơ từ cổ đại rất đẹp.
童话|tónghuà|d|truyện cổ tích|🧚|妈妈每天晚上给我讲童话。|Tối nào mẹ cũng kể truyện cổ tích cho tôi.
情节|qíngjié|d|tình tiết||这部小说的情节很复杂。|Tình tiết cuốn tiểu thuyết này rất phức tạp.
描写|miáoxiě|v|miêu tả||这篇散文描写了家乡的风光。|Bài tản văn này miêu tả phong cảnh quê hương.
描绘|miáohuì|v|vẽ nên, khắc họa||他用画笔描绘了美丽的草原。|Anh ấy dùng cọ vẽ nên thảo nguyên tươi đẹp.
叙述|xùshù|v|thuật lại||请叙述一下事情的经过。|Hãy thuật lại diễn biến sự việc.
编|biān|v|biên soạn; bịa; tết||这本教材是我们老师编的。|Giáo trình này do thầy chúng tôi biên soạn.
编辑|biānjí|v|biên tập; biên tập viên|✏️|她在出版社当编辑。|Cô ấy làm biên tập ở nhà xuất bản.
编写|biānxiě|v|biên soạn, viết||他们用两年时间编写了这本词典。|Họ mất hai năm biên soạn quyển từ điển này.
改编|gǎibiān|v|chuyển thể, cải biên|🎬|这部电影是根据小说改编的。|Bộ phim này chuyển thể từ tiểu thuyết.
修订|xiūdìng|v|hiệu đính, sửa đổi||这本词典又修订了一次。|Quyển từ điển này lại được hiệu đính một lần.
稿子|gǎozi|d|bản thảo||演讲的稿子写好了吗？|Bản thảo bài diễn thuyết viết xong chưa?
稿件|gǎojiàn|d|bài viết (gửi đăng)||报社每天收到很多稿件。|Tòa soạn mỗi ngày nhận được nhiều bài viết.
启事|qǐshì|d|thông báo (tìm người, tìm đồ), cáo thị|📌|墙上贴着一张找人启事。|Trên tường dán một tờ thông báo tìm người.
公告|gōnggào|d|thông cáo|📢|学校发布了一份公告。|Trường đã đăng một thông cáo.
附件|fùjiàn|d|tệp đính kèm|📎|请看邮件里的附件。|Xin xem tệp đính kèm trong email.
文档|wéndàng|d|tài liệu, văn bản|📄|我把文档发给你了。|Tôi gửi tài liệu cho bạn rồi.
档案|dàng'àn|d|hồ sơ|🗂️|公司里有每个员工的档案。|Công ty có hồ sơ của từng nhân viên.
简介|jiǎnjiè|d|giới thiệu tóm tắt||书的后面有作者简介。|Sau sách có phần giới thiệu tác giả.
字幕|zìmù|d|phụ đề|🎬|这部电影没有字幕，我看不懂。|Bộ phim này không có phụ đề, tôi xem không hiểu.
# Văn hóa, lịch sử và nghệ thuật
文明|wénmíng|d|văn minh|🏛️|中国是世界文明古国。|Trung Quốc là một trong những nền văn minh cổ của thế giới.
文物|wénwù|d|văn vật, cổ vật|🏺|这些文物有两千年历史了。|Những cổ vật này đã có lịch sử hai nghìn năm.
文艺|wényì|d|văn nghệ|🎭|学校经常举办文艺活动。|Trường thường tổ chức hoạt động văn nghệ.
遗产|yíchǎn|d|di sản|🏛️|长城是世界文化遗产。|Trường Thành là di sản văn hóa thế giới.
朝代|cháodài|d|triều đại|👑|这个朝代只有三十多年。|Triều đại này chỉ kéo dài hơn ba mươi năm.
公元|gōngyuán|d|Công nguyên||这座塔建于公元八世纪。|Ngôi tháp này xây vào thế kỷ 8 sau Công nguyên.
古典|gǔdiǎn|a|cổ điển|🎻|她喜欢听古典音乐。|Cô ấy thích nghe nhạc cổ điển.
古人|gǔrén|d|người xưa||古人早就明白这个道理。|Người xưa đã sớm hiểu đạo lý này.
民间|mínjiān|d|dân gian||这是一个有名的民间故事。|Đây là một câu chuyện dân gian nổi tiếng.
民俗|mínsú|d|phong tục dân gian|🎎|他专门研究民俗文化。|Ông chuyên nghiên cứu văn hóa dân gian.
民歌|míngē|d|dân ca|🎶|奶奶会唱很多民歌。|Bà biết hát nhiều bài dân ca.
习俗|xísú|d|tập tục|🧧|各地的过年习俗不太一样。|Tập tục đón Tết các nơi không giống nhau lắm.
传承|chuánchéng|v|kế thừa và truyền lại||我们要传承传统文化。|Chúng ta phải kế thừa văn hóa truyền thống.
继承|jìchéng|v|thừa kế, kế thừa||他继承了父亲的公司。|Anh ấy thừa kế công ty của bố.
拜年|bàinián|v|chúc Tết|🧧|大年初一我们去给老师拜年。|Mùng một Tết chúng tôi đến chúc Tết thầy.
典礼|diǎnlǐ|d|lễ, buổi lễ|🎓|毕业典礼在六月举行。|Lễ tốt nghiệp tổ chức vào tháng Sáu.
仪式|yíshì|d|nghi thức, nghi lễ||婚礼的仪式很简单。|Nghi thức đám cưới rất đơn giản.
吉祥|jíxiáng|a|cát tường, may mắn|🍀|在中国，红色代表吉祥。|Ở Trung Quốc, màu đỏ tượng trưng cho may mắn.
绘画|huìhuà|d|hội họa|🎨|他从小学习绘画。|Từ nhỏ anh ấy đã học hội họa.
书画|shūhuà|d|thư họa|🖌️|老人收藏了很多书画作品。|Ông cụ sưu tầm nhiều tác phẩm thư họa.
漫画|mànhuà|d|truyện tranh|📖|弟弟最爱看漫画。|Em trai thích đọc truyện tranh nhất.
动漫|dòngmàn|d|hoạt hình và truyện tranh, anime|🎌|很多年轻人喜欢动漫。|Nhiều bạn trẻ thích anime.
戏曲|xìqǔ|d|hí khúc, kịch hát truyền thống|🎭|爷爷每天听戏曲。|Ngày nào ông cũng nghe hí khúc.
相声|xiàngsheng|d|tấu hài đối đáp (Trung Quốc)|🎙️|他说的相声特别好笑。|Tiết mục tấu hài của anh ấy buồn cười lắm.
剧本|jùběn|d|kịch bản|📜|导演对这个剧本很满意。|Đạo diễn rất hài lòng với kịch bản này.
主演|zhǔyǎn|v|đóng vai chính|🌟|这部电影由他主演。|Bộ phim này do anh ấy đóng chính.
扮演|bànyǎn|v|đóng vai|🎭|她在电影里扮演一位医生。|Trong phim cô ấy đóng vai một bác sĩ.
排练|páiliàn|v|tập dượt||演出前他们排练了一个月。|Trước buổi diễn họ tập dượt một tháng.
出场|chūchǎng|v|ra sân, ra sân khấu||主角一出场，观众就鼓掌。|Nhân vật chính vừa ra, khán giả liền vỗ tay.
上台|shàngtái|v|lên sân khấu; lên nắm quyền|🎤|他上台时非常紧张。|Khi lên sân khấu anh ấy rất hồi hộp.
演奏|yǎnzòu|v|diễn tấu, chơi (nhạc cụ)|🎻|她演奏了一首钢琴曲。|Cô ấy chơi một bản piano.
乐器|yuèqì|d|nhạc cụ|🎸|你会什么乐器？|Bạn biết chơi nhạc cụ gì?
乐曲|yuèqǔ|d|nhạc khúc, bản nhạc|🎼|这首乐曲非常动听。|Bản nhạc này rất êm tai.
曲|qǔ|d|bài hát, khúc nhạc|🎵|他为这首诗写了曲。|Anh ấy phổ nhạc cho bài thơ này.
歌唱|gēchàng|v|ca hát|🎤|孩子们在歌唱春天。|Bọn trẻ đang ca hát mùa xuân.
动听|dòngtīng|a|êm tai, du dương|🎶|她的歌声很动听。|Giọng hát của cô ấy rất êm tai.
节奏|jiézòu|d|nhịp điệu, tiết tấu|🥁|这首歌的节奏很快。|Nhịp điệu bài hát này rất nhanh.
话筒|huàtǒng|d|micrô; ống nghe|🎤|请对着话筒说话。|Hãy nói vào micrô.
麦克风|màikèfēng|d|micrô|🎤|麦克风没有声音了。|Micrô mất tiếng rồi.
题材|tícái|d|đề tài||这部小说的题材很新颖。|Đề tài cuốn tiểu thuyết này rất mới mẻ.
场景|chǎngjǐng|d|cảnh, bối cảnh|🎬|这个场景是在上海拍的。|Cảnh này quay ở Thượng Hải.
场面|chǎngmiàn|d|cảnh tượng, quang cảnh||婚礼的场面十分热闹。|Quang cảnh đám cưới rất náo nhiệt.
镜头|jìngtóu|d|ống kính; cảnh quay|📷|她对着镜头微笑。|Cô ấy mỉm cười trước ống kính.
造型|zàoxíng|d|tạo hình, kiểu dáng||这座建筑造型很特别。|Kiểu dáng công trình này rất đặc biệt.
手法|shǒufǎ|d|thủ pháp||作者的写作手法很独特。|Thủ pháp viết của tác giả rất độc đáo.
技艺|jìyì|d|tay nghề, kỹ nghệ||这种传统技艺需要有人继承。|Kỹ nghệ truyền thống này cần có người kế thừa.
技巧|jìqiǎo|d|kỹ xảo, kỹ thuật||学习语言也有技巧。|Học ngôn ngữ cũng có kỹ thuật.
创意|chuàngyì|d|ý tưởng sáng tạo|💡|这个广告很有创意。|Quảng cáo này rất sáng tạo.
审美|shěnměi|d|thẩm mỹ||每个人的审美都不同。|Thẩm mỹ mỗi người mỗi khác.
观赏|guānshǎng|v|ngắm, thưởng ngoạn||很多游客来这里观赏日出。|Nhiều du khách đến đây ngắm bình minh.
收藏|shōucáng|v|sưu tầm, cất giữ|🖼️|他喜欢收藏老照片。|Anh ấy thích sưu tầm ảnh cũ.
塑造|sùzào|v|xây dựng (hình tượng), nặn||他在电影里塑造了一个英雄形象。|Anh ấy xây dựng hình tượng anh hùng trong phim.
修复|xiūfù|v|phục hồi, phục chế|🔧|专家正在修复这件文物。|Chuyên gia đang phục chế cổ vật này.
# Truyền thông và công nghệ
报刊|bàokān|d|báo chí|📰|图书馆里有各种报刊。|Thư viện có đủ loại báo chí.
新媒体|xīnméitǐ|d|truyền thông mới|📲|她在一家新媒体公司工作。|Cô ấy làm ở một công ty truyền thông mới.
频道|píndào|d|kênh|📺|体育频道正在直播比赛。|Kênh thể thao đang phát trực tiếp trận đấu.
访谈|fǎngtán|v|phỏng vấn, tọa đàm|🎙️|我喜欢看名人访谈节目。|Tôi thích xem chương trình phỏng vấn người nổi tiếng.
解说|jiěshuō|v|thuyết minh, bình luận (trận đấu)|🎙️|他负责解说这场足球比赛。|Anh ấy phụ trách bình luận trận bóng này.
播|bō|v|phát (sóng)|📡|电视上正在播新闻。|Trên tivi đang phát thời sự.
录制|lùzhì|v|thu, ghi hình (chương trình)|🎥|节目明天开始录制。|Chương trình mai bắt đầu ghi hình.
录像|lùxiàng|v|quay video; băng hình|📹|朋友帮我们的婚礼录像。|Bạn tôi quay video đám cưới giúp chúng tôi.
摄像|shèxiàng|v|quay phim|📹|这里禁止摄像。|Ở đây cấm quay phim.
摄像头|shèxiàngtóu|d|camera|📷|楼道里安装了摄像头。|Hành lang có lắp camera.
图像|túxiàng|d|hình ảnh|🖼️|电视的图像不太清楚。|Hình ảnh tivi không rõ lắm.
图表|túbiǎo|d|biểu đồ|📊|请看这张图表。|Xin xem biểu đồ này.
卡片|kǎpiàn|d|tấm thẻ, thiệp|🎴|我用卡片记生词。|Tôi dùng thẻ để nhớ từ mới.
多媒体|duōméitǐ|d|đa phương tiện|🖥️|教室里有多媒体设备。|Trong lớp có thiết bị đa phương tiện.
通讯|tōngxùn|d|thông tin liên lạc|📡|山里的通讯不太方便。|Liên lạc trong núi không thuận tiện lắm.
通信|tōngxìn|v|liên lạc, viễn thông|📶|他在通信公司上班。|Anh ấy làm ở công ty viễn thông.
通话|tōnghuà|v|gọi điện, đàm thoại|📞|我们每天晚上通话。|Tối nào chúng tôi cũng gọi điện.
热线|rèxiàn|d|đường dây nóng|☎️|有问题可以打服务热线。|Có vấn đề có thể gọi đường dây nóng.
传真|chuánzhēn|d|fax|📠|请把文件用传真发给我。|Hãy fax tài liệu cho tôi.
传输|chuánshū|v|truyền tải||数据传输的速度很快。|Tốc độ truyền dữ liệu rất nhanh.
链接|liànjiē|d|đường dẫn, liên kết|🔗|请点击下面的链接。|Hãy bấm vào liên kết bên dưới.
点击|diǎnjī|v|nhấp chuột, bấm|🖱️|点击这里就能下载。|Bấm vào đây là tải được.
浏览器|liúlǎnqì|d|trình duyệt|🌐|请更新您的浏览器。|Hãy cập nhật trình duyệt của bạn.
联网|liánwǎng|v|kết nối mạng|📶|这台电视可以联网。|Tivi này có thể kết nối mạng.
网|wǎng|d|lưới; mạng|🕸️|他用网捕鱼。|Anh ấy dùng lưới bắt cá.
流量|liúliàng|d|lưu lượng; dung lượng mạng|📶|我这个月的流量用完了。|Dung lượng mạng tháng này của tôi hết rồi.
存储|cúnchǔ|v|lưu trữ|💾|手机存储空间不够了。|Bộ nhớ điện thoại không đủ nữa.
查询|cháxún|v|tra cứu|🔍|成绩可以上网查询。|Điểm có thể tra cứu trên mạng.
粘贴|zhāntiē|v|dán (văn bản)|📋|先复制，再粘贴。|Sao chép trước rồi dán.
粘|zhān|v|dán, dính||请把照片粘在这儿。|Hãy dán ảnh vào đây.
扫描|sǎomiáo|v|quét (ảnh, mã)|📠|请把护照扫描一份给我。|Hãy quét cho tôi một bản hộ chiếu.
撤回|chèhuí|v|thu hồi||他把刚才的短信撤回了。|Anh ấy thu hồi tin nhắn vừa rồi.
漏洞|lòudòng|d|lỗ hổng||这个软件有安全漏洞。|Phần mềm này có lỗ hổng bảo mật.
性能|xìngnéng|d|tính năng, hiệu năng||这辆车的性能非常好。|Tính năng của chiếc xe này rất tốt.
型号|xínghào|d|kiểu máy, mẫu mã||你的手机是什么型号？|Điện thoại của bạn là mẫu nào?
人工智能|réngōng zhìnéng|e|trí tuệ nhân tạo|🤖|人工智能正在改变我们的生活。|Trí tuệ nhân tạo đang thay đổi cuộc sống chúng ta.
高新技术|gāoxīn-jìshù|e|công nghệ cao và mới|🚀|政府支持高新技术企业。|Chính phủ hỗ trợ doanh nghiệp công nghệ cao.
数字化|shùzìhuà|v|số hóa|💾|图书馆正在把古书数字化。|Thư viện đang số hóa sách cổ.
机械|jīxiè|d|máy móc, cơ khí|⚙️|现在种地都用机械了。|Bây giờ làm ruộng đều dùng máy móc rồi.
仪器|yíqì|d|dụng cụ, máy móc (khoa học)|🔬|实验室里有很多先进的仪器。|Trong phòng thí nghiệm có nhiều thiết bị tiên tiến.
启动|qǐdòng|v|khởi động|▶️|电脑启动得很慢。|Máy tính khởi động rất chậm.
运行|yùnxíng|v|vận hành, chạy||列车正常运行。|Đoàn tàu vận hành bình thường.
故障|gùzhàng|d|sự cố, trục trặc|⚠️|电梯出故障了。|Thang máy gặp sự cố rồi.
检测|jiǎncè|v|kiểm tra, xét nghiệm||这批产品要经过检测。|Lô sản phẩm này phải qua kiểm tra.
检验|jiǎnyàn|v|kiểm nghiệm||实践可以检验理论。|Thực tiễn có thể kiểm nghiệm lý thuyết.
监测|jiāncè|v|giám sát, theo dõi (số liệu)|📡|这台机器可以监测空气质量。|Máy này có thể theo dõi chất lượng không khí.
定位|dìngwèi|v|định vị|📍|手机可以给我们定位。|Điện thoại có thể định vị cho chúng ta.
模拟|mónǐ|v|mô phỏng||考试前我们做了一次模拟考试。|Trước kỳ thi chúng tôi làm một bài thi thử.
模型|móxíng|d|mô hình|✈️|他喜欢做飞机模型。|Anh ấy thích làm mô hình máy bay.
科幻|kēhuàn|d|khoa học viễn tưởng|🛸|我最爱看科幻电影。|Tôi thích xem phim khoa học viễn tưởng nhất.
专利|zhuānlì|d|bằng sáng chế|📜|他有好几项专利。|Anh ấy có mấy bằng sáng chế.
# Thể thao và trò chơi
田径|tiánjìng|d|điền kinh|🏃|他是一名田径运动员。|Anh ấy là vận động viên điền kinh.
棒球|bàngqiú|d|bóng chày|⚾|美国人很喜欢打棒球。|Người Mỹ rất thích chơi bóng chày.
台球|táiqiú|d|bi-a|🎱|周末他常跟朋友打台球。|Cuối tuần anh ấy thường chơi bi-a với bạn.
体操|tǐcāo|d|thể dục dụng cụ|🤸|她六岁就开始练体操。|Cô ấy bắt đầu tập thể dục dụng cụ từ sáu tuổi.
滑冰|huábīng|v|trượt băng|⛸️|冬天我们去湖上滑冰。|Mùa đông chúng tôi ra hồ trượt băng.
滑雪|huáxuě|v|trượt tuyết|⛷️|我还没学会滑雪。|Tôi vẫn chưa biết trượt tuyết.
跳水|tiàoshuǐ|v|nhảy cầu|🤿|她获得了跳水比赛的冠军。|Cô ấy vô địch cuộc thi nhảy cầu.
射击|shèjī|v|bắn súng|🎯|他是射击比赛的第一名。|Anh ấy đứng nhất cuộc thi bắn súng.
射|shè|v|bắn, sút|🏹|他一脚把球射进了球门。|Anh ấy sút một cú vào khung thành.
箭|jiàn|d|mũi tên|🏹|这支箭射得很准。|Mũi tên này bắn rất chuẩn.
剑|jiàn|d|kiếm|⚔️|爷爷早上在公园练剑。|Sáng ông tập kiếm trong công viên.
围棋|wéiqí|d|cờ vây|⚫|爸爸教我下围棋。|Bố dạy tôi chơi cờ vây.
象棋|xiàngqí|d|cờ tướng|♟️|两位老人在树下下象棋。|Hai cụ già chơi cờ tướng dưới gốc cây.
棋子|qízǐ|d|quân cờ|♟️|少了一个棋子，不能下了。|Thiếu một quân cờ, không chơi được nữa.
钓鱼|diàoyú|v|câu cá|🎣|他周末喜欢去湖边钓鱼。|Cuối tuần anh ấy thích ra hồ câu cá.
竞赛|jìngsài|d|cuộc thi, thi đua|🏅|她参加了全国数学竞赛。|Cô ấy tham gia cuộc thi Toán toàn quốc.
赛事|sàishì|d|giải đấu, sự kiện thi đấu|🏟️|这是今年最重要的赛事。|Đây là giải đấu quan trọng nhất năm nay.
场次|chǎngcì|d|suất (chiếu, diễn), số trận|🎟️|这部电影一天有八个场次。|Bộ phim này một ngày có tám suất chiếu.
亚军|yàjūn|d|á quân|🥈|我们队得了亚军。|Đội chúng tôi được á quân.
季军|jìjūn|d|hạng ba|🥉|他在比赛中获得季军。|Anh ấy giành hạng ba trong cuộc thi.
金牌|jīnpái|d|huy chương vàng|🥇|中国队又得了一块金牌。|Đội Trung Quốc lại giành thêm một huy chương vàng.
银牌|yínpái|d|huy chương bạc|🥈|她拿到了一块银牌。|Cô ấy giành được một huy chương bạc.
铜牌|tóngpái|d|huy chương đồng|🥉|这是他们国家的第一块铜牌。|Đây là huy chương đồng đầu tiên của nước họ.
奖牌|jiǎngpái|d|huy chương|🏅|墙上挂着他的奖牌。|Trên tường treo huy chương của anh ấy.
奖品|jiǎngpǐn|d|phần thưởng|🎁|第一名的奖品是一台电脑。|Phần thưởng giải nhất là một máy tính.
抽奖|chōujiǎng|v|bốc thăm trúng thưởng|🎰|买东西可以参加抽奖。|Mua hàng được tham gia bốc thăm trúng thưởng.
中奖|zhòngjiǎng|v|trúng thưởng|🎉|我买彩票从来没中奖。|Tôi mua vé số chưa bao giờ trúng.
彩票|cǎipiào|d|vé số|🎫|他每周买一张彩票。|Tuần nào anh ấy cũng mua một tờ vé số.
国旗|guóqí|d|quốc kỳ|🚩|运动员举着国旗进场。|Vận động viên cầm quốc kỳ tiến vào sân.
国歌|guógē|d|quốc ca|🎼|大家站起来唱国歌。|Mọi người đứng dậy hát quốc ca.
排名|páimíng|v|xếp hạng|📊|他在全班排名第三。|Cậu ấy xếp thứ ba trong lớp.
击败|jībài|v|đánh bại|🥊|他们击败了去年的冠军。|Họ đã đánh bại nhà vô địch năm ngoái.
战胜|zhànshèng|v|chiến thắng, vượt qua||她终于战胜了疾病。|Cuối cùng cô ấy đã chiến thắng bệnh tật.
败|bài|v|thua, thất bại||这场比赛我们败了。|Trận này chúng tôi thua rồi.
淘汰|táotài|v|loại, đào thải||第一轮就有十个人被淘汰。|Ngay vòng một đã có mười người bị loại.
入选|rùxuǎn|v|được chọn vào||她入选了国家队。|Cô ấy được chọn vào đội tuyển quốc gia.
选拔|xuǎnbá|v|tuyển chọn||学校正在选拔参赛的选手。|Trường đang tuyển chọn thí sinh dự thi.
评选|píngxuǎn|v|bình chọn|🗳️|观众可以评选最喜欢的演员。|Khán giả có thể bình chọn diễn viên yêu thích nhất.
夺取|duóqǔ|v|giành lấy||他们夺取了最后的胜利。|Họ đã giành thắng lợi cuối cùng.
夺|duó|v|đoạt, giật||她在比赛中夺得金牌。|Cô ấy đoạt huy chương vàng trong cuộc thi.
争夺|zhēngduó|v|tranh giành||两个队争夺冠军。|Hai đội tranh chức vô địch.
奔跑|bēnpǎo|v|chạy, phi nước đại|🏃|孩子们在草地上奔跑。|Bọn trẻ chạy nhảy trên bãi cỏ.
# Kinh tế và tài chính
金融|jīnróng|d|tài chính|💹|上海是中国的金融中心。|Thượng Hải là trung tâm tài chính của Trung Quốc.
贸易|màoyì|d|thương mại, mậu dịch|🚢|两国贸易发展很快。|Thương mại hai nước phát triển rất nhanh.
货币|huòbì|d|tiền tệ|💱|每个国家都有自己的货币。|Nước nào cũng có tiền tệ riêng.
金钱|jīnqián|d|tiền bạc|💰|金钱买不到时间。|Tiền bạc không mua được thời gian.
财富|cáifù|d|của cải, tài sản|💎|健康是最大的财富。|Sức khỏe là tài sản lớn nhất.
财产|cáichǎn|d|tài sản||他把全部财产捐给了学校。|Ông đã quyên toàn bộ tài sản cho trường học.
财务|cáiwù|d|tài vụ, tài chính (công ty)|🧾|她在公司负责财务工作。|Cô ấy phụ trách tài chính ở công ty.
财物|cáiwù|d|tiền của, đồ có giá trị||请保管好您的个人财物。|Xin giữ gìn tài sản cá nhân của quý khách.
理财|lǐcái|v|quản lý tài chính|📈|年轻人应该学会理财。|Người trẻ nên học cách quản lý tài chính.
资本|zīběn|d|tư bản, vốn||年轻就是最大的资本。|Tuổi trẻ chính là vốn quý nhất.
资产|zīchǎn|d|tài sản (doanh nghiệp)||这家公司资产超过十亿。|Tài sản công ty này vượt quá một tỷ.
基金|jījīn|d|quỹ|💵|他买了一些基金。|Anh ấy mua một ít chứng chỉ quỹ.
股票|gǔpiào|d|cổ phiếu|📈|很多人想通过股票赚钱。|Nhiều người muốn kiếm tiền từ cổ phiếu.
股市|gǔshì|d|thị trường chứng khoán|📉|最近股市变化很大。|Dạo này thị trường chứng khoán biến động lớn.
炒股|chǎogǔ|v|chơi chứng khoán|📈|他因为炒股亏了很多钱。|Anh ấy lỗ nhiều tiền vì chơi chứng khoán.
投资|tóuzī|v|đầu tư|💰|很多外国公司来这里投资。|Nhiều công ty nước ngoài đến đây đầu tư.
贷款|dàikuǎn|v|vay (ngân hàng); khoản vay|🏦|他向银行贷款买房子。|Anh ấy vay ngân hàng mua nhà.
利息|lìxī|d|tiền lãi||把钱存进银行可以拿到利息。|Gửi tiền vào ngân hàng được nhận lãi.
储蓄|chǔxù|v|gửi tiết kiệm|🐷|父母有储蓄的习惯。|Bố mẹ có thói quen tiết kiệm.
汇款|huìkuǎn|v|chuyển tiền|💸|我要去银行给儿子汇款。|Tôi phải ra ngân hàng chuyển tiền cho con trai.
汇|huì|v|chuyển (tiền); tụ lại||我已经把钱汇给你了。|Tôi đã chuyển tiền cho bạn rồi.
余额|yú'é|d|số dư||请查一下卡里的余额。|Hãy kiểm tra số dư trong thẻ.
金额|jīn'é|d|số tiền||请写上具体金额。|Hãy ghi số tiền cụ thể.
账单|zhàngdān|d|hóa đơn (cần trả)|🧾|我收到了这个月的电费账单。|Tôi nhận được hóa đơn tiền điện tháng này.
发票|fāpiào|d|hóa đơn (thuế)|🧾|请给我开一张发票。|Xin xuất cho tôi một hóa đơn.
支出|zhīchū|d|khoản chi, chi tiêu||这个月的支出比收入还多。|Chi tiêu tháng này còn nhiều hơn thu nhập.
收益|shōuyì|d|lợi ích, lợi tức||这项投资的收益很好。|Lợi tức của khoản đầu tư này rất tốt.
亏损|kuīsǔn|v|thua lỗ|📉|公司去年亏损了两百万。|Năm ngoái công ty lỗ hai triệu.
破产|pòchǎn|v|phá sản||他的公司破产了。|Công ty của anh ấy phá sản rồi.
倒闭|dǎobì|v|đóng cửa, phá sản||经济不好，很多工厂倒闭了。|Kinh tế kém, nhiều nhà máy đóng cửa.
成交|chéngjiāo|v|giao dịch thành công, chốt giá|🤝|好，两百块，成交！|Được, 200 tệ, chốt!
定价|dìngjià|v|định giá; giá niêm yết||这本书定价三十元。|Quyển sách này giá niêm yết 30 tệ.
性价比|xìngjiàbǐ|d|hiệu quả so với giá tiền||这款手机性价比很高。|Mẫu điện thoại này rất đáng tiền.
昂贵|ángguì|a|đắt đỏ|💸|这种药非常昂贵。|Loại thuốc này vô cùng đắt đỏ.
实惠|shíhuì|a|có lợi, phải chăng||这家饭店的菜好吃又实惠。|Món ăn quán này vừa ngon vừa phải chăng.
贵重|guìzhòng|a|quý giá||贵重物品请自己保管。|Đồ quý giá xin tự bảo quản.
富裕|fùyù|a|giàu có, dư dả||人们的生活越来越富裕。|Đời sống người dân ngày càng dư dả.
贫困|pínkùn|a|nghèo khó||他帮助了很多贫困学生。|Ông đã giúp đỡ nhiều học sinh nghèo.
补贴|bǔtiē|d|trợ cấp||公司每月有交通补贴。|Công ty có trợ cấp đi lại hằng tháng.
福利|fúlì|d|phúc lợi||这家公司的福利非常好。|Phúc lợi của công ty này rất tốt.
薪水|xīnshui|d|tiền lương|💵|他对自己的薪水很满意。|Anh ấy rất hài lòng với tiền lương của mình.
跌|diē|v|giảm, tụt (giá); ngã|📉|他买的股票跌了不少。|Cổ phiếu anh ấy mua giảm khá nhiều.
供应|gōngyìng|v|cung ứng||这里二十四小时供应热水。|Ở đây cung cấp nước nóng 24 giờ.
供给|gōngjǐ|v|cung cấp||粮食供给十分充足。|Nguồn cung lương thực vô cùng dồi dào.
短缺|duǎnquē|v|thiếu hụt||战争使粮食短缺。|Chiến tranh khiến lương thực thiếu hụt.
# Mua bán và sản xuất
厂家|chǎngjiā|d|nhà sản xuất, xưởng|🏭|我们直接从厂家进货。|Chúng tôi nhập hàng trực tiếp từ xưởng.
厂商|chǎngshāng|d|hãng sản xuất||这家厂商生产手机。|Hãng này sản xuất điện thoại.
百货|bǎihuò|d|bách hóa|🏬|妈妈在百货商店工作。|Mẹ làm việc ở cửa hàng bách hóa.
经商|jīngshāng|v|kinh doanh, buôn bán||他辞职以后开始经商。|Anh ấy nghỉ việc rồi bắt đầu kinh doanh.
订单|dìngdān|d|đơn hàng|📋|今天我们收到两百个订单。|Hôm nay chúng tôi nhận được 200 đơn hàng.
下单|xiàdān|v|đặt hàng, lên đơn|🛒|现在下单，明天就能到。|Đặt hàng bây giờ, mai là đến.
采购|cǎigòu|v|thu mua, mua sắm (số lượng lớn)|🛒|过年前家家都忙着采购。|Trước Tết nhà nhà bận mua sắm.
推销|tuīxiāo|v|chào hàng, tiếp thị||他每天到处推销产品。|Ngày nào anh ấy cũng đi khắp nơi chào hàng.
畅销|chàngxiāo|v|bán chạy|🔥|这本小说非常畅销。|Cuốn tiểu thuyết này bán rất chạy.
现货|xiànhuò|d|hàng có sẵn||这款鞋没有现货，要等一周。|Mẫu giày này không có sẵn, phải đợi một tuần.
上市|shàngshì|v|ra mắt thị trường; lên sàn||新手机下个月上市。|Điện thoại mới tháng sau ra mắt.
商标|shāngbiāo|d|nhãn hiệu|®️|每个品牌都有自己的商标。|Thương hiệu nào cũng có nhãn hiệu riêng.
产地|chǎndì|d|nơi sản xuất||请看一下茶叶的产地。|Hãy xem nơi sản xuất của trà.
产出|chǎnchū|v|tạo ra, cho sản lượng||这块地每年产出很多粮食。|Mảnh đất này mỗi năm cho nhiều lương thực.
国产|guóchǎn|a|hàng trong nước||现在国产手机质量很好。|Bây giờ điện thoại nội địa chất lượng rất tốt.
高端|gāoduān|a|cao cấp||这个品牌专门做高端产品。|Thương hiệu này chuyên làm sản phẩm cao cấp.
制品|zhìpǐn|d|chế phẩm, sản phẩm||这家商店卖各种银制品。|Cửa hàng này bán đủ loại đồ bằng bạc.
工序|gōngxù|d|công đoạn||做这种瓷器要经过很多工序。|Làm loại đồ sứ này phải qua nhiều công đoạn.
流程|liúchéng|d|quy trình||请先了解一下工作流程。|Xin tìm hiểu quy trình làm việc trước.
定制|dìngzhì|v|đặt làm riêng||这套西装是定制的。|Bộ vest này là đặt may riêng.
打造|dǎzào|v|tạo dựng, xây dựng||我们要打造自己的品牌。|Chúng ta phải tạo dựng thương hiệu riêng.
保修|bǎoxiū|v|bảo hành|🛠️|这台冰箱保修三年。|Tủ lạnh này bảo hành ba năm.
保管|bǎoguǎn|v|bảo quản, giữ hộ||这些文件由秘书保管。|Những tài liệu này do thư ký giữ.
收购|shōugòu|v|thu mua, mua lại||他们收购了一家小公司。|Họ đã mua lại một công ty nhỏ.
收取|shōuqǔ|v|thu (phí)||停车场每小时收取五元。|Bãi xe thu 5 tệ mỗi giờ.
转让|zhuǎnràng|v|chuyển nhượng, sang lại||这家店铺正在转让。|Cửa hàng này đang sang lại.
代理|dàilǐ|v|đại lý; làm thay||他代理这个品牌的服装。|Anh ấy làm đại lý quần áo của thương hiệu này.
赔偿|péicháng|v|bồi thường||航空公司要赔偿乘客的损失。|Hãng hàng không phải bồi thường thiệt hại cho hành khách.
补偿|bǔcháng|v|bù đắp, đền bù||他想补偿自己给家人造成的伤害。|Anh ấy muốn bù đắp tổn thương mình gây ra cho gia đình.
归还|guīhuán|v|trả lại||请按时归还图书。|Xin trả sách đúng hạn.
参展|cānzhǎn|v|tham gia triển lãm||今年有三百家企业参展。|Năm nay có 300 doanh nghiệp tham gia triển lãm.
博览会|bólǎnhuì|d|hội chợ triển lãm|🎪|这次博览会吸引了很多外国企业。|Hội chợ lần này thu hút nhiều doanh nghiệp nước ngoài.
券|quàn|d|phiếu, vé|🎟️|这张优惠券明天到期。|Phiếu ưu đãi này mai hết hạn.
正规|zhèngguī|a|chính quy, chính thống||买药要去正规药店。|Mua thuốc phải đến hiệu thuốc chính quy.
# Công việc và tổ chức
岗位|gǎngwèi|d|vị trí công việc, cương vị||他在这个岗位上工作了十年。|Anh ấy làm ở vị trí này mười năm rồi.
职位|zhíwèi|d|chức vị||他对这个职位很感兴趣。|Anh ấy rất hứng thú với chức vị này.
职务|zhíwù|d|chức vụ||请写上你的姓名和职务。|Hãy ghi họ tên và chức vụ của bạn.
职责|zhízé|d|chức trách, trách nhiệm||保护病人是医生的职责。|Bảo vệ bệnh nhân là chức trách của bác sĩ.
求职|qiúzhí|v|xin việc, tìm việc||他正忙着写求职信。|Anh ấy đang bận viết thư xin việc.
录用|lùyòng|v|tuyển dụng, nhận vào làm||我被这家公司录用了。|Tôi được công ty này nhận rồi.
用人|yòngrén|v|dùng người, tuyển người||很多用人单位更看重经验。|Nhiều đơn vị tuyển dụng coi trọng kinh nghiệm hơn.
从业|cóngyè|v|hành nghề, làm trong ngành||这个行业有几百万从业人员。|Ngành này có mấy triệu người làm.
兼职|jiānzhí|v|làm thêm, kiêm nhiệm||他周末在咖啡店兼职。|Cuối tuần anh ấy làm thêm ở quán cà phê.
值班|zhíbān|v|trực ca|🌙|这个周末轮到我值班。|Cuối tuần này đến lượt tôi trực.
打卡|dǎkǎ|v|chấm công; check-in|⏱️|上班前别忘了打卡。|Trước giờ làm đừng quên chấm công.
劳动力|láodònglì|d|sức lao động, lực lượng lao động||农村缺少年轻劳动力。|Nông thôn thiếu lao động trẻ.
分工|fēngōng|v|phân công lao động||我们分工合作，很快就做完了。|Chúng tôi phân công hợp tác nên làm xong rất nhanh.
人事|rénshì|d|nhân sự||她在人事部门工作。|Cô ấy làm ở phòng nhân sự.
调动|diàodòng|v|điều động; huy động||公司最近有一些人事调动。|Dạo này công ty có một số điều động nhân sự.
事务|shìwù|d|công việc, sự vụ||他每天要处理很多事务。|Mỗi ngày anh ấy phải xử lý nhiều công việc.
事项|shìxiàng|d|mục, việc (cần chú ý)||请看一下注意事项。|Xin đọc các điều cần lưu ý.
业|yè|x|nghiệp, ngành (hậu tố)||旅游业给当地带来了很多机会。|Ngành du lịch mang lại nhiều cơ hội cho địa phương.
协会|xiéhuì|d|hiệp hội||他加入了作家协会。|Ông gia nhập hội nhà văn.
社|shè|d|hội, nhà (xuất bản), xã||他们一起成立了一个读书社。|Họ cùng nhau lập một câu lạc bộ đọc sách.
集团|jítuán|d|tập đoàn|🏢|这个集团有二十家公司。|Tập đoàn này có hai mươi công ty.
团体|tuántǐ|d|đoàn thể, nhóm||团体票比较便宜。|Vé đoàn rẻ hơn.
论坛|lùntán|d|diễn đàn|💬|他经常在论坛上发表看法。|Anh ấy thường phát biểu ý kiến trên diễn đàn.
体系|tǐxì|d|hệ thống||学校有完整的教学体系。|Trường có hệ thống giảng dạy hoàn chỉnh.
机制|jīzhì|d|cơ chế||公司需要新的管理机制。|Công ty cần cơ chế quản lý mới.
高层|gāocéng|d|cấp cao; cao tầng||公司高层正在开会。|Lãnh đạo cấp cao của công ty đang họp.
创办|chuàngbàn|v|sáng lập, mở||他创办了一所学校。|Ông đã sáng lập một ngôi trường.
创建|chuàngjiàn|v|xây dựng, thành lập||他们一起创建了这个网站。|Họ cùng nhau lập ra trang web này.
创立|chuànglì|v|sáng lập||这个品牌创立于一百年前。|Thương hiệu này sáng lập cách đây một trăm năm.
开创|kāichuàng|v|mở ra, khai sáng||他们开创了新的事业。|Họ đã mở ra sự nghiệp mới.
开设|kāishè|v|mở (lớp, chi nhánh)||学校开设了三门新课程。|Trường mở ba khóa học mới.
运营|yùnyíng|v|vận hành, điều hành||地铁新线路开始运营了。|Tuyến tàu điện ngầm mới đã bắt đầu vận hành.
主办|zhǔbàn|v|đứng ra tổ chức||这次比赛由我们学校主办。|Cuộc thi này do trường chúng tôi tổ chức.
承办|chéngbàn|v|nhận tổ chức, đảm nhận||这座城市承办了亚洲运动会。|Thành phố này đã đăng cai Đại hội thể thao châu Á.
筹备|chóubèi|v|trù bị, chuẩn bị||婚礼正在筹备中。|Đám cưới đang được chuẩn bị.
策划|cèhuà|v|lên kế hoạch, lên ý tưởng||这个活动是她策划的。|Hoạt động này do cô ấy lên kế hoạch.
策略|cèlüè|d|chiến lược, sách lược|♟️|我们要改变市场策略。|Chúng ta phải thay đổi chiến lược thị trường.
规划|guīhuà|d|quy hoạch, kế hoạch dài hạn||你对未来有什么规划？|Bạn có kế hoạch gì cho tương lai?
决策|juécè|v|quyết sách, ra quyết định||公司的决策非常正确。|Quyết sách của công ty vô cùng đúng đắn.
汇报|huìbào|v|báo cáo (lên trên)||我每周向经理汇报工作。|Hằng tuần tôi báo cáo công việc với giám đốc.
指挥|zhǐhuī|v|chỉ huy|🎼|警察在路口指挥交通。|Cảnh sát chỉ huy giao thông ở ngã tư.
指示|zhǐshì|d|chỉ thị||我们按照上级的指示办事。|Chúng tôi làm việc theo chỉ thị của cấp trên.
指定|zhǐdìng|v|chỉ định||请把垃圾放到指定的地方。|Xin bỏ rác vào nơi quy định.
委托|wěituō|v|ủy thác||他委托律师处理这件事。|Anh ấy ủy thác luật sư xử lý việc này.
带领|dàilǐng|v|dẫn dắt, dẫn đầu||老师带领学生参观工厂。|Thầy dẫn học sinh tham quan nhà máy.
率领|shuàilǐng|v|dẫn đầu, chỉ huy||教练率领队员参加比赛。|Huấn luyện viên dẫn đội đi thi đấu.
率先|shuàixiān|f|dẫn đầu, là người đầu tiên||他率先举手回答问题。|Cậu ấy là người đầu tiên giơ tay trả lời.
主导|zhǔdǎo|v|chủ đạo, dẫn dắt||这个项目由中方主导。|Dự án này do phía Trung Quốc chủ đạo.
协助|xiézhù|v|hỗ trợ, trợ giúp||请大家协助警察工作。|Xin mọi người hỗ trợ công việc của cảnh sát.
辅助|fǔzhù|v|phụ trợ||电脑可以辅助教学。|Máy tính có thể hỗ trợ giảng dạy.
协调|xiétiáo|v|điều phối, phối hợp; hài hòa||经理负责协调各部门的工作。|Quản lý phụ trách điều phối công việc các phòng ban.
# Chính trị và pháp luật
政策|zhèngcè|d|chính sách||国家出台了新的教育政策。|Nhà nước ban hành chính sách giáo dục mới.
民主|mínzhǔ|a|dân chủ||班长是大家民主选出来的。|Lớp trưởng được mọi người bầu ra một cách dân chủ.
权力|quánlì|d|quyền lực||他没有权力这样做。|Ông ta không có quyền làm như vậy.
革命|gémìng|v|cách mạng||这是一次技术革命。|Đây là một cuộc cách mạng công nghệ.
外交|wàijiāo|d|ngoại giao|🤝|两国建立了外交关系。|Hai nước đã thiết lập quan hệ ngoại giao.
联合国|Liánhéguó|d|Liên Hợp Quốc|🇺🇳|他在联合国工作过几年。|Ông từng làm việc ở Liên Hợp Quốc vài năm.
国情|guóqíng|d|tình hình đất nước||每个国家的国情不同。|Tình hình mỗi nước mỗi khác.
官方|guānfāng|d|chính thức, phía nhà nước||请看官方发布的消息。|Hãy xem thông tin chính thức.
投票|tóupiào|v|bỏ phiếu, bầu chọn|🗳️|大家投票选出了班长。|Mọi người bỏ phiếu bầu lớp trưởng.
当选|dāngxuǎn|v|trúng cử||他当选为新一届主席。|Ông trúng cử chủ tịch khóa mới.
会见|huìjiàn|v|hội kiến, tiếp||总理会见了外国客人。|Thủ tướng tiếp khách nước ngoài.
谈判|tánpàn|v|đàm phán||双方的谈判很顺利。|Cuộc đàm phán của hai bên rất thuận lợi.
法规|fǎguī|d|quy định pháp luật||开公司要了解有关法规。|Mở công ty phải nắm các quy định pháp luật liên quan.
法定|fǎdìng|a|theo luật định||国庆是法定假日。|Quốc khánh là ngày nghỉ theo luật định.
违规|wéiguī|v|vi phạm quy định||违规停车会被罚款。|Đỗ xe sai quy định sẽ bị phạt tiền.
犯|fàn|v|phạm, mắc (lỗi)||他又犯了同样的错误。|Anh ấy lại mắc lỗi y như vậy.
罪|zuì|d|tội||他没有罪，警察抓错人了。|Anh ấy vô tội, cảnh sát bắt nhầm người rồi.
杀|shā|v|giết||他们认为杀动物是不对的。|Họ cho rằng giết động vật là sai.
偷|tōu|v|trộm|🥷|我的自行车被偷了。|Xe đạp của tôi bị trộm mất rồi.
暴力|bàolì|d|bạo lực||暴力解决不了问题。|Bạo lực không giải quyết được vấn đề.
处罚|chǔfá|v|xử phạt||违反规定的人会受到处罚。|Người vi phạm quy định sẽ bị xử phạt.
惩罚|chéngfá|v|trừng phạt||父母不应该用打骂来惩罚孩子。|Bố mẹ không nên phạt con bằng đánh mắng.
追究|zhuījiū|v|truy cứu||公司会追究他的责任。|Công ty sẽ truy cứu trách nhiệm của anh ta.
监督|jiāndū|v|giám sát||请大家监督我们的工作。|Mong mọi người giám sát công việc của chúng tôi.
治理|zhìlǐ|v|quản lý, xử lý (môi trường)||政府正在治理空气污染。|Chính phủ đang xử lý ô nhiễm không khí.
许可|xǔkě|v|cho phép||没有许可，不能进入。|Không được phép thì không được vào.
不许|bùxǔ|v|không được phép||妈妈不许我晚上出去。|Mẹ không cho tôi ra ngoài buổi tối.
不得|bùdé|v|không được (văn bản)||参观时不得拍照。|Khi tham quan không được chụp ảnh.
严禁|yánjìn|v|nghiêm cấm|⛔|这里严禁烟火。|Ở đây nghiêm cấm lửa.
规范|guīfàn|d|quy phạm, chuẩn mực||你的发音不太规范。|Phát âm của bạn chưa chuẩn lắm.
纪律|jìlǜ|d|kỷ luật||学生要遵守学校纪律。|Học sinh phải tuân thủ kỷ luật nhà trường.
秩序|zhìxù|d|trật tự||请大家保持秩序，排队上车。|Xin mọi người giữ trật tự, xếp hàng lên xe.
正义|zhèngyì|d|chính nghĩa, công lý|⚖️|法官要为正义说话。|Thẩm phán phải lên tiếng vì công lý.
公正|gōngzhèng|a|công chính, công minh||裁判必须公正。|Trọng tài phải công minh.
平等|píngděng|a|bình đẳng||男女应该平等。|Nam nữ phải bình đẳng.
公开|gōngkāi|a|công khai||他公开承认了自己的错误。|Anh ấy công khai thừa nhận lỗi của mình.
公益|gōngyì|d|công ích, từ thiện|🎗️|她经常参加公益活动。|Cô ấy thường tham gia hoạt động công ích.
公|gōng|a|công (chung, nhà nước); đực||这是公事，跟个人感情无关。|Đây là việc công, không liên quan tình cảm cá nhân.
纠纷|jiūfēn|d|tranh chấp||两家因为土地发生了纠纷。|Hai nhà xảy ra tranh chấp đất đai.
投诉|tóusù|v|khiếu nại||顾客投诉服务员态度不好。|Khách khiếu nại thái độ phục vụ không tốt.
真相|zhēnxiàng|d|sự thật, chân tướng||大家都想知道事情的真相。|Mọi người đều muốn biết sự thật.
线索|xiànsuǒ|d|manh mối|🔍|警察找到了重要线索。|Cảnh sát tìm được manh mối quan trọng.
隐私|yǐnsī|d|riêng tư, đời tư|🔐|我们要尊重别人的隐私。|Chúng ta phải tôn trọng đời tư người khác.
# Chiến tranh và quân đội
战争|zhànzhēng|d|chiến tranh|⚔️|战争结束了，大家都很高兴。|Chiến tranh kết thúc rồi, ai cũng vui.
和平|hépíng|d|hòa bình|🕊️|人们希望世界永远和平。|Mọi người mong thế giới mãi hòa bình.
军队|jūnduì|d|quân đội|🪖|军队帮助灾区重建家园。|Quân đội giúp vùng thiên tai dựng lại nhà cửa.
部队|bùduì|d|đơn vị quân đội||他在部队生活了五年。|Anh ấy sống trong quân ngũ năm năm.
武器|wǔqì|d|vũ khí|🔫|机场禁止携带武器。|Sân bay cấm mang vũ khí.
枪|qiāng|d|súng|🔫|警察拿出了枪。|Cảnh sát rút súng ra.
战斗|zhàndòu|v|chiến đấu||士兵们战斗到最后。|Binh sĩ chiến đấu đến cùng.
打仗|dǎzhàng|v|đánh trận||爷爷从来不提打仗的事。|Ông không bao giờ nhắc chuyện đánh trận.
斗争|dòuzhēng|v|đấu tranh||人们为自由而斗争。|Con người đấu tranh vì tự do.
攻击|gōngjī|v|tấn công, công kích||狗突然攻击了一位老人。|Con chó đột nhiên tấn công một cụ già.
抵抗|dǐkàng|v|chống lại, kháng cự||多运动可以增强抵抗力。|Vận động nhiều có thể tăng sức đề kháng.
对抗|duìkàng|v|đối kháng, chống đối||两支强队的对抗非常精彩。|Cuộc đối đầu của hai đội mạnh rất hấp dẫn.
解放|jiěfàng|v|giải phóng||洗衣机解放了人们的双手。|Máy giặt giải phóng đôi tay con người.
消灭|xiāomiè|v|tiêu diệt||我们终于消灭了家里的老鼠。|Cuối cùng chúng tôi đã diệt hết chuột trong nhà.
逃|táo|v|trốn, chạy trốn|🏃|小偷儿从窗户逃走了。|Tên trộm trốn qua cửa sổ.
逃跑|táopǎo|v|bỏ chạy|🏃|他看见警察就逃跑了。|Thấy cảnh sát là hắn bỏ chạy.
躲避|duǒbì|v|tránh né||他们在树下躲避大雨。|Họ trú mưa to dưới gốc cây.
号召|hàozhào|v|kêu gọi||学校号召大家节约用水。|Trường kêu gọi mọi người tiết kiệm nước.
服从|fúcóng|v|phục tùng||军人必须服从命令。|Quân nhân phải phục tùng mệnh lệnh.
命令|mìnglìng|d|mệnh lệnh|📣|将军向士兵下了命令。|Tướng quân ra lệnh cho binh sĩ.
装备|zhuāngbèi|d|trang bị||登山前要准备好装备。|Trước khi leo núi phải chuẩn bị đủ trang bị.
危机|wēijī|d|khủng hoảng, nguy cơ||公司面临着严重的经济危机。|Công ty đang đối mặt khủng hoảng kinh tế nghiêm trọng.
# Động tác và thao tác
扑|pū|v|nhào tới, vồ||孩子扑到妈妈怀里。|Đứa bé nhào vào lòng mẹ.
闯|chuǎng|v|xông vào, vượt (đèn đỏ)|🚨|他闯红灯被罚了。|Anh ấy vượt đèn đỏ bị phạt.
闪|shǎn|v|lóe; né sang||远处有灯光在闪。|Đằng xa có ánh đèn nhấp nháy.
踩|cǎi|v|giẫm, đạp|👣|对不起，我踩到你的脚了。|Xin lỗi, tôi giẫm vào chân bạn rồi.
蹲|dūn|v|ngồi xổm||他蹲在地上看蚂蚁。|Cậu bé ngồi xổm xem kiến.
跪|guì|v|quỳ|🧎|他跪下来向她求婚。|Anh ấy quỳ xuống cầu hôn cô.
仰|yǎng|v|ngửa (mặt)||孩子仰着头看星星。|Đứa bé ngửa đầu ngắm sao.
迈|mài|v|bước, cất bước||他终于迈出了第一步。|Cuối cùng anh ấy cũng bước được bước đầu tiên.
转身|zhuǎnshēn|v|quay người||她转身离开了。|Cô ấy quay người bỏ đi.
转动|zhuàndòng|v|quay, xoay||轮子开始慢慢转动。|Bánh xe bắt đầu từ từ quay.
旋转|xuánzhuǎn|v|xoay tròn, quay|💫|地球在不停地旋转。|Trái Đất không ngừng quay.
扭|niǔ|v|vặn, xoay; trẹo||他跑步时扭了脚。|Anh ấy bị trẹo chân khi chạy bộ.
回头|huítóu|v|quay đầu lại; lát nữa||她走了几步，又回头看了看。|Cô ấy đi vài bước rồi lại ngoái nhìn.
后退|hòutuì|v|lùi lại|🔙|他吓得后退了两步。|Anh ấy sợ đến mức lùi lại hai bước.
招手|zhāoshǒu|v|vẫy tay|👋|他站在门口向我们招手。|Anh ấy đứng ở cửa vẫy tay với chúng tôi.
手势|shǒushì|d|cử chỉ tay|🤟|我不会说汉语，只能用手势。|Tôi không biết tiếng Trung, chỉ có thể ra hiệu bằng tay.
睁|zhēng|v|mở (mắt)|👀|孩子睁大了眼睛。|Đứa bé mở to mắt.
闭|bì|v|nhắm, đóng|😌|请闭上眼睛休息一会儿。|Hãy nhắm mắt nghỉ một lát.
瞧|qiáo|v|nhìn, xem (khẩu ngữ)|👀|你瞧，那边有彩虹！|Nhìn kìa, đằng kia có cầu vồng!
望|wàng|v|nhìn xa, trông||他站在窗前望着远处。|Anh ấy đứng trước cửa sổ nhìn ra xa.
捧|pěng|v|bưng, nâng (hai tay)||她手里捧着一束花。|Tay cô ấy ôm một bó hoa.
披|pī|v|khoác||他把外套披在她身上。|Anh ấy khoác áo lên người cô.
抛|pāo|v|ném, tung||他把球抛给了我。|Anh ấy tung bóng cho tôi.
撒|sǎ|v|rắc, vãi||在汤里撒一点儿盐。|Rắc một chút muối vào canh.
泼|pō|v|hắt, tạt|💦|他把水泼在了地上。|Anh ấy hắt nước xuống đất.
喷|pēn|v|phun, xịt|⛲|她在衣服上喷了一点儿香水。|Cô ấy xịt chút nước hoa lên áo.
淋|lín|v|dầm (mưa), dội|🌧️|我没带伞，全身都淋湿了。|Tôi không mang ô, ướt hết cả người.
泡|pào|v|ngâm, pha|🫖|爸爸喜欢泡茶喝。|Bố thích pha trà uống.
挖|wā|v|đào|⛏️|他们在院子里挖了一口井。|Họ đào một cái giếng trong sân.
埋|mái|v|chôn, vùi||小狗把骨头埋在树下。|Chú chó chôn khúc xương dưới gốc cây.
割|gē|v|cắt, gặt|🌾|农民正在田里割水稻。|Nông dân đang gặt lúa ngoài đồng.
砍|kǎn|v|chặt, đốn|🪓|这里不许砍树。|Ở đây không được chặt cây.
折|zhé|v|gấp; bẻ gãy||她用纸折了一只小鸟。|Cô ấy gấp một con chim bằng giấy.
卷|juǎn|v|cuộn, cuốn||他把画卷了起来。|Anh ấy cuộn bức tranh lại.
夹|jiā|v|kẹp, gắp|🥢|妈妈给我夹了一块鱼。|Mẹ gắp cho tôi một miếng cá.
叉|chā|d|cái nĩa; dấu chéo|❌|答案不对，请打一个叉。|Đáp án sai thì đánh dấu chéo.
扎|zhā|v|châm, chích, đâm|💉|小心别扎到手。|Cẩn thận kẻo đâm vào tay.
钻|zuān|v|chui; khoan||小猫钻到床下面去了。|Mèo con chui xuống gầm giường rồi.
塞|sāi|v|nhét; tắc||他把衣服塞进了箱子。|Anh ấy nhét quần áo vào vali.
掏|tāo|v|móc, lấy ra||他从口袋里掏出一把钥匙。|Anh ấy móc trong túi ra một chiếc chìa khóa.
牵|qiān|v|dắt, nắm (tay)||她牵着孩子的手过马路。|Cô ấy dắt tay con qua đường.
拖|tuō|v|kéo; lau (nhà); trì hoãn||他拖着一个大箱子。|Anh ấy kéo một chiếc vali lớn.
吊|diào|v|treo, móc lên||房间中间吊着一个大灯笼。|Giữa phòng treo một chiếc đèn lồng lớn.
撑|chēng|v|chống, đỡ; giương (ô); no căng|☂️|他撑着一把黑色的雨伞。|Anh ấy che một chiếc ô màu đen.
拦|lán|v|chặn, cản||警察拦住了那辆车。|Cảnh sát chặn chiếc xe đó lại.
端|duān|v|bưng|🍲|服务员端来了一碗汤。|Phục vụ bưng ra một bát canh.
扣|kòu|v|cài (cúc); trừ||把衣服扣好，外面很冷。|Cài cúc áo cẩn thận, bên ngoài lạnh lắm.
竖|shù|v|dựng đứng; dọc||他把箱子竖着放在墙边。|Anh ấy dựng đứng chiếc thùng bên tường.
捉|zhuō|v|bắt||孩子们在河边捉鱼。|Bọn trẻ bắt cá bên sông.
捕|bǔ|v|bắt, đánh (cá)|🎣|他们每天出海捕鱼。|Ngày nào họ cũng ra khơi đánh cá.
拾|shí|v|nhặt||他把地上的垃圾拾了起来。|Anh ấy nhặt rác trên đất lên.
添|tiān|v|thêm||请再给我添一点儿饭。|Cho tôi thêm chút cơm nữa.
添加|tiānjiā|v|thêm vào||这种食品没有添加糖。|Thực phẩm này không thêm đường.
放大|fàngdà|v|phóng to|🔍|请把这张照片放大一点儿。|Hãy phóng to bức ảnh này một chút.
放飞|fàngfēi|v|thả bay||孩子们放飞了手里的气球。|Bọn trẻ thả bay những quả bóng trên tay.
漂|piāo|v|trôi, nổi||一只小船漂在湖上。|Một chiếc thuyền nhỏ trôi trên hồ.
飘|piāo|v|bay phất phơ, bồng bềnh|🍃|天空中飘着几朵白云。|Trên trời lững lờ mấy đám mây trắng.
浮|fú|v|nổi||木头可以浮在水面上。|Gỗ có thể nổi trên mặt nước.
碰撞|pèngzhuàng|v|va chạm|💥|两辆车发生了碰撞。|Hai chiếc xe xảy ra va chạm.
灭|miè|v|tắt; diệt||风太大，火灭了。|Gió to quá, lửa tắt rồi.
歇|xiē|v|nghỉ||走累了，我们歇一会儿吧。|Đi mệt rồi, chúng ta nghỉ một lát đi.
打架|dǎjià|v|đánh nhau|🤼|两个孩子在教室里打架。|Hai đứa trẻ đánh nhau trong lớp.
使劲|shǐjìn|v|gắng sức, dùng sức|💪|大家一起使劲推车。|Mọi người cùng ra sức đẩy xe.
有劲|yǒujìn|a|khỏe, có sức||他胳膊真有劲。|Tay anh ấy khỏe thật.
出力|chūlì|v|góp sức||大家出钱出力，一起重建学校。|Mọi người góp tiền góp sức, cùng dựng lại trường.
# Giao tiếp và ứng xử
称呼|chēnghu|v|xưng hô, gọi||请问怎么称呼您？|Xin hỏi xưng hô với ông thế nào ạ?
称作|chēngzuò|v|gọi là||人们把这种花称作“月月红”。|Người ta gọi loại hoa này là “nguyệt nguyệt hồng”.
称号|chēnghào|d|danh hiệu|🎖️|他获得了“最佳员工”的称号。|Anh ấy nhận danh hiệu “Nhân viên xuất sắc nhất”.
拜访|bàifǎng|v|đến thăm (trang trọng)||明天我要去拜访一位老教授。|Mai tôi sẽ đến thăm một vị giáo sư già.
招待|zhāodài|v|tiếp đãi, chiêu đãi||主人热情地招待了我们。|Chủ nhà nhiệt tình tiếp đãi chúng tôi.
宴会|yànhuì|d|tiệc, yến tiệc|🥂|今天晚上有一个欢迎宴会。|Tối nay có một buổi tiệc chào mừng.
来往|láiwǎng|v|qua lại, giao thiệp||我们两家常常来往。|Hai nhà chúng tôi thường qua lại.
往来|wǎnglái|v|đi lại, giao dịch qua lại||两国人民友好往来。|Nhân dân hai nước giao lưu hữu nghị.
打交道|dǎ jiāodao|e|giao thiệp, tiếp xúc||他很会跟人打交道。|Anh ấy rất khéo giao thiệp.
交际|jiāojì|v|giao tiếp xã hội||她不太喜欢交际。|Cô ấy không thích giao tiếp xã hội lắm.
交谈|jiāotán|v|trò chuyện|💬|他们用汉语交谈。|Họ trò chuyện bằng tiếng Trung.
谈论|tánlùn|v|bàn luận, nói về||大家都在谈论这部新电影。|Mọi người đều đang bàn về bộ phim mới này.
议论|yìlùn|v|bàn tán||不要在背后议论别人。|Đừng bàn tán sau lưng người khác.
评论|pínglùn|v|bình luận|💬|很多人在网上评论这件事。|Nhiều người bình luận việc này trên mạng.
热议|rèyì|v|bàn luận sôi nổi||这个话题引起了网友热议。|Chủ đề này khiến cư dân mạng bàn luận sôi nổi.
争论|zhēnglùn|v|tranh luận||他们为这个问题争论了很久。|Họ tranh luận rất lâu về vấn đề này.
争议|zhēngyì|d|tranh cãi, tranh chấp||这个决定引起了很大争议。|Quyết định này gây tranh cãi lớn.
争吵|zhēngchǎo|v|cãi vã|🗯️|夫妻俩常常为小事争吵。|Hai vợ chồng thường cãi vã vì chuyện nhỏ.
吵架|chǎojià|v|cãi nhau|🗯️|他们昨天吵架了，现在还不说话。|Hôm qua họ cãi nhau, giờ vẫn chưa nói chuyện.
自言自语|zìyán-zìyǔ|e|lẩm bẩm một mình||他一边走一边自言自语。|Anh ấy vừa đi vừa lẩm bẩm một mình.
承诺|chéngnuò|v|hứa, cam kết|🤞|他承诺一定按时完成工作。|Anh ấy cam kết hoàn thành công việc đúng hạn.
答复|dáfù|v|trả lời, phúc đáp||公司还没有答复我。|Công ty vẫn chưa trả lời tôi.
提示|tíshì|v|gợi ý, nhắc nhở|💡|老师，能给我们一点儿提示吗？|Thưa thầy, thầy có thể gợi ý cho chúng em một chút không?
暗示|ànshì|v|ám chỉ, ra hiệu ngầm||他用眼睛暗示我别说话。|Anh ấy dùng mắt ra hiệu cho tôi đừng nói.
警告|jǐnggào|v|cảnh cáo|⚠️|医生警告他不能再喝酒了。|Bác sĩ cảnh cáo anh ấy không được uống rượu nữa.
指责|zhǐzé|v|chỉ trích||大家都指责他没有责任心。|Mọi người đều chỉ trích anh ta vô trách nhiệm.
嘲笑|cháoxiào|v|chế giễu, cười nhạo||不要嘲笑别人的错误。|Đừng cười nhạo lỗi của người khác.
教训|jiàoxùn|d|bài học (rút ra); dạy dỗ, mắng||这次失败是一个深刻的教训。|Thất bại lần này là một bài học sâu sắc.
夸|kuā|v|khen|👍|老师夸我写得好。|Cô giáo khen tôi viết đẹp.
夸奖|kuājiǎng|v|khen ngợi|👏|听到妈妈的夸奖，孩子笑了。|Nghe mẹ khen, đứa bé cười.
夸张|kuāzhāng|a|khoa trương, phóng đại||他说得太夸张了，别信。|Anh ấy nói quá lên đấy, đừng tin.
赞赏|zànshǎng|v|tán thưởng||老板很赞赏他的做法。|Sếp rất tán thưởng cách làm của anh ấy.
赞同|zàntóng|v|tán đồng||我完全赞同你的意见。|Tôi hoàn toàn tán đồng ý kiến của bạn.
认可|rènkě|v|công nhận, chấp nhận||他的能力得到了大家的认可。|Năng lực của anh ấy được mọi người công nhận.
认同|rèntóng|v|đồng tình||我不认同这种看法。|Tôi không đồng tình với cách nhìn này.
公认|gōngrèn|v|được mọi người công nhận||他是大家公认的好人。|Anh ấy là người tốt được mọi người công nhận.
认错|rèncuò|v|nhận lỗi||他向妈妈认错了。|Cậu bé đã nhận lỗi với mẹ.
误解|wùjiě|v|hiểu lầm||你误解了我的意思。|Bạn hiểu lầm ý tôi rồi.
欺骗|qīpiàn|v|lừa dối||他欺骗了所有的朋友。|Anh ta đã lừa dối tất cả bạn bè.
上当|shàngdàng|v|bị lừa, mắc lừa||这是骗子，别上当！|Đây là kẻ lừa đảo, đừng mắc lừa!
求|qiú|v|xin, cầu||求你帮我这一次吧。|Xin bạn giúp tôi lần này đi.
求助|qiúzhù|v|nhờ giúp đỡ||遇到困难可以向老师求助。|Gặp khó khăn có thể nhờ thầy cô giúp.
求救|qiújiù|v|kêu cứu|🆘|有人在水里大声求救。|Có người ở dưới nước kêu cứu.
救命|jiùmìng|v|cứu mạng, cứu với|🆘|救命！有人掉进河里了！|Cứu với! Có người rơi xuống sông!
救助|jiùzhù|v|cứu trợ, giúp đỡ||他们救助了很多小动物。|Họ đã cứu giúp nhiều con vật nhỏ.
互助|hùzhù|v|giúp đỡ lẫn nhau||同学之间应该互助。|Bạn học nên giúp đỡ lẫn nhau.
捐款|juānkuǎn|v|quyên tiền|💝|他给灾区捐款一万元。|Anh ấy quyên mười nghìn tệ cho vùng thiên tai.
捐赠|juānzèng|v|quyên tặng||他向图书馆捐赠了五百本书。|Anh ấy quyên tặng thư viện năm trăm quyển sách.
奉献|fèngxiàn|v|cống hiến, dâng hiến||她把一生奉献给了教育事业。|Cô dành trọn đời cống hiến cho giáo dục.
给予|jǐyǔ|v|dành cho, cho (trang trọng)||感谢大家给予我们的支持。|Cảm ơn mọi người đã ủng hộ chúng tôi.
赋予|fùyǔ|v|giao cho, ban cho||这是法律赋予我们的权利。|Đây là quyền pháp luật trao cho chúng ta.
转交|zhuǎnjiāo|v|chuyển giúp||请把这封信转交给他。|Nhờ chuyển giúp lá thư này cho anh ấy.
传达|chuándá|v|truyền đạt||他向员工传达了公司的决定。|Anh ấy truyền đạt quyết định của công ty đến nhân viên.
陪同|péitóng|v|tháp tùng, đi cùng||校长陪同客人参观了学校。|Hiệu trưởng cùng khách tham quan trường.
跟随|gēnsuí|v|đi theo||孩子跟随父母去了国外。|Đứa bé theo bố mẹ ra nước ngoài.
跟踪|gēnzōng|v|theo dõi, bám theo||他觉得有人在跟踪他。|Anh ấy cảm thấy có người đang theo dõi mình.
打动|dǎdòng|v|làm cảm động, lay động||他的话打动了所有人。|Lời của anh ấy lay động tất cả mọi người.
鼓舞|gǔwǔ|v|cổ vũ, khích lệ||这个好消息鼓舞了大家。|Tin vui này đã khích lệ mọi người.
激励|jīlì|v|khích lệ, truyền động lực||他的故事激励了很多年轻人。|Câu chuyện của anh ấy truyền động lực cho nhiều người trẻ.
引导|yǐndǎo|v|dẫn dắt, hướng dẫn||老师引导学生自己思考。|Thầy hướng dẫn học sinh tự suy nghĩ.
强迫|qiǎngpò|v|ép buộc||不要强迫孩子做他不喜欢的事。|Đừng ép trẻ làm điều nó không thích.
逼|bī|v|ép, bức bách||别逼我，我真的不想去。|Đừng ép tôi, tôi thật sự không muốn đi.
逗|dòu|v|trêu, chọc cười|😄|他常常逗孩子笑。|Anh ấy hay chọc trẻ con cười.
看不起|kànbuqǐ|v|coi thường||不要看不起比你差的人。|Đừng coi thường người kém mình.
看得起|kàndeqǐ|v|coi trọng||你要是看得起我，就收下吧。|Nếu bạn coi trọng tôi thì hãy nhận đi.
看重|kànzhòng|v|xem trọng||老板很看重他的能力。|Sếp rất xem trọng năng lực của anh ấy.
看中|kànzhòng|v|ưng, chấm, vừa mắt||她看中了一条红裙子。|Cô ấy ưng một chiếc váy đỏ.
看好|kànhǎo|v|đánh giá có triển vọng||很多人看好这家公司的未来。|Nhiều người tin tưởng tương lai công ty này.
看待|kàndài|v|nhìn nhận||你怎么看待这个问题？|Bạn nhìn nhận vấn đề này thế nào?
祝福|zhùfú|v|chúc phúc|🙏|大家都祝福他们。|Mọi người đều chúc phúc cho họ.
祝愿|zhùyuàn|v|chúc, cầu chúc||祝愿祖国越来越好。|Cầu chúc tổ quốc ngày càng tốt đẹp.
信赖|xìnlài|v|tin cậy||他是值得信赖的朋友。|Anh ấy là người bạn đáng tin cậy.
# Suy nghĩ và phán đoán
猜测|cāicè|v|đoán, suy đoán||这只是我的猜测。|Đây chỉ là suy đoán của tôi.
推测|tuīcè|v|suy đoán, suy luận||专家推测这座塔有一千年历史。|Chuyên gia suy đoán ngôi tháp này có lịch sử nghìn năm.
假设|jiǎshè|v|giả sử, giả thiết||假设你有一百万，你想做什么？|Giả sử bạn có một triệu, bạn muốn làm gì?
设想|shèxiǎng|v|hình dung, tưởng tượng||后果不敢设想。|Hậu quả không dám hình dung.
联想|liánxiǎng|v|liên tưởng||这首歌让我联想到童年。|Bài hát này làm tôi liên tưởng đến tuổi thơ.
幻想|huànxiǎng|v|ảo tưởng, mơ mộng|💭|小时候我幻想自己会飞。|Hồi nhỏ tôi tưởng tượng mình biết bay.
预料|yùliào|v|dự liệu, lường trước||结果跟我预料的一样。|Kết quả đúng như tôi dự đoán.
预期|yùqī|v|kỳ vọng trước, dự kiến||活动达到了预期的效果。|Hoạt động đạt hiệu quả như dự kiến.
反思|fǎnsī|v|tự nhìn lại, suy ngẫm||失败后要好好反思。|Sau thất bại phải tự nhìn lại kỹ càng.
反馈|fǎnkuì|v|phản hồi||我们收到了很多用户的反馈。|Chúng tôi nhận được nhiều phản hồi của người dùng.
回顾|huígù|v|nhìn lại, ôn lại||让我们回顾一下上节课的内容。|Chúng ta hãy ôn lại nội dung bài trước.
评估|pínggū|v|đánh giá, định giá||专家评估了这个项目的风险。|Chuyên gia đánh giá rủi ro của dự án này.
衡量|héngliáng|v|cân nhắc, đo lường||不能只用金钱衡量成功。|Không thể chỉ dùng tiền để đo thành công.
鉴定|jiàndìng|v|giám định||经过鉴定，这幅画是真的。|Qua giám định, bức tranh này là thật.
测量|cèliáng|v|đo đạc|📏|工人正在测量土地的面积。|Công nhân đang đo diện tích đất.
验证|yànzhèng|v|kiểm chứng, xác minh||请输入手机号进行验证。|Hãy nhập số điện thoại để xác minh.
证实|zhèngshí|v|chứng thực, xác nhận là đúng||这个消息已经得到了证实。|Tin này đã được xác nhận.
认定|rèndìng|v|cho rằng, xác định||警察认定这不是意外。|Cảnh sát xác định đây không phải tai nạn.
质疑|zhìyí|v|nghi ngờ, chất vấn||很多人质疑这个结果。|Nhiều người nghi ngờ kết quả này.
疑惑|yíhuò|v|nghi hoặc, thắc mắc|🤔|他疑惑地看着我。|Anh ấy nhìn tôi vẻ nghi hoặc.
识别|shíbié|v|nhận dạng, phân biệt||手机可以识别人的脸。|Điện thoại có thể nhận dạng khuôn mặt.
识|shí|v|biết, nhận biết||这个字我不识，你认识吗？|Chữ này tôi không biết, bạn có biết không?
区分|qūfēn|v|phân biệt||孩子还不能区分好坏。|Trẻ con vẫn chưa phân biệt được tốt xấu.
得知|dézhī|v|biết được tin||得知消息后，他马上赶回家。|Biết tin xong, anh ấy lập tức chạy về nhà.
忽略|hūlüè|v|bỏ qua, xem nhẹ||我们忽略了一个重要的问题。|Chúng tôi đã bỏ qua một vấn đề quan trọng.
倾听|qīngtīng|v|lắng nghe|👂|好朋友会倾听你的烦恼。|Bạn tốt sẽ lắng nghe nỗi phiền muộn của bạn.
听取|tīngqǔ|v|lắng nghe (ý kiến)||学校听取了学生的意见。|Nhà trường đã lắng nghe ý kiến học sinh.
征求|zhēngqiú|v|trưng cầu, xin (ý kiến)||我想征求一下大家的意见。|Tôi muốn xin ý kiến mọi người.
采纳|cǎinà|v|tiếp thu, chấp nhận (ý kiến)||经理采纳了我的建议。|Giám đốc đã tiếp thu đề nghị của tôi.
搜集|sōují|v|sưu tầm, thu thập||他搜集了很多历史资料。|Anh ấy sưu tầm nhiều tư liệu lịch sử.
采集|cǎijí|v|thu thập, hái lượm||他们在山上采集植物。|Họ thu thập thực vật trên núi.
筛选|shāixuǎn|v|sàng lọc||公司从一百份简历中筛选出十份。|Công ty sàng lọc ra mười hồ sơ từ một trăm bản.
提取|tíqǔ|v|chiết xuất; rút ra||这种药是从植物中提取的。|Thuốc này được chiết xuất từ thực vật.
借鉴|jièjiàn|v|học hỏi, tham khảo||我们可以借鉴别人的经验。|Chúng ta có thể học hỏi kinh nghiệm người khác.
模仿|mófǎng|v|bắt chước, mô phỏng|🦜|孩子喜欢模仿大人说话。|Trẻ con thích bắt chước người lớn nói.
解读|jiědú|v|giải mã, lý giải||专家解读了这项新政策。|Chuyên gia lý giải chính sách mới này.
解|jiě|v|cởi, tháo; giải (bài)||这道题太难，我解不出来。|Bài này khó quá, tôi không giải được.
启发|qǐfā|v|gợi mở, khơi gợi|💡|这本书对我很有启发。|Quyển sách này gợi mở cho tôi rất nhiều.
启示|qǐshì|d|bài học, điều gợi ra||这个故事给了我们什么启示？|Câu chuyện này cho chúng ta bài học gì?
吸取|xīqǔ|v|rút ra (bài học), hấp thu||我们要吸取这次的教训。|Chúng ta phải rút ra bài học lần này.
思路|sīlù|d|mạch suy nghĩ, hướng suy nghĩ||他的思路非常清晰。|Mạch suy nghĩ của anh ấy vô cùng rõ ràng.
理念|lǐniàn|d|triết lý, quan niệm||我很喜欢这家公司的理念。|Tôi rất thích triết lý của công ty này.
信念|xìnniàn|d|niềm tin||他始终没有放弃自己的信念。|Anh ấy chưa bao giờ từ bỏ niềm tin của mình.
立场|lìchǎng|d|lập trường||双方的立场不同。|Lập trường hai bên khác nhau.
主张|zhǔzhāng|v|chủ trương||他主张先调查再决定。|Anh ấy chủ trương điều tra trước rồi mới quyết định.
眼光|yǎnguāng|d|con mắt, tầm nhìn||你挑衣服的眼光真好。|Bạn có mắt chọn quần áo thật.
智力|zhìlì|d|trí lực, trí thông minh|🧠|玩具可以发展孩子的智力。|Đồ chơi có thể phát triển trí thông minh của trẻ.
势力|shìlì|d|thế lực||他在当地很有势力。|Ông ta rất có thế lực ở địa phương.
# Tiến trình và biến chuyển
进度|jìndù|d|tiến độ|📊|这项工程的进度很慢。|Tiến độ công trình này rất chậm.
进展|jìnzhǎn|v|tiến triển||谈判进展得很顺利。|Đàm phán tiến triển rất thuận lợi.
进化|jìnhuà|v|tiến hóa|🐒|动物在不断地进化。|Động vật không ngừng tiến hóa.
步骤|bùzhòu|d|bước, trình tự||请按照下面的步骤操作。|Hãy thao tác theo các bước dưới đây.
过渡|guòdù|v|quá độ, chuyển tiếp||春天是从冷到热的过渡季节。|Mùa xuân là mùa chuyển tiếp từ lạnh sang nóng.
期限|qīxiàn|d|thời hạn, kỳ hạn|⏳|还款的期限快到了。|Kỳ hạn trả nợ sắp đến rồi.
前期|qiánqī|d|giai đoạn đầu||前期的准备工作非常重要。|Công tác chuẩn bị giai đoạn đầu rất quan trọng.
后期|hòuqī|d|giai đoạn sau||电影的后期制作要半年时间。|Hậu kỳ của bộ phim mất nửa năm.
周期|zhōuqī|d|chu kỳ|🔄|月亮的变化周期是一个月。|Chu kỳ biến đổi của mặt trăng là một tháng.
循环|xúnhuán|v|tuần hoàn, lặp vòng|🔁|运动能促进血液循环。|Vận động giúp tuần hoàn máu.
起点|qǐdiǎn|d|điểm xuất phát|🏁|比赛的起点在学校门口。|Điểm xuất phát của cuộc thi ở cổng trường.
终点|zhōngdiǎn|d|đích, điểm cuối|🏁|他第一个跑到终点。|Anh ấy là người đầu tiên chạy đến đích.
起源|qǐyuán|v|bắt nguồn; nguồn gốc||足球起源于哪个国家？|Bóng đá bắt nguồn từ nước nào?
由来|yóulái|d|nguồn gốc, lai lịch||请介绍一下这个节日的由来。|Xin giới thiệu nguồn gốc của ngày lễ này.
源于|yuányú|v|bắt nguồn từ||这个故事源于真实的生活。|Câu chuyện này bắt nguồn từ đời thực.
兴起|xīngqǐ|v|nổi lên, dấy lên||网上购物在年轻人中兴起。|Mua sắm trên mạng nổi lên trong giới trẻ.
涌现|yǒngxiàn|v|xuất hiện hàng loạt||近年来涌现了很多优秀作品。|Những năm gần đây xuất hiện nhiều tác phẩm xuất sắc.
呈现|chéngxiàn|v|hiện ra, thể hiện||眼前呈现出一片美丽的景象。|Trước mắt hiện ra một quang cảnh tươi đẹp.
来临|láilín|v|đến, tới gần||春天即将来临。|Mùa xuân sắp đến.
开启|kāiqǐ|v|mở ra, khởi đầu||毕业开启了人生的新阶段。|Tốt nghiệp mở ra giai đoạn mới của cuộc đời.
发动|fādòng|v|phát động; nổ máy||汽车发动不起来了。|Ô tô không nổ máy được.
发行|fāxíng|v|phát hành||这位歌手发行了新歌。|Ca sĩ này phát hành bài hát mới.
发放|fāfàng|v|phát, cấp phát||公司每月十号发放工资。|Công ty phát lương vào ngày 10 hằng tháng.
推行|tuīxíng|v|thi hành rộng rãi||全国都在推行垃圾分类。|Cả nước đang thực hiện phân loại rác.
突破|tūpò|v|đột phá||研究有了新的突破。|Nghiên cứu đã có đột phá mới.
超越|chāoyuè|v|vượt qua, vượt lên||他要超越自己。|Anh ấy muốn vượt qua chính mình.
加剧|jiājù|v|trầm trọng thêm||战争加剧了当地的贫困。|Chiến tranh làm trầm trọng thêm nghèo khó ở địa phương.
加重|jiāzhòng|v|nặng thêm||他的病情加重了。|Bệnh tình của anh ấy nặng thêm rồi.
加倍|jiābèi|f|gấp đôi, bội phần||你要加倍努力才行。|Bạn phải nỗ lực gấp đôi mới được.
倍增|bèizēng|v|tăng gấp bội||听了他的话，我信心倍增。|Nghe anh ấy nói, tôi tự tin gấp bội.
减弱|jiǎnruò|v|yếu đi, giảm bớt||下午风力会减弱。|Buổi chiều sức gió sẽ giảm.
强化|qiánghuà|v|tăng cường, củng cố||学校强化了安全管理。|Trường đã tăng cường quản lý an toàn.
巩固|gǒnggù|v|củng cố||复习可以巩固学过的知识。|Ôn tập có thể củng cố kiến thức đã học.
优化|yōuhuà|v|tối ưu hóa||公司优化了服务流程。|Công ty đã tối ưu quy trình dịch vụ.
简化|jiǎnhuà|v|đơn giản hóa||办签证的手续已经简化了。|Thủ tục làm thị thực đã được đơn giản hóa.
改造|gǎizào|v|cải tạo||这座老工厂改造成了博物馆。|Nhà máy cũ này được cải tạo thành bảo tàng.
重建|chóngjiàn|v|xây dựng lại|🏗️|洪水过后，人们重建家园。|Sau trận lũ, người dân dựng lại nhà cửa.
拆除|chāichú|v|dỡ bỏ, tháo dỡ||那座旧楼已经被拆除了。|Tòa nhà cũ đó đã bị dỡ bỏ.
还原|huányuán|v|khôi phục nguyên trạng||这部电影还原了真实的历史。|Bộ phim này tái hiện lịch sử chân thực.
转换|zhuǎnhuàn|v|chuyển đổi||你需要转换一下思路。|Bạn cần chuyển đổi cách nghĩ một chút.
转移|zhuǎnyí|v|di dời, chuyển||灾区的群众已经安全转移了。|Người dân vùng thiên tai đã được di dời an toàn.
取代|qǔdài|v|thay thế||机器不能完全取代人。|Máy móc không thể hoàn toàn thay thế con người.
合并|hébìng|v|sáp nhập||两家公司合并了。|Hai công ty đã sáp nhập.
合成|héchéng|v|tổng hợp, ghép thành||这张照片是用电脑合成的。|Tấm ảnh này được ghép bằng máy tính.
生成|shēngchéng|v|tạo ra, sinh ra||这个软件可以自动生成图片。|Phần mềm này có thể tự động tạo ảnh.
融合|rónghé|v|hòa quyện, dung hợp||这座建筑融合了中西方的风格。|Công trình này hòa quyện phong cách Đông Tây.
融入|róngrù|v|hòa nhập||她很快融入了新的集体。|Cô ấy nhanh chóng hòa nhập vào tập thể mới.
混合|hùnhé|v|trộn lẫn, hỗn hợp||把面粉和水混合在一起。|Trộn bột mì với nước.
混|hùn|v|trộn, lẫn; sống qua ngày||别把干净衣服和脏衣服混在一起。|Đừng để lẫn quần áo sạch với quần áo bẩn.
分散|fēnsàn|v|phân tán||手机会分散孩子的注意力。|Điện thoại làm phân tán sự chú ý của trẻ.
分期|fēnqī|v|chia kỳ, trả góp|💳|他分期付款买了一台电脑。|Anh ấy mua trả góp một máy tính.
分级|fēnjí|v|phân cấp||这些书按难度分级。|Những quyển sách này phân cấp theo độ khó.
划分|huàfēn|v|phân chia||全国划分为几个大区。|Cả nước được chia thành mấy vùng lớn.
压缩|yāsuō|v|nén, rút gọn|🗜️|文件太大，要压缩一下。|Tệp quá lớn, cần nén lại.
扩展|kuòzhǎn|v|mở rộng||公司正在扩展海外市场。|Công ty đang mở rộng thị trường nước ngoài.
延伸|yánshēn|v|kéo dài ra, vươn tới||这条路一直延伸到海边。|Con đường này kéo dài ra tận bờ biển.
延续|yánxù|v|tiếp nối, kéo dài||这个传统延续到了今天。|Truyền thống này tiếp nối đến ngày nay.
延期|yánqī|v|hoãn, lùi ngày||因为下雨，比赛延期了。|Vì mưa, trận đấu hoãn lại.
拖延|tuōyán|v|trì hoãn||不要总是拖延，马上开始吧。|Đừng trì hoãn mãi, bắt đầu ngay đi.
中断|zhōngduàn|v|gián đoạn||通话突然中断了。|Cuộc gọi đột nhiên bị ngắt.
截止|jiézhǐ|v|hết hạn, chốt (thời gian)|⏰|报名今天下午五点截止。|Hạn đăng ký đến năm giờ chiều nay.
撤销|chèxiāo|v|hủy bỏ, bãi bỏ||公司撤销了这个决定。|Công ty đã hủy bỏ quyết định này.
消除|xiāochú|v|xóa bỏ, loại trừ||我们终于消除了误会。|Cuối cùng chúng tôi đã xóa bỏ hiểu lầm.
排除|páichú|v|loại trừ||不能排除这种可能。|Không thể loại trừ khả năng này.
除|chú|v|trừ bỏ; chia; ngoài||六除以二等于三。|Sáu chia hai bằng ba.
丧失|sàngshī|v|mất, đánh mất (khả năng)||他在事故中丧失了听力。|Anh ấy mất thính lực trong vụ tai nạn.
损坏|sǔnhuài|v|làm hỏng||损坏东西要赔偿。|Làm hỏng đồ phải bồi thường.
释放|shìfàng|v|phóng thích; giải tỏa||运动可以释放压力。|Vận động có thể giải tỏa áp lực.
散发|sànfā|v|tỏa ra||花散发出香味。|Hoa tỏa hương thơm.
散|sàn|v|tan, giải tán; (sǎn) rời, lỏng||电影散场后，大家都散了。|Phim hết, mọi người ra về cả.
流动|liúdòng|v|chảy, lưu động||河水慢慢地流动。|Nước sông chầm chậm chảy.
流入|liúrù|v|chảy vào||这条河流入大海。|Con sông này chảy ra biển.
流通|liútōng|v|lưu thông||打开窗户让空气流通。|Mở cửa sổ cho không khí lưu thông.
输出|shūchū|v|xuất ra, xuất khẩu||这台机器能输出高质量的图像。|Máy này xuất được hình ảnh chất lượng cao.
输送|shūsòng|v|chuyển, cung cấp||这所大学为社会输送了很多人才。|Trường đại học này cung cấp nhiều nhân tài cho xã hội.
调节|tiáojié|v|điều tiết, điều chỉnh||空调可以调节室内温度。|Điều hòa có thể điều chỉnh nhiệt độ trong phòng.
抑制|yìzhì|v|ức chế, kìm nén||他抑制不住心里的激动。|Anh ấy không kìm nén được xúc động trong lòng.
约束|yuēshù|v|ràng buộc, gò bó||法律可以约束人的行为。|Pháp luật có thể ràng buộc hành vi con người.
封闭|fēngbì|v|phong tỏa, đóng kín||因为大雪，道路封闭了。|Vì tuyết lớn, đường bị phong tỏa.
覆盖|fùgài|v|bao phủ||大雪覆盖了整个村庄。|Tuyết lớn bao phủ cả ngôi làng.
隐藏|yǐncáng|v|ẩn giấu||他隐藏了自己的真实想法。|Anh ấy giấu suy nghĩ thật của mình.
暴露|bàolù|v|bộc lộ, bại lộ||这次事故暴露出很多问题。|Tai nạn lần này bộc lộ nhiều vấn đề.
透露|tòulù|v|tiết lộ||他不愿意透露自己的收入。|Anh ấy không muốn tiết lộ thu nhập của mình.
露|lù|v|lộ ra; (lòu) khẩu ngữ||她的脸上露出了笑容。|Trên mặt cô ấy lộ ra nụ cười.
透|tòu|v|thấu, xuyên qua; hẳn||衣服被雨淋透了。|Quần áo bị mưa ướt sũng.
透过|tòuguò|v|xuyên qua||阳光透过窗户照进来。|Ánh nắng xuyên qua cửa sổ chiếu vào.
落地|luòdì|v|chạm đất, hạ cánh; được thực hiện|🛬|飞机已经安全落地。|Máy bay đã hạ cánh an toàn.
突发|tūfā|v|xảy ra đột ngột||我们要学会处理突发情况。|Chúng ta phải học cách xử lý tình huống đột xuất.
# Tác động và ứng phó
激发|jīfā|v|khơi dậy||老师激发了学生的学习兴趣。|Cô giáo khơi dậy hứng thú học tập của học sinh.
引发|yǐnfā|v|gây ra, dẫn đến||抽烟可能引发火灾。|Hút thuốc có thể gây hỏa hoạn.
引入|yǐnrù|v|đưa vào||学校引入了新的教学方法。|Trường đưa vào phương pháp dạy mới.
引|yǐn|v|dẫn, gợi ra||他的话引得大家都笑了。|Lời anh ấy khiến mọi người đều cười.
招|zhāo|v|tuyển; vẫy; chuốc lấy||公司正在招新员工。|Công ty đang tuyển nhân viên mới.
打击|dǎjī|v|đả kích, giáng đòn||这次失败对他打击很大。|Thất bại này là cú sốc lớn với anh ấy.
冲击|chōngjī|v|va đập mạnh, tác động mạnh||电商冲击了传统商店。|Thương mại điện tử tác động mạnh đến cửa hàng truyền thống.
冲突|chōngtū|v|xung đột, trùng (giờ)||这两个会议的时间冲突了。|Giờ của hai cuộc họp này bị trùng nhau.
干扰|gānrǎo|v|làm phiền, gây nhiễu||请不要干扰别人工作。|Xin đừng làm phiền người khác làm việc.
困扰|kùnrǎo|v|gây phiền muộn, làm khổ sở||失眠一直困扰着他。|Chứng mất ngủ luôn làm khổ anh ấy.
妨碍|fáng'ài|v|cản trở||把车停在这里会妨碍交通。|Đỗ xe ở đây sẽ cản trở giao thông.
阻碍|zǔ'ài|v|cản trở, trở ngại||语言问题阻碍了他们的交流。|Vấn đề ngôn ngữ cản trở họ giao lưu.
阻挡|zǔdǎng|v|ngăn cản||什么困难也阻挡不了他。|Khó khăn gì cũng không ngăn được anh ấy.
障碍|zhàng'ài|d|chướng ngại, trở ngại|🚧|语言是最大的障碍。|Ngôn ngữ là trở ngại lớn nhất.
耽误|dānwu|v|làm lỡ, trễ||别耽误我的时间。|Đừng làm mất thời gian của tôi.
误|wù|v|lỡ, nhầm||快走，别误了火车。|Đi nhanh lên, kẻo lỡ tàu.
害|hài|v|làm hại, khiến||他昨天没来，害我等了一个小时。|Hôm qua anh ấy không đến, hại tôi đợi một tiếng.
遭到|zāodào|v|gặp phải, bị||他的计划遭到了大家的反对。|Kế hoạch của anh ấy bị mọi người phản đối.
遭受|zāoshòu|v|chịu, hứng chịu||农民遭受了巨大的损失。|Nông dân chịu tổn thất to lớn.
遭遇|zāoyù|v|gặp phải; cảnh ngộ||他们在路上遭遇了大雪。|Họ gặp phải tuyết lớn trên đường.
陷入|xiànrù|v|rơi vào||听到这个消息，大家都陷入了沉默。|Nghe tin này, mọi người đều chìm vào im lặng.
忍受|rěnshòu|v|chịu đựng||我忍受不了这种噪声。|Tôi không chịu nổi tiếng ồn này.
历经|lìjīng|v|trải qua||他历经困难，终于成功了。|Anh ấy trải qua khó khăn, cuối cùng đã thành công.
挫折|cuòzhé|d|thất bại, trắc trở||他遇到了挫折，但没有灰心。|Anh ấy gặp trắc trở nhưng không nản lòng.
摆脱|bǎituō|v|thoát khỏi||他终于摆脱了贫困的生活。|Cuối cùng anh ấy đã thoát khỏi cuộc sống nghèo khó.
冒险|màoxiǎn|v|mạo hiểm|🧗|为了安全，不要冒险。|Vì an toàn, đừng mạo hiểm.
冒|mào|v|bốc lên; bất chấp, liều||锅里冒着热气。|Trong nồi bốc hơi nóng.
考验|kǎoyàn|v|thử thách||这次比赛考验了我们的实力。|Trận đấu này thử thách thực lực chúng tôi.
弥补|míbǔ|v|bù đắp||他想用行动弥补自己的错误。|Anh ấy muốn bù đắp lỗi lầm bằng hành động.
纠正|jiūzhèng|v|sửa cho đúng, uốn nắn||老师纠正了我的发音。|Cô giáo sửa phát âm cho tôi.
补|bǔ|v|vá; bù; bổ||牙坏了要及时去补。|Răng sâu phải đi trám kịp thời.
保障|bǎozhàng|v|bảo đảm||法律保障公民的权利。|Pháp luật bảo đảm quyền của công dân.
维护|wéihù|v|bảo vệ, giữ gìn||大家都要维护公共秩序。|Mọi người đều phải giữ gìn trật tự công cộng.
履行|lǚxíng|v|thực hiện (nghĩa vụ, hợp đồng)||双方都要履行合同。|Hai bên đều phải thực hiện hợp đồng.
确立|quèlì|v|xác lập||两国确立了合作关系。|Hai nước đã xác lập quan hệ hợp tác.
树立|shùlì|v|xây dựng, nêu (gương)||他为大家树立了榜样。|Anh ấy nêu gương cho mọi người.
立|lì|v|đứng, dựng; lập||门口立着一块牌子。|Trước cửa dựng một tấm biển.
支撑|zhīchēng|v|chống đỡ, trụ vững||是信念支撑他走到了今天。|Chính niềm tin giúp anh ấy trụ vững đến hôm nay.
依赖|yīlài|v|phụ thuộc, ỷ lại||孩子太依赖父母了。|Đứa bé quá ỷ lại vào bố mẹ.
赖|lài|v|ỷ, ỳ ra; đổ lỗi||这件事不赖他，是我的错。|Việc này không trách anh ấy được, là lỗi của tôi.
借助|jièzhù|v|nhờ vào||他借助词典看完了这本书。|Anh ấy đọc xong quyển sách này nhờ từ điển.
配备|pèibèi|v|trang bị||每个房间都配备了空调。|Phòng nào cũng được trang bị điều hòa.
配套|pèitào|v|đồng bộ, đi kèm||小区的配套设施很完善。|Tiện ích đi kèm của khu dân cư rất đầy đủ.
搭配|dāpèi|v|phối, kết hợp||这件外套搭配裙子很好看。|Áo khoác này phối với váy rất đẹp.
对接|duìjiē|v|kết nối, bàn giao khớp nối||请跟客户对接一下具体要求。|Hãy trao đổi với khách về yêu cầu cụ thể.
储存|chǔcún|v|dự trữ, lưu trữ||冬天来临前要储存粮食。|Trước khi mùa đông đến phải dự trữ lương thực.
聚集|jùjí|v|tụ tập||广场上聚集了很多人。|Trên quảng trường tụ tập rất đông người.
团结|tuánjié|v|đoàn kết|🤝|只要团结，就能克服困难。|Chỉ cần đoàn kết là vượt qua được khó khăn.
占有|zhànyǒu|v|chiếm hữu, chiếm||这家公司占有很大的市场。|Công ty này chiếm thị phần lớn.
占据|zhànjù|v|chiếm giữ||工作占据了他全部的时间。|Công việc chiếm hết thời gian của anh ấy.
持有|chíyǒu|v|sở hữu, nắm giữ||持有学生证的人可以免费参观。|Người có thẻ học sinh được tham quan miễn phí.
携带|xiédài|v|mang theo||请随身携带护照。|Xin luôn mang hộ chiếu bên mình.
出示|chūshì|v|xuất trình|🪪|请出示您的身份证。|Xin xuất trình chứng minh thư.
涉及|shèjí|v|liên quan đến, đề cập||这个问题涉及很多方面。|Vấn đề này liên quan đến nhiều mặt.
关联|guānlián|v|liên quan, gắn kết||这两件事没有关联。|Hai việc này không liên quan nhau.
贴近|tiējìn|v|gần gũi, áp sát||这部小说很贴近生活。|Cuốn tiểu thuyết này rất gần gũi đời sống.
顾|gù|v|để ý, lo; ngoảnh nhìn||他忙得顾不上吃饭。|Anh ấy bận đến mức không kịp ăn cơm.
不顾|búgù|v|bất chấp, không màng||他不顾危险跳进了水里。|Anh ấy bất chấp nguy hiểm nhảy xuống nước.
避|bì|v|tránh||我们先进去避避雨吧。|Chúng ta vào trong tránh mưa đã.
寻求|xúnqiú|v|tìm kiếm, tìm đến||他向医生寻求帮助。|Anh ấy tìm đến bác sĩ nhờ giúp đỡ.
试图|shìtú|v|cố gắng, thử||他试图打开那扇门。|Anh ấy cố mở cánh cửa đó.
下功夫|xià gōngfu|e|bỏ công sức||学外语要下功夫。|Học ngoại ngữ phải bỏ công sức.
自助|zìzhù|v|tự phục vụ|🍽️|酒店早餐是自助的。|Bữa sáng khách sạn là tự phục vụ.
# Mốc thời gian
此刻|cǐkè|d|lúc này, giây phút này||此刻，我只想回家。|Lúc này tôi chỉ muốn về nhà.
当初|dāngchū|d|lúc đầu, hồi đó||当初是你自己要来的。|Lúc đầu chính bạn đòi đến mà.
当代|dāngdài|d|đương đại, thời nay||他是当代有名的作家。|Ông là nhà văn đương đại nổi tiếng.
当今|dāngjīn|d|ngày nay, hiện nay||当今社会，竞争越来越激烈。|Xã hội ngày nay cạnh tranh ngày càng gay gắt.
当下|dāngxià|d|hiện tại, ngay lúc này||我们要珍惜当下。|Chúng ta phải trân trọng hiện tại.
当天|dàngtiān|d|ngay trong ngày||上海不远，可以当天去当天回。|Thượng Hải không xa, có thể đi về trong ngày.
近来|jìnlái|d|gần đây||近来天气一直很好。|Gần đây thời tiết luôn rất đẹp.
以往|yǐwǎng|d|trước đây, trước kia||今年的冬天比以往更冷。|Mùa đông năm nay lạnh hơn mọi năm.
往年|wǎngnián|d|mọi năm, những năm trước||今年的游客比往年多。|Du khách năm nay đông hơn mọi năm.
历年|lìnián|d|các năm qua||请找一下历年的考试题。|Hãy tìm đề thi các năm qua.
先前|xiānqián|d|trước đó, lúc trước||他先前不是这样说的。|Trước đó anh ấy không nói như vậy.
原先|yuánxiān|d|ban đầu, trước kia||这里原先是一家工厂。|Nơi này trước kia là một nhà máy.
起初|qǐchū|d|lúc đầu, thoạt đầu||起初，他反对这个计划。|Lúc đầu anh ấy phản đối kế hoạch này.
其间|qíjiān|d|trong khoảng đó||他在国外住了五年，其间回来过一次。|Anh ấy sống ở nước ngoài năm năm, trong thời gian đó về một lần.
事后|shìhòu|d|sau khi việc xảy ra||事后他觉得很后悔。|Sau đó anh ấy thấy rất hối hận.
过后|guòhòu|d|sau đó, về sau||台风过后，天气变得晴朗。|Bão qua, trời trở nên quang đãng.
往后|wǎnghòu|d|từ nay về sau||往后的日子会越来越好。|Những ngày sau này sẽ ngày càng tốt hơn.
日后|rìhòu|d|sau này, mai sau||这些经验日后会有用的。|Những kinh nghiệm này sau này sẽ có ích.
日前|rìqián|d|mấy hôm trước||这部电影日前在北京上演。|Mấy hôm trước bộ phim này chiếu ở Bắc Kinh.
日夜|rìyè|d|ngày đêm||工人们日夜不停地工作。|Công nhân làm việc không ngừng ngày đêm.
清晨|qīngchén|d|sáng sớm tinh mơ|🌅|清晨的公园非常安静。|Công viên lúc sáng sớm rất yên tĩnh.
凌晨|língchén|d|rạng sáng, sau nửa đêm|🌌|他凌晨两点才睡。|Hai giờ sáng anh ấy mới ngủ.
深夜|shēnyè|d|đêm khuya|🌃|他每天工作到深夜。|Ngày nào anh ấy cũng làm đến đêm khuya.
上旬|shàngxún|d|thượng tuần, mười ngày đầu tháng|📅|我五月上旬去上海。|Đầu tháng năm tôi đi Thượng Hải.
中旬|zhōngxún|d|trung tuần, giữa tháng|📅|考试在六月中旬举行。|Kỳ thi tổ chức vào giữa tháng sáu.
下旬|xiàxún|d|hạ tuần, mười ngày cuối tháng|📅|七月下旬天气最热。|Cuối tháng bảy trời nóng nhất.
年度|niándù|d|năm, thường niên||公司正在做年度计划。|Công ty đang lập kế hoạch năm.
年终|niánzhōng|d|cuối năm||年终奖什么时候发？|Khi nào phát thưởng cuối năm?
钟头|zhōngtóu|d|tiếng đồng hồ (khẩu ngữ)|⏰|我等了你两个钟头。|Tôi đợi bạn hai tiếng đồng hồ rồi.
片刻|piànkè|d|chốc lát||请您稍等片刻。|Xin ông đợi một lát.
瞬间|shùnjiān|d|khoảnh khắc, trong chớp mắt||这张照片拍下了最美的瞬间。|Tấm ảnh này chụp lại khoảnh khắc đẹp nhất.
一时|yìshí|f|nhất thời, trong chốc lát||我一时想不起他的名字。|Nhất thời tôi không nhớ ra tên anh ấy.
一阵|yízhèn|q|một hồi, một cơn||外面突然响起一阵掌声。|Bên ngoài bỗng vang lên một tràng vỗ tay.
工夫|gōngfu|d|thời gian, công sức||他一会儿工夫就把饭做好了。|Chỉ một loáng anh ấy đã nấu xong cơm.
时机|shíjī|d|thời cơ||现在是投资的好时机。|Bây giờ là thời cơ tốt để đầu tư.
机遇|jīyù|d|cơ hội, vận hội||这对我们是一次难得的机遇。|Đây là một cơ hội hiếm có đối với chúng ta.
全程|quánchéng|d|toàn bộ hành trình, suốt quá trình||他跑完了全程，中间没有休息。|Anh ấy chạy hết cả chặng, giữa đường không nghỉ.
定时|dìngshí|v|đúng giờ, hẹn giờ|⏲️|吃饭要定时。|Ăn uống phải đúng giờ.
实时|shíshí|f|theo thời gian thực||这里可以实时查询列车信息。|Ở đây có thể tra thông tin tàu theo thời gian thực.
空闲|kòngxián|a|rảnh rỗi||空闲时间他喜欢看书。|Lúc rảnh rỗi anh ấy thích đọc sách.
过时|guòshí|a|lỗi thời||这件衣服的款式已经过时了。|Kiểu áo này đã lỗi thời rồi.
截至|jiézhì|v|tính đến||截至昨天，已有五百人报名。|Tính đến hôm qua đã có 500 người đăng ký.
为期|wéiqī|v|kéo dài (trong thời hạn)||为期三天的会议结束了。|Hội nghị kéo dài ba ngày đã kết thúc.
为止|wéizhǐ|v|cho đến, dừng ở||到现在为止，我们还没收到通知。|Cho đến nay chúng tôi vẫn chưa nhận được thông báo.
# Tần suất và cách diễn ra
从未|cóngwèi|f|chưa từng||我从未见过这么美的地方。|Tôi chưa từng thấy nơi nào đẹp thế này.
不曾|bùcéng|f|chưa từng||他不曾忘记自己的家乡。|Anh ấy chưa từng quên quê hương.
未|wèi|f|chưa, không||他至今未结婚。|Đến nay anh ấy vẫn chưa kết hôn.
不时|bùshí|f|thỉnh thoảng, chốc chốc||他不时看看手表。|Chốc chốc anh ấy lại nhìn đồng hồ.
频繁|pínfán|a|thường xuyên, dồn dập||他最近频繁出差。|Dạo này anh ấy đi công tác liên tục.
频率|pínlǜ|d|tần suất||这个词使用的频率很高。|Tần suất sử dụng từ này rất cao.
次数|cìshù|d|số lần||他迟到的次数太多了。|Số lần anh ấy đến muộn nhiều quá.
一再|yízài|f|nhiều lần, hết lần này đến lần khác||医生一再强调要多休息。|Bác sĩ nhiều lần nhấn mạnh phải nghỉ ngơi nhiều.
再三|zàisān|f|năm lần bảy lượt||经过再三考虑，他决定辞职。|Sau khi cân nhắc nhiều lần, anh ấy quyết định nghỉ việc.
接连|jiēlián|f|liên tiếp||他接连赢了三场比赛。|Anh ấy thắng liên tiếp ba trận.
一向|yíxiàng|f|luôn luôn, xưa nay||他一向很准时。|Anh ấy xưa nay rất đúng giờ.
一贯|yíguàn|a|nhất quán, trước sau như một||这是他一贯的做法。|Đây là cách làm nhất quán của anh ấy.
仍旧|réngjiù|f|vẫn như cũ||他仍旧住在那座小城。|Ông vẫn sống ở thành phố nhỏ đó.
依旧|yījiù|f|vẫn như xưa||十年没见，她依旧那么漂亮。|Mười năm không gặp, cô ấy vẫn đẹp như xưa.
日益|rìyì|f|ngày càng||两国关系日益密切。|Quan hệ hai nước ngày càng mật thiết.
匆匆|cōngcōng|a|vội vã||他匆匆吃完早饭就走了。|Anh ấy vội vã ăn sáng rồi đi ngay.
匆忙|cōngmáng|a|vội vàng||他走得太匆忙，忘了带钱包。|Anh ấy đi vội quá, quên mang ví.
赶忙|gǎnmáng|f|vội, hối hả||看见老师，他赶忙站起来。|Thấy thầy, cậu ấy vội đứng dậy.
顿时|dùnshí|f|lập tức, tức thì||老师一进来，教室里顿时安静了。|Thầy vừa bước vào, lớp học lập tức im lặng.
飞速|fēisù|f|nhanh như bay||科技正在飞速发展。|Khoa học công nghệ đang phát triển như bay.
快捷|kuàijié|a|nhanh gọn||网上付款又安全又快捷。|Thanh toán trên mạng vừa an toàn vừa nhanh gọn.
便捷|biànjié|a|thuận tiện nhanh chóng||地铁给人们带来便捷的生活。|Tàu điện ngầm mang lại cuộc sống tiện lợi.
眼看|yǎnkàn|f|sắp sửa, sắp||眼看就要下雨了，快回家吧。|Sắp mưa đến nơi rồi, mau về nhà đi.
轮流|lúnliú|v|luân phiên||我们轮流照顾奶奶。|Chúng tôi luân phiên chăm sóc bà.
一一|yīyī|f|từng cái một||他一一回答了记者的问题。|Anh ấy lần lượt trả lời từng câu hỏi của phóng viên.
一口气|yìkǒuqì|f|một mạch||他一口气跑上了十楼。|Anh ấy chạy một mạch lên tầng mười.
一道|yídào|f|cùng nhau||我们一道去参观吧。|Chúng ta cùng đi tham quan đi.
一同|yìtóng|f|cùng nhau||他们一同来到中国学习。|Họ cùng nhau đến Trung Quốc học.
当场|dāngchǎng|f|ngay tại chỗ||小偷儿当场被抓住了。|Tên trộm bị bắt ngay tại chỗ.
当面|dāngmiàn|f|trước mặt, trực tiếp||有意见请当面提出来。|Có ý kiến xin nêu trực tiếp.
默默|mòmò|f|lặng lẽ, âm thầm||他一直默默地支持我。|Anh ấy luôn âm thầm ủng hộ tôi.
偷偷|tōutōu|f|lén lút||孩子偷偷地吃了一块糖。|Đứa bé lén ăn một viên kẹo.
特地|tèdì|f|đặc biệt, cất công||他特地从国外赶回来参加婚礼。|Anh ấy cất công từ nước ngoài về dự đám cưới.
特意|tèyì|f|cố ý, riêng (vì ai)||这是我特意为你准备的。|Đây là tôi chuẩn bị riêng cho bạn.
预定|yùdìng|v|định trước||会议按预定的时间开始。|Cuộc họp bắt đầu theo giờ đã định.
# Số lượng và đo lường
百分点|bǎifēndiǎn|d|điểm phần trăm|📈|利润比去年提高了两个百分点。|Lợi nhuận tăng hai điểm phần trăm so với năm ngoái.
比重|bǐzhòng|d|tỷ trọng||农业在经济中占很大比重。|Nông nghiệp chiếm tỷ trọng lớn trong nền kinh tế.
占比|zhànbǐ|d|tỷ lệ chiếm||女性员工占比超过一半。|Nhân viên nữ chiếm hơn một nửa.
率|lǜ|x|tỷ lệ (hậu tố); (shuài) dẫn đầu||今年的就业率比去年高。|Tỷ lệ có việc làm năm nay cao hơn năm ngoái.
概率|gàilǜ|d|xác suất|🎲|明天下雨的概率很小。|Xác suất mưa ngày mai rất thấp.
幅度|fúdù|d|biên độ, mức||这次涨价的幅度不大。|Mức tăng giá lần này không lớn.
大幅|dàfú|f|mạnh, với mức lớn||今年的销量大幅提高。|Doanh số năm nay tăng mạnh.
力度|lìdù|d|cường độ, mức độ mạnh||政府加大了保护环境的力度。|Chính phủ tăng cường mức độ bảo vệ môi trường.
体积|tǐjī|d|thể tích, kích thước||这个箱子体积大，但不重。|Cái thùng này to nhưng không nặng.
容量|róngliàng|d|dung lượng, dung tích||这个手机的容量很大。|Điện thoại này dung lượng rất lớn.
密度|mìdù|d|mật độ||这个城市的人口密度很高。|Mật độ dân số thành phố này rất cao.
数目|shùmù|d|con số, số lượng||这不是一个小数目。|Đây không phải con số nhỏ.
名额|míng'é|d|suất, chỉ tiêu||参加夏令营的名额只有二十个。|Trại hè chỉ có hai mươi suất.
限度|xiàndù|d|giới hạn, mức||我的忍受是有限度的。|Sự chịu đựng của tôi có giới hạn.
长短|chángduǎn|d|dài ngắn, độ dài||这条裤子长短正合适。|Chiếc quần này độ dài vừa đẹp.
平方|píngfāng|q|mét vuông; bình phương||他家的客厅有三十平方。|Phòng khách nhà anh ấy rộng 30 mét vuông.
平方米|píngfāngmǐ|q|mét vuông||这套房子有一百平方米。|Căn nhà này rộng 100 mét vuông.
毫米|háomǐ|q|mi-li-mét|📏|这块玻璃只有五毫米厚。|Tấm kính này chỉ dày 5 mi-li-mét.
毫升|háoshēng|q|mi-li-lít|🧪|孩子每天喝五百毫升牛奶。|Mỗi ngày đứa bé uống 500 mi-li-lít sữa.
尺|chǐ|q|thước (≈ 1/3 mét); cái thước|📏|这块布有三尺长。|Tấm vải này dài ba thước.
寸|cùn|q|tấc (≈ 3,3 cm); inch||这台电视是五十五寸的。|Tivi này 55 inch.
成|chéng|q|phần mười (10%); trở thành||这批货有八成已经卖出去了。|Lô hàng này đã bán được tám phần.
成千上万|chéngqiān-shàngwàn|e|hàng nghìn hàng vạn||成千上万的人来到广场。|Hàng nghìn hàng vạn người đến quảng trường.
共计|gòngjì|v|tổng cộng||参加活动的人共计三百名。|Người tham gia hoạt động tổng cộng 300 người.
总计|zǒngjì|v|tổng cộng, tính gộp||这次捐款总计五十万元。|Lần quyên góp này tổng cộng 500 nghìn tệ.
人均|rénjūn|v|bình quân đầu người||这家饭店人均消费一百元。|Nhà hàng này bình quân mỗi người 100 tệ.
相差|xiāngchà|v|chênh lệch, cách nhau||他们俩年龄相差十岁。|Hai người họ chênh nhau mười tuổi.
相等|xiāngděng|v|bằng nhau|🟰|这两个数字相等。|Hai con số này bằng nhau.
剩余|shèngyú|v|còn thừa, còn lại||剩余的饭菜可以打包。|Cơm canh thừa có thể gói mang về.
不止|bùzhǐ|f|không chỉ, hơn||他去过中国不止一次。|Anh ấy đến Trung Quốc không chỉ một lần.
庞大|pángdà|a|đồ sộ, khổng lồ||这家公司有一个庞大的团队。|Công ty này có một đội ngũ khổng lồ.
宏大|hóngdà|a|hoành tráng, to lớn||这部电影的场面非常宏大。|Cảnh trong phim này vô cùng hoành tráng.
微小|wēixiǎo|a|nhỏ bé, rất nhỏ||他发现了一个微小的变化。|Anh ấy phát hiện một thay đổi rất nhỏ.
诸多|zhūduō|a|nhiều, rất nhiều||工作中还存在诸多问题。|Trong công việc vẫn còn nhiều vấn đề.
一系列|yíxìliè|a|một loạt||政府采取了一系列措施。|Chính phủ áp dụng một loạt biện pháp.
系列|xìliè|d|loạt, sê-ri||这个系列的产品很受欢迎。|Dòng sản phẩm này rất được ưa chuộng.
多元|duōyuán|a|đa dạng, đa nguyên||这是一个文化多元的国家。|Đây là một đất nước đa văn hóa.
多余|duōyú|a|thừa, dư||你的担心是多余的。|Lo lắng của bạn là thừa.
足|zú|a|đủ, đầy đủ; chân||准备的时间不足三天。|Thời gian chuẩn bị không đủ ba ngày.
十足|shízú|a|đầy ắp, tràn đầy||他今天信心十足。|Hôm nay anh ấy đầy tự tin.
足以|zúyǐ|v|đủ để||这些钱足以买一台电脑。|Số tiền này đủ để mua một máy tính.
# Lượng từ nâng cao
版|bǎn|q|phiên bản, ấn bản; trang báo||这是这本词典的第五版。|Đây là ấn bản thứ năm của quyển từ điển này.
版本|bǎnběn|d|phiên bản|🔢|请下载最新版本。|Hãy tải phiên bản mới nhất.
栋|dòng|q|tòa, căn (nhà)|🏢|前面那栋楼就是医院。|Tòa nhà phía trước chính là bệnh viện.
番|fān|q|phen, lượt||他想了一番才回答。|Anh ấy nghĩ một hồi rồi mới trả lời.
顶|dǐng|q|cái (mũ, lều); đỉnh; đội||我想买一顶帽子。|Tôi muốn mua một chiếc mũ.
户|hù|q|hộ (gia đình)|🏠|这个村有八十户人家。|Làng này có tám mươi hộ.
环|huán|d|vòng, vành đai; vây quanh|⭕|他住在北京三环附近。|Anh ấy sống gần đường vành đai 3 Bắc Kinh.
局|jú|q|ván (cờ), hiệp; cục, sở|♟️|我们再下一局吧。|Chúng ta chơi thêm ván nữa đi.
款|kuǎn|q|mẫu, kiểu; khoản tiền||这款手机卖得最好。|Mẫu điện thoại này bán chạy nhất.
粒|lì|q|hạt, viên|🌾|每一粒米都来得不容易。|Mỗi hạt gạo đều không dễ mà có.
盘|pán|q|đĩa; ván (cờ)|🍽️|桌子上有两盘水果。|Trên bàn có hai đĩa trái cây.
圈|quān|q|vòng; khoanh|⭕|他每天早上跑五圈。|Sáng nào anh ấy cũng chạy năm vòng.
串|chuàn|q|chuỗi, xâu, chùm|🍢|她买了一串香蕉。|Cô ấy mua một nải chuối.
线|xiàn|d|sợi chỉ, đường, tuyến|🧵|地铁一号线正在维修。|Tuyến tàu điện ngầm số 1 đang bảo trì.
样|yàng|q|thứ, loại, món||桌子上摆着四样菜。|Trên bàn bày bốn món.
等级|děngjí|d|cấp bậc, đẳng cấp||茶叶按质量分为三个等级。|Trà được chia ba cấp theo chất lượng.
层次|céngcì|d|tầng bậc, cấp độ||这篇文章层次很清楚。|Bài viết này bố cục tầng lớp rất rõ.
层面|céngmiàn|d|phương diện, tầng||我们要从不同层面分析问题。|Chúng ta phải phân tích vấn đề từ nhiều phương diện.
类别|lèibié|d|loại, hạng mục||图书按类别摆放。|Sách được xếp theo loại.
同类|tónglèi|a|cùng loại||这是同类产品中最好的。|Đây là sản phẩm tốt nhất trong cùng loại.
栏|lán|d|mục, cột; lan can||请在这一栏写上姓名。|Hãy ghi họ tên vào cột này.
窗口|chuāngkǒu|d|cửa sổ; quầy giao dịch|🪟|请到三号窗口交费。|Xin đến quầy số 3 nộp phí.
印|yìn|v|in; con dấu, dấu vết|🖨️|请把这份材料印二十份。|Hãy in tài liệu này hai mươi bản.
影子|yǐngzi|d|cái bóng|👤|月光下，他的影子很长。|Dưới ánh trăng, bóng anh ấy rất dài.
脚印|jiǎoyìn|d|dấu chân|👣|雪地上有一串脚印。|Trên tuyết có một hàng dấu chân.
痕迹|hénjì|d|dấu vết||桌子上有用过的痕迹。|Trên bàn có dấu vết đã dùng.
料|liào|d|nguyên liệu; liệu đoán||做这个菜需要什么料？|Làm món này cần nguyên liệu gì?
怀|huái|d|lòng, vòng tay; ôm ấp||孩子在妈妈怀里睡着了。|Đứa bé ngủ thiếp trong vòng tay mẹ.
# Đặc điểm của sự vật
精美|jīngměi|a|tinh xảo, đẹp đẽ||这个礼物的包装很精美。|Bao bì món quà này rất đẹp.
精致|jīngzhì|a|tinh tế, tinh xảo||这些点心做得非常精致。|Những chiếc bánh này làm rất tinh tế.
精心|jīngxīn|a|công phu, dày công||这是她精心准备的晚餐。|Đây là bữa tối cô ấy dày công chuẩn bị.
精确|jīngquè|a|chính xác, chuẩn xác||这台仪器测量得很精确。|Thiết bị này đo rất chính xác.
精准|jīngzhǔn|a|chuẩn xác||手机的定位非常精准。|Định vị của điện thoại vô cùng chuẩn.
巧妙|qiǎomiào|a|khéo léo, tài tình||他巧妙地回答了这个问题。|Anh ấy trả lời câu hỏi này rất khéo.
妙|miào|a|hay, tuyệt||这个主意真妙！|Ý này hay thật!
高超|gāochāo|a|điêu luyện, cao siêu||他的技术十分高超。|Kỹ thuật của anh ấy vô cùng điêu luyện.
优异|yōuyì|a|xuất sắc, ưu tú||她以优异的成绩毕业。|Cô ấy tốt nghiệp với thành tích xuất sắc.
一流|yīliú|a|hạng nhất, hàng đầu||这家医院的设备是一流的。|Thiết bị của bệnh viện này là hàng đầu.
美观|měiguān|a|đẹp mắt||这种家具既美观又实用。|Loại nội thất này vừa đẹp vừa thiết thực.
迷人|mírén|a|mê hồn, quyến rũ||她的笑容十分迷人。|Nụ cười của cô ấy rất quyến rũ.
神奇|shénqí|a|thần kỳ||大自然真是太神奇了。|Thiên nhiên quả là quá kỳ diệu.
神|shén|d|thần, vị thần; thần kỳ||古人认为太阳是神。|Người xưa cho rằng mặt trời là thần.
酷|kù|a|ngầu|😎|你戴这副眼镜真酷！|Bạn đeo cặp kính này ngầu thật!
新颖|xīnyǐng|a|mới mẻ, mới lạ||这个设计非常新颖。|Thiết kế này rất mới lạ.
新兴|xīnxīng|a|mới nổi||这是一个新兴产业。|Đây là một ngành mới nổi.
崭新|zhǎnxīn|a|mới tinh||他开着一辆崭新的汽车。|Anh ấy lái một chiếc ô tô mới tinh.
鲜明|xiānmíng|a|rõ nét, tươi sáng||这部小说的人物个性鲜明。|Nhân vật trong tiểu thuyết này cá tính rõ nét.
明亮|míngliàng|a|sáng sủa, sáng ngời||教室又大又明亮。|Lớp học vừa rộng vừa sáng.
黑暗|hēi'àn|a|tối tăm||孩子害怕黑暗的地方。|Đứa bé sợ chỗ tối.
清晰|qīngxī|a|rõ ràng, rõ nét||这张照片非常清晰。|Tấm ảnh này rất rõ nét.
清|qīng|a|trong, rõ||河水很清，可以看见鱼。|Nước sông rất trong, có thể nhìn thấy cá.
清醒|qīngxǐng|a|tỉnh táo||喝一点儿咖啡让头脑清醒一下。|Uống chút cà phê cho đầu óc tỉnh táo.
透明|tòumíng|a|trong suốt; minh bạch||这个杯子是透明的。|Cái cốc này trong suốt.
纯|chún|a|thuần, nguyên chất||这是纯牛奶，没有加糖。|Đây là sữa nguyên chất, không thêm đường.
柔软|róuruǎn|a|mềm mại||这条围巾非常柔软。|Chiếc khăn này rất mềm.
坚硬|jiānyìng|a|cứng rắn||这种木头十分坚硬。|Loại gỗ này vô cùng cứng.
坚固|jiāngù|a|kiên cố, chắc chắn||这座老桥仍旧很坚固。|Cây cầu cũ này vẫn rất kiên cố.
牢|láo|a|chắc, bền; nhà tù||老师讲的规则，我都记牢了。|Quy tắc thầy giảng tôi đều nhớ kỹ rồi.
结实|jiēshi|a|chắc, bền; rắn chắc||这双鞋又便宜又结实。|Đôi giày này vừa rẻ vừa bền.
脆弱|cuìruò|a|mong manh, yếu đuối||她的感情很脆弱。|Tình cảm của cô ấy rất mong manh.
薄弱|bóruò|a|yếu, mỏng manh||数学是他最薄弱的科目。|Toán là môn yếu nhất của cậu ấy.
弹性|tánxìng|d|độ đàn hồi; linh hoạt||这种材料很有弹性。|Loại vật liệu này rất đàn hồi.
尖|jiān|a|nhọn; (mắt, tai) tinh|📌|这把刀的头很尖。|Mũi con dao này rất nhọn.
歪|wāi|a|lệch, nghiêng||墙上的画挂歪了。|Bức tranh trên tường treo lệch rồi.
弯曲|wānqū|a|cong queo, uốn khúc||山上的小路很弯曲。|Đường mòn trên núi rất quanh co.
横|héng|a|ngang||请把箱子横着放。|Hãy đặt nằm ngang cái thùng.
垂直|chuízhí|a|vuông góc, thẳng đứng|📐|这两条线互相垂直。|Hai đường này vuông góc với nhau.
对称|duìchèn|a|đối xứng|🦋|蝴蝶的翅膀是对称的。|Cánh bướm đối xứng nhau.
均匀|jūnyún|a|đều||请把酱均匀地放在面包上。|Hãy phết đều sốt lên bánh mì.
密|mì|a|dày, rậm||这里的树长得很密。|Cây ở đây mọc rất dày.
密集|mìjí|a|dày đặc||这个地区人口非常密集。|Khu vực này dân cư rất dày đặc.
松|sōng|a|lỏng, rời|👟|你的鞋带松了。|Dây giày của bạn lỏng rồi.
烂|làn|a|nát, thối rữa||这些水果都烂了。|Số trái cây này thối hết rồi.
净|jìng|a|sạch; (phó từ) toàn, chỉ||你怎么净说这些不高兴的事？|Sao bạn toàn nói mấy chuyện không vui thế?
暖|nuǎn|a|ấm|☀️|春天来了，天气暖了。|Xuân về, trời ấm lên rồi.
杂|zá|a|tạp, lẫn lộn||这家店卖的东西很杂。|Cửa hàng này bán đủ thứ tạp nham.
混乱|hùnluàn|a|hỗn loạn||火灾发生时，现场很混乱。|Khi xảy ra hỏa hoạn, hiện trường rất hỗn loạn.
有序|yǒuxù|a|có trật tự||乘客们有序上车。|Hành khách lên xe có trật tự.
和谐|héxié|a|hài hòa||他们的家庭关系很和谐。|Quan hệ gia đình họ rất hòa thuận.
单调|dāndiào|a|đơn điệu||这里的生活有点儿单调。|Cuộc sống ở đây hơi đơn điệu.
枯燥|kūzào|a|khô khan, tẻ nhạt||这本书的内容很枯燥。|Nội dung quyển sách này rất khô khan.
抽象|chōuxiàng|a|trừu tượng||这幅画太抽象，我看不懂。|Bức tranh này trừu tượng quá, tôi không hiểu.
充实|chōngshí|a|phong phú, đầy đặn||他的退休生活很充实。|Cuộc sống nghỉ hưu của ông rất phong phú.
圆满|yuánmǎn|a|viên mãn, tốt đẹp||演出圆满结束了。|Buổi diễn kết thúc tốt đẹp.
健全|jiànquán|a|kiện toàn, lành mạnh||公司的制度越来越健全。|Chế độ của công ty ngày càng kiện toàn.
齐全|qíquán|a|đầy đủ mọi thứ||这家超市商品很齐全。|Siêu thị này hàng hóa rất đầy đủ.
典型|diǎnxíng|a|điển hình||这是一个典型的案例。|Đây là một trường hợp điển hình.
特定|tèdìng|a|nhất định, đặc định||这种花只在特定的季节开。|Loài hoa này chỉ nở vào mùa nhất định.
`

export const HSK7 = `
# Họ hàng và gia đình
伴|bàn|d|bạn đồng hành||旅行时有个伴更有意思。|Đi du lịch có bạn đồng hành thì vui hơn.
伴侣|bànlǚ|d|bạn đời, bạn đồng hành|💑|她终于找到了人生的伴侣。|Cuối cùng cô ấy đã tìm được bạn đời.
伯伯|bóbo|d|bác (anh của bố)|👨|伯伯比我爸爸大五岁。|Bác lớn hơn bố tôi năm tuổi.
伯父|bófù|d|bác trai|👨|伯父，您请坐。|Thưa bác, mời bác ngồi.
伯母|bómǔ|d|bác gái|👩|伯母做的菜真好吃。|Món bác gái nấu ngon thật.
哺育|bǔyù|v|nuôi dưỡng||黄河哺育了一代又一代中国人。|Hoàng Hà nuôi dưỡng hết thế hệ này đến thế hệ khác của người Trung Quốc.
成家|chéngjiā|v|lập gia đình||他三十五岁才成家。|Anh ấy ba mươi lăm tuổi mới lập gia đình.
出身|chūshēn|v|xuất thân||他出身于一个医生家庭。|Anh ấy xuất thân từ gia đình bác sĩ.
出走|chūzǒu|v|bỏ nhà đi||孩子因为吵架离家出走了。|Đứa trẻ cãi nhau rồi bỏ nhà đi.
单身|dānshēn|v|độc thân||他三十岁了还是单身。|Anh ấy ba mươi tuổi vẫn độc thân.
爹|diē|d|cha, bố|👨|爹，我回来了！|Bố ơi, con về rồi!
抚养|fǔyǎng|v|nuôi nấng||她一个人抚养两个孩子。|Một mình cô ấy nuôi hai đứa con.
供养|gōngyǎng|v|phụng dưỡng, chu cấp||他一个人供养全家。|Một mình anh ấy chu cấp cả nhà.
闺女|guīnü|d|con gái|👧|他闺女今年考上了大学。|Con gái ông năm nay thi đỗ đại học.
后裔|hòuyì|d|hậu duệ||他是那位皇帝的后裔。|Ông là hậu duệ của vị hoàng đế đó.
继父|jìfù|d|cha dượng||继父对他像亲生儿子一样。|Cha dượng đối với anh ấy như con đẻ.
继母|jìmǔ|d|mẹ kế||继母每天给她做早饭。|Mẹ kế ngày nào cũng làm bữa sáng cho cô ấy.
家境|jiājìng|d|gia cảnh||他家境不好，学费都是借的。|Gia cảnh anh ấy khó khăn, học phí toàn đi vay.
家世|jiāshì|d|gia thế||他从不跟人提自己的家世。|Anh ấy không bao giờ kể gia thế của mình.
家族|jiāzú|d|gia tộc, dòng họ||这个家族有一百多人。|Dòng họ này có hơn một trăm người.
街坊|jiēfang|d|hàng xóm láng giềng|🏘️|街坊邻居都来祝贺。|Bà con lối xóm đều đến chúc mừng.
老伴儿|lǎobànr|d|bạn đời (tuổi già)|👵|爷爷每天和老伴儿去散步。|Ngày nào ông cũng đi dạo với bà.
两口子|liǎngkǒuzi|d|hai vợ chồng||两口子开了一家小饭馆。|Hai vợ chồng mở một quán ăn nhỏ.
领养|lǐngyǎng|v|nhận nuôi||他们领养了一个女孩儿。|Họ nhận nuôi một bé gái.
孪生|luánshēng|a|song sinh|👯|她们是一对孪生姐妹。|Họ là cặp chị em song sinh.
蜜月|mìyuè|d|tuần trăng mật|🍯|他们去海南度蜜月。|Họ đi Hải Nam hưởng tuần trăng mật.
男方|nánfāng|d|nhà trai||婚礼的费用由男方承担。|Chi phí đám cưới do nhà trai chịu.
娘|niáng|d|mẹ, má|👩|娘，我饿了！|Mẹ ơi, con đói!
女方|nǚfāng|d|nhà gái||女方的父母同意他们结婚。|Bố mẹ nhà gái đồng ý cho họ kết hôn.
女婿|nǚxu|d|con rể||女婿对两位老人很孝顺。|Con rể rất hiếu thảo với hai cụ.
配偶|pèi'ǒu|d|vợ hoặc chồng||请填写配偶的姓名。|Hãy điền họ tên vợ hoặc chồng.
亲生|qīnshēng|a|ruột, đẻ||他不是父母亲生的孩子。|Anh ấy không phải con ruột của bố mẹ.
情侣|qínglǚ|d|đôi tình nhân|💏|公园里有很多情侣。|Công viên có nhiều đôi tình nhân.
情人|qíngrén|d|người tình||二月十四日是情人节。|14 tháng 2 là ngày Valentine.
嫂子|sǎozi|d|chị dâu||嫂子做的饭很好吃。|Cơm chị dâu nấu rất ngon.
赡养|shànyǎng|v|phụng dưỡng||子女有责任赡养父母。|Con cái có trách nhiệm phụng dưỡng cha mẹ.
生育|shēngyù|v|sinh đẻ||她生育了三个孩子。|Bà sinh ba người con.
收养|shōuyǎng|v|nhận nuôi||他们收养了两个孤儿。|Họ nhận nuôi hai trẻ mồ côi.
双胞胎|shuāngbāotāi|d|sinh đôi|👯|她生了一对双胞胎。|Cô ấy sinh một cặp song sinh.
胎|tāi|q|thai, lứa; lốp||这是她的第二胎。|Đây là lần sinh thứ hai của cô ấy.
探亲|tànqīn|v|thăm người thân||他每年回国探亲一次。|Mỗi năm anh ấy về nước thăm người thân một lần.
团聚|tuánjù|v|đoàn tụ|👨‍👩‍👧‍👦|过年时全家人团聚在一起。|Dịp Tết cả nhà đoàn tụ.
喂养|wèiyǎng|v|cho ăn, nuôi|🍼|妈妈用牛奶喂养孩子。|Mẹ nuôi con bằng sữa bò.
乡亲|xiāngqīn|d|bà con đồng hương||乡亲们热情地欢迎他。|Bà con nhiệt tình đón anh ấy.
孝敬|xiàojìng|v|hiếu kính||他每月寄钱孝敬父母。|Tháng nào anh ấy cũng gửi tiền biếu bố mẹ.
孝顺|xiàoshùn|v|hiếu thảo||孩子们都很孝顺老人。|Con cháu đều hiếu thảo với người già.
姓氏|xìngshì|d|họ||“王”是中国常见的姓氏。|"Vương" là họ thường gặp ở Trung Quốc.
血脉|xuèmài|d|huyết mạch, huyết thống||两岸人民血脉相连。|Nhân dân hai bờ cùng chung huyết mạch.
血缘|xuèyuán|d|quan hệ máu mủ||他们没有血缘关系。|Họ không có quan hệ máu mủ.
养活|yǎnghuo|v|nuôi sống||他一个人养活全家五口。|Một mình anh ấy nuôi cả nhà năm miệng ăn.
养育|yǎngyù|v|nuôi dạy||感谢父母养育了我们。|Cảm ơn cha mẹ đã nuôi dạy chúng ta.
异性|yìxìng|a|khác giới||他很少和异性交往。|Anh ấy ít qua lại với người khác giới.
岳父|yuèfù|d|bố vợ|👴|他常陪岳父喝茶。|Anh ấy hay uống trà cùng bố vợ.
岳母|yuèmǔ|d|mẹ vợ|👵|岳母对他很满意。|Mẹ vợ rất hài lòng về anh ấy.
子弟|zǐdì|d|con em||这所学校的学生多是工人子弟。|Học sinh trường này đa số là con em công nhân.
子孙|zǐsūn|d|con cháu||要给子孙留下干净的环境。|Phải để lại môi trường sạch cho con cháu.
祖父|zǔfù|d|ông nội|👴|祖父年轻时当过兵。|Ông nội hồi trẻ từng đi lính.
祖籍|zǔjí|d|nguyên quán, quê tổ||他祖籍广东，出生在美国。|Anh ấy quê tổ Quảng Đông, sinh ở Mỹ.
祖母|zǔmǔ|d|bà nội|👵|祖母常给我讲故事。|Bà nội hay kể chuyện cho tôi.
祖宗|zǔzong|d|tổ tông||过年时全家一起祭祖宗。|Tết cả nhà cùng cúng tổ tông.
# Hạng người trong xã hội
半边天|bànbiāntiān|d|nửa bầu trời (chỉ phụ nữ)||妇女能顶半边天。|Phụ nữ có thể gánh vác nửa bầu trời.
帮手|bāngshou|d|người giúp việc, trợ thủ||你一个人忙不过来，找个帮手吧。|Một mình bạn làm không xuể, tìm người phụ đi.
笨蛋|bèndàn|d|đồ ngốc||我真是个笨蛋，又忘了带钥匙。|Tôi đúng là đồ ngốc, lại quên mang chìa khóa.
常人|chángrén|d|người thường||他的力气比常人大得多。|Sức anh ấy lớn hơn người thường nhiều.
仇人|chóurén|d|kẻ thù||他们从朋友变成了仇人。|Họ từ bạn thành kẻ thù.
传人|chuánrén|v|truyền nhân||他是这门手艺的第五代传人。|Ông là truyền nhân đời thứ năm của nghề này.
绰号|chuòhào|d|biệt danh||同学们给他起了个绰号。|Các bạn đặt cho cậu ấy một biệt danh.
搭档|dādàng|v|cộng sự, bạn diễn||他们是合作多年的老搭档。|Họ là cộng sự hợp tác lâu năm.
打下手|dǎ xiàshǒu|e|làm phụ việc||妈妈做饭，我在旁边打下手。|Mẹ nấu cơm, tôi phụ một tay bên cạnh.
胆小鬼|dǎnxiǎoguǐ|d|kẻ nhát gan||别做胆小鬼，勇敢一点儿！|Đừng làm kẻ nhát gan, dũng cảm lên!
底层|dǐcéng|d|tầng dưới, tầng đáy||他了解底层人民的生活。|Ông hiểu cuộc sống của người dân tầng đáy.
弟子|dìzǐ|d|đệ tử, học trò||孔子有三千弟子。|Khổng Tử có ba nghìn đệ tử.
东道主|dōngdàozhǔ|d|chủ nhà (đăng cai)||作为东道主，我们热情接待客人。|Là chủ nhà, chúng tôi đón khách nhiệt tình.
栋梁|dòngliáng|d|rường cột, trụ cột||年轻人是国家的栋梁。|Thanh niên là rường cột của đất nước.
恩人|ēnrén|d|ân nhân||您是我们全家的恩人。|Ông là ân nhân của cả nhà chúng tôi.
疯子|fēngzi|d|người điên, thằng điên||他开车像个疯子。|Anh ta lái xe như thằng điên.
富豪|fùháo|d|phú hào, đại gia|💰|他是当地有名的富豪。|Ông là đại gia có tiếng trong vùng.
富翁|fùwēng|d|phú ông, người giàu||一夜之间，他成了百万富翁。|Chỉ sau một đêm, anh ấy thành triệu phú.
功臣|gōngchén|d|công thần||他是球队夺冠的功臣。|Anh ấy là công thần giúp đội vô địch.
孤儿|gū'ér|d|trẻ mồ côi||他是个孤儿，从小没有父母。|Anh ấy là trẻ mồ côi, từ nhỏ không có cha mẹ.
骨干|gǔgàn|d|nòng cốt||他是公司的技术骨干。|Anh ấy là nòng cốt kỹ thuật của công ty.
寡妇|guǎfu|d|quả phụ, góa phụ||她年轻时就成了寡妇。|Bà góa chồng từ khi còn trẻ.
贵宾|guìbīn|d|khách quý||请贵宾入座。|Mời khách quý an tọa.
行家|hángjia|d|người trong nghề, chuyên gia||买古董要请行家看看。|Mua đồ cổ phải mời người sành xem.
华侨|huáqiáo|d|Hoa kiều||这所学校是一位华侨捐建的。|Trường này do một Hoa kiều quyên xây.
华人|huárén|d|người Hoa||这个城市住着很多华人。|Thành phố này có nhiều người Hoa sinh sống.
华裔|huáyì|d|người gốc Hoa||她是美国华裔作家。|Cô là nhà văn Mỹ gốc Hoa.
家伙|jiāhuo|d|gã, tên (thân mật); đồ nghề||这家伙又迟到了。|Cái gã này lại đến muộn.
接班人|jiēbānrén|d|người kế nghiệp||他正在培养自己的接班人。|Ông đang đào tạo người kế nghiệp.
精英|jīngyīng|d|tinh anh, người ưu tú||这里聚集了各行各业的精英。|Nơi đây quy tụ tinh anh các ngành nghề.
巨人|jùrén|d|người khổng lồ||站在他旁边，我觉得他像个巨人。|Đứng cạnh, tôi thấy anh ấy như người khổng lồ.
君子|jūnzǐ|d|quân tử||君子说话算数。|Quân tử nói là giữ lời.
楷模|kǎimó|d|tấm gương mẫu mực||他是全国教师的楷模。|Ông là tấm gương cho giáo viên cả nước.
来宾|láibīn|d|khách mời||各位来宾，晚上好！|Kính chào quý khách, chúc buổi tối tốt lành!
老大|lǎodà|a|con cả; đại ca||他是家里的老大。|Anh ấy là con cả trong nhà.
老人家|lǎorenjia|d|cụ, người già (kính trọng)||您老人家身体好吗？|Cụ có khỏe không ạ?
老乡|lǎoxiāng|d|đồng hương||在国外遇到老乡特别亲切。|Ở nước ngoài gặp đồng hương thấy đặc biệt thân thiết.
烈士|lièshì|d|liệt sĩ|🎖️|我们永远不会忘记革命烈士。|Chúng ta mãi không quên liệt sĩ cách mạng.
猎人|lièrén|d|thợ săn|🏹|猎人带着狗走进森林。|Thợ săn dắt chó vào rừng.
盟友|méngyǒu|d|đồng minh||两国是多年的盟友。|Hai nước là đồng minh lâu năm.
模范|mófàn|d|mẫu mực, gương mẫu||他是一位模范丈夫。|Anh ấy là một người chồng mẫu mực.
牧民|mùmín|d|dân chăn thả||牧民们骑着马放羊。|Dân du mục cưỡi ngựa chăn cừu.
纳税人|nàshuìrén|d|người nộp thuế||纳税人有权知道钱花在哪儿。|Người nộp thuế có quyền biết tiền chi vào đâu.
内行|nèiháng|a|người sành nghề||修车他是内行。|Sửa xe thì anh ấy sành.
能人|néngrén|d|người tài||村里出了不少能人。|Làng có không ít người tài.
农民工|nóngmíngōng|d|lao động từ quê ra||这座大楼是农民工修建的。|Tòa nhà này do lao động từ quê ra xây.
旁人|pángrén|r|người ngoài||这是我们的事，跟旁人无关。|Đây là chuyện của chúng tôi, không liên quan người ngoài.
乞丐|qǐgài|d|ăn mày||他把零钱给了路边的乞丐。|Anh ấy cho người ăn mày bên đường tiền lẻ.
前辈|qiánbèi|d|tiền bối||我们要向前辈学习。|Chúng ta phải học các bậc tiền bối.
前任|qiánrèn|d|người tiền nhiệm; người yêu cũ||前任经理已经退休了。|Giám đốc tiền nhiệm đã nghỉ hưu.
囚犯|qiúfàn|d|tù nhân|⛓️|两名囚犯从监狱逃跑了。|Hai tù nhân trốn khỏi nhà tù.
傻瓜|shǎguā|d|đồ ngốc|🤪|你当我是傻瓜吗？|Bạn tưởng tôi là đồ ngốc à?
商贩|shāngfàn|d|người buôn bán nhỏ||街边有很多卖水果的商贩。|Ven đường có nhiều người bán hoa quả.
商贾|shānggǔ|d|thương nhân (cổ)||这里曾是商贾来往的地方。|Nơi này từng là chốn thương nhân qua lại.
上司|shàngsi|d|cấp trên||上司对他的工作很满意。|Cấp trên rất hài lòng với công việc của anh ấy.
少女|shàonǚ|d|thiếu nữ|👧|她还是一个十五岁的少女。|Em ấy còn là thiếu nữ mười lăm tuổi.
绅士|shēnshì|d|quý ông|🎩|他对女士很有绅士风度。|Anh ấy rất ga lăng với phụ nữ.
圣贤|shèngxián|d|thánh hiền||古代的圣贤留下了许多名言。|Thánh hiền xưa để lại nhiều danh ngôn.
师长|shīzhǎng|d|thầy cô, bậc trên||学生要尊敬师长。|Học sinh phải kính trọng thầy cô.
世人|shìrén|d|người đời||他的发明让世人惊叹。|Phát minh của ông khiến người đời thán phục.
受害人|shòuhàirén|d|nạn nhân||警察找到了受害人的家属。|Cảnh sát tìm được gia đình nạn nhân.
泰斗|tàidǒu|d|bậc thầy, cây đại thụ||他是中国医学界的泰斗。|Ông là cây đại thụ của giới y học Trung Quốc.
同胞|tóngbāo|d|đồng bào||海外同胞十分关心祖国。|Đồng bào hải ngoại rất quan tâm tổ quốc.
同仁|tóngrén|d|đồng nghiệp (trang trọng)||感谢各位同仁的支持。|Cảm ơn sự ủng hộ của các đồng nghiệp.
同志|tóngzhì|d|đồng chí||李同志工作非常认真。|Đồng chí Lý làm việc rất nghiêm túc.
团员|tuányuán|d|đoàn viên||这个旅行团有二十名团员。|Đoàn du lịch này có hai mươi thành viên.
外行|wàiháng|a|người ngoại đạo, tay ngang||对电脑，我是个外行。|Về máy tính tôi là tay ngang.
外号|wàihào|d|biệt hiệu||他的外号叫“小胖”。|Biệt hiệu của cậu ấy là "Mập".
外星人|wàixīngrén|d|người ngoài hành tinh|👽|你相信有外星人吗？|Bạn có tin có người ngoài hành tinh không?
文人|wénrén|d|văn nhân||古代文人喜欢喝酒写诗。|Văn nhân xưa thích uống rượu làm thơ.
下级|xiàjí|d|cấp dưới||他对下级十分关心。|Ông rất quan tâm cấp dưới.
下属|xiàshǔ|d|cấp dưới, thuộc cấp||经理很信任自己的下属。|Giám đốc rất tin cấp dưới của mình.
先锋|xiānfēng|d|tiên phong||他是改革的先锋。|Ông là người tiên phong cải cách.
小丑|xiǎochǒu|d|chú hề|🤡|小丑逗得孩子们哈哈大笑。|Chú hề chọc bọn trẻ cười vang.
小人|xiǎorén|d|tiểu nhân||他当面一套背后一套，是个小人。|Hắn trước mặt một kiểu sau lưng một kiểu, là tiểu nhân.
新生|xīnshēng|a|học sinh mới; mới sinh||九月，大学迎来了新生。|Tháng chín, đại học đón tân sinh viên.
新手|xīnshǒu|d|người mới, tay mơ|🔰|我开车还是个新手。|Tôi lái xe vẫn còn là tay mới.
学子|xuézǐ|d|sinh viên, học trò||许多海外学子回国工作。|Nhiều du học sinh về nước làm việc.
丫头|yātou|d|con bé, cô bé|👧|这丫头真聪明。|Con bé này thông minh thật.
义工|yìgōng|d|người làm công ích, tình nguyện||她周末在养老院当义工。|Cuối tuần cô ấy làm tình nguyện ở viện dưỡng lão.
友人|yǒurén|d|bạn bè (trang trọng)||他给国外的友人写了一封信。|Anh ấy viết thư cho bạn ở nước ngoài.
渔民|yúmín|d|ngư dân|🎣|渔民们天没亮就出海了。|Ngư dân ra khơi khi trời chưa sáng.
元老|yuánlǎo|d|nguyên lão, bậc kỳ cựu||他是公司的元老。|Ông là bậc kỳ cựu của công ty.
孕妇|yùnfù|d|phụ nữ mang thai|🤰|请给孕妇让座。|Hãy nhường chỗ cho phụ nữ mang thai.
战友|zhànyǒu|d|chiến hữu||老战友们又见面了。|Các chiến hữu già lại gặp nhau.
知己|zhījǐ|a|tri kỷ||人生难得一知己。|Đời người khó có được một tri kỷ.
知识分子|zhīshi fènzǐ|e|trí thức||他父母都是知识分子。|Bố mẹ anh ấy đều là trí thức.
种族|zhǒngzú|d|chủng tộc||不同种族的人应该平等。|Người khác chủng tộc phải bình đẳng.
诸位|zhūwèi|r|chư vị, quý vị||诸位请坐。|Mời quý vị ngồi.
专人|zhuānrén|d|người chuyên trách||仓库有专人看管。|Kho có người chuyên trông coi.
罪犯|zuìfàn|d|tội phạm||警察逮捕了那名罪犯。|Cảnh sát bắt giữ tên tội phạm đó.
# Chức danh và ngành nghề
保姆|bǎomǔ|d|bảo mẫu, người giúp việc|🧑‍🍼|他们请了一位保姆照顾孩子。|Họ thuê một bảo mẫu trông con.
编剧|biānjù|v|biên kịch||她是这部电视剧的编剧。|Cô ấy là biên kịch của bộ phim này.
裁缝|cáifeng|d|thợ may|🧵|这条裙子是老裁缝做的。|Chiếc váy này do bác thợ may già làm.
创始人|chuàngshǐrén|d|người sáng lập||他是这家公司的创始人。|Ông là người sáng lập công ty này.
代理人|dàilǐrén|d|người đại diện||他是这位歌手的代理人。|Anh ấy là người đại diện của ca sĩ này.
董事|dǒngshì|d|thành viên hội đồng quản trị||他是这家银行的董事。|Ông là thành viên hội đồng quản trị ngân hàng này.
董事长|dǒngshìzhǎng|d|chủ tịch hội đồng quản trị||董事长亲自参加了签字仪式。|Chủ tịch hội đồng quản trị đích thân dự lễ ký.
发言人|fāyánrén|d|người phát ngôn|🎙️|外交部发言人回答了记者提问。|Người phát ngôn Bộ Ngoại giao trả lời câu hỏi của phóng viên.
干事|gànshi|d|cán sự, ủy viên||他是学生会的宣传干事。|Cậu ấy là cán sự tuyên truyền của hội sinh viên.
工匠|gōngjiàng|d|thợ thủ công|🧑‍🏭|这些石头桥是古代工匠修建的。|Những cây cầu đá này do thợ thủ công thời xưa xây.
管家|guǎnjiā|d|quản gia|🤵|他家请了一位管家。|Nhà ông thuê một quản gia.
航天员|hángtiānyuán|d|phi hành gia|👨‍🚀|三名航天员平安回到地球。|Ba phi hành gia bình an trở về trái đất.
理事|lǐshì|v|ủy viên ban quản trị||他是学会的理事。|Ông là ủy viên ban chấp hành của hội.
领队|lǐngduì|v|trưởng đoàn|🚩|领队带我们参观了博物馆。|Trưởng đoàn dẫn chúng tôi tham quan bảo tàng.
木匠|mùjiàng|d|thợ mộc|🪚|这张桌子是木匠做的。|Cái bàn này do thợ mộc làm.
评委|píngwěi|d|giám khảo|🧑‍⚖️|五位评委都给了满分。|Năm giám khảo đều cho điểm tối đa.
首席|shǒuxí|d|hàng đầu, trưởng||他是公司的首席工程师。|Anh ấy là kỹ sư trưởng của công ty.
书记|shūjì|d|bí thư||村书记帮大家修了路。|Bí thư làng giúp mọi người làm đường.
委员|wěiyuán|d|ủy viên||他当选为委员。|Ông được bầu làm ủy viên.
向导|xiàngdǎo|d|người dẫn đường|🧭|进山要请一位当地向导。|Vào núi phải thuê người dẫn đường địa phương.
院士|yuànshì|d|viện sĩ|🎓|她是科学界最年轻的院士。|Cô ấy là viện sĩ trẻ nhất giới khoa học.
侦探|zhēntàn|v|thám tử|🕵️|他从小就想当侦探。|Từ nhỏ cậu ấy đã muốn làm thám tử.
主编|zhǔbiān|v|chủ biên, tổng biên tập||她是这本杂志的主编。|Cô ấy là tổng biên tập tạp chí này.
# Phẩm chất và cá tính
包容|bāoróng|v|bao dung||夫妻之间要互相包容。|Vợ chồng phải bao dung lẫn nhau.
保守|bǎoshǒu|v|bảo thủ, thận trọng||爷爷的思想比较保守。|Tư tưởng của ông khá bảo thủ.
本性|běnxìng|d|bản tính||他的本性并不坏。|Bản tính anh ấy không xấu.
表率|biǎoshuài|d|tấm gương||班长要给同学们做表率。|Lớp trưởng phải làm gương cho các bạn.
沉稳|chénwěn|a|điềm đạm, chững chạc||他做事沉稳，值得信任。|Anh ấy làm việc điềm đạm, đáng tin.
沉着|chénzhuó|a|bình tĩnh||司机沉着地停下了车。|Tài xế bình tĩnh dừng xe.
诚恳|chéngkěn|a|thành khẩn||他诚恳地向大家道歉。|Anh ấy thành khẩn xin lỗi mọi người.
诚意|chéngyì|d|thành ý||对方很有诚意，我们可以合作。|Đối phương rất có thành ý, ta có thể hợp tác.
诚挚|chéngzhì|a|chân thành||请接受我诚挚的祝福。|Xin nhận lời chúc chân thành của tôi.
崇高|chónggāo|a|cao cả||医生是一个崇高的职业。|Bác sĩ là một nghề cao cả.
纯洁|chúnjié|a|trong trắng, trong sáng|🤍|孩子的心是纯洁的。|Trái tim trẻ thơ trong sáng.
纯朴|chúnpǔ|a|chất phác||山里人纯朴热情。|Người miền núi chất phác nhiệt tình.
淳朴|chúnpǔ|a|thuần hậu, mộc mạc||这里的农民非常淳朴。|Nông dân ở đây rất chất phác.
慈祥|cíxiáng|a|hiền từ||奶奶慈祥地看着我。|Bà nhìn tôi hiền từ.
从容|cóngróng|a|ung dung||她从容地走上舞台。|Cô ấy ung dung bước lên sân khấu.
低调|dīdiào|d|kín tiếng, khiêm tốn||他虽然有钱，但很低调。|Anh ấy giàu nhưng rất kín tiếng.
懂事|dǒngshì|a|hiểu chuyện, ngoan||这个孩子很懂事，常帮妈妈做家务。|Đứa trẻ này rất hiểu chuyện, hay giúp mẹ việc nhà.
端正|duānzhèng|a|ngay ngắn, đúng đắn||学习态度要端正。|Thái độ học tập phải đúng đắn.
敦厚|dūnhòu|a|đôn hậu||他为人敦厚老实。|Anh ấy tính người đôn hậu thật thà.
风度|fēngdù|d|phong độ, phong thái||他说话做事很有风度。|Anh ấy nói năng cư xử rất có phong độ.
风范|fēngfàn|d|phong cách, khí phách||他有大师的风范。|Ông có phong thái của bậc thầy.
感性|gǎnxìng|a|cảm tính||她是一个很感性的人。|Cô ấy là người rất cảm tính.
高贵|gāoguì|a|cao quý||她的气质十分高贵。|Khí chất cô ấy vô cùng cao quý.
耿直|gěngzhí|a|cương trực, thẳng thắn||他性格耿直，想到什么就说什么。|Anh ấy tính thẳng, nghĩ gì nói nấy.
公道|gōngdao|a|công bằng, phải chăng||这家店的价格很公道。|Giá cửa hàng này rất phải chăng.
骨气|gǔqì|d|khí phách||他穷，但是很有骨气。|Anh ấy nghèo nhưng rất có khí phách.
乖|guāi|a|ngoan||宝宝真乖，不哭也不闹。|Em bé ngoan quá, không khóc không quấy.
乖巧|guāiqiǎo|a|ngoan ngoãn lanh lợi||女儿从小就很乖巧。|Con gái từ nhỏ đã ngoan ngoãn.
果断|guǒduàn|a|quả quyết||她做决定非常果断。|Cô ấy quyết định vô cùng quả quyết.
憨厚|hānhòu|a|thật thà chất phác||他憨厚地笑了笑。|Anh ấy cười hiền lành thật thà.
含蓄|hánxù|v|kín đáo, hàm súc||中国人表达感情比较含蓄。|Người Trung Quốc bày tỏ tình cảm khá kín đáo.
豪迈|háomài|a|hào sảng||他唱起了豪迈的歌。|Anh ấy cất lên bài ca hào sảng.
好心|hǎoxīn|d|lòng tốt||一位好心人把钱包还给了我。|Một người tốt bụng đã trả ví cho tôi.
好意|hǎoyì|d|ý tốt||谢谢你的好意，我自己能行。|Cảm ơn ý tốt của bạn, tôi tự làm được.
和蔼|hé'ǎi|a|hòa nhã||新来的校长非常和蔼。|Hiệu trưởng mới rất hòa nhã.
和气|héqi|a|hòa nhã, ôn tồn||老板说话总是很和气。|Ông chủ nói năng lúc nào cũng ôn tồn.
厚道|hòudao|a|phúc hậu||这家老板做生意很厚道。|Ông chủ tiệm này buôn bán rất phúc hậu.
豁达|huòdá|a|khoáng đạt||他性格豁达，从不计较小事。|Anh ấy tính khoáng đạt, không chấp chuyện nhỏ.
机灵|jīling|a|lanh lợi||这个小男孩儿真机灵。|Cậu bé này lanh lợi thật.
机智|jīzhì|a|nhanh trí||她机智地回答了记者的问题。|Cô ấy nhanh trí trả lời câu hỏi của phóng viên.
坚韧|jiānrèn|a|bền bỉ, kiên cường||他有坚韧的性格。|Anh ấy có tính cách bền bỉ.
教养|jiàoyǎng|v|sự giáo dưỡng, lịch sự||他很有教养，对谁都有礼貌。|Anh ấy rất có giáo dục, lễ phép với mọi người.
节俭|jiéjiǎn|a|tiết kiệm, tằn tiện||奶奶一辈子生活节俭。|Bà cả đời sống tằn tiện.
精明|jīngmíng|a|khôn ngoan, sắc sảo||他是个精明的商人。|Ông là một thương nhân sắc sảo.
倔强|juéjiàng|a|quật cường, bướng||她倔强地擦干了眼泪。|Cô ấy bướng bỉnh lau khô nước mắt.
开朗|kāilǎng|a|cởi mở, vui vẻ||她性格开朗，朋友很多。|Cô ấy cởi mở, nhiều bạn bè.
开明|kāimíng|a|cởi mở, tiến bộ||我的父母非常开明。|Bố mẹ tôi rất cởi mở.
慷慨|kāngkǎi|a|hào phóng||他对朋友一向很慷慨。|Anh ấy xưa nay rất hào phóng với bạn.
恳切|kěnqiè|a|khẩn thiết, chân thành||他的语气十分恳切。|Giọng điệu anh ấy vô cùng khẩn thiết.
宽厚|kuānhòu|a|khoan hậu||他待人宽厚。|Ông đối đãi với người khoan hậu.
宽容|kuānróng|v|khoan dung||对别人要宽容一些。|Phải khoan dung với người khác hơn.
理智|lǐzhì|d|lý trí||生气时也要保持理智。|Khi giận cũng phải giữ lý trí.
良心|liángxīn|d|lương tâm||做人要讲良心。|Làm người phải có lương tâm.
美德|měidé|d|đức tính tốt||节约是一种美德。|Tiết kiệm là một đức tính tốt.
腼腆|miǎntiǎn|a|bẽn lẽn, e lệ||他腼腆地笑了笑。|Anh ấy bẽn lẽn cười.
内向|nèixiàng|a|hướng nội||他性格内向，不爱说话。|Anh ấy hướng nội, không thích nói.
品德|pǐndé|d|phẩm đức||学校重视学生的品德教育。|Trường coi trọng giáo dục phẩm đức học sinh.
品行|pǐnxíng|d|hạnh kiểm||他品行端正，大家都信任他。|Anh ấy hạnh kiểm đúng đắn, ai cũng tin.
平和|pínghé|a|ôn hòa||他的语气十分平和。|Giọng anh ấy vô cùng ôn hòa.
魄力|pòlì|d|khí phách quyết đoán||新经理很有魄力。|Giám đốc mới rất quyết đoán.
朴实|pǔshí|a|giản dị, chất phác||他是一个朴实的农民。|Ông là một nông dân chất phác.
气魄|qìpò|d|khí phách||这座建筑很有气魄。|Công trình này rất có khí phách.
谦逊|qiānxùn|a|khiêm nhường||他成绩很好，却十分谦逊。|Anh ấy thành tích tốt mà rất khiêm nhường.
亲和力|qīnhélì|d|sự gần gũi, thân thiện||新老师很有亲和力。|Cô giáo mới rất gần gũi.
勤俭|qínjiǎn|a|cần kiệm||勤俭是中国人的传统美德。|Cần kiệm là đức tính truyền thống của người Trung Quốc.
勤快|qínkuai|a|siêng năng||新来的保姆很勤快。|Chị giúp việc mới rất siêng.
人道|réndào|d|nhân đạo||这样对待俘虏是不人道的。|Đối xử với tù binh như vậy là vô nhân đạo.
人格|réngé|d|nhân cách||每个人的人格都应该受到尊重。|Nhân cách của mỗi người đều phải được tôn trọng.
人品|rénpǐn|d|nhân phẩm||选朋友首先要看人品。|Chọn bạn trước hết phải xem nhân phẩm.
仁慈|réncí|a|nhân từ||国王是一个仁慈的人。|Nhà vua là một người nhân từ.
善|shàn|a|thiện, giỏi||他从小就有一颗善心。|Anh ấy từ nhỏ đã có lòng thiện.
善意|shànyì|d|thiện ý||谢谢你善意的提醒。|Cảm ơn lời nhắc thiện ý của bạn.
慎重|shènzhòng|a|thận trọng||换工作要慎重考虑。|Đổi việc phải cân nhắc thận trọng.
守信|shǒuxìn|v|giữ chữ tín||做生意一定要守信。|Làm ăn nhất định phải giữ chữ tín.
爽快|shuǎngkuai|a|sảng khoái; thẳng thắn, dứt khoát||他爽快地答应了我的请求。|Anh ấy vui vẻ nhận lời tôi ngay.
素养|sùyǎng|d|tố chất, trình độ rèn luyện||他有很高的文学素养。|Anh ấy có trình độ văn học cao.
坦诚|tǎnchéng|a|thẳng thắn chân thành||朋友之间说话应该坦诚。|Bạn bè nói chuyện nên thẳng thắn chân thành.
坦然|tǎnrán|a|thản nhiên, thanh thản||他坦然接受了失败。|Anh ấy thản nhiên chấp nhận thất bại.
坦率|tǎnshuài|a|thẳng thắn, bộc trực||请坦率地说出你的看法。|Hãy nói thẳng ý kiến của bạn.
体贴|tǐtiē|v|ân cần chu đáo|🥰|丈夫对她非常体贴。|Chồng rất ân cần với cô ấy.
天性|tiānxìng|d|thiên tính||爱玩是孩子的天性。|Ham chơi là thiên tính trẻ con.
外向|wàixiàng|a|hướng ngoại||弟弟的性格很外向。|Em trai tính rất hướng ngoại.
为人|wéirén|v|cách đối nhân xử thế||他为人正直，朋友很多。|Anh ấy sống ngay thẳng, nhiều bạn bè.
文雅|wényǎ|a|nho nhã||他说话十分文雅。|Anh ấy nói năng vô cùng nho nhã.
稳健|wěnjiàn|a|vững vàng, chắc chắn||公司发展非常稳健。|Công ty phát triển rất vững vàng.
稳重|wěnzhòng|a|chín chắn||他做事稳重，让人放心。|Anh ấy làm việc chín chắn, khiến người ta yên tâm.
无辜|wúgū|a|vô tội||战争伤害了许多无辜的人。|Chiến tranh làm hại nhiều người vô tội.
无私|wúsī|a|vô tư, không vụ lợi||母爱是无私的。|Tình mẹ là vô tư.
务实|wùshí|v|thực tế||他是一个务实的领导。|Ông là một lãnh đạo thực tế.
潇洒|xiāosǎ|a|phóng khoáng, phong độ|😎|他活得很潇洒。|Anh ấy sống rất phóng khoáng.
心肠|xīncháng|d|tấm lòng||王奶奶心肠特别好。|Bà Vương tốt bụng vô cùng.
心胸|xīnxiōng|d|tấm lòng, lòng dạ||他心胸宽广，从不记仇。|Anh ấy lòng dạ rộng rãi, không để bụng thù hận.
心眼儿|xīnyǎnr|d|lòng dạ; sự lanh ý||他心眼儿好，常常帮助别人。|Anh ấy tốt bụng, hay giúp người khác.
性情|xìngqíng|d|tính tình||他性情温和，从不发火。|Anh ấy tính tình ôn hòa, không bao giờ nổi nóng.
胸怀|xiōnghuái|v|tấm lòng, hoài bão||他有宽广的胸怀。|Ông có tấm lòng rộng lớn.
修养|xiūyǎng|d|tu dưỡng, học thức||他是一个很有修养的人。|Ông là người rất có học thức tu dưỡng.
严谨|yánjǐn|a|chặt chẽ, nghiêm cẩn||他治学态度十分严谨。|Thái độ nghiên cứu của ông vô cùng nghiêm cẩn.
友善|yǒushàn|a|thân thiện||这里的居民非常友善。|Người dân ở đây rất thân thiện.
真挚|zhēnzhì|a|chân thành tha thiết||他们之间有真挚的友谊。|Giữa họ có tình bạn chân thành.
镇定|zhèndìng|a|trấn tĩnh||遇到危险时要保持镇定。|Gặp nguy hiểm phải giữ bình tĩnh.
镇静|zhènjìng|a|bình tĩnh||她镇静地回答了警察的问题。|Cô ấy bình tĩnh trả lời câu hỏi của cảnh sát.
正经|zhèngjing|a|đứng đắn||说正经的，你打算怎么办？|Nói nghiêm túc, bạn định thế nào?
正气|zhèngqì|d|chính khí||他浑身正气，从不怕坏人。|Ông đầy chính khí, không sợ kẻ xấu.
正直|zhèngzhí|a|chính trực||他是一个正直的法官。|Ông là một thẩm phán chính trực.
郑重|zhèngzhòng|a|trịnh trọng||他郑重地向大家道歉。|Ông trịnh trọng xin lỗi mọi người.
质朴|zhìpǔ|a|chất phác, mộc mạc||他的语言质朴而动人。|Ngôn từ ông mộc mạc mà cảm động.
中庸|zhōngyōng|d|trung dung||孔子提倡中庸之道。|Khổng Tử đề xướng đạo trung dung.
忠诚|zhōngchéng|a|trung thành|🐕|狗是人类忠诚的朋友。|Chó là người bạn trung thành của con người.
忠实|zhōngshí|a|trung thành, trung thực||我是这本杂志的忠实读者。|Tôi là độc giả trung thành của tạp chí này.
忠心|zhōngxīn|d|lòng trung||他对国家忠心不变。|Lòng trung với nước của ông không đổi.
忠于|zhōngyú|v|trung với||他始终忠于自己的理想。|Anh ấy trước sau trung với lý tưởng của mình.
忠贞|zhōngzhēn|a|trung trinh||她对爱情忠贞不变。|Cô ấy chung thủy trong tình yêu.
庄重|zhuāngzhòng|a|trang trọng||参加葬礼要穿得庄重。|Dự tang lễ phải ăn mặc trang trọng.
自尊|zìzūn|v|tự trọng||别伤了孩子的自尊。|Đừng làm tổn thương lòng tự trọng của con.
尊严|zūnyán|d|tôn nghiêm, phẩm giá||每个人都有自己的尊严。|Ai cũng có phẩm giá của mình.
作风|zuòfēng|d|tác phong||他的工作作风很踏实。|Tác phong làm việc của anh ấy rất thực tế.
# Tính xấu và thói hư
傲|ào|a|kiêu ngạo||他这个人傲得很，谁都看不起。|Con người anh ta kiêu lắm, coi thường tất cả.
傲慢|àomàn|a|ngạo mạn||他傲慢的态度让人讨厌。|Thái độ ngạo mạn của anh ta thật đáng ghét.
巴结|bājie|v|nịnh bợ||他总是巴结领导。|Anh ta lúc nào cũng nịnh bợ lãnh đạo.
霸道|bàdào|a|ngang ngược, độc đoán||他太霸道了，从不听别人的意见。|Anh ta quá độc đoán, chẳng bao giờ nghe ý kiến ai.
霸占|bàzhàn|v|chiếm đoạt||他霸占了弟弟的房子。|Hắn chiếm đoạt nhà của em trai.
败坏|bàihuài|v|làm bại hoại, hủy hoại||他的行为败坏了公司的名声。|Hành vi của anh ta hủy hoại danh tiếng công ty.
卑鄙|bēibǐ|a|bỉ ổi||用这种手段骗人太卑鄙了。|Dùng thủ đoạn này lừa người thật bỉ ổi.
背叛|bèipàn|v|phản bội||他永远不会背叛朋友。|Anh ấy không bao giờ phản bội bạn bè.
笨拙|bènzhuō|a|vụng về||他笨拙地抱着刚出生的孩子。|Anh ấy vụng về bế đứa con mới sinh.
编造|biānzào|v|bịa đặt||他编造了一个借口。|Anh ta bịa ra một cái cớ.
标榜|biāobǎng|v|rêu rao, tự khoe||他总是标榜自己公正。|Ông ta luôn rêu rao mình công bằng.
不肖|búxiào|a|hư hỏng, bất hiếu (con cháu)||不肖子孙把家产都花光了。|Con cháu hư hỏng tiêu sạch gia sản.
不屑|búxiè|v|không thèm, khinh khỉnh||他不屑回答这种问题。|Anh ta không thèm trả lời loại câu hỏi này.
残忍|cánrěn|a|tàn nhẫn||这样对待动物太残忍了。|Đối xử với động vật như vậy quá tàn nhẫn.
草率|cǎoshuài|a|qua loa, hấp tấp||结婚是大事，不能太草率。|Kết hôn là việc lớn, không thể hấp tấp.
猖狂|chāngkuáng|a|ngông cuồng||那些小偷越来越猖狂。|Bọn trộm ngày càng ngông cuồng.
嘲弄|cháonòng|v|chế giễu, trêu chọc||别嘲弄别人的缺点。|Đừng chế giễu khuyết điểm của người khác.
沉迷|chénmí|v|nghiện, sa đà|🎮|他沉迷于网络游戏。|Cậu ấy nghiện trò chơi trực tuyến.
逞强|chěngqiáng|v|tỏ ra mạnh mẽ, cố sức||身体不舒服就休息，别逞强。|Khó chịu thì nghỉ, đừng cố tỏ ra khỏe.
迟钝|chídùn|a|chậm chạp, đần độn||他今天反应有些迟钝。|Hôm nay anh ấy phản ứng hơi chậm.
耻笑|chǐxiào|v|chê cười, nhạo báng||不要耻笑比你差的人。|Đừng cười nhạo người kém hơn mình.
丑恶|chǒu'è|a|xấu xa||这部小说写出了社会的丑恶。|Cuốn tiểu thuyết viết ra mặt xấu xa của xã hội.
出卖|chūmài|v|bán đứng||他为了钱出卖了朋友。|Hắn vì tiền mà bán đứng bạn bè.
吹牛|chuīniú|v|khoác lác||别听他的，他就爱吹牛。|Đừng nghe anh ta, anh ta chỉ thích khoác lác.
吹捧|chuīpěng|v|tâng bốc||他们互相吹捧，让人受不了。|Họ tâng bốc nhau, chịu không nổi.
蠢|chǔn|a|ngu ngốc||我竟然做了这么蠢的事。|Tôi lại làm chuyện ngu ngốc đến vậy.
粗暴|cūbào|a|thô bạo||他说话太粗暴了。|Anh ta ăn nói thô bạo quá.
粗鲁|cūlǔ|a|thô lỗ||对客人不能这么粗鲁。|Không được thô lỗ với khách như vậy.
大意|dàyì|d|(dàyì) đại ý; (dàyi) sơ ý||请说一说这篇文章的大意。|Hãy nói đại ý của bài văn này.
怠慢|dàimàn|v|lạnh nhạt, tiếp đãi không chu đáo||贵宾来了，千万不能怠慢。|Khách quý đến, tuyệt đối không được tiếp đãi sơ sài.
胆怯|dǎnqiè|a|nhút nhát||她胆怯地站在门口。|Cô ấy rụt rè đứng ở cửa.
捣乱|dǎoluàn|v|quấy phá||弟弟总在我学习时捣乱。|Em trai cứ quấy phá khi tôi học.
刁难|diāonàn|v|làm khó dễ||他故意刁难新来的同事。|Anh ta cố tình làm khó đồng nghiệp mới.
多心|duōxīn|v|đa nghi, nghĩ nhiều||我没有别的意思，你别多心。|Tôi không có ý gì khác, bạn đừng nghĩ nhiều.
堕落|duòluò|v|sa đọa||他交了坏朋友，慢慢堕落了。|Anh ta kết bạn xấu, dần dần sa đọa.
恶|è|a|ác, xấu||善有善报，恶有恶报。|Ở hiền gặp lành, ác giả ác báo.
恶意|èyì|d|ác ý||他的批评并没有恶意。|Lời phê bình của anh ấy không hề có ác ý.
放肆|fàngsì|a|hỗn xược, càn rỡ||在长辈面前不能这么放肆。|Trước mặt bề trên không được hỗn như vậy.
放纵|fàngzòng|v|buông thả, nuông chiều||父母不能放纵孩子。|Cha mẹ không được nuông chiều con quá mức.
风流|fēngliú|a|phong lưu, đa tình||他年轻时风流潇洒。|Hồi trẻ ông phong lưu phóng khoáng.
肤浅|fūqiǎn|a|nông cạn||他对这个问题的理解很肤浅。|Hiểu biết của anh ta về vấn đề này rất nông cạn.
敷衍|fūyǎn|v|qua loa, lấy lệ||你别敷衍我，说实话。|Đừng trả lời tôi lấy lệ, nói thật đi.
浮躁|fúzào|a|nóng vội, hời hợt||学习时心态不能浮躁。|Khi học không được nóng vội hời hợt.
腐朽|fǔxiǔ|v|mục nát, suy đồi||这些木头已经腐朽了。|Những khúc gỗ này đã mục nát.
高傲|gāo'ào|a|cao ngạo||她看起来高傲，其实很热情。|Trông cô ấy cao ngạo, thật ra rất nhiệt tình.
高调|gāodiào|d|phô trương, rầm rộ||他们高调举行了婚礼。|Họ tổ chức đám cưới rầm rộ.
搞鬼|gǎoguǐ|v|giở trò||一定是有人在背后搞鬼。|Chắc chắn có người giở trò sau lưng.
功利|gōnglì|d|thực dụng, vụ lợi||交朋友不要太功利。|Kết bạn đừng quá thực dụng.
辜负|gūfù|v|phụ (lòng)||我不会辜负大家的期望。|Tôi sẽ không phụ kỳ vọng của mọi người.
固执|gùzhi|a|cố chấp||爷爷很固执，不听劝。|Ông rất cố chấp, không nghe khuyên.
诡计|guǐjì|d|quỷ kế||我识破了他的诡计。|Tôi đã nhìn thấu quỷ kế của hắn.
好胜|hàoshèng|a|hiếu thắng||他从小就很好胜。|Cậu ấy từ nhỏ đã hiếu thắng.
忽悠|hūyou|v|lừa phỉnh||你别忽悠我了，我不信。|Đừng lừa phỉnh tôi nữa, tôi không tin.
胡闹|húnào|v|làm loạn, quậy||别胡闹了，快去写作业。|Đừng quậy nữa, mau đi làm bài tập.
糊涂|hútu|a|hồ đồ, lú lẫn||我真是老糊涂了。|Tôi đúng là già lẩm cẩm rồi.
挥霍|huīhuò|v|phung phí||他很快就把遗产挥霍光了。|Anh ta nhanh chóng phung phí hết tài sản thừa kế.
祸害|huòhai|d|tai họa; làm hại||这种虫子祸害庄稼。|Loại sâu này phá hoại mùa màng.
讥笑|jīxiào|v|chế nhạo||别讥笑他，谁都会犯错。|Đừng chế nhạo cậu ấy, ai cũng mắc lỗi.
急躁|jízào|a|nóng nảy||你先别急躁，慢慢想办法。|Bạn đừng nóng vội, từ từ nghĩ cách.
计较|jìjiào|v|so đo||别跟孩子计较。|Đừng chấp trẻ con.
假装|jiǎzhuāng|v|giả vờ||他闭上眼睛假装睡着了。|Anh ấy nhắm mắt giả vờ ngủ.
奸诈|jiānzhà|a|gian trá||那个商人十分奸诈。|Tên thương nhân đó vô cùng gian trá.
贱|jiàn|a|rẻ; hèn hạ||今年白菜卖得太贱，农民赔了钱。|Năm nay cải thảo bán rẻ quá, nông dân lỗ vốn.
僵化|jiānghuà|v|xơ cứng, cứng nhắc||他的思想有些僵化。|Tư tưởng ông ấy hơi cứng nhắc.
娇惯|jiāoguàn|v|nuông chiều||这孩子被爷爷奶奶娇惯坏了。|Đứa trẻ này bị ông bà chiều hư rồi.
娇气|jiāoqì|a|yếu ớt, ẻo lả||别这么娇气，走几步路怕什么！|Đừng ẻo lả thế, đi vài bước sợ gì!
侥幸|jiǎoxìng|a|may mắn, cầu may||考试不能有侥幸心理。|Đi thi không được có tâm lý cầu may.
狡猾|jiǎohuá|a|xảo quyệt, ranh ma|🦊|狡猾的狐狸骗走了小鸟的肉。|Con cáo xảo quyệt lừa lấy miếng thịt của chú chim.
教条|jiàotiáo|d|giáo điều||学理论不能太教条。|Học lý thuyết không được quá giáo điều.
倔|juè|a|bướng, cục tính||这位老人的脾气真倔。|Tính cụ già này thật bướng.
苛刻|kēkè|a|hà khắc||老板的要求太苛刻了。|Yêu cầu của ông chủ quá hà khắc.
可耻|kěchǐ|a|đáng hổ thẹn||浪费粮食是可耻的。|Lãng phí lương thực là đáng xấu hổ.
可笑|kěxiào|a|nực cười||这个借口太可笑了。|Cái cớ này thật nực cười.
夸大|kuādà|v|phóng đại||广告夸大了产品的效果。|Quảng cáo phóng đại hiệu quả sản phẩm.
夸耀|kuāyào|v|khoe khoang||他从不夸耀自己的成绩。|Anh ấy không bao giờ khoe thành tích.
狂|kuáng|a|điên cuồng, ngông||外面刮着狂风。|Bên ngoài gió thổi điên cuồng.
亏待|kuīdài|v|bạc đãi||公司从不亏待员工。|Công ty không bao giờ bạc đãi nhân viên.
懒得|lǎnde|v|lười, chẳng buồn||天太热，我懒得出门。|Trời nóng quá, tôi chẳng buồn ra ngoài.
懒惰|lǎnduò|a|lười biếng||懒惰的人很难成功。|Người lười biếng khó thành công.
滥用|lànyòng|v|lạm dụng||不能滥用药物。|Không được lạm dụng thuốc.
冷酷|lěngkù|a|lạnh lùng tàn nhẫn||他是一个冷酷的杀手。|Hắn là một sát thủ lạnh lùng.
冷漠|lěngmò|a|lãnh đạm, thờ ơ||对别人的痛苦不能冷漠。|Không được thờ ơ với nỗi đau của người khác.
吝啬|lìnsè|a|keo kiệt||他很有钱，却非常吝啬。|Ông ta giàu nhưng vô cùng keo kiệt.
鲁莽|lǔmǎng|a|lỗ mãng, liều lĩnh||他做事太鲁莽了。|Anh ta làm việc lỗ mãng quá.
埋没|máimò|v|chôn vùi, làm mai một||不能埋没人才。|Không được để mai một nhân tài.
盲目|mángmù|a|mù quáng||不要盲目相信广告。|Đừng tin quảng cáo mù quáng.
漠然|mòrán|a|thờ ơ||他漠然地看着这一切。|Anh ta thờ ơ nhìn mọi thứ.
谋取|móuqǔ|v|mưu lấy, trục lợi||他利用职务谋取个人利益。|Ông ta lợi dụng chức vụ để mưu lợi cá nhân.
扭曲|niǔqū|v|bóp méo, vặn vẹo||报道扭曲了事实。|Bài báo bóp méo sự thật.
叛逆|pànnì|v|nổi loạn, phản nghịch||他十五岁，正是叛逆的年纪。|Nó mười lăm tuổi, đúng tuổi nổi loạn.
抛弃|pāoqì|v|vứt bỏ, ruồng bỏ||他抛弃了妻子和孩子。|Anh ta ruồng bỏ vợ con.
欺负|qīfu|v|bắt nạt||大孩子不能欺负小孩子。|Trẻ lớn không được bắt nạt trẻ nhỏ.
起哄|qǐhòng|v|hùa vào trêu, làm ồn||大家起哄让他唱一首歌。|Mọi người hùa nhau bắt anh ấy hát một bài.
取笑|qǔxiào|v|cười nhạo, trêu||别取笑他，他已经很难过了。|Đừng cười nó, nó đã buồn lắm rồi.
任性|rènxìng|a|bướng, tùy hứng||这个孩子太任性了。|Đứa trẻ này quá bướng.
软弱|ruǎnruò|a|yếu đuối||他性格软弱，常被欺负。|Anh ấy tính yếu đuối, hay bị bắt nạt.
上瘾|shàngyǐn|v|nghiện||玩游戏很容易上瘾。|Chơi game rất dễ nghiện.
奢侈|shēchǐ|a|xa xỉ|💎|他过着奢侈的生活。|Anh ta sống cuộc đời xa xỉ.
奢望|shēwàng|v|mong ước xa vời||我不奢望他能原谅我。|Tôi không dám mong anh ấy tha thứ.
失态|shītài|v|thất thố||他喝多了，当众失态。|Anh ấy uống nhiều, thất thố trước mọi người.
世故|shìgù|d|lõi đời, khéo đời||他年纪轻轻却很世故。|Anh ta trẻ tuổi mà rất lõi đời.
嗜好|shìhào|d|sở thích, thú nghiện||抽烟是他唯一的嗜好。|Hút thuốc là thú duy nhất của ông.
疏忽|shūhu|v|lơ là, sơ suất||因为一时疏忽，他犯了大错。|Vì phút lơ là, anh ấy phạm lỗi lớn.
耍赖|shuǎlài|v|ăn vạ, chơi xấu||输了就是输了，别耍赖。|Thua là thua, đừng ăn vạ.
松懈|sōngxiè|a|lơi lỏng||快考试了，不能松懈。|Sắp thi rồi, không được lơi lỏng.
算计|suànjì|v|tính toán, mưu hại||他总是算计别人。|Anh ta luôn tính kế hại người.
贪|tān|v|tham||他贪便宜，结果上当了。|Anh ta tham rẻ, kết quả bị lừa.
贪吃|tānchī|a|tham ăn||这只小狗特别贪吃。|Con chó con này đặc biệt tham ăn.
贪婪|tānlán|a|tham lam|🤑|他贪婪地看着那些黄金。|Hắn nhìn đống vàng đầy tham lam.
逃避|táobì|v|trốn tránh||你不能总是逃避责任。|Bạn không thể cứ trốn tránh trách nhiệm.
讨好|tǎohǎo|v|lấy lòng||他送花讨好女朋友。|Anh ấy tặng hoa lấy lòng bạn gái.
挑剔|tiāoti|v|kén chọn, khó tính||他对吃的非常挑剔。|Anh ấy rất kén ăn.
偷懒|tōulǎn|v|lười, trốn việc||老板不在，他就偷懒。|Sếp vắng là anh ta trốn việc.
推卸|tuīxiè|v|đùn đẩy||出了事他总是推卸责任。|Có chuyện là anh ta đùn đẩy trách nhiệm.
颓废|tuífèi|a|sa sút tinh thần, buông thả||失业后，他变得很颓废。|Mất việc xong, anh ấy trở nên buông thả.
退缩|tuìsuō|v|co lại, chùn bước||勇敢面对，不要退缩。|Dũng cảm đối mặt, đừng chùn bước.
唾弃|tuòqì|v|phỉ nhổ||卖国的人被人民唾弃。|Kẻ bán nước bị nhân dân phỉ nhổ.
歪曲|wāiqū|v|xuyên tạc||你在歪曲我的意思。|Bạn đang xuyên tạc ý tôi.
玩弄|wánnòng|v|đùa bỡn, giở trò||不要玩弄别人的感情。|Đừng đùa bỡn tình cảm người khác.
顽固|wángù|a|ngoan cố||他太顽固了，谁劝都不听。|Ông ấy ngoan cố quá, ai khuyên cũng không nghe.
顽皮|wánpí|a|nghịch ngợm||弟弟小时候非常顽皮。|Em trai hồi nhỏ rất nghịch.
妄想|wàngxiǎng|v|vọng tưởng, ảo tưởng||别妄想不努力就能成功。|Đừng ảo tưởng không cố mà thành công.
伪装|wěizhuāng|v|ngụy trang, giả bộ||他把自己伪装成好人。|Hắn giả bộ làm người tốt.
畏缩|wèisuō|v|co rúm, chùn lại||面对危险，他毫不畏缩。|Trước nguy hiểm, anh ấy không hề chùn lại.
无耻|wúchǐ|a|vô liêm sỉ||你怎么能这么无耻！|Sao anh có thể vô liêm sỉ thế!
无赖|wúlài|a|vô lại; kẻ vô lại||别理他，他是个无赖。|Kệ hắn, hắn là đồ vô lại.
无理|wúlǐ|v|vô lý||我们拒绝了他的无理要求。|Chúng tôi từ chối yêu cầu vô lý của anh ta.
无能|wúnéng|a|bất tài||他觉得自己很无能。|Anh ấy thấy mình thật bất tài.
无情|wúqíng|a|vô tình||时间是无情的。|Thời gian là vô tình.
无知|wúzhī|a|vô tri, thiếu hiểu biết||无知并不可怕，可怕的是不学。|Không biết không đáng sợ, đáng sợ là không học.
误导|wùdǎo|v|dẫn dắt sai||虚假广告误导消费者。|Quảng cáo giả đánh lừa người tiêu dùng.
奚落|xīluò|v|châm chọc||他当众奚落了那个新人。|Anh ta châm chọc người mới trước mọi người.
狭隘|xiá'ài|a|hẹp hòi||他心胸狭隘，不接受批评。|Anh ta lòng dạ hẹp hòi, không chịu nghe phê bình.
嫌弃|xiánqì|v|chê, ghét bỏ||他从不嫌弃家里穷。|Anh ấy không bao giờ chê nhà nghèo.
嚣张|xiāozhāng|a|hống hách||那个小偷太嚣张了。|Tên trộm đó hống hách quá.
邪|xié|a|tà, xấu||他一身正气，不怕邪。|Ông đầy chính khí, không sợ điều tà.
邪恶|xié'è|a|tà ác|😈|故事里的国王非常邪恶。|Nhà vua trong truyện vô cùng tà ác.
凶|xiōng|a|dữ, hung||那只狗很凶，别过去。|Con chó đó dữ lắm, đừng lại gần.
凶残|xiōngcán|a|hung tàn||凶残的敌人烧毁了村庄。|Quân địch hung tàn đốt trụi làng.
凶恶|xiōng'è|a|hung ác||他长得凶恶，其实心很软。|Trông ông ấy dữ tợn, thật ra rất mềm lòng.
凶狠|xiōnghěn|a|hung tợn||老虎凶狠地扑向猎物。|Con hổ hung tợn lao vào con mồi.
虚假|xūjiǎ|a|giả dối||这条广告的内容是虚假的。|Nội dung quảng cáo này là giả dối.
虚荣|xūróng|d|hư vinh, sĩ diện||她太虚荣，只买名牌。|Cô ấy quá sĩ diện, chỉ mua hàng hiệu.
虚伪|xūwěi|a|đạo đức giả||我讨厌虚伪的人。|Tôi ghét người đạo đức giả.
酗酒|xùjiǔ|v|nghiện rượu, say xỉn|🍺|他因为酗酒失去了工作。|Anh ta mất việc vì nghiện rượu.
炫耀|xuànyào|v|khoe khoang||他到处炫耀自己的新车。|Anh ta khoe xe mới khắp nơi.
掩盖|yǎngài|v|che đậy||他用谎言掩盖真相。|Hắn dùng lời dối che đậy sự thật.
掩饰|yǎnshì|v|che giấu||她掩饰不住内心的激动。|Cô ấy không che giấu được sự xúc động.
要强|yàoqiáng|a|hiếu thắng, có chí||她很要强，什么都想做到最好。|Cô ấy rất hiếu thắng, gì cũng muốn làm tốt nhất.
野蛮|yěmán|a|dã man||打人是一种野蛮的行为。|Đánh người là hành vi dã man.
野心|yěxīn|d|dã tâm, tham vọng||他是个很有野心的人。|Anh ta là người nhiều tham vọng.
遗弃|yíqì|v|bỏ rơi||这只小狗被主人遗弃了。|Con chó con này bị chủ bỏ rơi.
引诱|yǐnyòu|v|dụ dỗ||有人用金钱引诱他犯罪。|Có kẻ dùng tiền dụ dỗ anh ta phạm tội.
瘾|yǐn|d|cơn nghiện||他抽烟的瘾很大。|Ông nghiện thuốc nặng.
迎合|yínghé|v|chiều theo, a dua||他从不迎合别人的口味。|Anh ấy không bao giờ chiều theo thị hiếu người khác.
庸俗|yōngsú|a|dung tục||这个笑话太庸俗了。|Chuyện cười này quá dung tục.
幼稚|yòuzhì|a|ấu trĩ, trẻ con||你的想法太幼稚了。|Suy nghĩ của bạn quá trẻ con.
诱惑|yòuhuò|v|cám dỗ||他没有经受住金钱的诱惑。|Anh ta không chịu nổi cám dỗ của tiền bạc.
愚蠢|yúchǔn|a|ngu xuẩn||我犯了一个愚蠢的错误。|Tôi phạm một sai lầm ngu xuẩn.
愚昧|yúmèi|a|ngu muội||迷信让人变得愚昧。|Mê tín khiến con người ngu muội.
冤枉|yuānwang|a|oan, đổ oan||我没偷东西，你冤枉我了。|Tôi không ăn trộm, bạn đổ oan cho tôi.
宰|zǎi|v|giết mổ; chém giá||他过年宰了一头猪。|Tết ông mổ một con lợn.
糟蹋|zāotà|v|phí phạm, giày xéo||别糟蹋粮食！|Đừng phí phạm lương thực!
张扬|zhāngyáng|v|phô trương, rêu rao||这件事别到处张扬。|Việc này đừng rêu rao khắp nơi.
折腾|zhēteng|v|giày vò, làm đi làm lại||孩子折腾了一夜没睡。|Đứa bé quấy cả đêm không ngủ.
追逐|zhuīzhú|v|đuổi bắt, chạy theo||两只小狗在草地上追逐。|Hai chú chó con đuổi nhau trên cỏ.
自负|zìfù|v|tự phụ; tự chịu||他聪明，但是太自负了。|Anh ấy thông minh nhưng quá tự phụ.
自满|zìmǎn|a|tự mãn||有了成绩也不能自满。|Có thành tích cũng không được tự mãn.
自私|zìsī|a|ích kỷ||他太自私，只想着自己。|Anh ta quá ích kỷ, chỉ nghĩ cho mình.
纵容|zòngróng|v|dung túng||父母不该纵容孩子撒谎。|Cha mẹ không nên dung túng con nói dối.
走过场|zǒu guòchǎng|e|làm cho có lệ||检查不能走过场。|Kiểm tra không được làm cho có lệ.
钻空子|zuān kòngzi|e|lợi dụng kẽ hở||有人专门钻空子，不守规定。|Có kẻ chuyên lợi dụng kẽ hở, không theo quy định.
作弊|zuòbì|v|gian lận||考试作弊会被取消成绩。|Thi gian lận sẽ bị hủy kết quả.
# Niềm vui và yêu thương
爱戴|àidài|v|yêu mến và kính trọng||这位老校长深受学生爱戴。|Vị hiệu trưởng già này rất được học sinh yêu kính.
爱慕|àimù|v|ái mộ, mến mộ||他一直爱慕着那位姑娘。|Anh ấy vẫn luôn ái mộ cô gái đó.
爱惜|àixī|v|yêu quý, giữ gìn cẩn thận||他非常爱惜自己的书。|Anh ấy giữ gìn sách của mình rất cẩn thận.
安心|ānxīn|a|yên tâm||知道你平安到家，我就安心了。|Biết bạn về nhà bình an là tôi yên tâm.
巴不得|bābudé|v|chỉ mong, mong sao||孩子们巴不得天天放假。|Bọn trẻ chỉ mong ngày nào cũng được nghỉ.
表白|biǎobái|v|tỏ tình, bày tỏ|💌|他终于鼓起勇气向她表白。|Cuối cùng anh ấy lấy hết can đảm tỏ tình với cô.
诧异|chàyì|a|kinh ngạc|😮|听到这个消息，大家都很诧异。|Nghe tin này, mọi người đều kinh ngạc.
沉浸|chénjìn|v|chìm đắm (cảm xúc)||全家人都沉浸在欢乐中。|Cả nhà chìm trong niềm vui.
痴迷|chīmí|v|say mê, mê mẩn||他对京剧非常痴迷。|Anh ấy vô cùng say mê Kinh kịch.
痴心|chīxīn|d|si tình, lòng si mê||他对她一片痴心。|Anh ấy một lòng si tình với cô.
憧憬|chōngjǐng|v|khao khát, mơ về||他们憧憬着美好的未来。|Họ mơ về tương lai tươi đẹp.
崇敬|chóngjìng|v|sùng kính||人们对英雄充满崇敬。|Mọi người đầy lòng sùng kính anh hùng.
崇尚|chóngshàng|v|đề cao, chuộng||年轻人崇尚自由。|Người trẻ đề cao tự do.
宠|chǒng|v|cưng chiều||爷爷奶奶太宠孙子了。|Ông bà cưng chiều cháu quá.
宠爱|chǒng'ài|v|yêu chiều||她从小受到全家宠爱。|Cô ấy từ nhỏ được cả nhà yêu chiều.
触动|chùdòng|v|chạm đến, lay động||他的话深深触动了我。|Lời anh ấy lay động tôi sâu sắc.
惦记|diànjì|v|nhớ, canh cánh||妈妈一直惦记着在外的孩子。|Mẹ luôn canh cánh nhớ đứa con xa nhà.
恩爱|ēn'ài|a|ân ái, mặn nồng||这对夫妻一直很恩爱。|Cặp vợ chồng này luôn rất mặn nồng.
恩情|ēnqíng|d|ân tình||父母的恩情一辈子也还不完。|Ân tình của cha mẹ cả đời không trả hết.
服气|fúqì|v|tâm phục||他赢得公平，我很服气。|Anh ấy thắng công bằng, tôi rất phục.
甘心|gānxīn|v|cam lòng||输给他，我真不甘心。|Thua anh ta, tôi thật không cam lòng.
感触|gǎnchù|d|cảm xúc, xúc cảm||看了这部电影，我感触很深。|Xem bộ phim này tôi có nhiều cảm xúc.
感恩|gǎn'ēn|v|biết ơn|🙏|我们要学会感恩。|Chúng ta phải học cách biết ơn.
感慨|gǎnkǎi|v|cảm khái, bùi ngùi||回到老家，他十分感慨。|Về quê cũ, anh ấy vô cùng xúc động.
感叹|gǎntàn|v|cảm thán||他感叹时间过得太快。|Anh ấy cảm thán thời gian trôi quá nhanh.
共鸣|gòngmíng|v|đồng cảm, cộng hưởng||这首歌引起了年轻人的共鸣。|Bài hát này gợi sự đồng cảm của giới trẻ.
挂念|guàniàn|v|nhớ mong, canh cánh||父母时刻挂念着你。|Bố mẹ lúc nào cũng nhớ mong con.
关切|guānqiè|v|quan tâm lo lắng||邻居们关切地问他的病情。|Hàng xóm ân cần hỏi thăm bệnh tình của ông.
惯|guàn|v|quen; nuông chiều||我惯了早起。|Tôi quen dậy sớm rồi.
光荣|guāngróng|a|vinh quang, vinh dự|🎖️|能为国家服务是我的光荣。|Được phục vụ đất nước là vinh dự của tôi.
酣畅|hānchàng|a|sảng khoái, thỏa thích||这场球踢得酣畅极了。|Trận bóng này đá sảng khoái vô cùng.
呵护|hēhù|v|chở che, nâng niu||孩子需要父母的呵护。|Con trẻ cần cha mẹ chở che.
怀旧|huáijiù|v|hoài cổ||这家咖啡店充满怀旧的气氛。|Quán cà phê này đậm không khí hoài cổ.
欢呼|huānhū|v|hoan hô, reo mừng|🙌|球进了，全场欢呼。|Bóng vào lưới, cả sân reo mừng.
欢聚|huānjù|v|sum họp vui vẻ||新年是全家欢聚的日子。|Tết là ngày cả nhà sum họp.
欢快|huānkuài|a|vui tươi, rộn ràng||音乐的节奏非常欢快。|Nhịp điệu bản nhạc rất vui tươi.
唤起|huànqǐ|v|khơi dậy||这首歌唤起了我童年的记忆。|Bài hát này khơi dậy ký ức tuổi thơ tôi.
回味|huíwèi|d|dư vị; nhớ lại||那顿晚饭让人回味无穷。|Bữa tối đó để lại dư vị khó quên.
激起|jīqǐ|v|dấy lên, khơi dậy||他的话激起了大家的好奇心。|Lời anh ấy khơi dậy trí tò mò của mọi người.
寄托|jìtuō|v|gửi gắm||父母把希望寄托在孩子身上。|Cha mẹ gửi gắm hy vọng vào con.
交情|jiāoqing|d|tình giao hảo||我们俩有二十年的交情。|Hai chúng tôi có giao tình hai mươi năm.
叫好|jiàohǎo|v|hô hay, tán thưởng|👏|观众纷纷鼓掌叫好。|Khán giả lần lượt vỗ tay hô hay.
解脱|jiětuō|v|giải thoát||离婚对她来说是一种解脱。|Ly hôn với cô ấy là một sự giải thoát.
尽情|jìnqíng|f|thỏa thích||假期里孩子们尽情地玩耍。|Kỳ nghỉ bọn trẻ chơi thỏa thích.
惊奇|jīngqí|a|lấy làm lạ, kinh ngạc|😯|孩子们惊奇地看着大象。|Bọn trẻ kinh ngạc nhìn con voi.
惊叹|jīngtàn|v|thán phục||游客们惊叹长城的雄伟。|Du khách thán phục vẻ hùng vĩ của Trường Thành.
敬爱|jìng'ài|v|kính yêu||他是我最敬爱的老师。|Thầy là người thầy tôi kính yêu nhất.
敬佩|jìngpèi|v|khâm phục||我非常敬佩他的勇气。|Tôi vô cùng khâm phục lòng dũng cảm của anh ấy.
敬畏|jìngwèi|v|kính sợ||人类应该敬畏自然。|Con người nên biết kính sợ thiên nhiên.
敬意|jìngyì|d|lòng kính trọng||请接受我们深深的敬意。|Xin nhận lòng kính trọng sâu sắc của chúng tôi.
敬重|jìngzhòng|v|kính trọng||他的人品让人敬重。|Nhân phẩm của ông khiến người ta kính trọng.
快活|kuàihuo|a|vui vẻ, khoái||孩子们快活地唱着歌。|Bọn trẻ vui vẻ hát ca.
狂热|kuángrè|a|cuồng nhiệt||他是个狂热的球迷。|Anh ấy là một cổ động viên cuồng nhiệt.
乐意|lèyì|v|vui lòng||我很乐意帮助你。|Tôi rất vui lòng giúp bạn.
怜惜|liánxī|v|thương xót||她怜惜地抱起受伤的小猫。|Cô ấy thương xót bế con mèo con bị thương.
留恋|liúliàn|v|lưu luyến||他留恋大学的时光。|Anh ấy lưu luyến thời đại học.
流露|liúlù|v|bộc lộ||他的眼神流露出悲伤。|Ánh mắt anh ấy lộ vẻ đau buồn.
满怀|mǎnhuái|v|tràn đầy (trong lòng)||他满怀信心地走进考场。|Cậu ấy tràn đầy tự tin bước vào phòng thi.
美满|měimǎn|a|mỹ mãn||祝你们婚姻美满！|Chúc hai bạn hôn nhân mỹ mãn!
美滋滋|měizīzī|a|sung sướng, khoái chí||他拿到奖金，心里美滋滋的。|Nhận tiền thưởng, anh ấy sướng rơn trong lòng.
萌发|méngfā|v|nảy sinh, nảy mầm||他萌发了出国留学的想法。|Anh ấy nảy ra ý định du học.
迷恋|míliàn|v|say mê||他从小就迷恋音乐。|Anh ấy từ nhỏ đã say mê âm nhạc.
缅怀|miǎnhuái|v|tưởng nhớ||人们缅怀为国牺牲的战士。|Người ta tưởng nhớ các chiến sĩ hy sinh vì nước.
盼|pàn|v|mong, trông ngóng||孩子们天天盼着过年。|Bọn trẻ ngày ngày mong Tết.
澎湃|péngpài|a|cuộn trào, dâng trào||听完演讲，他心潮澎湃。|Nghe xong bài diễn thuyết, lòng anh ấy dâng trào.
偏爱|piān'ài|v|thiên vị, đặc biệt thích||奶奶偏爱最小的孙子。|Bà thiên vị cháu út.
期盼|qīpàn|v|mong đợi||父母期盼着孩子早日回家。|Bố mẹ mong con sớm về nhà.
起劲|qǐjìn|a|hăng say||孩子们玩得正起劲。|Bọn trẻ đang chơi hăng say.
牵挂|qiānguà|v|lo nhớ, vướng bận||出门在外，最牵挂的是父母。|Đi xa, lo nhớ nhất là bố mẹ.
切身|qièshēn|a|thiết thân, bản thân||这关系到大家的切身利益。|Việc này liên quan lợi ích thiết thân của mọi người.
惬意|qièyì|a|khoan khoái||躺在草地上晒太阳真惬意。|Nằm trên cỏ phơi nắng thật khoan khoái.
钦佩|qīnpèi|v|khâm phục||大家都钦佩他的勇敢。|Mọi người đều khâm phục sự dũng cảm của anh ấy.
亲近|qīnjìn|a|thân cận, gần gũi||孩子和奶奶特别亲近。|Đứa bé đặc biệt gần gũi với bà.
亲热|qīnrè|a|thân mật, âu yếm||她亲热地拉着我的手。|Cô ấy thân mật kéo tay tôi.
倾倒|qīngdǎo|v|nghiêng đổ; say đắm; đổ (rác)||不要往河里倾倒垃圾。|Đừng đổ rác xuống sông.
情怀|qínghuái|d|tình cảm, hoài bão||这首诗表达了诗人的爱国情怀。|Bài thơ này bày tỏ lòng yêu nước của nhà thơ.
情结|qíngjié|d|nỗi lòng, tình cảm sâu nặng||他有很深的故乡情结。|Ông có tình cảm sâu nặng với quê hương.
情谊|qíngyì|d|tình nghĩa||老同学之间的情谊很深。|Tình nghĩa giữa bạn học cũ rất sâu.
庆幸|qìngxìng|v|mừng thầm, thấy may||我庆幸自己带了雨伞。|Tôi mừng vì mình có mang ô.
热衷|rèzhōng|v|say mê, ham||他热衷于收集邮票。|Anh ấy say mê sưu tầm tem.
深情|shēnqíng|d|tình cảm sâu đậm||她深情地唱着这首歌。|Cô ấy hát bài này đầy tình cảm.
盛情|shèngqíng|d|thịnh tình||感谢你们的盛情邀请。|Cảm ơn lời mời thịnh tình của các bạn.
舒畅|shūchàng|a|khoan khoái, thư thái||看着大海，心情十分舒畅。|Nhìn biển, lòng thật thư thái.
爽|shuǎng|a|sảng khoái, đã||大热天喝冰啤酒真爽！|Trời nóng uống bia lạnh đã thật!
顺心|shùnxīn|a|vừa ý, suôn sẻ||最近工作不太顺心。|Gần đây công việc không suôn sẻ lắm.
陶冶|táoyě|v|hun đúc, bồi dưỡng||音乐可以陶冶人的性情。|Âm nhạc có thể bồi dưỡng tính tình con người.
陶醉|táozuì|v|say sưa, ngất ngây||观众陶醉在美妙的音乐中。|Khán giả ngất ngây trong tiếng nhạc.
疼爱|téngài|v|yêu thương||奶奶最疼爱小孙女。|Bà yêu thương cháu gái út nhất.
甜蜜|tiánmì|a|ngọt ngào, hạnh phúc|💕|他们过着甜蜜的生活。|Họ sống cuộc sống ngọt ngào.
同感|tónggǎn|d|đồng cảm, cùng cảm nhận||对你的话，我深有同感。|Tôi rất đồng cảm với lời bạn nói.
温馨|wēnxīn|a|ấm cúng||她把房间布置得很温馨。|Cô ấy bài trí căn phòng rất ấm cúng.
吻|wěn|v|hôn|💋|他轻轻吻了吻孩子的脸。|Anh ấy khẽ hôn má con.
无缘|wúyuán|v|không có duyên||因为受伤，他无缘决赛。|Vì chấn thương, anh ấy lỡ trận chung kết.
嬉笑|xīxiào|v|cười đùa||教室里传来嬉笑的声音。|Trong lớp vọng ra tiếng cười đùa.
喜好|xǐhào|v|sở thích||每个人的喜好不同。|Sở thích mỗi người mỗi khác.
喜洋洋|xǐyángyáng|a|hân hoan||过年了，到处喜洋洋的。|Tết đến, khắp nơi hân hoan.
喜悦|xǐyuè|a|vui sướng||她脸上充满了喜悦。|Mặt cô ấy tràn đầy vui sướng.
享|xiǎng|v|hưởng||有福同享，有难同当。|Có phúc cùng hưởng, có họa cùng chịu.
享用|xiǎngyòng|v|thưởng thức (đồ ăn)||请大家享用晚餐。|Mời mọi người dùng bữa tối.
欣慰|xīnwèi|a|vui lòng, an ủi||看到学生成才，老师很欣慰。|Thấy học trò thành tài, thầy rất vui lòng.
欣喜|xīnxǐ|a|mừng rỡ||听到好消息，大家欣喜万分。|Nghe tin vui, mọi người vô cùng mừng rỡ.
兴致|xìngzhì|d|hứng thú||大家兴致很高，玩到半夜。|Mọi người cao hứng, chơi đến nửa đêm.
宣泄|xuānxiè|v|trút, giải tỏa||哭是宣泄情绪的一种方式。|Khóc là một cách giải tỏa cảm xúc.
洋溢|yángyì|v|tràn trề||大家脸上洋溢着笑容。|Mặt mọi người tràn trề nụ cười.
悠闲|yōuxián|a|thong thả, nhàn nhã||退休后他过着悠闲的生活。|Về hưu ông sống nhàn nhã.
由衷|yóuzhōng|v|tự đáy lòng||我由衷地感谢大家。|Tôi cảm ơn mọi người từ đáy lòng.
有幸|yǒuxìng|a|may mắn được||我有幸见到了这位大师。|Tôi may mắn được gặp bậc thầy này.
愉悦|yúyuè|a|vui thích||音乐让人心情愉悦。|Âm nhạc khiến lòng người vui thích.
赞叹|zàntàn|v|tấm tắc khen||他的手艺让人赞叹。|Tay nghề của anh ấy khiến người ta tấm tắc.
着迷|zháomí|v|mê mẩn||他对足球十分着迷。|Anh ấy vô cùng mê bóng đá.
珍视|zhēnshì|v|trân trọng||我珍视我们的友谊。|Tôi trân trọng tình bạn của chúng ta.
珍重|zhēnzhòng|v|trân trọng, bảo trọng||请多珍重，我们后会有期。|Xin hãy bảo trọng, ta sẽ còn gặp lại.
真情|zhēnqíng|d|chân tình||他的眼泪流露出真情。|Nước mắt anh ấy bộc lộ chân tình.
真心|zhēnxīn|d|thật lòng||他是真心爱你的。|Anh ấy thật lòng yêu bạn.
振奋|zhènfèn|a|phấn chấn||这个消息令人振奋。|Tin này làm người ta phấn chấn.
震撼|zhènhàn|v|chấn động lòng người||大自然的美震撼了我。|Vẻ đẹp thiên nhiên làm tôi choáng ngợp.
震惊|zhènjīng|a|bàng hoàng, sửng sốt|😱|他去世的消息震惊了全国。|Tin ông mất làm cả nước bàng hoàng.
正能量|zhèngnéngliàng|d|năng lượng tích cực||她的故事充满正能量。|Câu chuyện của cô ấy đầy năng lượng tích cực.
知足|zhīzú|a|biết đủ||有这样的生活，我很知足。|Có cuộc sống thế này tôi thấy đủ rồi.
指望|zhǐwàng|v|trông mong||别指望别人，要靠自己。|Đừng trông mong người khác, phải dựa vào mình.
衷心|zhōngxīn|a|chân thành, từ đáy lòng||衷心祝愿你们幸福！|Chân thành chúc hai bạn hạnh phúc!
自在|zìzai|a|thoải mái, tự tại||在家里穿得随便一点儿更自在。|Ở nhà mặc xuề xòa cho thoải mái.
# Nỗi buồn và lo sợ
悲哀|bēi'āi|a|bi ai, đáng buồn||没有梦想的人生是悲哀的。|Cuộc đời không có ước mơ thật đáng buồn.
悲惨|bēicǎn|a|bi thảm||他小时候的生活十分悲惨。|Cuộc sống thuở nhỏ của anh ấy vô cùng bi thảm.
悲痛|bēitòng|a|đau thương, đau buồn||听到父亲去世，他悲痛万分。|Nghe tin cha mất, anh ấy đau buồn khôn xiết.
崩溃|bēngkuì|v|sụp đổ, suy sụp||巨大的压力让他几乎崩溃。|Áp lực khủng khiếp khiến anh ấy gần như suy sụp.
惭愧|cánkuì|a|hổ thẹn||我没帮上忙，感到很惭愧。|Tôi chẳng giúp được gì, thấy rất hổ thẹn.
惨|cǎn|a|thảm, thê thảm||这场比赛我们输得很惨。|Trận này chúng ta thua rất thảm.
惨痛|cǎntòng|a|đau đớn, thảm khốc||这是一次惨痛的教训。|Đây là một bài học đau đớn.
操心|cāoxīn|v|lo lắng, bận tâm||孩子大了，你别太操心。|Con lớn rồi, bạn đừng lo quá.
沉闷|chénmèn|a|nặng nề, buồn tẻ||会议室里的气氛很沉闷。|Bầu không khí trong phòng họp rất nặng nề.
耻辱|chǐrǔ|d|sỉ nhục, nỗi nhục||他把这次失败看作耻辱。|Anh ấy coi thất bại này là nỗi nhục.
出丑|chūchǒu|v|bẽ mặt||他怕在大家面前出丑。|Anh ấy sợ bẽ mặt trước mọi người.
低落|dīluò|a|xuống thấp, sa sút||这几天她情绪低落。|Mấy ngày nay tâm trạng cô ấy sa sút.
丢脸|diūliǎn|v|mất mặt|😳|当众摔倒真丢脸。|Ngã trước đám đông thật mất mặt.
丢人|diūrén|v|mất mặt, xấu hổ||别在这儿吵，太丢人了。|Đừng cãi nhau ở đây, xấu hổ lắm.
噩耗|èhào|d|tin dữ||噩耗传来，大家都哭了。|Tin dữ truyền đến, ai cũng khóc.
烦闷|fánmèn|a|buồn bực||心里烦闷时，我就去爬山。|Khi buồn bực, tôi đi leo núi.
犯愁|fànchóu|v|lo nghĩ||他正为孩子上学的事犯愁。|Anh ấy đang lo chuyện học của con.
哽咽|gěngyè|v|nghẹn ngào|😢|说到母亲，他哽咽了。|Nhắc đến mẹ, anh ấy nghẹn ngào.
孤单|gūdān|a|cô đơn||一个人过节觉得很孤单。|Một mình đón lễ thấy rất cô đơn.
顾虑|gùlǜ|v|e ngại, băn khoăn||有什么顾虑就说出来。|Có băn khoăn gì thì cứ nói ra.
过意不去|guò yì bú qù|e|áy náy||让您等这么久，我真过意不去。|Để ông chờ lâu thế, tôi thật áy náy.
好受|hǎoshòu|a|dễ chịu||吃了药，他觉得好受多了。|Uống thuốc xong anh ấy thấy dễ chịu hơn nhiều.
慌|huāng|a|hoảng, cuống||别慌，慢慢说。|Đừng cuống, nói từ từ.
慌乱|huāngluàn|a|hoảng loạn||停电时，人群一阵慌乱。|Lúc mất điện, đám đông hoảng loạn một hồi.
慌忙|huāngmáng|a|vội vàng cuống quýt||他慌忙跑出去接电话。|Anh ấy cuống quýt chạy ra nghe điện thoại.
慌张|huāngzhāng|a|hốt hoảng||她慌张地寻找自己的孩子。|Cô ấy hốt hoảng tìm con mình.
悔恨|huǐhèn|v|hối hận, ân hận||他流下了悔恨的泪水。|Anh ta rơi nước mắt ân hận.
煎熬|jiān'áo|v|dày vò, khổ sở||等待的日子真是煎熬。|Những ngày chờ đợi thật dày vò.
焦急|jiāojí|a|sốt ruột||妈妈焦急地等着孩子回家。|Mẹ sốt ruột đợi con về nhà.
焦躁|jiāozào|a|bồn chồn, nóng ruột||他在房间里焦躁地走来走去。|Anh ấy bồn chồn đi đi lại lại trong phòng.
惊慌|jīnghuāng|a|hoảng hốt||听到枪声，人们十分惊慌。|Nghe tiếng súng, mọi người hoảng hốt.
惊吓|jīngxià|v|kinh sợ, hoảng sợ||小猫受到惊吓，躲了起来。|Mèo con hoảng sợ trốn đi.
窘迫|jiǒngpò|a|túng quẫn, lúng túng||那时他们家生活窘迫。|Khi đó nhà họ sống túng quẫn.
拘束|jūshù|v|gò bó, câu nệ||到我家来别拘束。|Đến nhà tôi đừng câu nệ.
沮丧|jǔsàng|a|chán nản||失败以后，他非常沮丧。|Sau thất bại, anh ấy vô cùng chán nản.
可悲|kěbēi|a|đáng buồn||没有朋友是可悲的。|Không có bạn bè thật đáng buồn.
空虚|kōngxū|a|trống rỗng||退休后他感到生活空虚。|Về hưu ông thấy cuộc sống trống rỗng.
恐怖|kǒngbù|a|khủng khiếp, khủng bố|👻|我不敢看恐怖电影。|Tôi không dám xem phim kinh dị.
恐慌|kǒnghuāng|a|hoang mang||谣言引起了市民的恐慌。|Tin đồn gây hoang mang cho người dân.
哭泣|kūqì|v|khóc lóc|😭|她躲在房间里哭泣。|Cô ấy trốn trong phòng khóc.
苦难|kǔnàn|d|khổ nạn||战争给人民带来了苦难。|Chiến tranh mang khổ nạn đến cho nhân dân.
苦恼|kǔnǎo|a|phiền não, khổ sở||他为失眠而苦恼。|Anh ấy khổ sở vì mất ngủ.
茫然|mángrán|a|ngơ ngác, mịt mờ||他一脸茫然地看着我。|Anh ấy nhìn tôi mặt ngơ ngác.
没劲|méijìn|v|chán, vô vị||这部电影真没劲。|Phim này chán thật.
闷|mēn|a|(mēn) ngột ngạt; (mèn) buồn chán||屋子里太闷了，开窗吧。|Trong nhà ngột ngạt quá, mở cửa sổ đi.
磨难|mónàn|d|khổ nạn, gian truân||他一生经历了许多磨难。|Ông cả đời trải nhiều gian truân.
难堪|nánkān|v|khó xử, bẽ mặt||他的话让我很难堪。|Lời anh ta khiến tôi rất bẽ mặt.
难为情|nánwéiqíng|a|ngượng ngùng|😳|她难为情地低下了头。|Cô ấy ngượng ngùng cúi đầu.
破灭|pòmiè|v|tan vỡ (hy vọng)||他的出国梦破灭了。|Giấc mơ ra nước ngoài của anh ấy tan vỡ.
凄凉|qīliáng|a|thê lương||老人的晚年十分凄凉。|Tuổi già của cụ vô cùng thê lương.
气馁|qìněi|a|nản lòng||失败了也不要气馁。|Thất bại cũng đừng nản lòng.
歉意|qiànyì|d|sự áy náy, lời xin lỗi||我向您表示深深的歉意。|Tôi xin gửi tới ông lời xin lỗi sâu sắc.
忍心|rěnxīn|v|nỡ lòng||我不忍心告诉她真相。|Tôi không nỡ nói cô ấy sự thật.
扫兴|sǎoxìng|a|mất hứng||下雨了，不能去玩，真扫兴。|Mưa rồi không đi chơi được, mất hứng thật.
伤感|shānggǎn|a|buồn man mác||这首歌听起来很伤感。|Bài hát này nghe rất buồn.
伤脑筋|shāng nǎojīn|e|đau đầu, nan giải||这个问题真让人伤脑筋。|Vấn đề này thật đau đầu.
生怕|shēngpà|v|chỉ sợ||他走得很轻，生怕吵醒孩子。|Anh ấy đi rất nhẹ, chỉ sợ làm con thức giấc.
失落|shīluò|v|hụt hẫng||朋友走后，他感到很失落。|Bạn đi rồi, anh ấy thấy rất hụt hẫng.
受惊|shòujīng|v|hoảng sợ||马受惊了，到处乱跑。|Con ngựa hoảng sợ chạy lung tung.
受苦|shòukǔ|v|chịu khổ||父母不想让孩子受苦。|Cha mẹ không muốn con chịu khổ.
受罪|shòuzuì|v|khổ sở, chịu tội||大热天挤公交真受罪。|Trời nóng chen xe buýt thật khổ.
死心|sǐxīn|v|hết hy vọng, từ bỏ||你死心吧，她不会回来了。|Bỏ hy vọng đi, cô ấy không về nữa đâu.
叹气|tànqì|v|thở dài|😮‍💨|他叹气说：“太难了。”|Anh ấy thở dài: "Khó quá."
痛心|tòngxīn|a|đau lòng||看到森林被毁，他十分痛心。|Thấy rừng bị phá, ông vô cùng đau lòng.
惋惜|wǎnxī|a|tiếc nuối||大家为他的离开感到惋惜。|Mọi người tiếc nuối vì anh ấy ra đi.
畏惧|wèijù|v|sợ hãi||他不畏惧任何困难。|Anh ấy không sợ bất cứ khó khăn nào.
呜咽|wūyè|v|nức nở||黑暗中传来她的呜咽声。|Trong bóng tối vọng lại tiếng nức nở của cô ấy.
无力|wúlì|v|bất lực, không đủ sức||他无力支付学费。|Anh ấy không đủ sức trả học phí.
吓人|xiàrén|a|đáng sợ||半夜的雷声真吓人。|Tiếng sấm lúc nửa đêm đáng sợ thật.
消沉|xiāochén|a|sa sút, chán chường||失恋后他一直很消沉。|Thất tình xong anh ấy cứ chán chường.
泄气|xièqì|v|nản chí||一次失败不要泄气。|Thất bại một lần đừng nản chí.
心病|xīnbìng|d|nỗi lo thầm kín, tâm bệnh||儿子不结婚是她的一块心病。|Con trai không lấy vợ là nỗi lo trong lòng bà.
心慌|xīnhuāng|a|hồi hộp, hoảng||考试前他有点儿心慌。|Trước khi thi cậu ấy hơi hoảng.
心事|xīnshì|d|tâm sự||你好像有什么心事。|Hình như bạn có tâm sự gì.
心酸|xīnsuān|a|chua xót||听了她的经历，我感到心酸。|Nghe chuyện đời cô ấy, tôi thấy chua xót.
辛酸|xīnsuān|a|cay đắng||他讲起了自己辛酸的过去。|Anh ấy kể về quá khứ cay đắng của mình.
羞耻|xiūchǐ|a|xấu hổ, hổ thẹn||他为自己的行为感到羞耻。|Anh ấy thấy hổ thẹn vì hành vi của mình.
羞愧|xiūkuì|a|hổ thẹn||他羞愧地低下了头。|Anh ấy hổ thẹn cúi đầu.
压抑|yāyì|v|kìm nén, ngột ngạt||办公室的气氛让人压抑。|Không khí văn phòng khiến người ta ngột ngạt.
厌倦|yànjuàn|v|chán chường||我厌倦了城市的生活。|Tôi đã chán cuộc sống thành phố.
抑郁|yìyù|a|u uất, trầm uất||失去工作后，他心情抑郁。|Mất việc xong, anh ấy u uất.
忧愁|yōuchóu|a|ưu sầu||他的脸上带着忧愁。|Trên mặt anh ấy mang nét ưu sầu.
忧虑|yōulǜ|v|lo âu||父母对孩子的将来感到忧虑。|Cha mẹ lo âu cho tương lai con.
忧郁|yōuyù|a|u buồn||她有一双忧郁的眼睛。|Cô ấy có đôi mắt u buồn.
郁闷|yùmèn|a|buồn bực||没考好，他心里很郁闷。|Thi không tốt, cậu ấy rất buồn bực.
冤|yuān|d|oan||这钱花得真冤。|Tiền này tiêu thật oan.
折磨|zhémó|v|dày vò||病痛折磨着老人。|Bệnh tật dày vò cụ già.
滋味|zīwèi|d|mùi vị, cảm giác||失败的滋味很不好受。|Mùi vị thất bại thật khó chịu.
自卑|zìbēi|a|tự ti||他因为个子矮而自卑。|Anh ấy tự ti vì thấp.
自责|zìzé|v|tự trách||他为这次失误深深自责。|Anh ấy tự trách sâu sắc vì sai lầm này.
# Giận dữ và bất mãn
暴躁|bàozào|a|nóng nảy||他脾气暴躁，动不动就骂人。|Anh ta nóng tính, hơi tí là mắng người.
不服|bùfú|v|không phục||他不服裁判的决定。|Anh ấy không phục quyết định của trọng tài.
不平|bùpíng|a|bất bình; không bằng phẳng||他为朋友的遭遇感到不平。|Anh ấy bất bình thay cho cảnh ngộ của bạn.
不像话|búxiànghuà|a|quá quắt, chẳng ra gì||你又迟到了，真不像话！|Anh lại đến muộn, thật chẳng ra gì!
仇恨|chóuhèn|v|căm thù||仇恨只会带来更多痛苦。|Thù hận chỉ mang thêm đau khổ.
抵触|dǐchù|v|chống đối, mâu thuẫn||孩子对学习有抵触情绪。|Đứa trẻ có tâm lý chống đối việc học.
发火|fāhuǒ|v|nổi nóng|😡|别因为一点儿小事就发火。|Đừng vì chút chuyện nhỏ mà nổi nóng.
发怒|fānù|v|nổi giận|😠|老虎发怒的样子很可怕。|Dáng vẻ con hổ nổi giận rất đáng sợ.
发泄|fāxiè|v|trút (giận)||他用跑步来发泄心中的不满。|Anh ấy chạy bộ để trút nỗi bất mãn trong lòng.
烦躁|fánzào|a|bứt rứt, cáu kỉnh||天气太热，让人烦躁。|Trời nóng quá, khiến người ta bứt rứt.
反感|fǎngǎn|d|phản cảm, ác cảm||大家对他的做法很反感。|Mọi người rất ác cảm với cách làm của anh ta.
哗然|huárán|a|xôn xao, ồ lên||消息传出，全场哗然。|Tin truyền ra, cả hội trường xôn xao.
活该|huógāi|v|đáng đời||谁让你不听劝，活该！|Ai bảo không nghe khuyên, đáng đời!
嫉妒|jídù|v|ghen tị||她嫉妒姐姐比自己漂亮。|Cô ấy ghen tị vì chị đẹp hơn mình.
忌妒|jìdu|v|đố kỵ||他忌妒别人的成功。|Anh ta ghen tị với thành công của người khác.
介意|jièyì|v|để bụng||你介意我开窗吗？|Bạn có phiền nếu tôi mở cửa sổ không?
可恶|kěwù|a|đáng ghét||可恶，我的自行车又被偷了！|Đáng ghét, xe đạp tôi lại bị trộm!
牢骚|láosāo|d|lời than phiền||他整天发牢骚。|Anh ta suốt ngày than phiền.
埋怨|mányuàn|v|oán trách||别埋怨别人，先想想自己。|Đừng trách người khác, nghĩ mình trước đã.
恼火|nǎohuǒ|a|bực tức||这件事让他十分恼火。|Việc này khiến anh ấy vô cùng bực.
气愤|qìfèn|a|tức giận||听到这个消息，大家非常气愤。|Nghe tin này mọi người rất tức giận.
惹|rě|v|chọc, gây||别惹妈妈生气。|Đừng chọc mẹ giận.
眼红|yǎnhóng|a|đỏ mắt, thèm muốn||看到别人发财，他很眼红。|Thấy người khác phát tài, anh ta rất thèm muốn.
厌烦|yànfán|v|chán ngán||他对这份工作感到厌烦。|Anh ấy chán ngán công việc này.
厌恶|yànwù|v|ghét, chán ghét||她厌恶地看了他一眼。|Cô ấy nhìn anh ta đầy chán ghét.
怨|yuàn|v|oán, trách||这件事不能怨他。|Việc này không thể trách anh ấy.
怨恨|yuànhèn|v|oán hận||她心里充满了怨恨。|Lòng cô ấy đầy oán hận.
怨气|yuànqì|d|nỗi oán giận||他把怨气都发到家人身上。|Anh ta trút hết bực tức lên người nhà.
怨言|yuànyán|d|lời oán trách||他天天加班，却没有一句怨言。|Ngày nào anh ấy cũng tăng ca mà không một lời oán.
责怪|zéguài|v|trách móc||这不是你的错，别责怪自己。|Đây không phải lỗi của bạn, đừng tự trách.
# Cơ thể người
巴掌|bāzhang|d|bàn tay, cái tát|✋|房间只有巴掌那么大。|Căn phòng chỉ bé bằng bàn tay.
鼻涕|bítì|d|nước mũi|🤧|孩子感冒了，一直流鼻涕。|Đứa bé bị cảm, cứ chảy nước mũi mãi.
触觉|chùjué|d|xúc giác|👆|盲人的触觉特别灵敏。|Xúc giác của người mù đặc biệt nhạy.
喘|chuǎn|v|thở dốc||他跑得直喘。|Anh ấy chạy đến thở hổn hển.
动脉|dòngmài|d|động mạch|🫀|血从动脉流向全身。|Máu theo động mạch chảy khắp cơ thể.
分泌|fēnmì|v|tiết ra||胃会分泌帮助消化的液体。|Dạ dày tiết ra chất lỏng giúp tiêu hóa.
丰满|fēngmǎn|a|đầy đặn||她身材丰满。|Dáng cô ấy đầy đặn.
腹|fù|d|bụng||他腹部受了伤。|Anh ấy bị thương ở bụng.
个头儿|gètóur|d|vóc dáng, cỡ||他个头儿不高，力气却很大。|Vóc cậu ấy không cao nhưng rất khỏe.
骨骼|gǔgé|d|xương, bộ xương|🦴|多喝牛奶有利于骨骼发育。|Uống nhiều sữa có lợi cho xương phát triển.
关节|guānjié|d|khớp xương||天一冷，他的关节就疼。|Trời cứ lạnh là khớp ông ấy đau.
喉咙|hóulóng|d|cổ họng||我喉咙疼，不能说话。|Tôi đau họng, không nói được.
怀抱|huáibào|v|vòng tay, lòng; ấp ủ||孩子扑进母亲的怀抱。|Đứa bé lao vào vòng tay mẹ.
浑身|húnshēn|d|toàn thân||跑完步，他浑身是汗。|Chạy xong, toàn thân anh ấy đầy mồ hôi.
肌肤|jīfū|d|làn da||婴儿的肌肤又白又嫩。|Da em bé vừa trắng vừa mịn.
脊梁|jǐliáng|d|sống lưng; trụ cột||工人们的脊梁被太阳晒黑了。|Lưng công nhân bị nắng nhuộm đen.
健美|jiànměi|a|khỏe đẹp|💪|经常锻炼让她身材健美。|Tập luyện thường xuyên giúp cô ấy khỏe đẹp.
健壮|jiànzhuàng|a|khỏe mạnh, vạm vỡ||这个小伙子身体健壮。|Chàng trai này thân hình vạm vỡ.
筋|jīn|d|gân||跑步前要拉一拉筋。|Trước khi chạy phải kéo giãn gân cốt.
口水|kǒushuǐ|d|nước miếng|🤤|看到蛋糕，他口水都流出来了。|Thấy bánh kem, cậu ấy chảy cả nước miếng.
脸颊|liǎnjiá|d|gò má||泪水从她的脸颊流下来。|Nước mắt chảy dài trên má cô ấy.
聆听|língtīng|v|lắng nghe||学生们认真聆听教授的演讲。|Sinh viên chăm chú lắng nghe bài giảng của giáo sư.
裸|luǒ|v|trần, để trần||他裸着上身干活儿。|Anh ấy cởi trần làm việc.
裸体|luǒtǐ|v|khỏa thân||博物馆里有一座裸体雕像。|Trong bảo tàng có một bức tượng khỏa thân.
脉搏|màibó|d|mạch đập|💓|护士在给他量脉搏。|Y tá đang bắt mạch cho anh ấy.
面孔|miànkǒng|d|khuôn mặt||晚会上有很多新面孔。|Đêm hội có nhiều gương mặt mới.
拇指|mǔzhǐ|d|ngón cái|👍|他向我竖起了拇指。|Anh ấy giơ ngón cái với tôi.
内脏|nèizàng|d|nội tạng|🫀|医生检查了他的内脏。|Bác sĩ kiểm tra nội tạng của anh ấy.
尿|niào|d|nước tiểu; đi tiểu||孩子又把床尿湿了。|Đứa bé lại tè dầm ướt giường.
胚胎|pēitāi|d|phôi thai||胚胎在母亲的身体里慢慢长大。|Phôi thai lớn dần trong cơ thể mẹ.
脾|pí|d|lá lách||中医认为脾和胃关系密切。|Đông y cho rằng tỳ và vị quan hệ mật thiết.
屁股|pìgu|d|mông||孩子摔疼了屁股。|Đứa bé ngã đau mông.
气管|qìguǎn|d|khí quản||食物不小心进了气管。|Thức ăn không may lọt vào khí quản.
器官|qìguān|d|cơ quan (cơ thể), nội tạng|🫁|他愿意捐献自己的器官。|Anh ấy sẵn sàng hiến tạng.
腔|qiāng|d|khoang; giọng||医生检查了他的口腔。|Bác sĩ kiểm tra khoang miệng anh ấy.
拳头|quántóu|d|nắm đấm|✊|他生气地握紧了拳头。|Anh ấy giận dữ nắm chặt nắm đấm.
嗓音|sǎngyīn|d|giọng (nói, hát)||她的嗓音很甜。|Giọng cô ấy rất ngọt.
身躯|shēnqū|d|thân hình||老人的身躯依然挺拔。|Thân hình cụ già vẫn thẳng tắp.
身子|shēnzi|d|thân thể, người||她把身子转了过去。|Cô ấy quay người đi.
肾|shèn|d|thận|🫘|他的肾有问题，要做手术。|Thận anh ấy có vấn đề, phải mổ.
生理|shēnglǐ|d|sinh lý||出汗是正常的生理现象。|Ra mồ hôi là hiện tượng sinh lý bình thường.
屎|shǐ|d|cứt, phân|💩|小心，地上有狗屎！|Cẩn thận, dưới đất có cứt chó!
视线|shìxiàn|d|tầm mắt||大树挡住了我的视线。|Cây to che mất tầm mắt tôi.
手脚|shǒujiǎo|d|tay chân||天气太冷，手脚都冻僵了。|Trời lạnh quá, tay chân cóng hết.
手腕|shǒuwàn|d|cổ tay; thủ đoạn|⌚|他手腕上戴着一块表。|Trên cổ tay anh ấy đeo đồng hồ.
手掌|shǒuzhǎng|d|lòng bàn tay|🖐️|他的手掌又大又厚。|Bàn tay anh ấy vừa to vừa dày.
四肢|sìzhī|d|tứ chi||他的四肢十分有力。|Tứ chi anh ấy rất khỏe.
胎儿|tāi'ér|d|thai nhi|🤰|医生说胎儿发育正常。|Bác sĩ nói thai nhi phát triển bình thường.
体魄|tǐpò|d|thể phách||运动使人有健康的体魄。|Vận động cho người ta thể chất khỏe mạnh.
体质|tǐzhì|d|thể chất||他从小体质就弱。|Anh ấy từ nhỏ thể chất đã yếu.
舔|tiǎn|v|liếm|😛|小狗舔了舔我的手。|Chó con liếm tay tôi.
秃|tū|a|hói, trụi|👨‍🦲|爸爸的头顶有点儿秃了。|Đỉnh đầu bố hơi hói rồi.
臀|tún|d|mông||护士在他的臀部打了一针。|Y tá tiêm cho anh ấy một mũi ở mông.
唾液|tuòyè|d|nước bọt||医生提取了他的唾液做检查。|Bác sĩ lấy nước bọt anh ấy đi xét nghiệm.
五官|wǔguān|d|ngũ quan, nét mặt||她五官端正，很漂亮。|Nét mặt cô ấy cân đối, rất xinh.
膝盖|xīgài|d|đầu gối|🦵|他踢球时伤了膝盖。|Anh ấy bị thương đầu gối khi đá bóng.
鲜血|xiānxuè|d|máu tươi|🩸|他的手上都是鲜血。|Tay anh ấy đầy máu tươi.
新陈代谢|xīnchén-dàixiè|e|trao đổi chất||运动能促进新陈代谢。|Vận động thúc đẩy trao đổi chất.
胸膛|xiōngtáng|d|lồng ngực||他挺起胸膛向前走。|Anh ấy ưỡn ngực bước lên.
嗅|xiù|v|ngửi|👃|小狗在地上嗅来嗅去。|Chó con ngửi tới ngửi lui trên đất.
嗅觉|xiùjué|d|khứu giác|👃|狗的嗅觉比人灵敏得多。|Khứu giác của chó nhạy hơn người nhiều.
咽喉|yānhóu|d|yết hầu, họng||他咽喉发炎，不能吃辣的。|Anh ấy viêm họng, không ăn cay được.
硬朗|yìnglang|a|khỏe mạnh (người già)||爷爷八十岁了，身体还很硬朗。|Ông tám mươi rồi mà vẫn khỏe.
知觉|zhījué|d|tri giác||他昏倒后失去了知觉。|Anh ấy ngất đi rồi mất tri giác.
肢体|zhītǐ|d|chân tay, cơ thể||舞蹈是一种肢体语言。|Múa là một ngôn ngữ cơ thể.
指甲|zhǐjia|d|móng tay|💅|她把指甲剪短了。|Cô ấy cắt ngắn móng tay.
指纹|zhǐwén|d|vân tay||警察在门上发现了指纹。|Cảnh sát phát hiện vân tay trên cửa.
皱纹|zhòuwén|d|nếp nhăn||妈妈的眼角有了皱纹。|Khóe mắt mẹ đã có nếp nhăn.
壮|zhuàng|a|khỏe, vạm vỡ|💪|他长得又高又壮。|Anh ấy vừa cao vừa khỏe.
嘴唇|zuǐchún|d|môi|👄|天气太干，嘴唇都裂了。|Trời khô quá, môi nứt hết.
# Vẻ mặt và dáng điệu
安详|ānxiáng|a|điềm tĩnh, thanh thản||老人的神情十分安详。|Vẻ mặt cụ già vô cùng thanh thản.
背影|bèiyǐng|d|bóng lưng||望着父亲的背影，他流泪了。|Nhìn theo bóng lưng cha, anh ấy rơi lệ.
标致|biāozhì|a|xinh xắn, thanh tú||这姑娘长得真标致。|Cô gái này xinh xắn thật.
惨白|cǎnbái|a|trắng bệch||他吓得脸色惨白。|Anh ấy sợ đến mặt trắng bệch.
苍白|cāngbái|a|tái nhợt; yếu ớt||她病了，脸色苍白。|Cô ấy ốm, sắc mặt tái nhợt.
颤抖|chàndǒu|v|run rẩy||她的声音因为激动而颤抖。|Giọng cô ấy run lên vì xúc động.
瞅|chǒu|v|nhìn, ngó||你瞅瞅，这是谁来了！|Nhìn kìa, xem ai đến này!
出神|chūshén|v|ngẩn ngơ, xuất thần||她望着窗外出神。|Cô ấy ngẩn ngơ nhìn ra cửa sổ.
打量|dǎliang|v|nhìn ngắm, quan sát||他上下打量着这个陌生人。|Anh ấy nhìn người lạ từ đầu đến chân.
瞪|dèng|v|trừng mắt|😠|妈妈生气地瞪了我一眼。|Mẹ giận dữ trừng mắt nhìn tôi.
盯|dīng|v|nhìn chằm chằm|👀|他一直盯着电脑屏幕。|Anh ấy cứ nhìn chằm chằm màn hình máy tính.
哆嗦|duōsuo|v|run lẩy bẩy|🥶|他冻得直哆嗦。|Anh ấy rét run lẩy bẩy.
发呆|fādāi|v|đờ đẫn, ngẩn người||上课时他常常看着窗外发呆。|Trong giờ học cậu ấy hay ngẩn người nhìn ra cửa sổ.
发抖|fādǒu|v|run rẩy||他吓得两腿发抖。|Anh ấy sợ đến run cả hai chân.
发愣|fālèng|v|ngây người||听到这个消息，他站在那里发愣。|Nghe tin này, anh ấy đứng ngẩn ra.
俯视|fǔshì|v|nhìn từ trên xuống||从飞机上俯视，城市像一张地图。|Từ máy bay nhìn xuống, thành phố như tấm bản đồ.
俯首|fǔshǒu|v|cúi đầu (phục tùng)||他从不向敌人俯首。|Ông không bao giờ cúi đầu trước kẻ thù.
红润|hóngrùn|a|hồng hào||老人脸色红润，身体很好。|Cụ già sắc mặt hồng hào, rất khỏe.
架势|jiàshi|d|tư thế, điệu bộ||他摆出一副要打架的架势。|Anh ta bày ra tư thế muốn đánh nhau.
举止|jǔzhǐ|d|cử chỉ||她举止大方，很有礼貌。|Cử chỉ cô ấy đoan trang, rất lịch sự.
俊|jùn|a|khôi ngô, tuấn tú||这小伙子长得真俊。|Chàng trai này khôi ngô thật.
俊俏|jùnqiào|a|xinh xắn||村里来了一位俊俏的姑娘。|Làng có một cô gái xinh xắn mới đến.
苦笑|kǔxiào|v|cười khổ||他苦笑着摇了摇头。|Anh ấy cười khổ lắc đầu.
愣|lèng|v|ngẩn ra||听到这个消息，他愣住了。|Nghe tin này, anh ấy sững người.
咧嘴|liězuǐ|v|nhoẻn, toét miệng|😁|他高兴得咧嘴大笑。|Anh ấy vui đến toét miệng cười.
眯|mī|v|nheo mắt, lim dim||阳光太强，他眯起了眼睛。|Nắng gắt quá, anh ấy nheo mắt lại.
苗条|miáotiao|a|thon thả||她身材苗条，像个模特儿。|Dáng cô ấy thon thả như người mẫu.
凝视|níngshì|v|nhìn đăm đăm||他凝视着墙上的老照片。|Anh ấy nhìn đăm đăm tấm ảnh cũ trên tường.
胖乎乎|pànghūhū|a|mũm mĩm|👶|宝宝的小手胖乎乎的。|Bàn tay em bé mũm mĩm.
气色|qìsè|d|khí sắc||你今天气色不错。|Hôm nay sắc mặt bạn tốt đấy.
憔悴|qiáocuì|a|tiều tụy||几天不见，她憔悴了很多。|Mấy ngày không gặp, cô ấy tiều tụy đi nhiều.
容貌|róngmào|d|dung mạo||她容貌出众。|Dung mạo cô ấy nổi trội.
容颜|róngyán|d|dung nhan||岁月改变了她的容颜。|Năm tháng làm thay đổi dung nhan bà.
身影|shēnyǐng|d|bóng dáng||人群中，我看见了他的身影。|Giữa đám đông tôi thấy bóng dáng anh ấy.
神气|shénqì|d|vẻ mặt; vênh váo||他穿上新衣服，显得很神气。|Mặc quần áo mới vào, trông anh ấy rất oai.
神情|shénqíng|d|thần thái, vẻ mặt||他的神情有些紧张。|Vẻ mặt anh ấy hơi căng thẳng.
神态|shéntài|d|thần thái||画中人物的神态非常自然。|Thần thái nhân vật trong tranh rất tự nhiên.
示意|shìyì|v|ra hiệu||他示意大家安静。|Ông ra hiệu mọi người im lặng.
耸|sǒng|v|nhún (vai); cao vút|🤷|他耸了一下肩膀，没有说话。|Anh ấy nhún vai, không nói gì.
体态|tǐtài|d|dáng người||她体态优美，动作轻快。|Dáng cô ấy đẹp, động tác nhẹ nhàng.
眺望|tiàowàng|v|nhìn ra xa||他站在山顶眺望远方。|Anh ấy đứng trên đỉnh núi nhìn ra xa.
外貌|wàimào|d|ngoại hình||不要只看人的外貌。|Đừng chỉ nhìn ngoại hình người ta.
相貌|xiàngmào|d|tướng mạo||他相貌普通，但很有才华。|Anh ấy tướng mạo bình thường nhưng rất tài hoa.
眼色|yǎnsè|d|ánh mắt ra hiệu||他向我使了个眼色。|Anh ấy nháy mắt ra hiệu cho tôi.
眼神|yǎnshén|d|ánh mắt||她的眼神充满了温柔。|Ánh mắt cô ấy đầy dịu dàng.
仰望|yǎngwàng|v|ngước nhìn|🌠|他仰望着满天的星星。|Anh ấy ngước nhìn trời đầy sao.
仪表|yíbiǎo|d|dáng vẻ; đồng hồ đo||面试时要注意仪表。|Khi phỏng vấn phải chú ý dáng vẻ.
英俊|yīngjùn|a|anh tuấn||他是一位英俊的小伙子。|Anh ấy là chàng trai anh tuấn.
眨眼|zhǎyǎn|v|chớp mắt|😉|一眨眼，孩子就不见了。|Chớp mắt một cái, đứa bé biến mất.
长相|zhǎngxiàng|d|tướng mạo||他的长相很像他妈妈。|Tướng mạo anh ấy rất giống mẹ.
直视|zhíshì|v|nhìn thẳng||他不敢直视我的眼睛。|Anh ta không dám nhìn thẳng mắt tôi.
皱|zhòu|d|nhăn, nhíu||他皱起眉毛，好像不太高兴。|Anh ấy nhíu mày, có vẻ không vui lắm.
注视|zhùshì|v|chăm chú nhìn||大家都注视着台上的演员。|Mọi người chăm chú nhìn diễn viên trên sân khấu.
姿态|zītài|d|tư thế, dáng vẻ||她跳舞的姿态很美。|Dáng cô ấy múa rất đẹp.
# Bệnh tật
癌|ái|d|ung thư||胃癌早期很难发现。|Ung thư dạ dày giai đoạn đầu rất khó phát hiện.
癌症|áizhèng|d|bệnh ung thư|🎗️|科学家正在研究治疗癌症的新药。|Các nhà khoa học đang nghiên cứu thuốc mới chữa ung thư.
艾滋病|àizībìng|d|bệnh AIDS||握手不会传染艾滋病。|Bắt tay không lây bệnh AIDS.
疤|bā|d|vết sẹo||他脸上有一道疤。|Trên mặt anh ấy có một vết sẹo.
并发症|bìngfāzhèng|d|biến chứng||这种病容易引起并发症。|Bệnh này dễ gây biến chứng.
病症|bìngzhèng|d|chứng bệnh||这种病症十分少见。|Chứng bệnh này rất hiếm gặp.
残|cán|v|tàn tật; sót lại||他腿残了，但是没有失去信心。|Chân anh ấy tàn tật nhưng anh không mất niềm tin.
痴呆|chīdāi|a|sa sút trí tuệ, lẩn thẩn||老人得了痴呆，谁也不认识了。|Cụ già bị sa sút trí tuệ, chẳng nhận ra ai nữa.
创伤|chuāngshāng|d|vết thương, sang chấn||战争给人们留下了心理创伤。|Chiến tranh để lại sang chấn tâm lý cho mọi người.
打喷嚏|dǎ pēntì|e|hắt hơi|🤧|他一闻到花香就打喷嚏。|Anh ấy cứ ngửi hương hoa là hắt hơi.
恶性|èxìng|a|ác tính||医生说这个肿瘤是恶性的。|Bác sĩ nói khối u này là ác tính.
发作|fāzuò|v|phát tác, lên cơn||他的心脏病又发作了。|Bệnh tim của ông ấy lại lên cơn.
乏力|fálì|a|mệt mỏi rã rời, yếu||感冒让我全身乏力。|Cảm cúm khiến tôi mệt rã rời.
疯|fēng|v|điên||你疯了吗？这么冷还下水！|Bạn điên à? Lạnh thế này còn xuống nước!
复发|fùfā|v|tái phát||他的旧病又复发了。|Bệnh cũ của anh ấy lại tái phát.
腹泻|fùxiè|v|tiêu chảy||吃了不干净的东西容易腹泻。|Ăn đồ không sạch dễ bị tiêu chảy.
高血压|gāoxuèyā|d|cao huyết áp|🩺|高血压病人要少吃盐。|Người cao huyết áp phải ăn ít muối.
疙瘩|gēda|d|nốt sần, cục; khúc mắc||他身上起了好多疙瘩。|Người anh ấy nổi nhiều nốt sần.
骨折|gǔzhé|v|gãy xương|🩼|他从树上掉下来，腿骨折了。|Cậu ấy ngã từ trên cây, gãy chân.
后遗症|hòuyízhèng|d|di chứng||这次车祸给他留下了后遗症。|Vụ tai nạn xe để lại di chứng cho anh ấy.
幻觉|huànjué|d|ảo giác||他发高烧时出现了幻觉。|Khi sốt cao anh ấy bị ảo giác.
昏|hūn|v|ngất; tối mờ||她饿得昏了过去。|Cô ấy đói đến ngất đi.
昏迷|hūnmí|v|hôn mê||病人已经昏迷了三天。|Bệnh nhân đã hôn mê ba ngày.
畸形|jīxíng|a|dị dạng, méo mó||有些药物会使胎儿畸形。|Có loại thuốc gây dị dạng thai nhi.
急性|jíxìng|a|cấp tính||他得了急性肺炎。|Anh ấy bị viêm phổi cấp tính.
精神病|jīngshénbìng|d|bệnh tâm thần||精神病也需要及时治疗。|Bệnh tâm thần cũng cần chữa trị kịp thời.
口吃|kǒuchī|v|nói lắp||他一紧张就口吃。|Anh ấy cứ căng thẳng là nói lắp.
流血|liúxuè|v|chảy máu|🩸|他的鼻子流血了。|Mũi anh ấy chảy máu.
聋|lóng|a|điếc|🦻|爷爷的耳朵有点儿聋。|Tai ông hơi điếc.
麻|má|a|tê; cây gai||坐久了，我的腿都麻了。|Ngồi lâu, chân tôi tê rồi.
麻痹|mábì|v|tê liệt; lơ là||他的左手因病麻痹了。|Tay trái ông ấy bị liệt vì bệnh.
麻木|mámù|a|tê dại, chai lì||天太冷，手指都麻木了。|Trời lạnh quá, ngón tay tê dại.
慢性|mànxìng|a|mãn tính||他有慢性胃病。|Anh ấy bị bệnh dạ dày mãn tính.
呕吐|ǒutù|v|nôn mửa|🤮|他吃坏了东西，不停地呕吐。|Anh ấy ăn phải đồ hỏng, nôn liên tục.
疲惫|píbèi|a|mệt mỏi rã rời||他拖着疲惫的身体回到家。|Anh ấy lê thân mệt mỏi về nhà.
疲倦|píjuàn|a|mệt mỏi, uể oải|🥱|长时间开车让人疲倦。|Lái xe lâu khiến người ta mệt mỏi.
呛|qiāng|v|(qiāng) sặc; (qiàng) cay xè||他喝水喝得太快，呛着了。|Anh ấy uống nước nhanh quá, bị sặc.
瘸|qué|v|què, khập khiễng||他的腿受伤后有点儿瘸。|Chân anh ấy sau khi bị thương hơi khập khiễng.
伤残|shāngcán|v|thương tật||他是一名伤残军人。|Ông là một thương binh.
伤痕|shānghén|d|vết thương, sẹo||他手臂上有一道伤痕。|Trên cánh tay anh ấy có một vết sẹo.
伤势|shāngshì|d|tình trạng vết thương||他的伤势并不严重。|Vết thương của anh ấy không nặng.
上火|shànghuǒ|v|nóng trong; nổi nóng||吃辣的太多容易上火。|Ăn cay nhiều dễ bị nóng trong.
呻吟|shēnyín|v|rên rỉ||病人痛苦地呻吟着。|Bệnh nhân rên rỉ đau đớn.
失明|shīmíng|v|mù, mất thị lực||他因为一场病失明了。|Anh ấy bị mù vì một trận ốm.
衰竭|shuāijié|v|suy kiệt||病人的心脏已经衰竭。|Tim bệnh nhân đã suy kiệt.
衰弱|shuāiruò|a|suy nhược||大病之后，他身体很衰弱。|Sau trận ốm nặng, anh ấy rất yếu.
苏醒|sūxǐng|v|tỉnh lại||病人终于苏醒了。|Bệnh nhân cuối cùng cũng tỉnh.
瘫|tān|v|liệt; mềm nhũn||他累得瘫在沙发上。|Anh ấy mệt lả nằm vật ra sô pha.
瘫痪|tānhuàn|v|bại liệt, tê liệt||大雪使交通瘫痪了。|Tuyết lớn làm giao thông tê liệt.
痰|tán|d|đờm||请不要随地吐痰。|Xin đừng khạc nhổ bừa bãi.
糖尿病|tángniàobìng|d|bệnh tiểu đường||得了糖尿病要少吃甜的东西。|Bị tiểu đường phải ăn ít đồ ngọt.
萎缩|wěisuō|v|teo, co rút||长期不运动，肌肉会萎缩。|Lâu không vận động, cơ sẽ teo.
瞎|xiā|v|mù; bừa bãi||你别瞎说，根本没有这回事。|Đừng nói bừa, làm gì có chuyện đó.
先天|xiāntiān|d|bẩm sinh||他有先天的心脏病。|Anh ấy bị bệnh tim bẩm sinh.
泻|xiè|v|tiêu chảy; chảy xiết||他吃坏肚子，泻了一整天。|Anh ấy đau bụng, tiêu chảy cả ngày.
休克|xiūkè|d|sốc (y học)||他流血太多，已经休克了。|Anh ấy mất máu quá nhiều, đã bị sốc.
虚|xū|a|hư, yếu; chột dạ||他病了很久，身体很虚。|Anh ấy ốm lâu, người rất yếu.
虚弱|xūruò|a|suy yếu||手术后他还很虚弱。|Sau phẫu thuật anh ấy còn rất yếu.
哑|yǎ|a|câm; khàn||他嗓子都喊哑了。|Anh ấy hét khản cả cổ.
阳性|yángxìng|d|dương tính|➕|他的检查结果是阳性。|Kết quả xét nghiệm của anh ấy là dương tính.
抑郁症|yìyùzhèng|d|bệnh trầm cảm||抑郁症需要专业治疗。|Trầm cảm cần điều trị chuyên nghiệp.
阴性|yīnxìng|d|âm tính|➖|她的化验结果是阴性。|Kết quả xét nghiệm của cô ấy là âm tính.
致命|zhìmìng|v|chí mạng||这一枪并不致命。|Phát súng này không chí mạng.
窒息|zhìxī|v|ngạt thở||房间里的烟让人窒息。|Khói trong phòng làm người ta ngạt thở.
肿瘤|zhǒngliú|d|khối u||医生发现他肺部有个肿瘤。|Bác sĩ phát hiện phổi ông có khối u.
蛀牙|zhùyá|d|sâu răng|🦷|糖吃多了会长蛀牙。|Ăn nhiều kẹo sẽ bị sâu răng.
# Y tế và thuốc men
安眠药|ānmiányào|d|thuốc ngủ|💊|没有医生的处方，不能买安眠药。|Không có đơn bác sĩ thì không mua được thuốc ngủ.
包扎|bāozā|v|băng bó|🩹|护士正在给他包扎伤口。|Y tá đang băng bó vết thương cho anh ấy.
绷带|bēngdài|d|băng gạc|🩹|他的手上缠着绷带。|Tay anh ấy quấn băng gạc.
病历|bìnglì|d|bệnh án|📋|医生仔细看了他的病历。|Bác sĩ xem kỹ bệnh án của anh ấy.
草药|cǎoyào|d|thảo dược|🌿|爷爷上山采草药给人治病。|Ông lên núi hái thảo dược chữa bệnh cho người ta.
处方|chǔfāng|v|đơn thuốc|📄|医生给我开了一张处方。|Bác sĩ kê cho tôi một đơn thuốc.
床位|chuángwèi|d|giường (bệnh viện, ký túc)|🛏️|医院的床位已经满了。|Giường bệnh của bệnh viện đã kín.
催眠|cuīmián|v|thôi miên, ru ngủ|💤|这种音乐有催眠作用。|Loại nhạc này có tác dụng ru ngủ.
防疫|fángyì|v|phòng dịch|😷|学校采取了防疫措施。|Trường áp dụng biện pháp phòng dịch.
缝合|fénghé|v|khâu (vết thương)||医生为他缝合了伤口。|Bác sĩ khâu vết thương cho anh ấy.
复查|fùchá|v|tái khám, kiểm tra lại||医生让他一个月后来复查。|Bác sĩ bảo anh ấy một tháng sau đến tái khám.
副作用|fùzuòyòng|d|tác dụng phụ||这种药有副作用吗？|Thuốc này có tác dụng phụ không?
钙|gài|d|canxi|🦴|老人需要多补钙。|Người già cần bổ sung nhiều canxi.
隔离|gélí|v|cách ly|😷|传染病人需要隔离治疗。|Bệnh nhân truyền nhiễm cần điều trị cách ly.
根治|gēnzhì|v|chữa tận gốc||这种病目前还无法根治。|Bệnh này hiện vẫn chưa chữa dứt được.
护理|hùlǐ|v|chăm sóc, điều dưỡng||病人需要专业的护理。|Bệnh nhân cần được chăm sóc chuyên nghiệp.
化验|huàyàn|v|xét nghiệm|🧪|护士拿着血去化验。|Y tá mang máu đi xét nghiệm.
会诊|huìzhěn|v|hội chẩn||几位专家为他会诊。|Mấy chuyên gia hội chẩn cho anh ấy.
激素|jīsù|d|hoóc-môn||这种药含有激素，不能多吃。|Thuốc này có hoóc-môn, không được uống nhiều.
忌口|jìkǒu|v|kiêng ăn||手术后要忌口，别吃辣的。|Sau phẫu thuật phải kiêng ăn, đừng ăn cay.
剂量|jìliàng|d|liều lượng||儿童用药的剂量要小一些。|Liều thuốc cho trẻ em phải nhỏ hơn.
见效|jiànxiào|v|thấy hiệu quả||这种药见效很快。|Thuốc này hiệu quả rất nhanh.
胶囊|jiāonáng|d|viên con nhộng|💊|这种胶囊每天吃两粒。|Loại viên nang này mỗi ngày uống hai viên.
矫正|jiǎozhèng|v|chỉnh, nắn||她正在矫正牙齿。|Cô ấy đang niềng răng.
解剖|jiěpōu|v|giải phẫu||学生们在课上解剖了一条鱼。|Sinh viên mổ một con cá trong giờ học.
救治|jiùzhì|v|cứu chữa||伤员得到了及时救治。|Người bị thương được cứu chữa kịp thời.
就医|jiùyī|v|đi khám chữa bệnh||身体不适请及时就医。|Người không khỏe hãy đi khám kịp thời.
就诊|jiùzhěn|v|khám bệnh||就诊前请先挂号。|Trước khi khám xin lấy số trước.
看护|kānhù|v|trông nom, chăm sóc||她日夜看护生病的母亲。|Cô ấy ngày đêm chăm mẹ ốm.
抗生素|kàngshēngsù|d|kháng sinh|💊|不要随便使用抗生素。|Đừng tùy tiện dùng kháng sinh.
口罩|kǒuzhào|d|khẩu trang|😷|空气不好，出门戴上口罩吧。|Không khí kém, ra ngoài đeo khẩu trang đi.
疗法|liáofǎ|d|liệu pháp||这是一种新的癌症疗法。|Đây là liệu pháp ung thư mới.
疗效|liáoxiào|d|hiệu quả chữa trị||这种药疗效很好。|Thuốc này hiệu quả chữa trị rất tốt.
疗养|liáoyǎng|v|an dưỡng||手术后他去海边疗养。|Sau phẫu thuật anh ấy ra biển an dưỡng.
临床|línchuáng|v|lâm sàng||这种药正在进行临床试验。|Thuốc này đang thử nghiệm lâm sàng.
麻醉|mázuì|v|gây mê|💉|手术前要先麻醉。|Trước phẫu thuật phải gây mê.
秘方|mìfāng|d|bí phương, công thức gia truyền||这是他们家祖传的秘方。|Đây là bí phương gia truyền nhà họ.
配方|pèifāng|v|công thức pha chế||这种饮料的配方是保密的。|Công thức loại nước này được giữ bí mật.
切除|qiēchú|v|cắt bỏ||医生切除了他的肿瘤。|Bác sĩ cắt bỏ khối u cho anh ấy.
求医|qiúyī|v|tìm thầy chữa bệnh||他四处求医，病还是没好。|Anh ấy chạy chữa khắp nơi mà bệnh vẫn chưa khỏi.
确诊|quèzhěn|v|chẩn đoán xác định||他被确诊为癌症。|Anh ấy được chẩn đoán mắc ung thư.
筛查|shāichá|v|sàng lọc (bệnh)||医院为居民免费筛查癌症。|Bệnh viện sàng lọc ung thư miễn phí cho dân.
输血|shūxuè|v|truyền máu|🩸|病人需要马上输血。|Bệnh nhân cần truyền máu ngay.
输液|shūyè|v|truyền dịch|💧|护士正在给病人输液。|Y tá đang truyền dịch cho bệnh nhân.
瘟疫|wēnyì|d|dịch bệnh||那场瘟疫夺走了无数生命。|Trận dịch đó cướp đi vô số sinh mạng.
兴奋剂|xīngfènjì|d|chất kích thích, doping|💉|运动员禁止使用兴奋剂。|Vận động viên bị cấm dùng doping.
休养|xiūyǎng|v|tĩnh dưỡng||医生让他在家休养一个月。|Bác sĩ bảo anh ấy ở nhà tĩnh dưỡng một tháng.
穴位|xuéwèi|d|huyệt vị||针灸要找准穴位。|Châm cứu phải tìm đúng huyệt.
养生|yǎngshēng|v|dưỡng sinh||很多老人重视养生。|Nhiều người già coi trọng dưỡng sinh.
药材|yàocái|d|dược liệu|🌿|山上生长着许多药材。|Trên núi mọc nhiều dược liệu.
药方|yàofāng|d|đơn thuốc, phương thuốc|📜|老中医给他开了一个药方。|Thầy thuốc đông y kê cho anh ấy một đơn thuốc.
医务|yīwù|d|y tế, y vụ||医务人员日夜抢救伤员。|Nhân viên y tế ngày đêm cấp cứu người bị thương.
移植|yízhí|v|cấy ghép||他做了心脏移植手术。|Ông đã phẫu thuật ghép tim.
疫苗|yìmiáo|d|vắc-xin|💉|孩子们都打了疫苗。|Bọn trẻ đều đã tiêm vắc-xin.
愈合|yùhé|v|lành (vết thương)||他的伤口已经愈合了。|Vết thương của anh ấy đã lành.
针灸|zhēnjiǔ|d|châm cứu|🪡|针灸治好了我的头疼。|Châm cứu chữa khỏi đau đầu cho tôi.
诊所|zhěnsuǒ|d|phòng khám|🏥|我家附近有一家牙科诊所。|Gần nhà tôi có một phòng khám răng.
治愈|zhìyù|v|chữa khỏi; chữa lành||他的病终于治愈了。|Bệnh anh ấy cuối cùng đã chữa khỏi.
注射|zhùshè|v|tiêm|💉|护士给病人注射了药物。|Y tá tiêm thuốc cho bệnh nhân.
# Ăn uống và thực phẩm
熬|áo|v|ninh, nấu lâu; chịu đựng|🍲|妈妈熬了一锅鸡汤。|Mẹ ninh một nồi canh gà.
拌|bàn|v|trộn|🥗|把黄瓜和酱拌在一起就能吃了。|Trộn dưa chuột với sốt là ăn được.
煲|bāo|d|hầm, nấu bằng nồi đất|🍲|奶奶煲的汤特别香。|Canh bà hầm thơm đặc biệt.
保鲜|bǎoxiān|v|giữ tươi|🧊|蔬菜放在冰箱里可以保鲜。|Rau để trong tủ lạnh có thể giữ tươi.
便饭|biànfàn|d|bữa cơm thường|🍚|晚上来我家吃顿便饭吧。|Tối đến nhà tôi ăn bữa cơm thường nhé.
冰棍儿|bīnggùnr|d|kem que|🍡|小时候一根冰棍儿只要五分钱。|Hồi nhỏ một que kem chỉ năm xu.
菜肴|càiyáo|d|món ăn|🍱|桌子上摆满了丰富的菜肴。|Trên bàn bày đầy món ăn phong phú.
馋|chán|a|thèm ăn|🤤|闻到香味，我都馋了。|Ngửi thấy mùi thơm, tôi thèm rồi.
稠|chóu|a|đặc, sánh|🥣|这锅粥太稠了，加一点儿水吧。|Nồi cháo này đặc quá, thêm chút nước đi.
醇厚|chúnhòu|a|đậm đà|🍷|这种酒味道醇厚。|Loại rượu này vị đậm đà.
葱|cōng|d|hành|🧅|炒鸡蛋时放一点儿葱更香。|Rán trứng cho ít hành sẽ thơm hơn.
淀粉|diànfěn|d|tinh bột|🥔|土豆里含有很多淀粉。|Khoai tây chứa nhiều tinh bột.
豆子|dòuzi|d|đậu, đỗ|🫘|奶奶用豆子做豆浆。|Bà làm sữa đậu nành từ đậu.
炖|dùn|v|hầm|🍲|妈妈炖了一锅牛肉。|Mẹ hầm một nồi thịt bò.
发酵|fājiào|v|lên men||面团要放一个小时发酵。|Bột phải để một tiếng cho lên men.
丰盛|fēngshèng|a|thịnh soạn|🍽️|妈妈准备了丰盛的晚餐。|Mẹ chuẩn bị bữa tối thịnh soạn.
风味|fēngwèi|d|hương vị đặc trưng||这家饭馆做的是南方风味的菜。|Quán này nấu món mang phong vị miền Nam.
蜂蜜|fēngmì|d|mật ong|🍯|早上喝一点儿蜂蜜水对身体好。|Buổi sáng uống chút nước mật ong tốt cho sức khỏe.
富含|fùhán|v|giàu (chất)||橙子富含维生素。|Cam giàu vitamin.
瓜子|guāzǐ|d|hạt dưa|🌻|大家边吃瓜子边聊天儿。|Mọi người vừa cắn hạt dưa vừa tán gẫu.
罐头|guàntou|d|đồ hộp|🥫|超市里有各种水果罐头。|Siêu thị có đủ loại hoa quả đóng hộp.
核桃|hétao|d|quả óc chó||多吃核桃对大脑有好处。|Ăn nhiều óc chó tốt cho não.
烘焙|hōngbèi|v|nướng bánh, rang sấy|🍞|她周末喜欢在家烘焙面包。|Cuối tuần cô ấy thích ở nhà nướng bánh mì.
红薯|hóngshǔ|d|khoai lang|🍠|冬天吃烤红薯真香。|Mùa đông ăn khoai lang nướng thơm thật.
荤|hūn|d|đồ mặn (thịt cá)|🍖|她只吃素，不吃荤。|Cô ấy chỉ ăn chay, không ăn mặn.
火候|huǒhou|d|độ lửa; độ chín||做这道菜，火候很重要。|Làm món này, canh lửa rất quan trọng.
火腿|huǒtuǐ|d|giăm bông|🥓|我早上吃了一个火腿面包。|Sáng tôi ăn một cái bánh mì giăm bông.
伙食|huǒshí|d|cơm nước (tập thể)||学校的伙食比以前好多了。|Cơm trường ngon hơn trước nhiều.
佳肴|jiāyáo|d|món ngon||妈妈做了一桌子佳肴。|Mẹ làm một bàn đầy món ngon.
坚果|jiānguǒ|d|quả hạch, hạt|🥜|每天吃一点儿坚果对身体好。|Mỗi ngày ăn ít hạt tốt cho sức khỏe.
煎|jiān|v|rán, chiên; sắc (thuốc)|🍳|早上我煎了两个鸡蛋。|Sáng nay tôi rán hai quả trứng.
姜|jiāng|d|gừng|🫚|感冒了就喝一点儿姜汤。|Bị cảm thì uống chút nước gừng.
嚼|jiáo|v|nhai||饭要慢慢嚼。|Cơm phải nhai chậm.
解渴|jiěkě|v|giải khát|🍉|夏天吃西瓜最解渴。|Mùa hè ăn dưa hấu giải khát nhất.
就餐|jiùcān|v|dùng bữa||请到二楼餐厅就餐。|Mời lên nhà ăn tầng hai dùng bữa.
咀嚼|jǔjué|v|nhai; nghiền ngẫm||老人牙不好，咀嚼很困难。|Người già răng yếu, nhai rất khó.
啃|kěn|v|gặm|🦴|小狗正在啃骨头。|Chó con đang gặm xương.
口香糖|kǒuxiāngtáng|d|kẹo cao su|🍬|上课不能嚼口香糖。|Trong giờ học không được nhai kẹo cao su.
苦涩|kǔsè|a|đắng chát||这种茶喝起来有些苦涩。|Loại trà này uống hơi đắng chát.
冷冻|lěngdòng|v|đông lạnh|🧊|冷冻食品要尽快放进冰箱。|Thực phẩm đông lạnh phải cho vào tủ nhanh.
莲子|liánzǐ|d|hạt sen|🪷|夏天喝一点儿莲子汤很舒服。|Mùa hè uống chút chè hạt sen rất dễ chịu.
料理|liàolǐ|v|món ăn; lo liệu|🍣|我最爱吃日本料理。|Tôi thích nhất món Nhật.
卤味|lǔwèi|d|đồ kho, món lỗ|🍖|他买了一些卤味下酒。|Anh ấy mua ít đồ kho để nhắm rượu.
萝卜|luóbo|d|củ cải|🥕|冬天吃萝卜对身体好。|Mùa đông ăn củ cải tốt cho sức khỏe.
麻辣|málà|a|cay tê|🌶️|我最喜欢吃麻辣的菜。|Tôi thích nhất món cay tê.
蘑菇|mógu|d|nấm|🍄|雨后，森林里长出了很多蘑菇。|Sau mưa, trong rừng mọc nhiều nấm.
奶酪|nǎilào|d|phô mai|🧀|我喜欢吃奶酪蛋糕。|Tôi thích ăn bánh phô mai.
南瓜|nánguā|d|bí đỏ|🎃|奶奶煮了一锅南瓜粥。|Bà nấu một nồi cháo bí đỏ.
酿造|niàngzào|v|ủ, chưng cất (rượu, giấm)|🍶|这种酒是用大米酿造的。|Rượu này ủ từ gạo.
螃蟹|pángxiè|d|con cua|🦀|秋天是吃螃蟹的好时候。|Mùa thu là lúc ngon để ăn cua.
烹饪|pēngrèn|v|nấu nướng|👩‍🍳|她在学习中国菜的烹饪方法。|Cô ấy đang học cách nấu món Trung Quốc.
烹调|pēngtiáo|v|chế biến món ăn||这种鱼适合用酱油烹调。|Loại cá này hợp nấu với xì dầu.
品味|pǐnwèi|v|thưởng thức, gu||慢慢品味，你会喜欢这种茶的。|Cứ từ từ thưởng thức, bạn sẽ thích loại trà này.
沏|qī|v|pha (trà)|🍵|他给客人沏了一壶茶。|Anh ấy pha cho khách một ấm trà.
热腾腾|rèténgténg|a|nóng hổi|♨️|妈妈端来一碗热腾腾的面。|Mẹ bưng ra bát mì nóng hổi.
乳制品|rǔzhìpǐn|d|chế phẩm từ sữa|🧀|他对乳制品过敏。|Anh ấy dị ứng với chế phẩm sữa.
膳食|shànshí|d|bữa ăn, ẩm thực||合理的膳食有利于健康。|Chế độ ăn hợp lý có lợi cho sức khỏe.
盛宴|shèngyàn|d|yến tiệc||国王举办了一场盛宴。|Nhà vua mở một bữa yến tiệc.
柿子|shìzi|d|quả hồng|🍅|秋天，树上的柿子红了。|Mùa thu, hồng trên cây đỏ rồi.
涮|shuàn|v|nhúng (lẩu); tráng|🍲|冬天吃涮羊肉最舒服。|Mùa đông ăn thịt cừu nhúng là thích nhất.
水产|shuǐchǎn|d|thủy sản|🐟|这个市场专卖水产。|Chợ này chuyên bán thủy sản.
酥|sū|a|giòn xốp; tê mềm|🥐|刚烤好的饼干又香又酥。|Bánh quy vừa nướng xong vừa thơm vừa giòn.
素|sù|a|chay; giản dị|🥬|奶奶信佛，每天吃素。|Bà theo đạo Phật, ngày nào cũng ăn chay.
素食|sùshí|d|đồ chay|🥗|这家餐厅只提供素食。|Nhà hàng này chỉ phục vụ đồ chay.
蒜|suàn|d|tỏi|🧄|炒菜时放一点儿蒜更香。|Xào rau cho ít tỏi sẽ thơm hơn.
添加剂|tiānjiājì|d|chất phụ gia||这种食品没有添加剂。|Thực phẩm này không có phụ gia.
调料|tiáoliào|d|gia vị|🧂|这道菜放了十几种调料。|Món này cho hơn mười loại gia vị.
丸子|wánzi|d|viên thịt, chả viên|🍡|妈妈做的丸子最好吃。|Viên thịt mẹ làm ngon nhất.
味精|wèijīng|d|mì chính, bột ngọt|🧂|做菜时不要放太多味精。|Nấu ăn đừng cho nhiều mì chính.
虾|xiā|d|con tôm|🦐|这盘虾又大又新鲜。|Đĩa tôm này vừa to vừa tươi.
鲜美|xiānměi|a|tươi ngon||这条鱼的味道鲜美极了。|Vị con cá này tươi ngon vô cùng.
馅|xiàn|d|nhân (bánh)|🥟|这些包子是牛肉馅的。|Số bánh bao này nhân thịt bò.
香料|xiāngliào|d|hương liệu, gia vị|🌿|这道菜用了很多香料。|Món này dùng nhiều hương liệu.
香油|xiāngyóu|d|dầu mè||凉菜里放一点儿香油。|Cho ít dầu mè vào món nguội.
腥|xīng|a|tanh||鱼没洗干净，有点儿腥。|Cá chưa rửa sạch, hơi tanh.
熏|xūn|v|hun khói, ám mùi||厨房的墙被烟熏黑了。|Tường bếp bị khói hun đen.
咽|yàn|v|nuốt||他饿得连饭都来不及嚼就咽了。|Anh ấy đói đến mức chưa kịp nhai đã nuốt.
椰子|yēzi|d|quả dừa|🥥|海南的椰子又大又甜。|Dừa Hải Nam vừa to vừa ngọt.
夜宵|yèxiāo|d|bữa khuya|🍜|加班以后我们一起去吃夜宵。|Tăng ca xong chúng tôi cùng đi ăn khuya.
油腻|yóunì|a|ngấy, nhiều dầu mỡ||医生让他少吃油腻的食物。|Bác sĩ bảo anh ấy ăn ít đồ dầu mỡ.
枣|zǎo|d|quả táo tàu|🌰|奶奶在粥里放了几颗枣。|Bà cho vài quả táo tàu vào cháo.
蘸|zhàn|v|chấm|🥢|吃饺子要蘸一点儿醋。|Ăn sủi cảo phải chấm chút giấm.
蒸|zhēng|v|hấp|🥟|妈妈蒸了一锅包子。|Mẹ hấp một nồi bánh bao.
正宗|zhèngzōng|d|chính gốc||这家店的北京菜很正宗。|Món Bắc Kinh quán này rất chính gốc.
芝麻|zhīma|d|vừng, mè||饼上撒了一层芝麻。|Trên bánh rắc một lớp vừng.
作料|zuòliao|d|gia vị|🧂|做鱼要放很多作料。|Nấu cá phải cho nhiều gia vị.
# Quần áo và làm đẹp
宝石|bǎoshí|d|đá quý|💎|戒指上有一颗蓝宝石。|Trên nhẫn có một viên đá quý xanh.
保养|bǎoyǎng|v|bảo dưỡng, chăm sóc||车子需要定期保养。|Xe cần được bảo dưỡng định kỳ.
辫子|biànzi|d|bím tóc|👧|小姑娘梳着两条长辫子。|Cô bé tết hai bím tóc dài.
穿着|chuānzhuó|d|ăn mặc, trang phục|👗|她的穿着简单大方。|Cách ăn mặc của cô ấy giản dị mà trang nhã.
发型|fàxíng|d|kiểu tóc|💇|这个发型很适合你。|Kiểu tóc này rất hợp với bạn.
服饰|fúshì|d|trang phục, phục sức|👘|少数民族的服饰非常漂亮。|Trang phục dân tộc thiểu số vô cùng đẹp.
汉服|Hànfú|d|Hán phục|👘|很多年轻人穿着汉服拍照。|Nhiều bạn trẻ mặc Hán phục chụp ảnh.
婚纱|hūnshā|d|váy cưới|👰|新娘穿着白色的婚纱。|Cô dâu mặc váy cưới trắng.
拉链|lāliàn|d|khóa kéo|🤐|外套的拉链坏了。|Khóa kéo áo khoác bị hỏng.
礼服|lǐfú|d|lễ phục|🤵|参加这次晚会要穿礼服。|Dự dạ hội này phải mặc lễ phục.
美容|měiróng|v|làm đẹp, thẩm mỹ|💅|她每周去美容一次。|Mỗi tuần cô ấy đi làm đẹp một lần.
纽扣|niǔkòu|d|cúc áo||衬衫上掉了一颗纽扣。|Áo sơ mi rơi mất một cái cúc.
佩戴|pèidài|v|đeo (huy hiệu, trang sức)||进入公司要佩戴工作证。|Vào công ty phải đeo thẻ nhân viên.
皮革|pígé|d|da thuộc||这双鞋是用皮革做的。|Đôi giày này làm bằng da.
旗袍|qípáo|d|sườn xám|👗|她穿旗袍的样子很美。|Dáng cô ấy mặc sườn xám rất đẹp.
纱|shā|d|sợi, vải mỏng||窗户上挂着白色的纱。|Cửa sổ treo tấm voan trắng.
时髦|shímáo|a|hợp mốt, sành điệu|🕶️|她打扮得很时髦。|Cô ấy ăn diện rất sành điệu.
时装|shízhuāng|d|thời trang|👗|这里每年都举办时装表演。|Ở đây năm nào cũng có trình diễn thời trang.
首饰|shǒushì|d|trang sức|💍|她结婚时买了很多首饰。|Khi cưới cô ấy mua nhiều trang sức.
梳|shū|v|chải; cái lược||她每天早上梳头。|Sáng nào cô ấy cũng chải đầu.
丝|sī|d|tơ, sợi||这条围巾是用丝做的。|Cái khăn này làm bằng tơ.
丝绸|sīchóu|d|lụa|🧣|中国的丝绸世界闻名。|Lụa Trung Quốc nổi tiếng thế giới.
剃|tì|v|cạo|🪒|他把胡子剃了。|Anh ấy đã cạo râu.
镶|xiāng|v|nạm, viền||戒指上镶着一颗钻石。|Nhẫn nạm một viên kim cương.
新潮|xīncháo|d|tân thời, theo mốt||她的打扮很新潮。|Cách ăn mặc của cô ấy rất hợp mốt.
靴子|xuēzi|d|ủng, bốt|👢|她冬天喜欢穿长靴子。|Mùa đông cô ấy thích đi bốt cao.
衣裳|yīshang|d|quần áo|👚|妈妈在河边洗衣裳。|Mẹ giặt quần áo bên sông.
玉|yù|d|ngọc|💚|这块玉是奶奶留给我的。|Miếng ngọc này là bà để lại cho tôi.
制服|zhìfú|d|đồng phục; khống chế|👮|学生们都穿着学校的制服。|Học sinh đều mặc đồng phục của trường.
装扮|zhuāngbàn|v|hóa trang, trang điểm||孩子们装扮成小动物。|Bọn trẻ hóa trang thành thú nhỏ.
钻石|zuànshí|d|kim cương|💎|他送她一枚钻石戒指。|Anh ấy tặng cô chiếc nhẫn kim cương.
# Nhà cửa và sinh hoạt
摆设|bǎishe|d|đồ bày biện||客厅里的摆设简单大方。|Đồ bày biện trong phòng khách đơn giản mà trang nhã.
搬迁|bānqiān|v|di dời||工厂将搬迁到郊区。|Nhà máy sẽ di dời ra ngoại ô.
别墅|biéshù|d|biệt thự|🏡|他们在海边有一栋别墅。|Họ có một căn biệt thự bên biển.
沉睡|chénshuì|v|ngủ say||城市还在沉睡，他已经出门了。|Thành phố còn ngủ say, anh ấy đã ra khỏi nhà.
冲洗|chōngxǐ|v|xả rửa||伤口要用清水冲洗。|Vết thương phải rửa bằng nước sạch.
喘息|chuǎnxī|v|thở dốc; nghỉ lấy hơi||忙得连喘息的时间都没有。|Bận đến mức chẳng có thời gian thở.
窗帘|chuānglián|d|rèm cửa|🪟|太阳太大了，把窗帘拉上吧。|Nắng to quá, kéo rèm lại đi.
打盹儿|dǎdǔnr|v|chợp mắt, ngủ gật|😴|爷爷坐在椅子上打盹儿。|Ông ngồi trên ghế chợp mắt.
地板|dìbǎn|d|sàn nhà||妈妈把地板擦得很干净。|Mẹ lau sàn nhà rất sạch.
地毯|dìtǎn|d|thảm|🧶|客厅里铺着红色的地毯。|Phòng khách trải thảm đỏ.
点火|diǎnhuǒ|v|châm lửa|🔥|火箭点火的那一刻，大家都很激动。|Khoảnh khắc tên lửa khai hỏa, mọi người đều xúc động.
定居|dìngjū|v|định cư||他们一家在加拿大定居了。|Gia đình họ đã định cư ở Canada.
放水|fàngshuǐ|v|xả nước; thả (cho thắng)||你先去放水，我一会儿洗澡。|Bạn đi xả nước trước, lát nữa tôi tắm.
肥皂|féizào|d|xà phòng|🧼|吃饭前用肥皂洗手。|Rửa tay bằng xà phòng trước khi ăn.
阁楼|gélóu|d|gác xép||旧玩具都放在阁楼里。|Đồ chơi cũ đều để trên gác xép.
供暖|gōngnuǎn|v|cấp nhiệt sưởi|♨️|北方十一月开始供暖。|Miền bắc bắt đầu cấp sưởi từ tháng 11.
海绵|hǎimián|d|bọt biển, mút|🧽|用海绵洗碗很方便。|Dùng miếng bọt biển rửa bát rất tiện.
酣睡|hānshuì|v|ngủ say sưa|😴|孩子在妈妈怀里酣睡。|Đứa bé ngủ say trong lòng mẹ.
烘|hōng|v|sấy, hong||衣服湿了，放在火边烘一烘。|Quần áo ướt rồi, để cạnh lửa hong đi.
烘干|hōnggān|v|sấy khô||这台洗衣机可以烘干衣服。|Máy giặt này có thể sấy khô quần áo.
家用|jiāyòng|d|đồ dùng gia đình; tiền chợ||他每月给妈妈三千元家用。|Mỗi tháng anh ấy đưa mẹ ba nghìn tệ tiền chợ.
家政|jiāzhèng|d|dịch vụ giúp việc nhà||她在一家家政公司工作。|Cô ấy làm ở công ty giúp việc nhà.
浸泡|jìnpào|v|ngâm||豆子要先浸泡一个晚上。|Đậu phải ngâm trước một đêm.
冷气|lěngqì|d|hơi lạnh, máy lạnh|❄️|商场里的冷气开得很足。|Trung tâm thương mại bật máy lạnh rất mạnh.
帘子|liánzi|d|tấm rèm, mành||把帘子拉开，让阳光进来。|Kéo rèm ra cho nắng vào.
炉子|lúzi|d|bếp lò|🔥|炉子上烧着一壶水。|Trên bếp đang đun ấm nước.
落户|luòhù|v|định cư, nhập hộ khẩu||很多年轻人在这个城市落户。|Nhiều người trẻ định cư ở thành phố này.
马桶|mǎtǒng|d|bồn cầu|🚽|马桶堵了，快找人来修。|Bồn cầu tắc rồi, mau gọi người sửa.
煤气|méiqì|d|khí gas, khí than||出门前记得关煤气。|Ra ngoài nhớ khóa gas.
沐浴|mùyù|v|tắm gội; đắm mình||花草沐浴在阳光中。|Hoa cỏ đắm mình trong nắng.
平房|píngfáng|d|nhà trệt|🏠|他们家住在一间旧平房里。|Nhà họ sống trong căn nhà trệt cũ.
寝室|qǐnshì|d|phòng ngủ (ký túc xá)|🛏️|我们寝室住四个人。|Phòng ký túc chúng tôi ở bốn người.
取暖|qǔnuǎn|v|sưởi ấm|🔥|大家围着火取暖。|Mọi người quây quanh đống lửa sưởi ấm.
桑拿|sāngná|d|tắm hơi|🧖|冬天去蒸个桑拿很舒服。|Mùa đông đi tắm hơi rất dễ chịu.
食宿|shísù|d|ăn ở||公司免费提供食宿。|Công ty bao ăn ở.
水龙头|shuǐlóngtóu|d|vòi nước|🚰|用完水要关好水龙头。|Dùng nước xong phải khóa vòi.
睡袋|shuìdài|d|túi ngủ|🏕️|露营时别忘了带睡袋。|Cắm trại đừng quên mang túi ngủ.
毯子|tǎnzi|d|chăn mỏng, tấm mền||她给孩子盖上了毯子。|Cô ấy đắp chăn cho con.
天花板|tiānhuābǎn|d|trần nhà||他躺在床上看着天花板。|Anh ấy nằm trên giường nhìn trần nhà.
微波炉|wēibōlú|d|lò vi sóng||用微波炉热一下饭吧。|Hâm cơm bằng lò vi sóng đi.
位子|wèizi|d|chỗ ngồi||我帮你占了一个位子。|Tôi đã giữ cho bạn một chỗ.
蚊帐|wénzhàng|d|màn, mùng||夏天睡觉要挂蚊帐。|Mùa hè ngủ phải mắc màn.
锡纸|xīzhǐ|d|giấy bạc||用锡纸把鱼包起来烤。|Bọc cá bằng giấy bạc rồi nướng.
熄灭|xīmiè|v|tắt (lửa, đèn)||蜡烛被风吹得熄灭了。|Nến bị gió thổi tắt.
洗涤|xǐdí|v|giặt tẩy||这件衣服不能用热水洗涤。|Áo này không được giặt bằng nước nóng.
熨|yùn|v|là, ủi|👔|她把衬衫熨得很平。|Cô ấy là áo sơ mi phẳng phiu.
灶|zào|d|bếp lò||农村的灶一般烧木头。|Bếp ở nông thôn thường đốt củi.
扎根|zhāgēn|v|cắm rễ, bám rễ|🌳|他毕业后扎根农村。|Tốt nghiệp xong anh ấy bám trụ nông thôn.
住处|zhùchù|d|chỗ ở||他还没找到合适的住处。|Anh ấy chưa tìm được chỗ ở hợp.
住户|zhùhù|d|hộ dân||这栋楼有一百多家住户。|Tòa nhà này có hơn trăm hộ.
自理|zìlǐ|v|tự lo, tự chăm mình||老人的生活已经不能自理。|Cụ già đã không thể tự chăm mình.
作息|zuòxī|v|làm việc và nghỉ ngơi||要养成规律的作息习惯。|Phải tập thói quen sinh hoạt điều độ.
# Đồ dùng và dụng cụ
按钮|ànniǔ|d|nút bấm|🔘|按下红色按钮，机器就会停。|Ấn nút đỏ là máy sẽ dừng.
把手|bǎshou|d|tay nắm, tay cầm|🚪|门的把手松了。|Tay nắm cửa bị lỏng rồi.
报废|bàofèi|v|thải bỏ, thành phế phẩm||这辆车太旧，已经报废了。|Chiếc xe này quá cũ, đã thải bỏ rồi.
备|bèi|v|chuẩn bị sẵn, có sẵn||家里应该备一些常用药。|Trong nhà nên có sẵn một ít thuốc thông dụng.
标签|biāoqiān|d|nhãn, mác|🏷️|买衣服前先看看标签。|Trước khi mua quần áo hãy xem nhãn.
秤|chèng|d|cái cân|⚖️|用秤称一下苹果有多重。|Dùng cân cân xem táo nặng bao nhiêu.
抽屉|chōuti|d|ngăn kéo|🗄️|钥匙放在抽屉里。|Chìa khóa để trong ngăn kéo.
锤|chuí|d|cái búa; nện|🔨|他用铁锤把钉子敲进去。|Anh ấy dùng búa sắt đóng đinh vào.
灯泡|dēngpào|d|bóng đèn|💡|厨房的灯泡坏了。|Bóng đèn bếp hỏng rồi.
凳子|dèngzi|d|ghế đẩu|🪑|他搬来一个凳子坐下。|Anh ấy bê ghế đẩu lại ngồi.
垫子|diànzi|d|tấm đệm, tấm lót||猫睡在软软的垫子上。|Mèo ngủ trên tấm đệm mềm.
碟|dié|d|đĩa nhỏ|🍽️|桌子上有一碟花生。|Trên bàn có một đĩa lạc.
钉子|dīngzi|d|cái đinh|🔩|墙上有一颗钉子。|Trên tường có một cái đinh.
斧子|fǔzi|d|cái rìu|🪓|爷爷用斧子砍木头。|Ông dùng rìu chặt gỗ.
杆|gǎn|d|cây gậy, cột, cán||院子里立着一根长杆。|Trong sân dựng một cây sào dài.
缸|gāng|d|vại, lu, bể||院子里放着一口大水缸。|Trong sân đặt một cái lu nước lớn.
钩|gōu|d|móc, lưỡi câu|🪝|把衣服挂在钩上。|Treo quần áo lên móc.
拐杖|guǎizhàng|d|gậy chống|🦯|奶奶走路需要拐杖。|Bà đi lại cần gậy chống.
夹子|jiāzi|d|cái kẹp|📎|用夹子把这些纸夹好。|Dùng kẹp kẹp chỗ giấy này lại.
架子|jiàzi|d|cái giá, kệ; vẻ ta đây||这位领导一点儿架子也没有。|Vị lãnh đạo này chẳng hề ra vẻ chút nào.
口哨儿|kǒushàor|d|huýt sáo, còi|😗|他一边走一边吹口哨儿。|Anh ấy vừa đi vừa huýt sáo.
筐|kuāng|d|sọt, giỏ|🧺|农民摘了一筐苹果。|Nông dân hái một sọt táo.
框|kuàng|d|khung|🖼️|她换了一副红框眼镜。|Cô ấy đổi cặp kính gọng đỏ.
蜡|là|d|sáp, nến|🕯️|停电了，点根蜡吧。|Mất điện rồi, thắp cây nến đi.
蜡烛|làzhú|d|cây nến|🕯️|生日蛋糕上插着蜡烛。|Trên bánh sinh nhật cắm nến.
笼子|lóngzi|d|cái lồng|🪺|笼子里有两只小鸟。|Trong lồng có hai con chim nhỏ.
螺丝|luósī|d|đinh ốc, con vít|🔩|椅子上的螺丝松了。|Con vít trên ghế bị lỏng.
膜|mó|d|màng||手机屏幕上贴了一层膜。|Màn hình điện thoại dán một lớp màng.
墨水|mòshuǐ|d|mực viết|🖋️|钢笔里没有墨水了。|Bút máy hết mực rồi.
漆|qī|d|sơn||门上的漆掉了。|Sơn trên cửa bong rồi.
器材|qìcái|d|dụng cụ, thiết bị||体育馆里有各种运动器材。|Nhà thi đấu có đủ loại dụng cụ thể thao.
器具|qìjù|d|dụng cụ, đồ dùng||厨房的器具要保持干净。|Đồ dùng trong bếp phải giữ sạch.
器械|qìxiè|d|khí giới, dụng cụ máy||医生正在检查手术器械。|Bác sĩ đang kiểm tra dụng cụ phẫu thuật.
容器|róngqì|d|đồ đựng, bình chứa||请把水倒进这个容器里。|Hãy đổ nước vào bình chứa này.
扫帚|sàozhou|d|cái chổi|🧹|他拿起扫帚扫地。|Anh ấy cầm chổi quét nhà.
哨|shào|d|còi; trạm gác||裁判吹响了哨。|Trọng tài thổi còi.
绳子|shéngzi|d|sợi dây|🪢|他用绳子把书捆起来。|Anh ấy lấy dây bó sách lại.
实物|shíwù|d|vật thật||实物比照片更漂亮。|Vật thật đẹp hơn ảnh.
收音机|shōuyīnjī|d|máy thu thanh, radio|📻|爷爷喜欢用收音机听戏。|Ông thích nghe tuồng bằng radio.
手帕|shǒupà|d|khăn tay|🧣|她用手帕擦了擦眼泪。|Cô ấy lấy khăn tay lau nước mắt.
梳子|shūzi|d|cái lược|🪮|她用梳子慢慢梳头发。|Cô ấy dùng lược từ từ chải tóc.
算盘|suànpán|d|bàn tính|🧮|从前的商人用算盘算账。|Thương nhân xưa dùng bàn tính tính sổ.
坛|tán|d|đàn tế; hũ, bồn hoa||奶奶做了一坛泡菜。|Bà muối một hũ dưa.
梯子|tīzi|d|cái thang|🪜|他爬上梯子修灯。|Anh ấy leo thang sửa đèn.
天平|tiānpíng|d|cân thăng bằng|⚖️|实验室里有一台天平。|Phòng thí nghiệm có một cái cân.
筒|tǒng|d|ống, hộp hình ống||桌子上有一个笔筒。|Trên bàn có một ống bút.
玩意儿|wányìr|d|đồ chơi, cái thứ||这小玩意儿真有意思。|Cái món nhỏ này hay thật.
温度计|wēndùjì|d|nhiệt kế|🌡️|温度计显示今天三十五度。|Nhiệt kế chỉ hôm nay 35 độ.
席|xí|d|chiếu; tiệc, chỗ ngồi||夏天睡在凉席上很舒服。|Mùa hè ngủ trên chiếu mát rất thích.
弦|xián|d|dây đàn, dây cung|🎻|吉他断了一根弦。|Đàn ghi ta đứt một dây.
摇篮|yáolán|d|cái nôi|👶|宝宝在摇篮里睡着了。|Em bé ngủ trong nôi.
易拉罐|yìlāguàn|d|lon (nước)|🥫|空易拉罐可以回收。|Lon rỗng có thể tái chế.
油漆|yóuqī|d|sơn||油漆还没干，别碰。|Sơn chưa khô, đừng chạm.
帐篷|zhàngpeng|d|lều|⛺|我们在河边搭了一个帐篷。|Chúng tôi dựng lều bên sông.
支架|zhījià|d|giá đỡ|📱|他买了一个手机支架。|Anh ấy mua một giá đỡ điện thoại.
钟|zhōng|d|đồng hồ, chuông|🕰️|墙上的钟停了。|Đồng hồ trên tường chết rồi.
竹竿|zhúgān|d|sào tre|🎋|他用竹竿晒衣服。|Anh ấy phơi quần áo bằng sào tre.
# Thế giới động vật
豹|bào|d|con báo|🐆|豹是跑得最快的动物之一。|Báo là một trong những loài chạy nhanh nhất.
贝壳|bèiké|d|vỏ sò|🐚|孩子们在海边捡贝壳。|Bọn trẻ nhặt vỏ sò bên bờ biển.
濒危|bīnwēi|v|có nguy cơ tuyệt chủng|🐼|我们要保护濒危动物。|Chúng ta phải bảo vệ động vật có nguy cơ tuyệt chủng.
捕食|bǔshí|v|săn mồi||老虎常在夜里捕食。|Hổ thường săn mồi vào ban đêm.
哺乳|bǔrǔ|v|cho bú||猫正在给小猫哺乳。|Mèo mẹ đang cho mèo con bú.
苍蝇|cāngying|d|con ruồi|🪰|厨房里飞进来一只苍蝇。|Có con ruồi bay vào bếp.
巢穴|cháoxué|d|hang ổ, tổ||老鹰的巢穴在悬崖上。|Tổ đại bàng ở trên vách đá.
雌性|cíxìng|d|giống cái|♀️|这只大熊猫是雌性的。|Con gấu trúc này là con cái.
打猎|dǎliè|v|săn bắn|🏹|从前村里人靠打猎生活。|Ngày xưa dân làng sống bằng săn bắn.
大雁|dàyàn|d|ngỗng trời, nhạn|🪿|秋天，大雁飞往南方。|Mùa thu, ngỗng trời bay về phương nam.
鹅|é|d|con ngỗng|🪿|湖里有几只白鹅。|Trong hồ có mấy con ngỗng trắng.
鳄鱼|èyú|d|cá sấu|🐊|河里有鳄鱼，不能游泳。|Dưới sông có cá sấu, không được bơi.
繁衍|fányǎn|v|sinh sôi||动物需要安静的环境繁衍后代。|Động vật cần môi trường yên tĩnh để sinh sôi.
放射|fàngshè|v|tỏa ra, phóng xạ||太阳放射出温暖的光。|Mặt trời tỏa ánh sáng ấm áp.
飞禽走兽|fēiqín-zǒushòu|e|chim muông thú rừng||森林里有各种飞禽走兽。|Trong rừng có đủ loại chim muông thú rừng.
粪|fèn|d|phân|💩|牛粪可以做肥料。|Phân bò có thể làm phân bón.
粪便|fènbiàn|d|phân (chất thải)||医生要检查病人的粪便。|Bác sĩ cần xét nghiệm phân bệnh nhân.
孵化|fūhuà|v|ấp nở; ươm tạo|🐣|小鸡从鸡蛋里孵化出来了。|Gà con đã nở ra từ trứng.
鸽子|gēzi|d|chim bồ câu|🕊️|广场上有很多鸽子。|Trên quảng trường có nhiều bồ câu.
龟|guī|d|con rùa|🐢|龟的寿命很长。|Tuổi thọ của rùa rất dài.
海豚|hǎitún|d|cá heo|🐬|海豚是非常聪明的动物。|Cá heo là loài vật vô cùng thông minh.
狐狸|húli|d|con cáo|🦊|一只狐狸跑进了森林。|Một con cáo chạy vào rừng.
家禽|jiāqín|d|gia cầm|🐓|这个农场养了很多家禽。|Nông trại này nuôi nhiều gia cầm.
鲸|jīng|d|cá voi|🐋|鲸是世界上最大的动物。|Cá voi là loài vật lớn nhất thế giới.
绝迹|juéjì|v|tuyệt tích||这种鸟在当地已经绝迹。|Loài chim này đã tuyệt tích ở địa phương.
骏马|jùnmǎ|d|tuấn mã|🐎|草原上奔跑着一群骏马。|Đàn tuấn mã phi trên thảo nguyên.
恐龙|kǒnglóng|d|khủng long|🦕|孩子们对恐龙很感兴趣。|Bọn trẻ rất thích khủng long.
鲤鱼|lǐyú|d|cá chép|🐟|池塘里养着红色的鲤鱼。|Trong ao nuôi cá chép đỏ.
两栖|liǎngqī|v|lưỡng cư|🐸|有些两栖动物冬天要休眠。|Một số loài lưỡng cư ngủ đông.
猎物|lièwù|d|con mồi||老虎悄悄地靠近猎物。|Con hổ lặng lẽ áp sát con mồi.
鹿|lù|d|con hươu|🦌|森林里跑出来一只鹿。|Một con hươu chạy từ trong rừng ra.
卵|luǎn|d|trứng (động vật)|🥚|海龟在沙滩上产卵。|Rùa biển đẻ trứng trên bãi cát.
灭绝|mièjué|v|tuyệt chủng|🦤|恐龙早就灭绝了。|Khủng long đã tuyệt chủng từ lâu.
鸟巢|niǎocháo|d|tổ chim|🪺|树上有一个鸟巢。|Trên cây có một tổ chim.
迁徙|qiānxǐ|v|di cư|🦆|这种鸟每年都要迁徙。|Loài chim này năm nào cũng di cư.
牲畜|shēngchù|d|gia súc|🐂|农民用牲畜耕地。|Nông dân dùng gia súc cày ruộng.
天敌|tiāndí|d|thiên địch||猫是老鼠的天敌。|Mèo là thiên địch của chuột.
天鹅|tiān'é|d|thiên nga|🦢|湖面上游着两只白天鹅。|Trên hồ có hai con thiên nga trắng bơi.
蚊子|wénzi|d|con muỗi|🦟|昨天晚上我被蚊子咬了好几口。|Tối qua tôi bị muỗi đốt mấy nốt.
窝|wō|d|tổ, ổ|🪹|树上有个鸟窝。|Trên cây có tổ chim.
物种|wùzhǒng|d|giống loài||每天都有物种从地球上消失。|Mỗi ngày đều có giống loài biến mất khỏi trái đất.
仙鹤|xiānhè|d|chim hạc|🕊️|画上有两只白色的仙鹤。|Trong tranh có hai con hạc trắng.
猩猩|xīngxing|d|đười ươi, tinh tinh|🦧|动物园里来了一只小猩猩。|Sở thú mới có một con tinh tinh nhỏ.
雄性|xióngxìng|d|giống đực|♂️|雄性的狮子头上有长毛。|Sư tử đực có bờm dài trên đầu.
休眠|xiūmián|v|ngủ đông; ngủ nghỉ||有些植物冬天会休眠。|Có loài cây ngủ nghỉ vào mùa đông.
驯|xùn|v|thuần, thuần hóa||他能把野马驯好。|Ông có thể thuần được ngựa hoang.
燕子|yànzi|d|chim én|🐦|春天，燕子飞回来了。|Mùa xuân, chim én bay về.
野兽|yěshòu|d|thú dữ|🐺|晚上森林里有野兽出没。|Ban đêm trong rừng có thú dữ lui tới.
鹰|yīng|d|chim ưng, đại bàng|🦅|一只鹰在高空盘旋。|Một con chim ưng lượn trên cao.
爪子|zhuǎzi|d|móng vuốt|🐾|猫用爪子抓老鼠。|Mèo dùng vuốt bắt chuột.
# Thế giới thực vật
百合|bǎihé|d|hoa loa kèn, hoa bách hợp|🌷|她最喜欢的花是百合。|Loài hoa cô ấy thích nhất là bách hợp.
柏树|bǎishù|d|cây bách|🌲|寺庙前有两棵老柏树。|Trước chùa có hai cây bách cổ thụ.
草丛|cǎocóng|d|bụi cỏ||一只兔子从草丛里跳出来。|Một con thỏ nhảy ra từ bụi cỏ.
草坪|cǎopíng|d|bãi cỏ, thảm cỏ|🌱|孩子们在草坪上踢球。|Bọn trẻ đá bóng trên bãi cỏ.
存活|cúnhuó|v|sống sót||这棵树在沙漠里存活了下来。|Cái cây này đã sống sót giữa sa mạc.
凋谢|diāoxiè|v|tàn, úa (hoa)|🥀|瓶子里的花已经凋谢了。|Hoa trong lọ đã tàn.
发芽|fāyá|v|nảy mầm|🌱|春天，种子发芽了。|Mùa xuân, hạt giống nảy mầm.
桂花|guìhuā|d|hoa quế, mộc tê|🌼|秋天桂花开了，满街都香。|Mùa thu hoa quế nở, thơm khắp phố.
海藻|hǎizǎo|d|tảo biển, rong biển||海藻是一种健康食品。|Tảo biển là một loại thực phẩm lành mạnh.
荷花|héhuā|d|hoa sen|🪷|夏天，池塘里开满了荷花。|Mùa hè, ao nở đầy hoa sen.
花瓣|huābàn|d|cánh hoa|🌸|风一吹，花瓣落了一地。|Gió thổi, cánh hoa rơi đầy đất.
花卉|huāhuì|d|hoa cỏ, hoa kiểng|💐|植物园里有上千种花卉。|Vườn thực vật có hàng nghìn loài hoa.
花蕾|huālěi|d|nụ hoa|🌷|树上长出了许多小花蕾。|Trên cây nhú ra nhiều nụ hoa nhỏ.
槐树|huáishù|d|cây hòe|🌳|院子里有一棵大槐树。|Trong sân có một cây hòe lớn.
茎|jīng|d|thân (cây cỏ)|🌿|有些植物只有茎可以吃。|Có loài cây chỉ ăn được phần thân.
荆棘|jīngjí|d|gai góc||成功的道路上长满荆棘。|Con đường thành công đầy gai góc.
枯萎|kūwěi|a|khô héo|🥀|几天没浇水，花都枯萎了。|Mấy ngày không tưới, hoa héo hết.
柳树|liǔshù|d|cây liễu|🌳|河边种着一排柳树。|Bờ sông trồng một hàng liễu.
茂密|màomì|a|rậm rạp|🌳|山上长满了茂密的树木。|Trên núi mọc đầy cây cối rậm rạp.
茂盛|màoshèng|a|tươi tốt||院子里的花草非常茂盛。|Hoa cỏ trong sân rất tươi tốt.
棉花|miánhuā|d|bông|☁️|天上的云像棉花一样白。|Mây trên trời trắng như bông.
苗|miáo|d|mầm, cây non|🌱|田里的苗长得很好。|Mạ ngoài ruộng lên rất tốt.
茉莉|mòlì|d|hoa nhài|🌼|茉莉花又白又香。|Hoa nhài vừa trắng vừa thơm.
牡丹|mǔdan|d|hoa mẫu đơn|🌺|牡丹是中国最有名的花之一。|Mẫu đơn là một trong những loài hoa nổi tiếng nhất Trung Quốc.
年轮|niánlún|d|vòng năm (của cây)|🪵|数年轮可以知道树的年龄。|Đếm vòng năm biết được tuổi cây.
盛开|shèngkāi|v|nở rộ|🌸|四月，公园里百花盛开。|Tháng tư, trăm hoa nở rộ trong công viên.
树干|shùgàn|d|thân cây|🪵|这棵树的树干很粗。|Thân cây này rất to.
树梢|shùshāo|d|ngọn cây||小鸟站在树梢上唱歌。|Chim nhỏ đậu trên ngọn cây hót.
树荫|shùyīn|d|bóng cây|🌳|老人们坐在树荫下聊天。|Các cụ già ngồi trò chuyện dưới bóng cây.
松树|sōngshù|d|cây thông|🌲|松树冬天也不会变黄。|Cây thông mùa đông cũng không ngả vàng.
藤蔓|téngwàn|d|dây leo|🌿|墙上爬满了绿色的藤蔓。|Tường phủ đầy dây leo xanh.
芽|yá|d|mầm|🌱|树枝上长出了新芽。|Cành cây nhú mầm mới.
杨树|yángshù|d|cây dương|🌳|马路两边种着杨树。|Hai bên đường trồng cây dương.
绽放|zhànfàng|v|nở rộ|🌸|花园里百花绽放。|Trong vườn trăm hoa đua nở.
茁壮|zhuózhuàng|a|(lớn) khỏe mạnh||孩子们在茁壮成长。|Bọn trẻ đang lớn lên khỏe mạnh.
籽|zǐ|d|hạt (quả, cây)||这种西瓜没有籽。|Loại dưa hấu này không hạt.
# Nông nghiệp và nông thôn
采摘|cǎizhāi|v|hái (quả, chè)|🍓|周末我们去农村采摘水果。|Cuối tuần chúng tôi về nông thôn hái quả.
锄|chú|d|cuốc|🧑‍🌾|农民在田里锄草。|Nông dân cuốc cỏ ngoài ruộng.
炊烟|chuīyān|d|khói bếp||傍晚，村里升起了炊烟。|Chiều tối, làng bốc lên làn khói bếp.
稻草|dàocǎo|d|rơm rạ|🌾|农民用稻草喂牛。|Nông dân lấy rơm cho bò ăn.
肥料|féiliào|d|phân bón|🪴|给花加一点儿肥料吧。|Bón cho hoa ít phân đi.
耕|gēng|v|cày|🚜|农民用机器耕地。|Nông dân dùng máy cày ruộng.
耕地|gēngdì|v|đất canh tác||国家保护耕地面积。|Nhà nước bảo vệ diện tích đất canh tác.
耕耘|gēngyún|v|cày cấy, vun trồng||有耕耘才有收获。|Có vun trồng mới có thu hoạch.
谷物|gǔwù|d|ngũ cốc|🌾|早餐吃一点儿谷物很健康。|Bữa sáng ăn chút ngũ cốc rất tốt.
灌溉|guàngài|v|tưới tiêu|🚿|农民引河水灌溉农田。|Nông dân dẫn nước sông tưới ruộng.
害虫|hàichóng|d|sâu bọ có hại|🐛|很多鸟能帮农民吃掉害虫。|Nhiều loài chim giúp nông dân ăn sâu bọ.
禾苗|hémiáo|d|mạ, cây lúa non|🌱|下雨后，禾苗长得很快。|Sau mưa, lúa non lớn rất nhanh.
化肥|huàféi|d|phân hóa học||化肥用多了对土地不好。|Dùng nhiều phân hóa học không tốt cho đất.
荒|huāng|v|bỏ hoang; bỏ bê||村里的地都荒了。|Ruộng trong làng đều bỏ hoang.
集市|jíshì|d|chợ phiên||农民把蔬菜拿到集市上卖。|Nông dân mang rau ra chợ phiên bán.
开垦|kāikěn|v|khai hoang||农民开垦了一片荒地。|Nông dân khai khẩn một vùng đất hoang.
涝|lào|a|úng, ngập||今年雨太多，庄稼都涝了。|Năm nay mưa nhiều quá, hoa màu ngập úng hết.
牧场|mùchǎng|d|đồng cỏ chăn nuôi|🐄|牧场上有很多牛和羊。|Trên đồng cỏ có nhiều bò và cừu.
农场|nóngchǎng|d|nông trại|🚜|他在农场里养了很多牛。|Ông nuôi nhiều bò trong nông trại.
盛产|shèngchǎn|v|có nhiều (sản vật)||这里盛产苹果。|Nơi này sản nhiều táo.
收割|shōugē|v|gặt|🌾|农民们正忙着收割小麦。|Nông dân đang bận gặt lúa mì.
饲料|sìliào|d|thức ăn chăn nuôi||他给猪准备饲料。|Anh ấy chuẩn bị cám cho lợn.
饲养|sìyǎng|v|chăn nuôi|🐖|他家饲养了几十头牛。|Nhà ông nuôi mấy chục con bò.
田间|tiánjiān|d|đồng ruộng||农民在田间劳动。|Nông dân lao động ngoài đồng.
田野|tiányě|d|cánh đồng|🌾|春天的田野一片绿色。|Cánh đồng mùa xuân một màu xanh.
田园|tiányuán|d|điền viên, thôn quê||他向往安静的田园生活。|Anh ấy khao khát cuộc sống điền viên yên tĩnh.
温室|wēnshì|d|nhà kính|🪴|这些花是在温室里长大的。|Số hoa này lớn lên trong nhà kính.
乡下|xiāngxia|d|quê, nông thôn|🏡|奶奶一直住在乡下。|Bà vẫn sống ở quê.
畜牧|xùmù|d|chăn nuôi gia súc|🐄|这个地区的畜牧业很发达。|Ngành chăn nuôi của khu vực này rất phát triển.
养殖|yǎngzhí|v|nuôi trồng||这个村子靠养殖鱼虾致富。|Làng này làm giàu nhờ nuôi cá tôm.
栽|zāi|v|trồng; ngã nhào|🌱|他在院子里栽了一棵桃树。|Ông trồng một cây đào trong sân.
栽培|zāipéi|v|vun trồng; bồi dưỡng||感谢老师多年的栽培。|Cảm ơn thầy bồi dưỡng nhiều năm.
增产|zēngchǎn|v|tăng sản lượng||新技术让水稻增产了。|Kỹ thuật mới giúp lúa tăng sản lượng.
作物|zuòwù|d|cây trồng|🌽|玉米是这里的主要作物。|Ngô là cây trồng chính ở đây.
# Phong cảnh và địa hình
半岛|bàndǎo|d|bán đảo|🏝️|这个半岛三面都是海。|Bán đảo này ba mặt là biển.
边缘|biānyuán|d|rìa, mép; bên lề||他站在悬崖边缘往下看。|Anh ấy đứng ở mép vách đá nhìn xuống.
波澜|bōlán|d|sóng cả; sóng gió||他的一生充满波澜。|Cuộc đời ông đầy sóng gió.
波浪|bōlàng|d|sóng|🌊|波浪一阵阵打在岸上。|Từng đợt sóng vỗ vào bờ.
波涛|bōtāo|d|sóng lớn|🌊|海上波涛汹涌，船不能出海。|Biển sóng lớn cuồn cuộn, tàu không ra khơi được.
潮|cháo|d|thủy triều; ẩm||雨下了几天，衣服都潮了。|Mưa mấy ngày, quần áo ẩm hết.
潮水|cháoshuǐ|d|nước triều|🌊|观众像潮水一样涌进来。|Khán giả ùa vào như nước triều.
池塘|chítáng|d|ao|🪷|池塘里养着很多鱼。|Trong ao nuôi nhiều cá.
赤道|chìdào|d|xích đạo|🌍|赤道附近全年炎热。|Gần xích đạo nóng quanh năm.
丛林|cónglín|d|rừng rậm|🌴|探险队走进了丛林。|Đội thám hiểm đi vào rừng rậm.
大陆|dàlù|d|đại lục, lục địa|🌏|亚洲是世界上最大的大陆。|Châu Á là lục địa lớn nhất thế giới.
荡漾|dàngyàng|v|gợn sóng, dập dờn||湖水在微风中荡漾。|Nước hồ gợn sóng trong làn gió nhẹ.
岛屿|dǎoyǔ|d|đảo|🏝️|这片海域有上百个岛屿。|Vùng biển này có hàng trăm hòn đảo.
堤|dī|d|con đê||为了防洪水，农民们加高了堤。|Để ngăn lũ, nông dân đắp cao con đê.
地带|dìdài|d|dải đất, vùng||这里是地震多发地带。|Đây là vùng hay xảy ra động đất.
地势|dìshì|d|địa thế||这里地势平坦，适合种水稻。|Ở đây địa thế bằng phẳng, hợp trồng lúa.
洞穴|dòngxué|d|hang động|🕳️|熊冬天在洞穴里睡觉。|Gấu ngủ trong hang vào mùa đông.
陡|dǒu|a|dốc đứng||这段山路很陡，要小心。|Đoạn đường núi này rất dốc, phải cẩn thận.
陡峭|dǒuqiào|a|dốc, dựng đứng||他们爬上了陡峭的山峰。|Họ leo lên ngọn núi dựng đứng.
对岸|duì'àn|d|bờ bên kia||河对岸有一个小村庄。|Bờ sông bên kia có một ngôi làng nhỏ.
发源|fāyuán|v|bắt nguồn||长江发源于青藏高原。|Trường Giang bắt nguồn từ cao nguyên Thanh Tạng.
风景线|fēngjǐngxiàn|d|cảnh đẹp, nét đẹp||志愿者成了城市里一道美丽的风景线。|Tình nguyện viên trở thành nét đẹp của thành phố.
港湾|gǎngwān|d|bến cảng, bến đỗ||家是我们温暖的港湾。|Gia đình là bến đỗ ấm áp của chúng ta.
高空|gāokōng|d|trên cao|🪂|工人在高空作业要系安全带。|Công nhân làm việc trên cao phải thắt dây an toàn.
戈壁|gēbì|d|sa mạc đá Gobi|🏜️|汽车在戈壁上开了三个小时。|Ô tô chạy ba tiếng trên sa mạc sỏi.
海滨|hǎibīn|d|ven biển|🏖️|这是一座美丽的海滨城市。|Đây là một thành phố ven biển xinh đẹp.
海滩|hǎitān|d|bãi biển|🏖️|我们躺在海滩上晒太阳。|Chúng tôi nằm trên bãi biển tắm nắng.
海湾|hǎiwān|d|vịnh biển||渔船都停在海湾里。|Thuyền cá đều đậu trong vịnh.
海峡|hǎixiá|d|eo biển||海峡两岸来往越来越多。|Hai bờ eo biển qua lại ngày càng nhiều.
河畔|hépàn|d|bờ sông||我们在河畔散步。|Chúng tôi đi dạo bên bờ sông.
湖泊|húpō|d|hồ (nói chung)||中国有许多美丽的湖泊。|Trung Quốc có nhiều hồ đẹp.
荒凉|huāngliáng|a|hoang vắng||这里曾经是一片荒凉的沙漠。|Nơi này từng là sa mạc hoang vắng.
火山|huǒshān|d|núi lửa|🌋|那座火山昨天爆发了。|Ngọn núi lửa đó hôm qua phun trào.
江山|jiāngshān|d|giang sơn||祖国的江山如此美丽。|Giang sơn tổ quốc đẹp biết bao.
交界|jiāojiè|v|giáp ranh||这个村子在两省交界处。|Làng này ở chỗ giáp ranh hai tỉnh.
礁石|jiāoshí|d|đá ngầm||船撞上了礁石。|Thuyền đâm phải đá ngầm.
尽头|jìntóu|d|tận cùng||小路的尽头有一座老房子。|Cuối con đường nhỏ có một ngôi nhà cũ.
经度|jīngdù|d|kinh độ|🌐|地图上标着经度和纬度。|Trên bản đồ ghi kinh độ và vĩ độ.
坑|kēng|d|cái hố; lừa||路上有个大坑，小心！|Trên đường có hố to, cẩn thận!
流水|liúshuǐ|d|nước chảy||门前有一条小溪，流水清清。|Trước cửa có con suối nhỏ, nước chảy trong veo.
流域|liúyù|d|lưu vực||长江流域人口众多。|Lưu vực Trường Giang đông dân.
绿洲|lǜzhōu|d|ốc đảo|🏝️|他们在沙漠中发现了一片绿洲。|Họ phát hiện một ốc đảo giữa sa mạc.
埋藏|máicáng|v|chôn giấu||这片土地下埋藏着丰富的矿产。|Dưới mảnh đất này chôn giấu nhiều khoáng sản.
内地|nèidì|d|nội địa, đại lục||他从香港到内地工作。|Anh ấy từ Hồng Kông sang đại lục làm việc.
泥泞|nínìng|a|lầy lội||雨后的山路非常泥泞。|Đường núi sau mưa vô cùng lầy lội.
泥潭|nítán|d|vũng lầy||汽车陷进了泥潭。|Ô tô sa vào vũng lầy.
泥土|nítǔ|d|bùn đất||空气中有泥土的香味。|Trong không khí có mùi thơm của đất.
盆地|péndì|d|bồn địa||这个盆地夏天又湿又热。|Vùng bồn địa này mùa hè vừa ẩm vừa nóng.
偏僻|piānpì|a|hẻo lánh||他住在一个偏僻的山村。|Anh ấy sống ở một làng núi hẻo lánh.
偏远|piānyuǎn|a|xa xôi||偏远地区的孩子上学很困难。|Trẻ em vùng xa đi học rất khó khăn.
平原|píngyuán|d|đồng bằng||这片平原适合种小麦。|Vùng đồng bằng này hợp trồng lúa mì.
瀑布|pùbù|d|thác nước|🏞️|远处传来瀑布的声音。|Xa xa vọng lại tiếng thác nước.
奇观|qíguān|d|kỳ quan||长城是世界八大奇观之一。|Trường Thành là một trong tám kỳ quan thế giới.
崎岖|qíqū|a|gập ghềnh||山路崎岖不平，很难走。|Đường núi gập ghềnh, rất khó đi.
丘陵|qiūlíng|d|đồi|⛰️|这里大部分是丘陵。|Ở đây phần lớn là đồi.
沙滩|shātān|d|bãi cát|🏖️|孩子们在沙滩上玩。|Bọn trẻ chơi trên bãi cát.
山川|shānchuān|d|núi sông||祖国的山川十分壮丽。|Núi sông tổ quốc vô cùng tráng lệ.
山谷|shāngǔ|d|thung lũng|🏞️|山谷里开满了野花。|Thung lũng nở đầy hoa dại.
山岭|shānlǐng|d|dãy đồi núi||铁路穿过了重重山岭。|Đường sắt xuyên qua lớp lớp núi non.
山脉|shānmài|d|dãy núi|🏔️|这条山脉有两千公里长。|Dãy núi này dài hai nghìn cây số.
上空|shàngkōng|d|bầu trời, vùng trời||飞机在城市上空飞过。|Máy bay bay qua bầu trời thành phố.
上游|shàngyóu|d|thượng nguồn||河的上游有一座大坝。|Thượng nguồn sông có một con đập lớn.
湿地|shīdì|d|đất ngập nước|🦢|湿地是许多鸟的家园。|Đất ngập nước là nhà của nhiều loài chim.
水域|shuǐyù|d|vùng nước||这片水域禁止钓鱼。|Vùng nước này cấm câu cá.
天地|tiāndì|d|trời đất; thế giới, khoảng trời||网络为年轻人打开了新天地。|Mạng mở ra chân trời mới cho người trẻ.
纬度|wěidù|d|vĩ độ|🌐|纬度越高，气温越低。|Vĩ độ càng cao, nhiệt độ càng thấp.
溪|xī|d|con suối|🏞️|村边有一条清澈的小溪。|Bên làng có con suối trong veo.
峡谷|xiágǔ|d|hẻm núi|🏞️|河水从峡谷中流过。|Nước sông chảy qua hẻm núi.
下游|xiàyóu|d|hạ lưu||城市在河的下游。|Thành phố ở hạ lưu sông.
汹涌|xiōngyǒng|v|cuồn cuộn (sóng)|🌊|台风来了，海水非常汹涌。|Bão đến, nước biển cuồn cuộn dữ dội.
秀丽|xiùlì|a|thanh tú, tươi đẹp||这里山水秀丽。|Nơi đây non nước tươi đẹp.
悬崖|xuányá|d|vách đá||前面是悬崖，不能再走了。|Phía trước là vách đá, không đi tiếp được.
旋涡|xuánwō|d|xoáy nước|🌀|小船被卷进了旋涡。|Con thuyền nhỏ bị cuốn vào xoáy nước.
雪山|xuěshān|d|núi tuyết|🏔️|远处的雪山非常壮观。|Núi tuyết xa xa vô cùng tráng lệ.
岩石|yánshí|d|đá, nham thạch|🪨|山上到处是坚硬的岩石。|Trên núi đâu cũng là đá cứng.
沿岸|yán'àn|d|ven bờ||黄河沿岸有很多城市。|Ven bờ Hoàng Hà có nhiều thành phố.
淤泥|yūní|d|bùn lầy||荷花从淤泥中长出来。|Hoa sen mọc lên từ bùn.
运河|yùnhé|d|kênh đào||这条运河连接着南方和北方。|Con kênh đào này nối liền miền Nam và miền Bắc.
沼泽|zhǎozé|d|đầm lầy|🐊|前面是沼泽，车开不过去。|Phía trước là đầm lầy, xe không qua được.
支流|zhīliú|d|nhánh sông||这条河是长江的支流。|Con sông này là nhánh của Trường Giang.
壮观|zhuàngguān|d|hùng tráng||海上日出十分壮观。|Mặt trời mọc trên biển rất hùng tráng.
壮丽|zhuànglì|a|tráng lệ||祖国有壮丽的河山。|Tổ quốc có non sông tráng lệ.
# Khí hậu và thiên văn
冰雹|bīngbáo|d|mưa đá|🌨️|昨天下午下了一场冰雹。|Chiều qua có một trận mưa đá.
刺骨|cìgǔ|v|buốt xương|🥶|冬天的风冷得刺骨。|Gió mùa đông lạnh buốt xương.
大气|dàqì|d|khí quyển; phóng khoáng, sang||工厂排放的废气污染了大气。|Khí thải nhà máy làm ô nhiễm khí quyển.
对流|duìliú|v|đối lưu||冷热空气形成了对流。|Không khí nóng lạnh tạo thành đối lưu.
飞碟|fēidié|d|đĩa bay|🛸|他说自己见过飞碟。|Anh ấy bảo mình từng thấy đĩa bay.
风暴|fēngbào|d|bão tố|🌪️|一场风暴即将来临。|Một cơn bão sắp ập đến.
风浪|fēnglàng|d|sóng gió||海上风浪太大，船不能开。|Biển sóng gió quá lớn, tàu không chạy được.
风沙|fēngshā|d|gió cát||春天北方风沙很大。|Mùa xuân miền bắc gió cát rất lớn.
观测|guāncè|v|quan trắc|🔭|科学家每天观测天气变化。|Nhà khoa học hằng ngày quan trắc biến đổi thời tiết.
轨迹|guǐjì|d|quỹ đạo, dấu vết||科学家计算了卫星的运行轨迹。|Nhà khoa học tính quỹ đạo vệ tinh.
寒带|hándài|d|hàn đới||寒带的冬天又长又冷。|Mùa đông ở hàn đới vừa dài vừa lạnh.
恒星|héngxīng|d|hằng tinh|🌟|太阳是离我们最近的恒星。|Mặt trời là hằng tinh gần chúng ta nhất.
黄昏|huánghūn|d|hoàng hôn|🌆|黄昏时，他们在海边散步。|Lúc hoàng hôn, họ dạo bước bên biển.
节气|jiéqì|d|tiết khí||中国农历有二十四个节气。|Âm lịch Trung Quốc có 24 tiết khí.
黎明|límíng|d|bình minh, rạng đông|🌅|黎明前的天空最黑暗。|Bầu trời trước bình minh tối nhất.
凉爽|liángshuǎng|a|mát mẻ|🍃|秋天的天气十分凉爽。|Tiết trời mùa thu vô cùng mát mẻ.
烈日|lièrì|d|nắng gắt|☀️|工人们在烈日下干活儿。|Công nhân làm việc dưới nắng gắt.
闷热|mēnrè|a|oi bức|🥵|下雨前天气特别闷热。|Trước mưa trời đặc biệt oi bức.
气流|qìliú|d|luồng khí||飞机遇到气流，有些颠簸。|Máy bay gặp luồng khí, hơi xóc.
气象|qìxiàng|d|khí tượng|🌦️|他在气象部门工作。|Anh ấy làm ở ngành khí tượng.
气压|qìyā|d|khí áp||高山上气压很低。|Trên núi cao khí áp rất thấp.
热带|rèdài|d|nhiệt đới|🌴|热带水果的种类非常多。|Hoa quả nhiệt đới rất nhiều loại.
瑞雪|ruìxuě|d|tuyết lành||瑞雪给农民带来了希望。|Tuyết lành mang hy vọng đến cho nông dân.
盛夏|shèngxià|d|giữa hè|☀️|盛夏的中午，街上没什么人。|Trưa giữa hè, trên phố chẳng mấy ai.
湿润|shīrùn|a|ẩm ướt, ẩm||南方气候温暖湿润。|Khí hậu miền Nam ấm và ẩm.
曙光|shǔguāng|d|ánh bình minh, tia hy vọng|🌅|我们终于看到了胜利的曙光。|Cuối cùng chúng tôi đã thấy ánh sáng chiến thắng.
霜|shuāng|d|sương muối||早上，草地上有一层白霜。|Buổi sáng, trên cỏ có lớp sương trắng.
水汽|shuǐqì|d|hơi nước||玻璃上有一层水汽。|Trên kính có một lớp hơi nước.
晚霞|wǎnxiá|d|ráng chiều|🌇|晚霞把天空染红了。|Ráng chiều nhuộm đỏ bầu trời.
温差|wēnchà|d|chênh lệch nhiệt độ||沙漠里昼夜温差很大。|Sa mạc chênh lệch nhiệt độ ngày đêm rất lớn.
温带|wēndài|d|ôn đới||中国大部分地区在温带。|Phần lớn Trung Quốc nằm ở ôn đới.
乌云|wūyún|d|mây đen|🌧️|天上乌云越来越多。|Trên trời mây đen ngày càng nhiều.
夕阳|xīyáng|d|mặt trời lặn|🌇|夕阳下的大海非常美。|Biển dưới nắng chiều rất đẹp.
星球|xīngqiú|d|hành tinh, tinh cầu|🪐|地球是一颗美丽的星球。|Trái đất là một hành tinh đẹp.
星系|xīngxì|d|thiên hà|🌌|宇宙中有无数星系。|Trong vũ trụ có vô số thiên hà.
星座|xīngzuò|d|chòm sao, cung hoàng đạo|♌|你是什么星座的？|Bạn thuộc cung gì?
行星|xíngxīng|d|hành tinh|🪐|地球是太阳系的一颗行星。|Trái đất là một hành tinh của hệ mặt trời.
旭日|xùrì|d|mặt trời mới mọc|🌅|旭日从海面上升起。|Mặt trời mới mọc nhô lên từ mặt biển.
宇宙|yǔzhòu|d|vũ trụ|🌌|宇宙到底有多大？|Vũ trụ rốt cuộc rộng bao nhiêu?
陨石|yǔnshí|d|thiên thạch|☄️|农民在田里发现了一块陨石。|Nông dân phát hiện thiên thạch ngoài đồng.
# Tài nguyên và môi trường
宝藏|bǎozàng|d|kho báu, tài nguyên quý||地下埋着丰富的宝藏。|Dưới lòng đất chôn giấu kho báu phong phú.
柴油|cháiyóu|d|dầu diesel|⛽|这辆卡车用的是柴油。|Chiếc xe tải này dùng dầu diesel.
储量|chǔliàng|d|trữ lượng||这里的石油储量非常丰富。|Trữ lượng dầu mỏ ở đây vô cùng phong phú.
淡水|dànshuǐ|d|nước ngọt|💧|地球上的淡水资源有限。|Tài nguyên nước ngọt trên trái đất có hạn.
地下水|dìxiàshuǐ|d|nước ngầm||过度开采使地下水减少了。|Khai thác quá mức làm nước ngầm giảm.
废品|fèipǐn|d|phế phẩm, đồ đồng nát|♻️|他把旧报纸当废品卖了。|Anh ấy bán báo cũ làm giấy vụn.
废物|fèiwù|d|chất thải; đồ vô dụng|🗑️|工业废物要妥善处理。|Chất thải công nghiệp phải được xử lý ổn thỏa.
钢铁|gāngtiě|d|sắt thép|🏗️|这座城市以钢铁工业闻名。|Thành phố này nổi tiếng về công nghiệp gang thép.
净化|jìnghuà|v|làm sạch, thanh lọc||树木可以净化空气。|Cây cối có thể làm sạch không khí.
开采|kāicǎi|v|khai thác|⛏️|这里正在开采石油。|Ở đây đang khai thác dầu mỏ.
勘探|kāntàn|v|thăm dò (khoáng sản)||他们在沙漠里勘探石油。|Họ thăm dò dầu mỏ trên sa mạc.
砍伐|kǎnfá|v|chặt phá|🪓|大量砍伐树木会破坏环境。|Chặt phá nhiều cây sẽ hủy hoại môi trường.
枯竭|kūjié|a|cạn kiệt||那口井的水已经枯竭了。|Nước giếng đó đã cạn kiệt.
矿|kuàng|d|mỏ, quặng|⛏️|他在矿里工作了二十年。|Ông làm trong mỏ hai mươi năm.
矿藏|kuàngcáng|d|khoáng sản||这个地区矿藏丰富。|Khu vực này giàu khoáng sản.
矿产|kuàngchǎn|d|tài nguyên khoáng sản||国家正在保护矿产资源。|Nhà nước đang bảo vệ tài nguyên khoáng sản.
煤炭|méitàn|d|than đá||这个省煤炭资源丰富。|Tỉnh này giàu tài nguyên than đá.
美化|měihuà|v|làm đẹp||大家种树来美化环境。|Mọi người trồng cây làm đẹp môi trường.
能耗|nénghào|d|mức tiêu hao năng lượng||新冰箱的能耗很低。|Tủ lạnh mới tiêu hao điện rất thấp.
燃气|ránqì|d|khí đốt||每个月都要交燃气费。|Tháng nào cũng phải nộp tiền gas.
燃油|rányóu|d|dầu nhiên liệu|⛽|飞机的燃油不多了。|Nhiên liệu máy bay không còn nhiều.
水晶|shuǐjīng|d|pha lê, thủy tinh|🔮|她戴着一条水晶项链。|Cô ấy đeo dây chuyền pha lê.
水土|shuǐtǔ|d|nước và đất; thủy thổ||种树可以防止水土流失。|Trồng cây có thể chống xói mòn.
水源|shuǐyuán|d|nguồn nước|💧|我们要保护水源不被污染。|Ta phải bảo vệ nguồn nước không bị ô nhiễm.
炭|tàn|d|than|🪨|用炭烤的肉特别香。|Thịt nướng than đặc biệt thơm.
尾气|wěiqì|d|khí thải (xe)||汽车尾气污染空气。|Khí thải ô tô làm ô nhiễm không khí.
物资|wùzī|d|vật tư||救灾物资已经运到。|Vật tư cứu trợ đã chở đến.
橡胶|xiàngjiāo|d|cao su||轮胎是用橡胶做的。|Lốp xe làm bằng cao su.
铁|tiě|d|sắt|🔩|这扇大门是铁做的。|Cánh cổng này làm bằng sắt.
锈|xiù|d|gỉ sét||刀上长了一层锈。|Dao bị một lớp gỉ.
蕴藏|yùncáng|v|ẩn chứa, tàng trữ||大海蕴藏着丰富的资源。|Biển cả ẩn chứa tài nguyên phong phú.
自然界|zìránjiè|d|giới tự nhiên||自然界有许多奇妙的现象。|Giới tự nhiên có nhiều hiện tượng kỳ diệu.
# Khoa học và kỹ thuật
奥秘|àomì|d|điều huyền bí||人类一直在探索宇宙的奥秘。|Loài người luôn khám phá bí ẩn của vũ trụ.
半导体|bàndǎotǐ|d|chất bán dẫn|💽|半导体产业发展得非常快。|Ngành bán dẫn phát triển vô cùng nhanh.
半径|bànjìng|d|bán kính|📐|这个圆的半径是五厘米。|Bán kính hình tròn này là 5 cm.
变异|biànyì|v|biến dị, đột biến|🧬|这种病毒很容易变异。|Loại vi rút này rất dễ đột biến.
标本|biāoběn|d|mẫu vật, tiêu bản|🦋|博物馆里有很多动物标本。|Bảo tàng có nhiều tiêu bản động vật.
部件|bùjiàn|d|linh kiện, bộ phận||这个部件需要更换。|Bộ phận này cần thay.
测定|cèdìng|v|đo, xác định||科学家测定了这块石头的年代。|Nhà khoa học xác định niên đại của hòn đá này.
测算|cèsuàn|v|đo đạc tính toán||专家正在测算工程的费用。|Chuyên gia đang tính toán chi phí công trình.
抽样|chōuyàng|v|lấy mẫu||我们对产品进行抽样检查。|Chúng tôi kiểm tra lấy mẫu sản phẩm.
磁铁|cítiě|d|nam châm|🧲|磁铁可以吸住钉子。|Nam châm hút được đinh.
电网|diànwǎng|d|lưới điện|⚡|大雪破坏了当地的电网。|Tuyết lớn làm hỏng lưới điện địa phương.
电线|diànxiàn|d|dây điện|🔌|这根电线断了，别碰！|Dây điện này đứt rồi, đừng chạm!
定律|dìnglǜ|d|định luật||他发现了一个重要的物理定律。|Ông phát hiện một định luật vật lý quan trọng.
发热|fārè|v|tỏa nhiệt; sốt||手机用久了会发热。|Điện thoại dùng lâu sẽ nóng lên.
发射|fāshè|v|phóng, bắn|🚀|卫星已经成功发射。|Vệ tinh đã phóng thành công.
阀门|fámén|d|cái van||用完煤气要关好阀门。|Dùng gas xong phải khóa van.
反射|fǎnshè|v|phản xạ, phản chiếu||镜子能反射光线。|Gương có thể phản xạ ánh sáng.
仿真|fǎngzhēn|v|mô phỏng, giống thật||商店里卖仿真花。|Cửa hàng bán hoa giả như thật.
飞船|fēichuán|d|tàu vũ trụ|🚀|飞船顺利返回地面。|Tàu vũ trụ trở về mặt đất thuận lợi.
分解|fēnjiě|v|phân giải, phân tách||塑料很难自然分解。|Nhựa rất khó tự phân hủy.
浮力|fúlì|d|lực đẩy nổi||船能在水上走是因为有浮力。|Thuyền đi được trên nước là nhờ lực nổi.
辐射|fúshè|v|bức xạ|☢️|手机的辐射很小。|Bức xạ của điện thoại rất nhỏ.
杠杆|gànggǎn|d|đòn bẩy||利用杠杆可以搬动很重的东西。|Dùng đòn bẩy có thể dời vật rất nặng.
高压|gāoyā|d|cao áp, áp lực cao||小心，那是高压电线！|Cẩn thận, đó là dây điện cao thế!
功率|gōnglǜ|d|công suất||这台空调的功率很大。|Công suất của máy điều hòa này rất lớn.
攻关|gōngguān|v|đột phá khó khăn (kỹ thuật)||技术人员正在日夜攻关。|Kỹ thuật viên đang ngày đêm đột phá khó khăn.
惯性|guànxìng|d|quán tính||汽车因为惯性继续向前。|Ô tô tiếp tục lao tới do quán tính.
规格|guīgé|d|quy cách||这批产品的规格不一样。|Quy cách lô sản phẩm này không giống nhau.
过滤|guòlǜ|v|lọc||水要经过过滤才能喝。|Nước phải lọc mới uống được.
航天|hángtiān|v|du hành vũ trụ, ngành vũ trụ|🚀|中国的航天技术发展很快。|Công nghệ vũ trụ Trung Quốc phát triển rất nhanh.
核|hé|d|hạt nhân; hột||很多国家反对使用核武器。|Nhiều nước phản đối dùng vũ khí hạt nhân.
核电站|hédiànzhàn|d|nhà máy điện hạt nhân|☢️|海边新建了一座核电站。|Bên biển mới xây một nhà máy điện hạt nhân.
核能|hénéng|d|năng lượng hạt nhân|⚛️|核能可以用来发电。|Năng lượng hạt nhân có thể dùng để phát điện.
火箭|huǒjiàn|d|tên lửa đẩy|🚀|火箭带着卫星飞上了太空。|Tên lửa mang vệ tinh bay lên vũ trụ.
激光|jīguāng|d|tia laser||医生用激光治疗近视。|Bác sĩ dùng laser chữa cận thị.
尖端|jiānduān|d|mũi nhọn, tiên tiến nhất||这是世界上最尖端的技术。|Đây là công nghệ mũi nhọn nhất thế giới.
结晶|jiéjīng|v|kết tinh|💎|这本书是他多年心血的结晶。|Cuốn sách này là kết tinh tâm huyết nhiều năm của ông.
精度|jīngdù|d|độ chính xác||这台机器的精度非常高。|Độ chính xác của máy này vô cùng cao.
精密|jīngmì|a|tinh vi, chính xác||这是一台精密仪器。|Đây là một thiết bị tinh vi.
绝缘|juéyuán|v|cách điện; đoạn tuyệt||橡胶是绝缘材料。|Cao su là vật liệu cách điện.
克隆|kèlóng|v|nhân bản vô tính, sao chép|🧬|科学家成功克隆了一只羊。|Nhà khoa học nhân bản thành công một con cừu.
空间站|kōngjiānzhàn|d|trạm vũ trụ|🛰️|航天员在空间站生活了半年。|Phi hành gia sống trên trạm vũ trụ nửa năm.
雷达|léidá|d|ra-đa|📡|雷达发现了一架飞机。|Ra-đa phát hiện một chiếc máy bay.
冷却|lěngquè|v|làm nguội||机器需要冷却半小时。|Máy cần để nguội nửa tiếng.
零件|língjiàn|d|linh kiện, phụ tùng|⚙️|这个零件坏了，要换新的。|Linh kiện này hỏng rồi, phải thay mới.
马力|mǎlì|q|mã lực; hết công suất||这种汽车的马力很大。|Loại ô tô này mã lực rất lớn.
配件|pèijiàn|d|phụ kiện||这款手机的配件很贵。|Phụ kiện mẫu điện thoại này rất đắt.
前沿|qiányán|d|tuyến đầu, mũi nhọn||他研究的是科学前沿问题。|Ông nghiên cứu vấn đề mũi nhọn của khoa học.
驱动|qūdòng|v|dẫn động, thúc đẩy||这辆车用电力驱动。|Xe này chạy bằng điện.
人造|rénzào|a|nhân tạo|🛰️|天上有很多人造卫星。|Trên trời có nhiều vệ tinh nhân tạo.
溶解|róngjiě|v|hòa tan||盐在水里会溶解。|Muối hòa tan trong nước.
探测|tàncè|v|thăm dò, dò tìm||他们用机器探测地下水。|Họ dùng máy dò nước ngầm.
望远镜|wàngyuǎnjìng|d|kính viễn vọng|🔭|他用望远镜看月亮。|Anh ấy dùng kính viễn vọng ngắm trăng.
微观|wēiguān|a|vi mô|🔬|科学家在研究微观世界。|Nhà khoa học nghiên cứu thế giới vi mô.
微生物|wēishēngwù|d|vi sinh vật|🦠|土壤中有大量微生物。|Trong đất có vô số vi sinh vật.
卫星|wèixīng|d|vệ tinh|🛰️|中国又发射了一颗卫星。|Trung Quốc lại phóng một vệ tinh.
纤维|xiānwéi|d|sợi, chất xơ||多吃蔬菜可以补充纤维。|Ăn nhiều rau giúp bổ sung chất xơ.
显微镜|xiǎnwēijìng|d|kính hiển vi|🔬|细菌要用显微镜才能看见。|Vi khuẩn phải dùng kính hiển vi mới thấy.
芯片|xīnpiàn|d|con chip|💾|手机里有一块小小的芯片。|Trong điện thoại có một con chip nhỏ.
液晶|yèjīng|d|tinh thể lỏng|📺|他家买了一台液晶电视。|Nhà anh ấy mua một chiếc ti vi LCD.
运转|yùnzhuǎn|v|vận hành, quay||机器日夜不停地运转。|Máy chạy ngày đêm không ngừng.
杂交|zájiāo|v|lai tạo||杂交水稻产量很高。|Lúa lai cho sản lượng rất cao.
闸|zhá|d|cửa cống; phanh; cầu dao||下坡时要慢慢捏闸。|Xuống dốc phải bóp phanh từ từ.
折射|zhéshè|v|khúc xạ; phản ánh||这件小事折射出社会的变化。|Chuyện nhỏ này phản ánh thay đổi của xã hội.
真空|zhēnkōng|d|chân không||这些食品是真空包装的。|Số thực phẩm này đóng gói chân không.
振动|zhèndòng|v|rung, dao động|📳|手机调成了振动。|Điện thoại đã chỉnh sang chế độ rung.
直径|zhíjìng|d|đường kính|📏|这个圆的直径是十厘米。|Đường kính hình tròn này là 10 cm.
装置|zhuāngzhì|v|thiết bị||大楼里安装了防火装置。|Tòa nhà lắp thiết bị phòng cháy.
# Mạng và thiết bị số
备份|bèifèn|d|sao lưu|💾|重要文件一定要备份。|Tệp quan trọng nhất định phải sao lưu.
编程|biānchéng|v|lập trình|👨‍💻|很多小学生也开始学编程了。|Nhiều học sinh tiểu học cũng bắt đầu học lập trình.
大数据|dàshùjù|d|dữ liệu lớn|📊|大数据改变了我们的生活。|Dữ liệu lớn đã thay đổi cuộc sống chúng ta.
电信|diànxìn|d|viễn thông||他在电信公司上班。|Anh ấy làm ở công ty viễn thông.
防火墙|fánghuǒqiáng|d|tường lửa|🧱|电脑要打开防火墙。|Máy tính phải bật tường lửa.
服务器|fúwùqì|d|máy chủ|🖥️|网站的服务器出了故障。|Máy chủ của trang web gặp sự cố.
光缆|guānglǎn|d|cáp quang||海底铺设了光缆。|Dưới đáy biển lắp cáp quang.
光盘|guāngpán|d|đĩa quang, CD|💿|这张光盘里有听力材料。|Trong đĩa này có tài liệu nghe.
黑客|hēikè|d|tin tặc|🧑‍💻|公司网站受到了黑客攻击。|Trang web công ty bị tin tặc tấn công.
激活|jīhuó|v|kích hoạt||新卡需要激活才能使用。|Thẻ mới phải kích hoạt mới dùng được.
兼容|jiānróng|v|tương thích||这个软件和旧系统不兼容。|Phần mềm này không tương thích với hệ thống cũ.
交互|jiāohù|f|tương tác, lẫn nhau||这个软件的交互设计很好。|Thiết kế tương tác của phần mềm này rất tốt.
来电|láidiàn|v|gọi điện đến; phải lòng||刚才有个陌生来电。|Vừa nãy có cuộc gọi lạ.
码|mǎ|q|mã; chồng xếp||请扫一下这个码。|Hãy quét mã này.
内存|nèicún|d|bộ nhớ trong, RAM||手机内存不够了，得删一些照片。|Bộ nhớ điện thoại hết rồi, phải xóa bớt ảnh.
配置|pèizhì|v|cấu hình; bố trí||这台电脑的配置很高。|Cấu hình máy tính này rất cao.
屏蔽|píngbì|v|chặn, che chắn||他屏蔽了所有陌生电话。|Anh ấy chặn mọi cuộc gọi lạ.
杀毒|shādú|v|diệt vi rút||电脑要定期杀毒。|Máy tính phải diệt vi rút định kỳ.
设定|shèdìng|v|cài đặt, thiết lập|⚙️|我把空调设定在二十六度。|Tôi đặt điều hòa ở 26 độ.
数据库|shùjùkù|d|cơ sở dữ liệu|🗄️|图书馆建立了自己的数据库。|Thư viện đã lập cơ sở dữ liệu riêng.
数码|shùmǎ|a|kỹ thuật số|📷|他买了一台数码相机。|Anh ấy mua một máy ảnh kỹ thuật số.
刷新|shuāxīn|v|làm mới; phá (kỷ lục)|🔄|他刷新了全国纪录。|Anh ấy phá kỷ lục toàn quốc.
锁定|suǒdìng|v|khóa, xác định (mục tiêu)|🔒|警察已经锁定了嫌疑人。|Cảnh sát đã xác định nghi phạm.
天线|tiānxiàn|d|ăng-ten|📡|房子上面装了一根天线。|Trên mái nhà lắp một cái ăng-ten.
调试|tiáoshì|v|chạy thử hiệu chỉnh||工程师正在调试机器。|Kỹ sư đang chạy thử hiệu chỉnh máy.
帖子|tiězi|d|bài đăng (mạng)||他在网上发了一个帖子。|Anh ấy đăng một bài trên mạng.
网民|wǎngmín|d|cư dân mạng|🧑‍💻|中国有十亿多网民。|Trung Quốc có hơn một tỷ cư dân mạng.
无线|wúxiàn|a|không dây|📶|咖啡店里有免费无线网络。|Quán cà phê có mạng không dây miễn phí.
显示器|xiǎnshìqì|d|màn hình|🖥️|我换了一台大显示器。|Tôi đổi màn hình lớn hơn.
卸载|xièzài|v|gỡ cài đặt; dỡ hàng||他卸载了手机里的游戏。|Cậu ấy gỡ trò chơi trong điện thoại.
虚拟|xūnǐ|v|ảo|🥽|游戏里是一个虚拟世界。|Trong trò chơi là một thế giới ảo.
续航|xùháng|v|thời lượng pin; tầm chạy|🔋|这款手机续航时间很长。|Điện thoại này pin rất trâu.
遥控|yáokòng|v|điều khiển từ xa|🎮|他用手机遥控家里的空调。|Anh ấy dùng điện thoại điều khiển điều hòa ở nhà.
引擎|yǐnqíng|d|động cơ; công cụ (tìm kiếm)|🔍|他用搜索引擎查资料。|Anh ấy dùng công cụ tìm kiếm tra tài liệu.
硬盘|yìngpán|d|ổ cứng|💽|照片都存在硬盘里。|Ảnh đều lưu trong ổ cứng.
运算|yùnsuàn|v|tính toán (phép tính)|➕|电脑的运算速度很快。|Tốc độ tính toán của máy tính rất nhanh.
终端|zhōngduān|d|thiết bị đầu cuối||手机是最常用的上网终端。|Điện thoại là thiết bị lên mạng thông dụng nhất.
主页|zhǔyè|d|trang chủ|🏠|请打开学校的主页。|Hãy mở trang chủ của trường.
注销|zhùxiāo|v|hủy (tài khoản, đăng ký)||他注销了自己的账号。|Anh ấy đã hủy tài khoản.
# Công trình và địa điểm
坝|bà|d|đập (nước)||工人们在河上修了一座坝。|Công nhân xây một con đập trên sông.
办事处|bànshìchù|d|văn phòng đại diện||公司在北京设有办事处。|Công ty có văn phòng đại diện ở Bắc Kinh.
宝库|bǎokù|d|kho báu, kho tàng||图书馆是知识的宝库。|Thư viện là kho tàng tri thức.
边远|biānyuǎn|a|xa xôi hẻo lánh||他自愿去边远地区教书。|Anh ấy tình nguyện đến vùng xa dạy học.
标识|biāoshí|v|biển hiệu, dấu nhận biết||商场里的标识很清楚。|Biển chỉ dẫn trong trung tâm thương mại rất rõ.
拆迁|chāiqiān|v|giải tỏa, phá dỡ di dời||老城区正在拆迁。|Khu phố cũ đang được giải tỏa.
矗立|chùlì|v|sừng sững||一座高塔矗立在江边。|Một tòa tháp cao sừng sững bên sông.
搭建|dājiàn|v|dựng, dựng lên||工人们搭建了一个舞台。|Công nhân dựng một sân khấu.
堤坝|dībà|d|đê đập||洪水冲垮了堤坝。|Nước lũ cuốn sập đê đập.
地段|dìduàn|d|đoạn, vị trí (khu đất)||这套房子的地段特别好。|Căn nhà này vị trí đặc biệt đẹp.
殿堂|diàntáng|d|điện, thánh đường||这里是音乐的殿堂。|Nơi đây là thánh đường âm nhạc.
动工|dònggōng|v|khởi công|🏗️|新医院下个月动工。|Bệnh viện mới tháng sau khởi công.
都会|dūhuì|d|đô thị lớn|🌆|香港是一座国际大都会。|Hồng Kông là một đại đô thị quốc tế.
翻新|fānxīn|v|tân trang||老房子翻新后像新的一样。|Nhà cũ tân trang xong như mới.
繁华|fánhuá|a|phồn hoa, sầm uất|🌃|这是上海最繁华的街道。|Đây là con phố sầm uất nhất Thượng Hải.
废墟|fèixū|d|đống đổ nát|🏚️|地震后，城市成了一片废墟。|Sau động đất, thành phố thành đống đổ nát.
封顶|fēngdǐng|v|cất nóc; giới hạn mức trần||大楼已经封顶了。|Tòa nhà đã cất nóc.
港|gǎng|d|cảng; Hồng Kông|⚓|轮船慢慢进港了。|Tàu thủy từ từ vào cảng.
更衣室|gēngyīshì|d|phòng thay đồ|🚪|请到更衣室换衣服。|Mời vào phòng thay đồ để thay quần áo.
公墓|gōngmù|d|nghĩa trang|🪦|爷爷葬在城外的公墓。|Ông được chôn ở nghĩa trang ngoại thành.
公用|gōngyòng|v|dùng chung||这是大家公用的厨房。|Đây là bếp dùng chung.
宫殿|gōngdiàn|d|cung điện|🏯|这座宫殿有六百年历史。|Cung điện này có sáu trăm năm lịch sử.
过道|guòdào|d|lối đi||请不要在过道里放东西。|Xin đừng để đồ ở lối đi.
夯实|hāngshí|v|đầm chắc, củng cố (nền)||学习要先夯实基础。|Học phải củng cố nền tảng trước.
基建|jījiàn|d|xây dựng cơ bản||国家加大了基建投资。|Nhà nước tăng đầu tư xây dựng cơ bản.
阶梯|jiētī|d|bậc thang||书是人类进步的阶梯。|Sách là bậc thang tiến bộ của loài người.
酒楼|jiǔlóu|d|nhà hàng lớn, tửu lầu||婚礼定在城里的一家酒楼。|Đám cưới đặt ở một tửu lâu trong thành phố.
竣工|jùngōng|v|hoàn công||体育馆将于六月竣工。|Nhà thi đấu sẽ hoàn công vào tháng sáu.
开发区|kāifāqū|d|khu công nghiệp, khu phát triển||很多外国公司进入了开发区。|Nhiều công ty nước ngoài vào khu phát triển.
开工|kāigōng|v|khởi công||工厂过完年就开工。|Ăn Tết xong nhà máy bắt đầu làm việc.
客房|kèfáng|d|phòng khách sạn|🛏️|这家酒店有两百间客房。|Khách sạn này có hai trăm phòng.
扩建|kuòjiàn|v|xây mở rộng||医院正在扩建。|Bệnh viện đang được mở rộng.
栏杆|lángān|d|lan can||小心，别靠在栏杆上。|Cẩn thận, đừng tựa vào lan can.
礼堂|lǐtáng|d|hội trường, lễ đường||毕业典礼在学校礼堂举行。|Lễ tốt nghiệp tổ chức ở hội trường trường.
临街|línjiē|v|giáp mặt phố||我的房间临街，有点儿吵。|Phòng tôi giáp phố, hơi ồn.
露天|lùtiān|d|ngoài trời||我们在露天剧场看演出。|Chúng tôi xem biểu diễn ở nhà hát ngoài trời.
绿地|lǜdì|d|khu cây xanh||小区里有大片绿地。|Trong khu nhà có mảng xanh lớn.
落成|luòchéng|v|khánh thành||新图书馆昨天落成了。|Thư viện mới khánh thành hôm qua.
民居|mínjū|d|nhà dân||这里保留着许多古代民居。|Nơi này còn giữ nhiều nhà dân cổ.
喷泉|pēnquán|d|đài phun nước|⛲|广场中间有一个音乐喷泉。|Giữa quảng trường có đài phun nước nhạc.
棚|péng|d|lán, rạp||农民搭了一个棚养鸡。|Nông dân dựng một cái lán nuôi gà.
铺路|pūlù|v|lát đường; dọn đường|🛣️|工人们正在铺路。|Công nhân đang lát đường.
前台|qiántái|d|quầy lễ tân|🛎️|请到前台办理入住手续。|Xin đến quầy lễ tân làm thủ tục nhận phòng.
施工|shīgōng|v|thi công|🏗️|前方正在施工，请绕行。|Phía trước đang thi công, xin đi vòng.
事务所|shìwùsuǒ|d|văn phòng (luật, thiết kế)||她在一家律师事务所工作。|Cô ấy làm ở một văn phòng luật.
水利|shuǐlì|d|thủy lợi||这是全国最大的水利工程。|Đây là công trình thủy lợi lớn nhất cả nước.
堂|táng|d|gian lớn, sảnh; tiết (học)||今天上午有三堂课。|Sáng nay có ba tiết học.
亭子|tíngzi|d|cái đình (nghỉ chân)|🛖|我们在亭子里躲雨。|Chúng tôi trú mưa trong đình.
瓦|wǎ|d|ngói||这座老房子的瓦是红的。|Ngói của ngôi nhà cổ này màu đỏ.
围墙|wéiqiáng|d|tường bao||学校四周有高高的围墙。|Quanh trường có tường bao cao.
屋檐|wūyán|d|mái hiên||燕子在屋檐下做窝。|Chim én làm tổ dưới mái hiên.
巷|xiàng|d|ngõ, hẻm||老人住在一条小巷里。|Cụ già sống trong một con hẻm nhỏ.
兴建|xīngjiàn|v|xây dựng||市里正在兴建新的体育馆。|Thành phố đang xây nhà thi đấu mới.
烟囱|yāncōng|d|ống khói|🏭|工厂的烟囱冒着黑烟。|Ống khói nhà máy nhả khói đen.
宜居|yíjū|a|đáng sống||这是一座宜居的城市。|Đây là một thành phố đáng sống.
园区|yuánqū|d|khu (công nghiệp, vườn)||这个科技园区有上百家公司。|Khu công nghệ này có hàng trăm công ty.
柱子|zhùzi|d|cột nhà|🏛️|大厅里有八根柱子。|Đại sảnh có tám cây cột.
筑|zhù|v|xây, đắp||工人们在河上筑坝。|Công nhân đắp đập trên sông.
庄园|zhuāngyuán|d|trang viên|🏰|这里曾是贵族的庄园。|Nơi đây từng là trang viên của quý tộc.
坐落|zuòluò|v|tọa lạc||学校坐落在山脚下。|Ngôi trường tọa lạc dưới chân núi.
# Xe cộ và đi lại
斑马线|bānmǎxiàn|d|vạch qua đường|🚸|过马路要走斑马线。|Qua đường phải đi trên vạch kẻ.
避让|bìràng|v|tránh nhường đường||车辆要避让救护车。|Xe cộ phải nhường đường cho xe cứu thương.
舱|cāng|d|khoang (tàu, máy bay)||请乘客不要在舱内抽烟。|Hành khách vui lòng không hút thuốc trong khoang.
岔|chà|d|rẽ nhánh; lảng sang chuyện khác||走到岔路口，请往左拐。|Đến ngã rẽ, xin rẽ trái.
船舶|chuánbó|d|tàu thuyền|🚢|港口停着各国的船舶。|Cảng có tàu thuyền các nước neo đậu.
搭乘|dāchéng|v|đi (phương tiện)||我们搭乘早上的航班去上海。|Chúng tôi đi chuyến bay sáng tới Thượng Hải.
导航|dǎoháng|v|dẫn đường, định vị|🧭|不认识路就用手机导航。|Không biết đường thì dùng điện thoại dẫn đường.
颠簸|diānbǒ|v|xóc nảy||山路不平，车颠簸得厉害。|Đường núi gồ ghề, xe xóc ghê gớm.
掉头|diàotóu|v|quay đầu (xe)|↩️|前面不能走，我们掉头吧。|Phía trước không đi được, ta quay đầu thôi.
堵塞|dǔsè|v|tắc nghẽn||下水道堵塞了。|Cống bị tắc rồi.
帆|fān|d|cánh buồm|⛵|船上的白帆升起来了。|Cánh buồm trắng trên thuyền đã giương lên.
帆船|fānchuán|d|thuyền buồm|⛵|海面上有几只帆船。|Trên mặt biển có mấy chiếc thuyền buồm.
方向盘|fāngxiàngpán|d|vô lăng||开车时双手要握好方向盘。|Khi lái xe hai tay phải nắm chắc vô lăng.
搁浅|gēqiǎn|v|mắc cạn||那艘轮船在海边搁浅了。|Con tàu đó mắc cạn gần bờ.
海运|hǎiyùn|v|vận tải biển|🚢|这批货走海运，便宜一些。|Lô hàng này đi đường biển, rẻ hơn chút.
航海|hánghǎi|v|hàng hải|🧭|古代人靠星星航海。|Người xưa đi biển nhờ các vì sao.
航行|hángxíng|v|đi (tàu, thuyền)||船在大海上航行了十天。|Con tàu đi trên biển mười ngày.
航运|hángyùn|d|vận tải đường thủy||长江的航运十分发达。|Vận tải đường thủy trên Trường Giang rất phát triển.
后备箱|hòubèixiāng|d|cốp xe|🚗|行李放在后备箱里吧。|Để hành lý vào cốp xe đi.
环球|huánqiú|v|vòng quanh thế giới|🌐|他的梦想是环球旅行。|Ước mơ của anh ấy là du lịch vòng quanh thế giới.
货运|huòyùn|d|vận chuyển hàng hóa|🚚|他开了一家货运公司。|Anh ấy mở một công ty vận tải.
机舱|jīcāng|d|khoang máy bay|✈️|乘客们依次走进机舱。|Hành khách lần lượt vào khoang máy bay.
集装箱|jízhuāngxiāng|d|công-te-nơ|📦|码头上堆满了集装箱。|Bến cảng chất đầy công-te-nơ.
驾|jià|v|lái, điều khiển (xe)||他驾船去了那个小岛。|Anh ấy lái thuyền đến hòn đảo nhỏ đó.
桨|jiǎng|d|mái chèo|🛶|他用力划着桨。|Anh ấy ra sức khua mái chèo.
轿车|jiàochē|d|xe con, sedan|🚗|门口停着一辆黑色轿车。|Trước cửa đỗ một chiếc xe con màu đen.
捷径|jiéjìng|d|đường tắt||学习没有捷径。|Học tập không có đường tắt.
卡车|kǎchē|d|xe tải|🚛|卡车上装满了水果。|Xe tải chở đầy hoa quả.
客机|kèjī|d|máy bay chở khách|✈️|一架客机安全降落。|Một máy bay chở khách hạ cánh an toàn.
客流|kèliú|d|lượng khách||节日期间，车站客流很大。|Dịp lễ, lượng khách ở nhà ga rất đông.
客运|kèyùn|d|vận tải hành khách|🚌|客运站就在火车站旁边。|Bến xe khách ngay cạnh ga tàu.
口岸|kǒu'àn|d|cửa khẩu||每天有上万人经过这个口岸。|Mỗi ngày hàng vạn người qua cửa khẩu này.
来回|láihuí|v|khứ hồi, qua lại||从家到公司来回要两个小时。|Từ nhà đến công ty cả đi cả về mất hai tiếng.
缆车|lǎnchē|d|cáp treo|🚠|我们坐缆车上山。|Chúng tôi đi cáp treo lên núi.
立交桥|lìjiāoqiáo|d|cầu vượt||新建的立交桥缓解了堵车。|Cầu vượt mới xây giảm tắc đường.
路段|lùduàn|d|đoạn đường||前方路段正在施工。|Đoạn đường phía trước đang thi công.
路径|lùjìng|d|đường đi, con đường||读书是增长知识的重要路径。|Đọc sách là con đường quan trọng để tăng kiến thức.
路途|lùtú|d|chặng đường||路途遥远，要坐三天火车。|Đường xa, phải đi tàu ba ngày.
轮胎|lúntāi|d|lốp xe|🛞|汽车的轮胎没气了。|Lốp xe hết hơi rồi.
逆行|nìxíng|v|đi ngược chiều|⛔|开车逆行非常危险。|Lái xe ngược chiều rất nguy hiểm.
牌照|páizhào|d|biển số xe, giấy phép||这辆车没有牌照。|Xe này không có biển số.
绕行|ràoxíng|v|đi vòng|🚧|前方修路，请车辆绕行。|Phía trước sửa đường, xe xin đi vòng.
绕远儿|ràoyuǎnr|v|đi đường vòng xa hơn||走这条路就绕远儿了。|Đi đường này là vòng xa đấy.
上行|shàngxíng|v|đi lên; chiều lên||请乘坐上行的电梯。|Xin đi thang máy chiều lên.
枢纽|shūniǔ|d|đầu mối, trung tâm||这里是重要的铁路枢纽。|Đây là đầu mối đường sắt quan trọng.
顺路|shùnlù|f|tiện đường||我顺路送你回家吧。|Tôi tiện đường đưa bạn về nhé.
私家车|sījiāchē|d|xe riêng|🚗|越来越多的家庭有了私家车。|Ngày càng nhiều gia đình có xe riêng.
隧道|suìdào|d|đường hầm|🚇|火车穿过了一条长隧道。|Tàu chạy qua một đường hầm dài.
提速|tísù|v|tăng tốc||这条线路的火车提速了。|Tàu tuyến này đã tăng tốc.
天桥|tiānqiáo|d|cầu vượt bộ hành||过马路请走天桥。|Qua đường xin đi cầu vượt.
停泊|tíngbó|v|neo đậu|⚓|港口停泊着几艘大船。|Cảng có mấy con tàu lớn neo đậu.
停放|tíngfàng|v|đỗ (xe)|🅿️|门口禁止停放车辆。|Trước cửa cấm đỗ xe.
通车|tōngchē|v|thông xe||新大桥昨天正式通车。|Cầu mới hôm qua chính thức thông xe.
违章|wéizhāng|v|vi phạm quy định||违章停车会被罚款。|Đỗ xe sai quy định sẽ bị phạt.
卧铺|wòpù|d|giường nằm (tàu)|🛏️|我买了一张卧铺票。|Tôi mua một vé giường nằm.
熄火|xīhuǒ|v|tắt máy, chết máy||汽车在半路熄火了。|Ô tô chết máy giữa đường.
下行|xiàxíng|v|đi xuống; chiều xuống||下行的火车晚点了。|Tàu chiều xuống bị trễ.
沿途|yántú|d|dọc đường||沿途的风景十分美丽。|Phong cảnh dọc đường rất đẹp.
沿线|yánxiàn|d|dọc tuyến||铁路沿线建了许多工厂。|Dọc tuyến đường sắt xây nhiều nhà máy.
游船|yóuchuán|d|thuyền du lịch|🛥️|我们坐游船游览了西湖。|Chúng tôi đi thuyền ngắm Tây Hồ.
渔船|yúchuán|d|thuyền cá|🎣|傍晚，渔船都回港了。|Chiều tối, thuyền cá đều về cảng.
掌舵|zhǎngduò|v|cầm lái|🚢|老船长亲自掌舵。|Thuyền trưởng già đích thân cầm lái.
直达|zhídá|v|đi thẳng||这趟火车直达北京。|Chuyến tàu này đi thẳng Bắc Kinh.
直升机|zhíshēngjī|d|trực thăng|🚁|直升机把伤员送到了医院。|Trực thăng đưa người bị thương đến bệnh viện.
滞留|zhìliú|v|mắc kẹt, lưu lại||因为大雾，旅客滞留在机场。|Vì sương mù, hành khách mắc kẹt ở sân bay.
追尾|zhuīwěi|v|đâm đuôi xe||高速公路上三辆车追尾了。|Trên cao tốc ba xe đâm đuôi nhau.
# Học hành và nghiên cứu
办学|bànxué|v|mở trường, làm giáo dục||他用全部积蓄在山区办学。|Ông dùng toàn bộ tiền tích góp mở trường ở vùng núi.
备课|bèikè|v|soạn bài||老师每天晚上备课到十点。|Tối nào cô giáo cũng soạn bài đến mười giờ.
背诵|bèisòng|v|đọc thuộc lòng||老师要求我们背诵这首诗。|Cô giáo yêu cầu chúng tôi học thuộc bài thơ này.
博学|bóxué|a|uyên bác, học rộng|🎓|他是一位博学的老教授。|Ông là một vị giáo sư già uyên bác.
测验|cèyàn|v|kiểm tra, trắc nghiệm|📝|明天有一次数学测验。|Ngày mai có một bài kiểm tra toán.
答辩|dábiàn|v|bảo vệ (luận văn)|🎓|他明天要进行毕业答辩。|Ngày mai anh ấy bảo vệ tốt nghiệp.
大纲|dàgāng|d|đề cương|📑|写论文前要先列大纲。|Trước khi viết luận văn phải lập đề cương.
概论|gàilùn|d|khái luận, nhập môn||这学期我们学语言学概论。|Học kỳ này chúng tôi học nhập môn ngôn ngữ học.
工科|gōngkē|d|khối kỹ thuật||他在大学读的是工科。|Ở đại học anh ấy học khối kỹ thuật.
公式|gōngshì|d|công thức|➗|这个数学公式很难记。|Công thức toán này khó nhớ.
攻读|gōngdú|v|theo học (học vị)||她正在国外攻读博士。|Cô ấy đang học tiến sĩ ở nước ngoài.
观摩|guānmó|v|dự giờ, xem học hỏi||老师们互相观摩上课。|Các thầy cô dự giờ lẫn nhau.
灌输|guànshū|v|truyền thụ, nhồi nhét||不要只给学生灌输知识。|Đừng chỉ nhồi nhét kiến thức cho học sinh.
汲取|jíqǔ|v|hấp thu, rút ra||我们要从失败中汲取教训。|Ta phải rút bài học từ thất bại.
家教|jiājiào|d|gia sư; gia giáo||她周末做家教挣钱。|Cuối tuần cô ấy làm gia sư kiếm tiền.
教科书|jiàokēshū|d|sách giáo khoa|📘|新学期发了新的教科书。|Học kỳ mới phát sách giáo khoa mới.
进修|jìnxiū|v|học nâng cao||公司送他去国外进修。|Công ty cử anh ấy ra nước ngoài học nâng cao.
旷课|kuàngkè|v|trốn học||他经常旷课，老师很生气。|Cậu ấy hay trốn học, thầy rất giận.
启蒙|qǐméng|v|khai tâm, vỡ lòng||父亲是我的启蒙老师。|Cha là người thầy vỡ lòng của tôi.
切磋|qiēcuō|v|trao đổi học hỏi, luận bàn||两位高手经常在一起切磋。|Hai cao thủ thường cùng nhau trao đổi học hỏi.
求学|qiúxué|v|đi học, theo học||他从小离开家乡去北京求学。|Anh ấy từ nhỏ rời quê lên Bắc Kinh học.
取经|qǔjīng|v|học hỏi kinh nghiệm; thỉnh kinh||他们去先进工厂取经。|Họ đến nhà máy tiên tiến học hỏi kinh nghiệm.
社团|shètuán|d|câu lạc bộ, hội nhóm||大学里有各种各样的社团。|Đại học có đủ loại câu lạc bộ.
涉猎|shèliè|v|đọc lướt, biết qua nhiều||他涉猎的领域非常广。|Lĩnh vực ông tìm hiểu rất rộng.
深造|shēnzào|v|học lên cao||毕业后他去国外深造。|Tốt nghiệp xong anh ấy ra nước ngoài học lên.
师范|shīfàn|d|sư phạm||她毕业于北京师范大学。|Cô ấy tốt nghiệp Đại học Sư phạm Bắc Kinh.
师资|shīzī|d|đội ngũ giáo viên||这所学校师资力量很强。|Trường này đội ngũ giáo viên rất mạnh.
私立|sīlì|v|tư thục||他把孩子送进了私立学校。|Anh ấy cho con vào trường tư.
温习|wēnxí|v|ôn tập||睡觉前他温习了功课。|Trước khi ngủ cậu ấy ôn bài.
文盲|wénmáng|d|người mù chữ||解放前，村里大多数人是文盲。|Trước giải phóng, đa số dân làng mù chữ.
文凭|wénpíng|d|bằng cấp|🎓|找工作不能只看文凭。|Tuyển người không thể chỉ nhìn bằng cấp.
学识|xuéshí|d|học thức||这位教授学识丰富，见识也广。|Vị giáo sư này học thức phong phú, hiểu biết rộng.
学士|xuéshì|d|cử nhân|🎓|他获得了文学学士学位。|Anh ấy nhận bằng cử nhân văn học.
学说|xuéshuō|d|học thuyết||孔子的学说影响很大。|Học thuyết Khổng Tử ảnh hưởng rất lớn.
学业|xuéyè|d|việc học||他一边打工一边完成学业。|Cậu ấy vừa làm thêm vừa hoàn thành việc học.
熏陶|xūntáo|v|hun đúc||他从小受到艺术的熏陶。|Anh ấy từ nhỏ được nghệ thuật hun đúc.
演示|yǎnshì|v|trình diễn, làm mẫu||老师演示了实验过程。|Thầy làm mẫu quy trình thí nghiệm.
夜校|yèxiào|d|trường buổi tối||他白天上班，晚上去夜校学习。|Anh ấy ban ngày đi làm, tối học trường đêm.
阅览|yuèlǎn|v|đọc (sách báo)||学生可以在阅览室看报。|Sinh viên có thể đọc báo ở phòng đọc.
指引|zhǐyǐn|v|dẫn đường, chỉ dẫn||老师指引我走上了正确的道路。|Thầy chỉ dẫn tôi đi đúng đường.
钻研|zuānyán|v|nghiên cứu sâu||他刻苦钻研技术。|Anh ấy khổ công nghiên cứu kỹ thuật.
# Ngôn từ và chữ nghĩa
备忘录|bèiwànglù|d|bản ghi nhớ|📝|我把会议时间写进了备忘录。|Tôi ghi giờ họp vào bản ghi nhớ.
笔墨|bǐmò|d|bút mực||作者用大量笔墨描写了战争。|Tác giả dùng nhiều bút mực để miêu tả chiến tranh.
标|biāo|v|đánh dấu, ghi||地图上标着每个车站的位置。|Trên bản đồ có ghi vị trí từng nhà ga.
标点|biāodiǎn|d|dấu câu|❗|写文章时要注意标点。|Khi viết văn phải chú ý dấu câu.
标记|biāojì|v|đánh dấu; ký hiệu||他用红笔在书上做标记。|Anh ấy dùng bút đỏ đánh dấu trong sách.
标示|biāoshì|v|ghi rõ, chỉ rõ||地图上清楚地标示了出口。|Bản đồ đánh dấu rõ lối ra.
标语|biāoyǔ|d|khẩu hiệu, biểu ngữ||墙上贴着防火标语。|Trên tường dán khẩu hiệu phòng cháy.
部首|bùshǒu|d|bộ thủ||查字典可以用部首。|Tra từ điển có thể dùng bộ thủ.
参见|cānjiàn|v|xem thêm (tham chiếu)||详细内容请参见第十页。|Nội dung chi tiết xin xem trang mười.
出具|chūjù|v|cấp (giấy tờ)||请让医院出具一份证明。|Hãy nhờ bệnh viện cấp một giấy chứng nhận.
辞典|cídiǎn|d|từ điển|📖|老师送给我一本辞典。|Thầy tặng tôi một cuốn từ điển.
此致|cǐzhì|v|kính thư (cuối thư)||写正式的信，结尾要写“此致敬礼”。|Viết thư trang trọng, cuối thư phải ghi "Kính thư".
错别字|cuòbiézì|d|chữ viết sai||这篇文章有五个错别字。|Bài viết này có năm chữ sai.
代号|dàihào|d|mật danh, ký hiệu||这次行动的代号是“黑夜”。|Mật danh của chiến dịch này là "Đêm đen".
递交|dìjiāo|v|nộp, trao||请在周五之前递交申请。|Hãy nộp đơn trước thứ sáu.
段落|duànluò|d|đoạn văn||这篇文章分为五个段落。|Bài văn này chia làm năm đoạn.
堆砌|duīqì|v|chồng chất (từ ngữ sáo rỗng), xếp||写文章不要堆砌词语。|Viết văn đừng nhồi nhét từ ngữ.
繁体字|fántǐzì|d|chữ phồn thể||香港使用繁体字。|Hồng Kông dùng chữ phồn thể.
副本|fùběn|d|bản sao||请保留一份合同副本。|Hãy giữ một bản sao hợp đồng.
纲要|gāngyào|d|đề cương, cương yếu||国家公布了教育改革纲要。|Nhà nước công bố đề cương cải cách giáo dục.
告示|gàoshi|d|cáo thị, thông báo|📢|门口贴着一张告示。|Ngoài cửa dán một tờ thông báo.
格式|géshi|d|định dạng, thể thức||请按照规定的格式写论文。|Hãy viết luận văn theo thể thức quy định.
广义|guǎngyì|d|nghĩa rộng||广义的文化包括生活方式。|Văn hóa theo nghĩa rộng bao gồm lối sống.
含糊|hánhu|a|mập mờ, không rõ||他回答得很含糊。|Anh ta trả lời rất mập mờ.
函|hán|d|công văn, thư||学校给家长发了一份邀请函。|Trường gửi phụ huynh một thư mời.
籍贯|jíguàn|d|nguyên quán||请在表格里填写籍贯。|Hãy điền nguyên quán vào mẫu.
记号|jìhao|d|dấu, ký hiệu||他在树上做了一个记号。|Anh ấy làm dấu trên thân cây.
纪要|jìyào|d|biên bản tóm tắt||请把会议纪要发给大家。|Hãy gửi biên bản họp cho mọi người.
简称|jiǎnchēng|d|gọi tắt, tên tắt||北京大学简称北大。|Đại học Bắc Kinh gọi tắt là Bắc Đại.
简短|jiǎnduǎn|a|ngắn gọn||他简短地介绍了自己。|Anh ấy giới thiệu ngắn gọn về mình.
简练|jiǎnliàn|a|cô đọng||他的文章简练有力。|Văn ông cô đọng, có sức nặng.
简体字|jiǎntǐzì|d|chữ giản thể||中国大陆使用简体字。|Trung Quốc đại lục dùng chữ giản thể.
简要|jiǎnyào|a|vắn tắt||请简要介绍一下自己。|Hãy giới thiệu vắn tắt về mình.
精练|jīngliàn|a|súc tích||这首诗语言精练。|Bài thơ này ngôn từ súc tích.
括号|kuòhào|d|dấu ngoặc||请把答案写在括号里。|Hãy viết đáp án trong ngoặc.
笼统|lǒngtǒng|a|chung chung||你说得太笼统了，具体一点儿。|Bạn nói chung chung quá, cụ thể chút đi.
名言|míngyán|d|danh ngôn||墙上写着一句名言。|Trên tường viết một câu danh ngôn.
拟|nǐ|v|soạn thảo; dự định||我们拟了一份合同。|Chúng tôi đã soạn một bản hợp đồng.
拟定|nǐdìng|v|soạn định, dự thảo||他们拟定了旅行计划。|Họ đã lập kế hoạch du lịch.
匿名|nìmíng|v|nặc danh||他收到了一封匿名信。|Anh ấy nhận được một lá thư nặc danh.
年报|niánbào|d|báo cáo năm||公司公布了去年的年报。|Công ty công bố báo cáo năm ngoái.
偏旁|piānpáng|d|thiên bàng (bộ phận chữ Hán)||学汉字要先认识偏旁。|Học chữ Hán phải biết các thiên bàng trước.
篇幅|piānfú|d|độ dài (bài viết)||由于篇幅有限，这里不多谈。|Vì độ dài có hạn, ở đây không bàn nhiều.
凭证|píngzhèng|d|chứng từ||请保留好付款凭证。|Hãy giữ kỹ chứng từ thanh toán.
起草|qǐcǎo|v|khởi thảo||他负责起草合同。|Anh ấy phụ trách soạn thảo hợp đồng.
清单|qīngdān|d|danh sách, bảng kê|📋|妈妈写了一张购物清单。|Mẹ viết một danh sách mua đồ.
冗长|rǒngcháng|a|dài lê thê||他的报告太冗长了。|Báo cáo của anh ấy quá dài dòng.
申报|shēnbào|v|khai báo||贵重物品入境时要申报。|Đồ quý khi nhập cảnh phải khai báo.
申领|shēnlǐng|v|xin cấp||市民可以在网上申领证件。|Người dân có thể xin cấp giấy tờ trên mạng.
省略|shěnglüè|v|lược bỏ, tỉnh lược||这一段可以省略不写。|Đoạn này có thể lược bỏ không viết.
事宜|shìyí|d|công việc, vấn đề (văn kiện)||请联系秘书安排具体事宜。|Hãy liên hệ thư ký để sắp xếp việc cụ thể.
俗称|súchēng|v|tên thường gọi||这种病俗称“老年病”。|Bệnh này tục gọi là "bệnh tuổi già".
俗话|súhuà|d|tục ngữ, lời nói dân gian||俗话说，失败是成功之母。|Tục ngữ nói thất bại là mẹ thành công.
俗语|súyǔ|d|tục ngữ||这句俗语很有道理。|Câu tục ngữ này rất có lý.
特此|tècǐ|f|xin (trân trọng), nay (văn bản)||明天放假，特此通知。|Mai nghỉ, xin thông báo.
提纲|tígāng|d|đề cương|📝|写作文前先列个提纲。|Trước khi viết văn hãy lập dàn ý.
通告|tōnggào|v|thông cáo||政府发布了停水通告。|Chính quyền ra thông cáo cắt nước.
通顺|tōngshùn|a|lưu loát, xuôi||这个句子不太通顺。|Câu này không xuôi lắm.
文|wén|d|văn, bài văn; chữ||古人常说，文如其人。|Người xưa thường nói văn như người.
狭义|xiáyì|d|nghĩa hẹp||狭义的文学不包括新闻。|Văn học theo nghĩa hẹp không gồm báo chí.
详尽|xiángjìn|a|tường tận||他做了详尽的说明。|Anh ấy đã giải thích tường tận.
信件|xìnjiàn|d|thư từ|✉️|秘书每天处理很多信件。|Thư ký xử lý nhiều thư từ mỗi ngày.
须知|xūzhī|d|điều cần biết||请先阅读考试须知。|Hãy đọc quy định thi trước.
序|xù|d|lời tựa; thứ tự||老师为他的书写了序。|Thầy viết lời tựa cho sách của anh ấy.
宣言|xuānyán|d|tuyên ngôn|📜|大会通过了一份和平宣言。|Đại hội thông qua một tuyên ngôn hòa bình.
选项|xuǎnxiàng|d|lựa chọn, phương án||这道题有四个选项。|Câu này có bốn phương án.
言辞|yáncí|d|lời lẽ||他言辞恳切，打动了大家。|Lời lẽ anh ấy khẩn thiết, làm lay động mọi người.
译|yì|v|dịch||这本书已译成多种语言。|Cuốn sách này đã được dịch ra nhiều thứ tiếng.
引用|yǐnyòng|v|trích dẫn||他在文章里引用了一句名言。|Anh ấy trích một câu danh ngôn trong bài.
隐含|yǐnhán|v|hàm ẩn||他的话里隐含着批评。|Trong lời anh ấy ngầm ý phê bình.
印章|yìnzhāng|d|con dấu|🔖|合同上要盖公司的印章。|Hợp đồng phải đóng dấu công ty.
邮编|yóubiān|d|mã bưu chính|📮|请写上地址和邮编。|Hãy ghi địa chỉ và mã bưu chính.
寓意|yùyì|d|ngụ ý||红色有喜庆的寓意。|Màu đỏ mang ngụ ý vui mừng.
摘要|zhāiyào|v|tóm tắt||论文前面要写一段摘要。|Đầu luận văn phải viết một đoạn tóm tắt.
执照|zhízhào|d|giấy phép|🪪|开饭馆需要营业执照。|Mở quán ăn cần giấy phép kinh doanh.
注|zhù|v|chú thích; rót||他在书的旁边加了注。|Anh ấy thêm chú thích bên lề sách.
注释|zhùshì|v|chú giải||课文下面有注释。|Dưới bài khóa có chú giải.
撰写|zhuànxiě|v|soạn, viết||他正在撰写毕业论文。|Anh ấy đang viết luận văn tốt nghiệp.
字迹|zìjì|d|nét chữ||信上的字迹很清楚。|Nét chữ trong thư rất rõ.
字体|zìtǐ|d|kiểu chữ, phông|🔤|请把字体调大一点儿。|Hãy chỉnh chữ to lên chút.
字眼|zìyǎn|d|từ ngữ, chữ dùng||他说话很注意字眼。|Anh ấy nói năng rất chú ý từ ngữ.
座右铭|zuòyòumíng|d|phương châm sống||我的座右铭是“努力，再努力”。|Phương châm sống của tôi là "Cố gắng, cố gắng nữa".
# Văn học và xuất bản
百科全书|bǎikē quánshū|e|bách khoa toàn thư|📚|他就像一本活的百科全书。|Ông ấy như một cuốn bách khoa toàn thư sống.
传奇|chuánqí|d|truyền kỳ, huyền thoại||他的一生就是一个传奇。|Cuộc đời ông chính là một huyền thoại.
读物|dúwù|d|sách đọc, ấn phẩm|📚|这是一本适合儿童的读物。|Đây là cuốn sách phù hợp với trẻ em.
封面|fēngmiàn|d|trang bìa|📔|杂志封面上是一位演员。|Trên bìa tạp chí là một diễn viên.
讽刺|fěngcì|v|châm biếm, mỉa mai||这幅漫画讽刺了官僚作风。|Bức tranh này châm biếm thói quan liêu.
构思|gòusī|v|cấu tứ, ý tưởng||这篇小说构思很巧妙。|Cuốn tiểu thuyết này cấu tứ rất khéo.
古籍|gǔjí|d|sách cổ|📜|图书馆里收藏着珍贵的古籍。|Thư viện lưu giữ sách cổ quý giá.
国学|guóxué|d|quốc học (học thuật cổ TQ)||他从小学习国学。|Anh ấy học quốc học từ nhỏ.
回忆录|huíyìlù|d|hồi ký|📕|爷爷正在写自己的回忆录。|Ông đang viết hồi ký của mình.
结局|jiéjú|d|kết cục||电影的结局让人意外。|Kết phim khiến người ta bất ngờ.
剧情|jùqíng|d|tình tiết phim, kịch||别告诉我剧情，我还没看呢。|Đừng kể tình tiết, tôi còn chưa xem.
刻画|kèhuà|v|khắc họa||小说把人物刻画得很生动。|Tiểu thuyết khắc họa nhân vật rất sinh động.
名著|míngzhù|d|danh tác|📚|他读过很多世界名著。|Anh ấy đã đọc nhiều danh tác thế giới.
取材|qǔcái|v|lấy tư liệu, đề tài||这部小说取材于真实事件。|Tiểu thuyết này lấy đề tài từ sự kiện có thật.
手册|shǒucè|d|sổ tay, cẩm nang|📒|请先阅读安全手册。|Hãy đọc sổ tay an toàn trước.
抒情|shūqíng|v|trữ tình||他唱了一首抒情歌曲。|Anh ấy hát một bài trữ tình.
素材|sùcái|d|tư liệu, chất liệu||作家到农村收集素材。|Nhà văn về nông thôn thu thập tư liệu.
体裁|tǐcái|d|thể loại (văn)||诗歌是一种文学体裁。|Thơ là một thể loại văn học.
投稿|tóugǎo|v|gửi bài (báo)|✉️|她经常向杂志投稿。|Cô ấy thường gửi bài cho tạp chí.
武侠|wǔxiá|d|võ hiệp|⚔️|爸爸喜欢看武侠小说。|Bố thích đọc truyện võ hiệp.
写照|xiězhào|v|hình ảnh phản ánh chân thực||这部小说是当时社会的写照。|Tiểu thuyết này phản ánh chân thực xã hội khi ấy.
虚构|xūgòu|v|hư cấu||小说中的人物是虚构的。|Nhân vật trong tiểu thuyết là hư cấu.
序言|xùyán|d|lời nói đầu|📖|请先读一读这本书的序言。|Hãy đọc lời nói đầu của cuốn sách trước.
悬念|xuánniàn|d|sự hồi hộp, nút thắt||这部电影充满悬念。|Bộ phim này đầy hồi hộp.
寓言|yùyán|d|ngụ ngôn|📖|老师给孩子们讲了一个寓言。|Cô kể cho bọn trẻ một truyện ngụ ngôn.
原创|yuánchuàng|v|nguyên tác, sáng tác gốc||这首歌是他原创的。|Bài hát này do anh ấy sáng tác.
原型|yuánxíng|d|nguyên mẫu||小说主角的原型是他父亲。|Nguyên mẫu nhân vật chính là cha ông.
指南|zhǐnán|d|cẩm nang, hướng dẫn|📖|这本旅游指南很实用。|Cuốn cẩm nang du lịch này rất hữu ích.
主人公|zhǔréngōng|d|nhân vật chính||小说的主人公是一个农民。|Nhân vật chính tiểu thuyết là một nông dân.
专著|zhuānzhù|d|chuyên khảo||他出版了一部历史专著。|Ông xuất bản một chuyên khảo lịch sử.
传记|zhuànjì|d|tiểu sử, truyện ký|📕|我爱读名人传记。|Tôi thích đọc tiểu sử danh nhân.
# Âm nhạc và sân khấu
芭蕾|bālěi|d|ba lê|🩰|她从小就学跳芭蕾。|Cô ấy học múa ba lê từ nhỏ.
扮|bàn|v|đóng vai, hóa trang||他在戏里扮皇帝。|Trong vở kịch anh ấy đóng vai hoàng đế.
伴奏|bànzòu|v|đệm nhạc|🎹|她唱歌，我用钢琴伴奏。|Cô ấy hát, tôi đệm piano.
编排|biānpái|v|dàn dựng, sắp xếp||舞蹈是老师亲自编排的。|Điệu múa do chính cô giáo dàn dựng.
插曲|chāqǔ|d|khúc nhạc xen; chuyện nhỏ xen ngang||这只是旅途中的一个小插曲。|Đây chỉ là chuyện nhỏ xen giữa chuyến đi.
唱片|chàngpiàn|d|đĩa hát|💿|爷爷收藏了很多老唱片。|Ông sưu tầm nhiều đĩa hát cũ.
磁带|cídài|d|băng từ, băng cát-xét|📼|以前人们用磁带听歌。|Trước đây người ta nghe nhạc bằng băng từ.
道具|dàojù|d|đạo cụ||演出前要准备好道具。|Trước buổi diễn phải chuẩn bị xong đạo cụ.
登场|dēngchǎng|v|lên sân khấu, xuất hiện||主角终于登场了。|Nhân vật chính cuối cùng cũng xuất hiện.
笛子|dízi|d|cây sáo|🪈|他吹笛子吹得真好听。|Anh ấy thổi sáo nghe hay thật.
对白|duìbái|d|lời thoại||这部电影的对白很幽默。|Lời thoại bộ phim này rất hài hước.
放映|fàngyìng|v|chiếu (phim)|🎞️|村里今天晚上放映电影。|Tối nay làng chiếu phim.
歌剧|gējù|d|nhạc kịch, opera|🎭|昨天晚上我们看了一场歌剧。|Tối qua chúng tôi xem một vở opera.
歌颂|gēsòng|v|ca ngợi||这部作品歌颂了伟大的母爱。|Tác phẩm này ca ngợi tình mẹ vĩ đại.
歌舞|gēwǔ|d|ca múa|💃|晚会上有精彩的歌舞表演。|Đêm hội có tiết mục ca múa đặc sắc.
歌谣|gēyáo|d|ca dao, đồng dao||奶奶教我唱古老的歌谣。|Bà dạy tôi hát những bài ca dao xưa.
合唱|héchàng|v|hợp xướng, đồng ca|🎶|全班一起合唱了一首歌。|Cả lớp cùng đồng ca một bài.
后台|hòutái|d|hậu trường; hệ thống quản trị||演员们在后台化妆。|Diễn viên trang điểm ở hậu trường.
吉他|jítā|d|đàn ghi ta|🎸|他坐在草地上弹吉他。|Anh ấy ngồi trên cỏ chơi ghi ta.
交响乐|jiāoxiǎngyuè|d|nhạc giao hưởng|🎻|周末我们去听交响乐。|Cuối tuần chúng tôi đi nghe nhạc giao hưởng.
剧目|jùmù|d|vở diễn, tiết mục||剧院今年推出了五个新剧目。|Nhà hát năm nay ra mắt năm vở mới.
开场|kāichǎng|v|mở màn||演出七点准时开场。|Buổi diễn mở màn đúng bảy giờ.
喇叭|lǎba|d|kèn, loa, còi xe|📯|司机按了一下喇叭。|Tài xế bấm còi một cái.
流派|liúpài|d|trường phái||京剧有许多流派。|Kinh kịch có nhiều trường phái.
幕|mù|q|màn, hồi (kịch)||这部话剧一共有四幕。|Vở kịch này có tất cả bốn hồi.
幕后|mùhòu|d|hậu trường, sau màn||感谢所有幕后工作人员。|Cảm ơn tất cả nhân viên hậu trường.
跑龙套|pǎo lóngtào|e|đóng vai phụ, chạy cờ||他跑龙套跑了十年才出名。|Anh ấy đóng vai phụ mười năm mới nổi tiếng.
配角|pèijué|d|vai phụ|🎭|他在电影里演配角。|Anh ấy đóng vai phụ trong phim.
谱|pǔ|d|bản nhạc; phổ nhạc|🎼|他为这首诗谱了曲。|Anh ấy phổ nhạc cho bài thơ này.
曲艺|qǔyì|d|nghệ thuật nói hát dân gian||相声是一种传统曲艺。|Tấu hài là một loại nghệ thuật dân gian truyền thống.
上演|shàngyǎn|v|công diễn|🎭|这部话剧今天晚上首次上演。|Vở kịch này tối nay công diễn lần đầu.
上映|shàngyìng|v|công chiếu|🎬|这部电影下周上映。|Bộ phim này tuần sau công chiếu.
舞|wǔ|d|điệu múa, múa|💃|她跳了一支优美的舞。|Cô ấy múa một điệu rất đẹp.
小品|xiǎopǐn|d|tiểu phẩm|🎭|晚会上最受欢迎的是小品。|Được yêu thích nhất đêm hội là tiểu phẩm.
小提琴|xiǎotíqín|d|vĩ cầm|🎻|她六岁开始学小提琴。|Cô ấy học vĩ cầm từ sáu tuổi.
旋律|xuánlǜ|d|giai điệu|🎶|这首歌的旋律很优美。|Giai điệu bài hát này rất đẹp.
巡回|xúnhuí|v|lưu động, đi vòng||这支乐队正在全国巡回演出。|Ban nhạc này đang lưu diễn toàn quốc.
压轴|yāzhòu|v|tiết mục đinh (gần cuối)||这是今天晚上的压轴节目。|Đây là tiết mục đinh của tối nay.
演技|yǎnjì|d|kỹ năng diễn xuất||他的演技越来越好。|Diễn xuất của anh ấy ngày càng tốt.
演绎|yǎnyì|v|diễn dịch, thể hiện||歌手重新演绎了这首老歌。|Ca sĩ thể hiện lại bài hát cũ này.
秧歌|yāngge|d|múa ương ca (dân gian)|🏮|农民们在街上扭秧歌。|Nông dân múa ương ca trên phố.
音响|yīnxiǎng|d|dàn âm thanh|🔊|这套音响的效果很好。|Bộ dàn âm thanh này rất hay.
银幕|yínmù|d|màn ảnh|🎞️|她第一次出现在银幕上。|Cô ấy lần đầu xuất hiện trên màn ảnh.
乐队|yuèduì|d|ban nhạc|🎸|他们在大学组了一支乐队。|Họ lập một ban nhạc ở đại học.
乐谱|yuèpǔ|d|bản nhạc|🎼|她看着乐谱弹钢琴。|Cô ấy nhìn bản nhạc chơi piano.
主题曲|zhǔtíqǔ|d|bài hát chủ đề|🎵|这首歌是电影的主题曲。|Bài này là nhạc chủ đề của phim.
专辑|zhuānjí|d|album|💿|这位歌手出了一张新专辑。|Ca sĩ này ra album mới.
# Mỹ thuật và thủ công
壁画|bìhuà|d|bích họa, tranh tường|🖼️|这些壁画有一千多年的历史。|Những bức bích họa này có hơn một nghìn năm lịch sử.
编织|biānzhī|v|đan, dệt|🧶|奶奶用毛线编织了一条围巾。|Bà đan một chiếc khăn bằng len.
藏品|cángpǐn|d|vật sưu tầm, hiện vật||博物馆的藏品超过十万件。|Hiện vật của bảo tàng có hơn mười vạn món.
插图|chātú|d|tranh minh họa|🖼️|这本儿童书的插图很漂亮。|Tranh minh họa của cuốn sách thiếu nhi này rất đẹp.
陈列|chénliè|v|trưng bày||房间里陈列着各种玩具。|Trong phòng trưng bày đủ loại đồ chơi.
刺绣|cìxiù|v|thêu|🪡|她从小跟奶奶学刺绣。|Cô ấy học thêu với bà từ nhỏ.
打磨|dǎmó|v|mài giũa, đánh bóng||这块玉要经过打磨才漂亮。|Miếng ngọc này phải mài giũa mới đẹp.
雕|diāo|v|chạm, khắc||他用木头雕了一只鸟。|Anh ấy khắc một con chim bằng gỗ.
雕刻|diāokè|v|điêu khắc|🗿|这些石头雕刻得非常精美。|Những phiến đá này được chạm khắc rất tinh xảo.
雕塑|diāosù|v|tượng, điêu khắc|🗿|广场中央有一座雕塑。|Giữa quảng trường có một bức tượng.
雕像|diāoxiàng|d|pho tượng|🗽|人们为英雄立了一座雕像。|Người ta dựng tượng cho vị anh hùng.
勾勒|gōulè|v|phác họa||画家几笔就勾勒出山的样子。|Họa sĩ vài nét đã phác ra dáng núi.
画册|huàcè|d|sách tranh, album tranh|📖|这本画册收了很多名画。|Cuốn sách tranh này in nhiều danh họa.
绘制|huìzhì|v|vẽ (bản đồ, sơ đồ)|🗺️|他绘制了一张地图。|Anh ấy vẽ một tấm bản đồ.
鉴赏|jiànshǎng|v|thưởng thức, thẩm định||他很会鉴赏艺术作品。|Anh ấy rất biết thưởng thức nghệ thuật.
美学|měixué|d|mỹ học||他研究中国传统美学。|Ông nghiên cứu mỹ học truyền thống Trung Quốc.
墨|mò|d|mực (tàu)|🖋️|他用墨画了一幅山水画。|Ông dùng mực vẽ một bức tranh sơn thủy.
年画|niánhuà|d|tranh Tết|🧧|墙上贴着漂亮的年画。|Trên tường dán tranh Tết đẹp.
手艺|shǒuyì|d|tay nghề||他做菜的手艺是跟父亲学的。|Tay nghề nấu ăn của anh ấy học từ bố.
陶瓷|táocí|d|gốm sứ|🏺|中国的陶瓷非常有名。|Gốm sứ Trung Quốc rất nổi tiếng.
图纸|túzhǐ|d|bản vẽ|📐|工人们按照图纸施工。|Công nhân thi công theo bản vẽ.
肖像|xiàoxiàng|d|chân dung|🖼️|墙上挂着爷爷的肖像。|Trên tường treo chân dung ông.
绣|xiù|v|thêu|🪡|她在手帕上绣了一朵花。|Cô ấy thêu một bông hoa lên khăn tay.
窑|yáo|d|lò nung; hang ở||这些碗是在老窑里烧的。|Số bát này nung trong lò cổ.
油画|yóuhuà|d|tranh sơn dầu|🖼️|客厅里挂着一幅油画。|Phòng khách treo một bức sơn dầu.
珍藏|zhēncáng|v|cất giữ, trân tàng||他珍藏着爷爷的照片。|Anh ấy cất giữ ảnh của ông.
织|zhī|v|dệt, đan|🧶|她给孩子织了一件毛衣。|Cô ấy đan cho con một chiếc áo len.
# Lịch sử và truyền thống
碑|bēi|d|bia (đá)|🪦|路边立着一块很高的碑。|Ven đường dựng một tấm bia rất cao.
秉承|bǐngchéng|v|kế thừa, noi theo||他秉承了父亲的经营理念。|Anh ấy noi theo triết lý kinh doanh của cha.
沧桑|cāngsāng|d|bể dâu, dâu bể||古城见证了历史的沧桑。|Thành cổ chứng kiến bao dâu bể của lịch sử.
长征|chángzhēng|v|Trường Chinh; cuộc hành trình dài||爷爷参加过长征。|Ông từng tham gia Trường Chinh.
城墙|chéngqiáng|d|tường thành|🧱|西安的古城墙保存得很好。|Tường thành cổ Tây An được bảo tồn rất tốt.
出土|chūtǔ|v|khai quật được|🏺|这里出土了大量文物。|Ở đây khai quật được rất nhiều cổ vật.
帝国|dìguó|d|đế quốc||那个古老的帝国曾经非常强大。|Đế quốc cổ xưa đó từng rất hùng mạnh.
发源地|fāyuándì|d|cội nguồn, nơi phát tích||这里是中国古代文化的发源地。|Đây là nơi khởi nguồn văn hóa cổ đại Trung Quốc.
封建|fēngjiàn|d|phong kiến||他反对封建思想。|Ông phản đối tư tưởng phong kiến.
宫廷|gōngtíng|d|cung đình||这是古代宫廷的菜。|Đây là món ăn cung đình thời xưa.
古董|gǔdǒng|d|đồ cổ|🏺|这个瓶子是清朝的古董。|Lọ hoa này là đồ cổ đời Thanh.
官吏|guānlì|d|quan lại||那时的官吏经常欺负百姓。|Quan lại thời đó hay ức hiếp dân.
贵族|guìzú|d|quý tộc|👑|从前只有贵族才能读书。|Ngày xưa chỉ quý tộc mới được đi học.
皇宫|huánggōng|d|hoàng cung|🏯|这里以前是皇宫。|Nơi này trước kia là hoàng cung.
皇后|huánghòu|d|hoàng hậu|👸|皇后住在这座宫殿里。|Hoàng hậu sống trong cung điện này.
皇上|huángshang|d|hoàng thượng|🤴|大臣们都害怕皇上生气。|Các đại thần đều sợ hoàng thượng nổi giận.
皇室|huángshì|d|hoàng gia||这些珠宝以前属于皇室。|Số châu báu này trước đây thuộc về hoàng thất.
纪念碑|jìniànbēi|d|đài kỷ niệm|🏛️|广场中央有一座英雄纪念碑。|Giữa quảng trường có đài tưởng niệm anh hùng.
来历|láilì|d|lai lịch||这个地名有一段来历。|Địa danh này có lai lịch riêng.
历代|lìdài|d|các đời, các triều đại||这里收藏着历代名画。|Nơi đây lưu giữ danh họa các triều đại.
灭亡|mièwáng|v|diệt vong||这个王朝最终走向灭亡。|Vương triều này cuối cùng đi đến diệt vong.
奴隶|núlì|d|nô lệ|⛓️|奴隶没有自由。|Nô lệ không có tự do.
青铜器|qīngtóngqì|d|đồ đồng thau|🏺|博物馆展出了古代的青铜器。|Bảo tàng trưng bày đồ đồng xanh cổ đại.
失传|shīchuán|v|thất truyền||这门手艺快要失传了。|Nghề thủ công này sắp thất truyền.
统治|tǒngzhì|v|thống trị||那位国王统治了三十年。|Vị vua đó trị vì ba mươi năm.
王朝|wángcháo|d|vương triều|👑|那是一个强大的王朝。|Đó là một vương triều hùng mạnh.
王国|wángguó|d|vương quốc|🏰|这里曾经是一个小王国。|Nơi này từng là một vương quốc nhỏ.
沿用|yányòng|v|dùng tiếp (cái cũ)||这个名字一直沿用到今天。|Cái tên này dùng mãi đến nay.
遗留|yíliú|v|để lại, tồn lại||这是历史遗留的问题。|Đây là vấn đề lịch sử để lại.
状元|zhuàngyuan|d|trạng nguyên, thủ khoa|🥇|他是今年的高考状元。|Cậu ấy là thủ khoa kỳ thi đại học năm nay.
追溯|zhuīsù|v|truy ngược về||这个传统可以追溯到一千年前。|Truyền thống này có thể truy ngược về một nghìn năm trước.
祖传|zǔchuán|v|gia truyền||这是我家祖传的手艺。|Đây là nghề gia truyền nhà tôi.
# Tín ngưỡng và phong tục
保佑|bǎoyòu|v|phù hộ|🙏|奶奶求神保佑全家平安。|Bà cầu thần phù hộ cả nhà bình an.
爆竹|bàozhú|d|pháo nổ|🧨|过年时孩子们喜欢放爆竹。|Dịp Tết bọn trẻ thích đốt pháo.
鞭炮|biānpào|d|dây pháo|🧨|婚礼上放起了鞭炮。|Đám cưới đốt pháo.
诞辰|dànchén|d|ngày sinh (trang trọng)|🎂|今天是那位诗人的诞辰。|Hôm nay là ngày sinh của nhà thơ đó.
悼念|dàoniàn|v|tưởng niệm (người mất)|🕯️|人们点起蜡烛悼念死者。|Người ta thắp nến tưởng niệm người đã khuất.
地狱|dìyù|d|địa ngục|🔥|战争让这座城市变成了地狱。|Chiến tranh biến thành phố này thành địa ngục.
对联|duìlián|d|câu đối|🧧|新年时家家门上贴对联。|Dịp Tết nhà nhà dán câu đối trên cửa.
坟|fén|d|mồ, mả||每年他都回老家给亲人上坟。|Năm nào anh ấy cũng về quê thăm mộ người thân.
坟墓|fénmù|d|ngôi mộ|🪦|山坡上有几座坟墓。|Trên sườn núi có mấy ngôi mộ.
风情|fēngqíng|d|phong vị, nét đặc sắc||这里有浓厚的民族风情。|Ở đây đậm nét đặc sắc dân tộc.
风尚|fēngshàng|d|trào lưu, nếp sống||节约成了社会的新风尚。|Tiết kiệm thành nếp sống mới của xã hội.
风水|fēngshuǐ|d|phong thủy|🧭|老人说这块地风水好。|Người già nói mảnh đất này phong thủy tốt.
凤凰|fènghuáng|d|phượng hoàng||凤凰是传说中的鸟。|Phượng hoàng là loài chim trong truyền thuyết.
佛|fó|d|Phật|🪷|寺里有一座大佛。|Trong chùa có một pho tượng Phật lớn.
供奉|gòngfèng|v|thờ cúng|🪔|农民们在庙里供奉祖先。|Nông dân thờ cúng tổ tiên trong đền.
怪物|guàiwu|d|quái vật|👹|孩子梦见了一个怪物。|Đứa bé mơ thấy quái vật.
棺材|guāncai|d|quan tài|⚰️|他们抬着棺材慢慢走。|Họ khiêng quan tài đi chậm rãi.
鬼|guǐ|d|ma, quỷ|👻|你相信世界上有鬼吗？|Bạn có tin trên đời có ma không?
和尚|héshang|d|nhà sư||山上的庙里住着几个和尚。|Trong chùa trên núi có mấy nhà sư.
吉利|jílì|a|may mắn, cát lợi|🧧|中国人觉得“八”很吉利。|Người Trung Quốc thấy số tám rất may mắn.
吉祥物|jíxiángwù|d|linh vật||这届运动会的吉祥物是一只老虎。|Linh vật kỳ đại hội này là một con hổ.
忌讳|jìhuì|v|kiêng kỵ||有些人忌讳数字四。|Có người kiêng số bốn.
祭|jì|v|cúng tế||过年前，他们要祭祖先。|Trước Tết họ phải cúng tổ tiên.
祭奠|jìdiàn|v|cúng viếng||人们带着鲜花来祭奠英雄。|Mọi người mang hoa đến viếng anh hùng.
祭祀|jìsì|v|tế lễ||古代皇帝在这里祭祀天地。|Hoàng đế xưa tế trời đất ở đây.
佳节|jiājié|d|ngày lễ, tết||每逢佳节，我就更想家。|Mỗi dịp lễ tết tôi càng nhớ nhà.
嫁妆|jiàzhuang|d|của hồi môn||父母给她准备了很多嫁妆。|Bố mẹ chuẩn bị cho cô ấy nhiều của hồi môn.
禁忌|jìnjì|d|điều cấm kỵ||每个民族都有自己的禁忌。|Mỗi dân tộc đều có điều cấm kỵ riêng.
灵魂|línghún|d|linh hồn||音乐能打动人的灵魂。|Âm nhạc lay động linh hồn con người.
埋葬|máizàng|v|mai táng||人们把英雄埋葬在山上。|Người ta chôn cất anh hùng trên núi.
迷信|míxìn|v|mê tín||奶奶有点儿迷信。|Bà hơi mê tín.
庙|miào|d|miếu, chùa|🛕|山顶有一座古老的庙。|Trên đỉnh núi có ngôi miếu cổ.
庙会|miàohuì|d|hội chùa, chợ hội|🏮|过年时我们去逛庙会。|Dịp Tết chúng tôi đi chơi hội chùa.
魔法|mófǎ|d|phép thuật|🪄|故事里的老人会魔法。|Ông lão trong truyện biết phép thuật.
魔鬼|móguǐ|d|ma quỷ|😈|他心里好像住着一个魔鬼。|Trong lòng hắn như có con quỷ.
墓|mù|d|mộ|🪦|他去看了父亲的墓。|Anh ấy đi thăm mộ cha.
墓碑|mùbēi|d|bia mộ|🪦|墓碑上刻着他的名字。|Trên bia mộ khắc tên ông.
墓地|mùdì|d|khu mộ||他每年都去墓地看望爷爷。|Năm nào anh ấy cũng ra khu mộ thăm ông.
菩萨|púsà|d|Bồ Tát|🪷|奶奶每天给菩萨烧香。|Ngày nào bà cũng thắp hương Bồ Tát.
祈祷|qídǎo|v|cầu nguyện|🙏|她为生病的孩子祈祷。|Cô ấy cầu nguyện cho đứa con ốm.
虔诚|qiánchéng|a|thành kính||她虔诚地向菩萨祈祷。|Bà thành kính cầu khấn Bồ Tát.
庆典|qìngdiǎn|d|lễ mừng|🎊|学校举行了百年庆典。|Trường tổ chức lễ kỷ niệm trăm năm.
燃放|ránfàng|v|đốt (pháo)|🎆|市区禁止燃放鞭炮。|Trong nội thành cấm đốt pháo.
如意|rúyì|v|như ý|🎐|祝你万事如意！|Chúc bạn vạn sự như ý!
扫墓|sǎomù|v|tảo mộ|🪦|每年四月我们全家去扫墓。|Tháng tư hằng năm cả nhà tôi đi tảo mộ.
僧人|sēngrén|d|nhà sư|🧘|寺里住着十几位僧人。|Trong chùa có hơn mười nhà sư.
神圣|shénshèng|a|thiêng liêng||教师是神圣的职业。|Giáo viên là nghề thiêng liêng.
神仙|shénxiān|d|thần tiên|🧚|传说山上住着神仙。|Tương truyền trên núi có thần tiên ở.
逝世|shìshì|v|qua đời|🕯️|那位科学家昨天逝世了。|Nhà khoa học đó đã qua đời hôm qua.
属相|shǔxiàng|d|con giáp|🐲|你的属相是什么？|Bạn cầm tinh con gì?
寺|sì|d|chùa|🛕|山上有一座古寺。|Trên núi có một ngôi chùa cổ.
寺庙|sìmiào|d|chùa miếu|🛕|这座寺庙已有一千年历史。|Ngôi chùa này đã có một nghìn năm lịch sử.
俗|sú|a|tục, thông tục; dung tục||这幅画的颜色有点儿俗。|Màu của bức tranh này hơi sến.
天使|tiānshǐ|d|thiên thần|👼|孩子睡着的样子像天使。|Đứa bé lúc ngủ như thiên thần.
天堂|tiāntáng|d|thiên đường||这里是购物者的天堂。|Nơi đây là thiên đường mua sắm.
喜酒|xǐjiǔ|d|rượu mừng, tiệc cưới|🥂|什么时候喝你们的喜酒？|Bao giờ uống rượu mừng của hai bạn đây?
喜庆|xǐqìng|a|vui mừng, tưng bừng|🎊|红色让节日更加喜庆。|Màu đỏ làm ngày lễ thêm tưng bừng.
喜糖|xǐtáng|d|kẹo cưới|🍬|新娘给大家发喜糖。|Cô dâu phát kẹo cưới cho mọi người.
仙女|xiānnǚ|d|tiên nữ|🧚‍♀️|她穿上裙子像仙女一样。|Cô ấy mặc váy vào như tiên nữ.
信仰|xìnyǎng|v|tín ngưỡng, niềm tin||每个人都有信仰自由。|Mỗi người đều có tự do tín ngưỡng.
许愿|xǔyuàn|v|ước nguyện|🌠|吹蜡烛前先许愿吧。|Ước đi rồi hãy thổi nến.
烟花|yānhuā|d|pháo hoa|🎆|新年晚上人们燃放烟花。|Đêm Tết người ta bắn pháo hoa.
阎王|Yánwang|d|Diêm Vương|👹|传说人死后要见阎王。|Tương truyền người chết phải gặp Diêm Vương.
妖怪|yāoguài|d|yêu quái|👹|故事里的英雄打败了妖怪。|Người anh hùng trong truyện đánh bại yêu quái.
遗体|yítǐ|d|thi hài||人们向他的遗体告别。|Mọi người từ biệt thi hài ông.
遗物|yíwù|d|di vật||她保存着母亲的遗物。|Cô ấy giữ di vật của mẹ.
遗嘱|yízhǔ|d|di chúc|📜|老人去世前写了遗嘱。|Trước khi mất cụ đã viết di chúc.
葬|zàng|v|chôn||他死后葬在家乡。|Ông mất được chôn ở quê nhà.
葬礼|zànglǐ|d|tang lễ|⚰️|许多人参加了他的葬礼。|Nhiều người dự tang lễ ông.
占卜|zhānbǔ|v|bói toán|🔮|古人用龟壳占卜。|Người xưa dùng mai rùa để bói.
追悼|zhuīdào|v|truy điệu||人们开会追悼死难者。|Người ta làm lễ truy điệu người gặp nạn.
宗教|zōngjiào|d|tôn giáo|🕌|世界上有许多不同的宗教。|Trên thế giới có nhiều tôn giáo khác nhau.
# Báo chí và truyền hình
曝光|bàoguāng|v|bị phanh phui, lộ ra; phơi sáng||这件丑闻被媒体曝光了。|Vụ bê bối này bị truyền thông phanh phui.
炒作|chǎozuò|v|thổi phồng, đánh bóng (tên tuổi)||这条新闻不过是商业炒作。|Tin này chẳng qua là chiêu trò thổi phồng.
丑闻|chǒuwén|d|vụ bê bối||这件丑闻毁了他的前途。|Vụ bê bối này hủy hoại tiền đồ của ông ta.
传单|chuándān|d|tờ rơi||他在路口发传单。|Anh ấy phát tờ rơi ở ngã tư.
传媒|chuánméi|d|truyền thông|📡|她在一家传媒公司工作。|Cô ấy làm ở một công ty truyền thông.
传闻|chuánwén|v|lời đồn, nghe đồn||这只是传闻，不一定是真的。|Đây chỉ là lời đồn, chưa chắc là thật.
大片|dàpiàn|d|phim bom tấn; mảng lớn|🎬|这部大片下周上映。|Bom tấn này tuần sau công chiếu.
代言|dàiyán|v|làm đại diện (thương hiệu)||这位明星代言了一款手机。|Ngôi sao này đại diện cho một mẫu điện thoại.
点评|diǎnpíng|v|bình luận, nhận xét||老师点评了每个学生的作文。|Cô giáo nhận xét bài văn của từng học sinh.
电台|diàntái|d|đài phát thanh|📻|我每天早上听电台的新闻。|Sáng nào tôi cũng nghe tin tức trên đài.
电讯|diànxùn|d|điện tín, bản tin điện||本报收到一条电讯。|Báo chúng tôi nhận được một bản tin điện.
订阅|dìngyuè|v|đăng ký theo dõi, đặt báo|🔔|喜欢我的视频就请订阅。|Thích video của tôi thì hãy đăng ký nhé.
独家|dújiā|d|độc quyền||这是本台的独家报道。|Đây là tin độc quyền của đài chúng tôi.
反响|fǎnxiǎng|d|tiếng vang, phản hồi||这部电影引起了强烈反响。|Bộ phim này gây tiếng vang lớn.
绯闻|fēiwén|d|tin đồn tình ái||记者最爱报道明星的绯闻。|Phóng viên thích nhất đưa tin tình ái của sao.
改版|gǎibǎn|v|đổi phiên bản, cải bản||这份报纸从下月起改版。|Tờ báo này từ tháng sau sẽ đổi mới.
海报|hǎibào|d|áp phích, poster|🖼️|墙上贴着新电影的海报。|Trên tường dán áp phích phim mới.
轰动|hōngdòng|v|gây chấn động||这条消息轰动了全国。|Tin này chấn động cả nước.
纪实|jìshí|v|ghi chép thực tế, tư liệu||这是一部纪实文学作品。|Đây là một tác phẩm văn học tư liệu.
剪辑|jiǎnjí|v|cắt dựng (phim)|🎬|他花了一周剪辑这段视频。|Anh ấy mất một tuần dựng đoạn video này.
揭晓|jiēxiǎo|v|công bố (kết quả)||比赛结果明天揭晓。|Mai công bố kết quả cuộc thi.
刊登|kāndēng|v|đăng (báo)|📰|报纸刊登了他的文章。|Báo đăng bài viết của anh ấy.
刊物|kānwù|d|tạp chí, ấn phẩm định kỳ||这是一份文学刊物。|Đây là một tạp chí văn học.
口碑|kǒubēi|d|tiếng tăm, truyền miệng||这家饭馆口碑很好。|Quán ăn này tiếng tăm rất tốt.
栏目|lánmù|d|chuyên mục||我最喜欢这个报纸的体育栏目。|Tôi thích nhất chuyên mục thể thao của báo này.
亮相|liàngxiàng|v|ra mắt, xuất hiện||这种新型汽车首次亮相。|Loại ô tô kiểu mới này lần đầu ra mắt.
媒介|méijiè|d|môi giới, vật trung gian||网络是重要的传播媒介。|Mạng là phương tiện truyền bá quan trọng.
内幕|nèimù|d|nội tình||记者揭开了事件的内幕。|Phóng viên hé lộ nội tình sự việc.
排行榜|páihángbǎng|d|bảng xếp hạng|📊|这首歌在排行榜上排第一。|Bài hát này đứng đầu bảng xếp hạng.
配音|pèiyīn|v|lồng tiếng|🎙️|她为动画片配音。|Cô ấy lồng tiếng cho phim hoạt hình.
披露|pīlù|v|tiết lộ, công bố||报纸披露了事故的原因。|Báo tiết lộ nguyên nhân vụ tai nạn.
片子|piānzi|d|bộ phim; tấm phim chụp||医生看了看他胸部的片子。|Bác sĩ xem phim chụp ngực của anh ấy.
片段|piànduàn|d|đoạn trích, mảnh||我看过这部电影的几个片段。|Tôi đã xem vài đoạn của phim này.
散布|sànbù|v|tung (tin), rải rác||有人在网上散布谣言。|Có người tung tin đồn trên mạng.
时事|shíshì|d|thời sự|📰|他每天都关心时事新闻。|Ngày nào ông cũng quan tâm tin thời sự.
实况|shíkuàng|d|tình hình thực tế, trực tiếp||电视台实况转播了比赛。|Đài truyền hình phát trực tiếp trận đấu.
事迹|shìjì|d|sự tích, thành tích||他的英雄事迹感动了大家。|Sự tích anh hùng của ông làm mọi người cảm động.
收视率|shōushìlǜ|d|tỷ suất người xem|📺|这个节目的收视率很高。|Chương trình này tỷ suất người xem rất cao.
头条|tóutiáo|d|tin trang nhất, tin nóng nhất|📰|这件事上了各大报纸的头条。|Việc này lên trang nhất các báo lớn.
投放|tóufàng|v|đưa ra (thị trường), thả||新产品已投放市场。|Sản phẩm mới đã đưa ra thị trường.
卫视|wèishì|d|truyền hình vệ tinh|📺|这个节目在湖南卫视播出。|Chương trình này phát trên đài vệ tinh Hồ Nam.
问世|wènshì|v|ra đời, ra mắt||这本书一问世就受到欢迎。|Cuốn sách này vừa ra đời đã được yêu thích.
影像|yǐngxiàng|d|hình ảnh, ghi hình||老影像记录了那段历史。|Thước phim cũ ghi lại đoạn lịch sử đó.
邮政|yóuzhèng|d|bưu chính|📮|他在邮政部门工作。|Anh ấy làm ở ngành bưu chính.
舆论|yúlùn|d|dư luận||这件事引起了舆论的关注。|Việc này được dư luận chú ý.
预告|yùgào|v|báo trước, trailer|📢|我看了这部电影的预告。|Tôi đã xem trailer phim này.
专栏|zhuānlán|d|chuyên mục||她在报纸上写专栏。|Cô ấy viết chuyên mục trên báo.
转播|zhuǎnbō|v|tiếp sóng||很多电视台转播了这场比赛。|Nhiều đài tiếp sóng trận này.
转载|zhuǎnzǎi|v|đăng lại||转载文章要写清楚作者的名字。|Đăng lại bài phải ghi rõ tên tác giả.
资讯|zīxùn|d|thông tin||手机可以随时看到最新资讯。|Điện thoại giúp xem tin mới nhất bất cứ lúc nào.
综艺|zōngyì|d|giải trí tổng hợp, tạp kỹ|📺|周末全家一起看综艺节目。|Cuối tuần cả nhà cùng xem chương trình giải trí.
# Thi đấu thể thao
靶子|bǎzi|d|bia (tập bắn)|🎯|他一箭射中了靶子。|Anh ấy bắn một mũi tên trúng bia.
比试|bǐshi|v|thi thố, so tài||你敢跟我比试一下吗？|Bạn dám thi thố với tôi không?
冲刺|chōngcì|v|nước rút|🏃|最后一百米，他开始冲刺。|Một trăm mét cuối, anh ấy bắt đầu bứt tốc.
冲浪|chōnglàng|v|lướt sóng|🏄|夏天他常去海边冲浪。|Mùa hè anh ấy hay ra biển lướt sóng.
出局|chūjú|v|bị loại||输了这场比赛，他们就出局了。|Thua trận này là họ bị loại.
登顶|dēngdǐng|v|lên đến đỉnh|🏔️|登山队今天早上成功登顶。|Đội leo núi sáng nay lên đỉnh thành công.
垫底|diàndǐ|v|xếp bét, đội sổ||我们队这次又垫底了。|Đội chúng tôi lần này lại đội sổ.
夺冠|duóguàn|v|giành chức vô địch|🏆|中国女排再次夺冠。|Bóng chuyền nữ Trung Quốc lại vô địch.
夺魁|duókuí|v|đoạt giải nhất||他在书法比赛中夺魁。|Anh ấy đoạt giải nhất cuộc thi thư pháp.
犯规|fànguī|v|phạm lỗi|🟨|他因为犯规被罚下场。|Anh ấy bị đuổi khỏi sân vì phạm lỗi.
负重|fùzhòng|v|mang vác nặng||士兵们负重跑了十公里。|Binh sĩ mang vác nặng chạy mười cây số.
攻势|gōngshì|d|thế tấn công||对方的攻势越来越猛。|Thế tấn công của đối phương ngày càng mạnh.
黑马|hēimǎ|d|ngựa ô, bất ngờ nổi lên|🐎|他是这次比赛的黑马。|Anh ấy là con ngựa ô của giải đấu này.
回合|huíhé|d|hiệp, vòng|🥊|他在第三回合打倒了对手。|Anh ấy hạ đối thủ ở hiệp ba.
火炬|huǒjù|d|ngọn đuốc|🔥|运动员把火炬高高举起。|Vận động viên giơ cao ngọn đuốc.
接力|jiēlì|v|tiếp sức|🏃|我们队赢了接力比赛。|Đội chúng tôi thắng cuộc thi chạy tiếp sức.
晋级|jìnjí|v|thăng hạng, vào vòng trong||我们队成功晋级决赛。|Đội chúng tôi vào chung kết thành công.
竞技|jìngjì|v|thi đấu||竞技体育需要刻苦训练。|Thể thao thi đấu cần khổ luyện.
举重|jǔzhòng|d|cử tạ|🏋️|他是一名举重运动员。|Anh ấy là vận động viên cử tạ.
角逐|juézhú|v|tranh đua||八支球队将角逐冠军。|Tám đội sẽ tranh chức vô địch.
看台|kàntái|d|khán đài|🏟️|看台上坐满了观众。|Khán đài chật kín khán giả.
啦啦队|lālāduì|d|đội cổ động|📣|啦啦队在场边跳舞。|Đội cổ động nhảy múa bên sân.
联赛|liánsài|d|giải đấu (league)|⚽|他在足球联赛中进了二十个球。|Anh ấy ghi hai mươi bàn ở giải bóng đá.
名次|míngcì|d|thứ hạng||比赛的名次还没公布。|Thứ hạng cuộc thi chưa công bố.
攀登|pāndēng|v|leo lên|🧗|他们正在攀登世界最高峰。|Họ đang leo đỉnh núi cao nhất thế giới.
起跑线|qǐpǎoxiàn|d|vạch xuất phát|🏁|选手们站在起跑线上。|Các vận động viên đứng ở vạch xuất phát.
潜水|qiánshuǐ|v|lặn|🤿|他喜欢去海边潜水。|Anh ấy thích ra biển lặn.
取胜|qǔshèng|v|giành thắng lợi||只有团结才能取胜。|Chỉ có đoàn kết mới thắng được.
全能|quánnéng|a|toàn năng||他获得了体操全能冠军。|Anh ấy giành vô địch toàn năng thể dục dụng cụ.
拳|quán|d|nắm đấm, quyền||他每天早上在公园打拳。|Sáng nào ông cũng tập quyền ở công viên.
拳击|quánjī|d|quyền Anh|🥊|他是一名拳击运动员。|Anh ấy là vận động viên quyền Anh.
赛|sài|v|thi, đua; hơn||他们俩要赛一赛谁跑得快。|Hai người họ muốn đua xem ai chạy nhanh.
赛车|sàichē|v|đua xe|🏎️|他从小就喜欢赛车。|Anh ấy từ nhỏ đã thích đua xe.
赛季|sàijì|d|mùa giải||这个赛季他进了十五个球。|Mùa giải này anh ấy ghi mười lăm bàn.
赛跑|sàipǎo|v|chạy đua|🏃|兔子和乌龟赛跑，谁赢了？|Thỏ và rùa chạy thi, ai thắng?
上半场|shàngbànchǎng|d|hiệp một|⚽|上半场的比分是二比一。|Tỷ số hiệp một là hai một.
上场|shàngchǎng|v|ra sân, lên sân khấu||教练让他第一个上场。|Huấn luyện viên cho anh ấy ra sân đầu tiên.
申办|shēnbàn|v|xin đăng cai||几座城市都在申办全国运动会。|Mấy thành phố đều xin đăng cai đại hội thể thao toàn quốc.
胜出|shèngchū|v|thắng, vượt lên||他在选举中胜出。|Ông thắng trong cuộc bầu cử.
胜负|shèngfù|d|thắng thua||比赛胜负还很难说。|Thắng thua trận đấu còn khó nói.
失利|shīlì|v|thua trận, thất bại||我们队在这场比赛中失利了。|Đội chúng tôi thất bại trong trận này.
太极|tàijí|d|thái cực (quyền)|☯️|爷爷每天早上打太极。|Sáng nào ông cũng tập thái cực.
体能|tǐnéng|d|thể lực||足球运动员需要很好的体能。|Cầu thủ bóng đá cần thể lực rất tốt.
替补|tìbǔ|v|dự bị||他是球队的替补队员。|Anh ấy là cầu thủ dự bị của đội.
跳伞|tiàosǎn|v|nhảy dù|🪂|他第一次跳伞时非常害怕。|Lần đầu nhảy dù anh ấy rất sợ.
下半场|xiàbànchǎng|d|hiệp hai|⚽|下半场我们进了三个球。|Hiệp hai chúng tôi ghi ba bàn.
赢家|yíngjiā|d|người thắng|🏆|谁是最后的赢家？|Ai là người thắng cuối cùng?
预赛|yùsài|v|vòng loại||他在预赛中得了第一。|Anh ấy đứng nhất vòng loại.
阵容|zhènróng|d|đội hình||这支球队阵容强大。|Đội bóng này đội hình mạnh.
主力|zhǔlì|d|chủ lực||他是球队的主力队员。|Anh ấy là cầu thủ chủ lực của đội.
助威|zhùwēi|v|cổ vũ|📣|同学们来给他加油助威。|Các bạn đến cổ vũ cho cậu ấy.
# Vui chơi giải trí
八卦|bāguà|d|chuyện phiếm, tin đồn giải trí||她最喜欢聊明星八卦。|Cô ấy thích nhất là tám chuyện ngôi sao.
颁奖|bānjiǎng|v|trao giải|🏆|颁奖仪式马上就要开始了。|Lễ trao giải sắp bắt đầu rồi.
爆满|bàomǎn|v|chật kín (khán giả)||演唱会场场爆满。|Buổi hòa nhạc nào cũng chật kín.
避暑|bìshǔ|v|nghỉ mát, tránh nóng|🏞️|夏天我们去山里避暑。|Mùa hè chúng tôi lên núi tránh nóng.
吃喝玩乐|chī-hē-wán-lè|e|ăn chơi hưởng lạc||他整天只知道吃喝玩乐。|Anh ta cả ngày chỉ biết ăn chơi.
抽签|chōuqiān|v|rút thăm, bốc thăm|🎟️|比赛顺序由抽签决定。|Thứ tự thi đấu do bốc thăm quyết định.
打赌|dǎdǔ|v|cá cược|🤞|我敢打赌，他一定会来。|Tôi dám cá là anh ấy nhất định đến.
赌|dǔ|v|đánh bạc, cược|🎰|他把工资都赌光了。|Anh ta cờ bạc hết sạch lương.
对弈|duìyì|v|đánh cờ với nhau|♟️|两位老人在树下对弈。|Hai cụ già đánh cờ dưới gốc cây.
恶作剧|èzuòjù|v|trò chơi khăm|🤡|这只是孩子们的恶作剧。|Đây chỉ là trò chơi khăm của bọn trẻ.
粉丝|fěnsī|d|người hâm mộ, fan; miến||这位歌手有几百万粉丝。|Ca sĩ này có mấy triệu người hâm mộ.
风筝|fēngzheng|d|cái diều|🪁|孩子们在草地上放风筝。|Bọn trẻ thả diều trên bãi cỏ.
搞笑|gǎoxiào|v|hài hước, gây cười|😂|这个节目太搞笑了。|Chương trình này hài quá.
过瘾|guòyǐn|a|đã, sướng||今天的球赛看得真过瘾。|Trận bóng hôm nay xem đã thật.
喝彩|hècǎi|v|reo hò, cổ vũ|👏|观众为他的表演大声喝彩。|Khán giả reo hò cho màn diễn của anh ấy.
滑梯|huátī|d|cầu trượt|🛝|孩子们排队玩滑梯。|Bọn trẻ xếp hàng chơi cầu trượt.
火爆|huǒbào|a|cực hot, sôi động|🔥|这家餐厅生意火爆。|Nhà hàng này làm ăn cực đông khách.
嘉年华|jiāniánhuá|d|lễ hội hóa trang, carnival|🎡|海边正在举行音乐嘉年华。|Bên biển đang có lễ hội âm nhạc.
奖杯|jiǎngbēi|d|cúp|🏆|冠军高高举起了奖杯。|Nhà vô địch giơ cao chiếc cúp.
奖项|jiǎngxiàng|d|giải thưởng|🏅|这部电影获得了多个奖项。|Bộ phim này giành nhiều giải thưởng.
郊游|jiāoyóu|v|đi chơi ngoại ô, dã ngoại|🧺|春天到了，学校组织学生郊游。|Xuân đến, trường tổ chức cho học sinh dã ngoại.
惊险|jīngxiǎn|a|mạo hiểm, gay cấn||飞机上的一幕十分惊险。|Cảnh trên máy bay vô cùng hú vía.
绝技|juéjì|d|tuyệt kỹ||老艺人表演了自己的绝技。|Nghệ nhân già biểu diễn tuyệt kỹ của mình.
卡通|kǎtōng|d|hoạt hình|🐭|孩子的书包上有卡通图案。|Trên cặp của bé có hình hoạt hình.
狂欢|kuánghuān|v|cuồng hoan, tiệc tùng|🎉|人们在街上狂欢了一夜。|Mọi người tiệc tùng trên phố suốt đêm.
乐园|lèyuán|d|công viên giải trí, chốn vui|🎢|这里是孩子们的乐园。|Đây là thiên đường của trẻ nhỏ.
联欢|liánhuān|v|liên hoan||元旦晚上我们班举行联欢会。|Tối Tết dương lịch lớp tôi tổ chức liên hoan.
露营|lùyíng|v|cắm trại|🏕️|周末全家去山里露营。|Cuối tuần cả nhà lên núi cắm trại.
麻将|májiàng|d|mạt chược|🀄|奶奶喜欢跟朋友打麻将。|Bà thích đánh mạt chược với bạn.
漫游|mànyóu|v|ngao du; chuyển vùng||他梦想漫游全世界。|Anh ấy mơ ngao du khắp thế giới.
谜语|míyǔ|d|câu đố|❓|元宵节大家一起猜谜语。|Tết Nguyên tiêu mọi người cùng đoán câu đố.
魔术|móshù|d|ảo thuật|🎩|他给孩子们表演魔术。|Anh ấy biểu diễn ảo thuật cho bọn trẻ.
木偶|mù'ǒu|d|con rối gỗ|🎎|孩子们爱看木偶戏。|Bọn trẻ thích xem múa rối.
漂流|piāoliú|v|trôi dạt; chèo thuyền vượt thác|🛶|夏天我们去山里漂流。|Mùa hè chúng tôi đi chèo thuyền vượt thác.
扑克|pūkè|d|bài tây|🃏|晚上几个朋友一起打扑克。|Tối mấy người bạn cùng chơi bài.
热潮|rècháo|d|cơn sốt, cao trào||最近出现了学汉语的热潮。|Gần đây có cơn sốt học tiếng Trung.
人气|rénqì|d|độ nổi tiếng, được yêu thích||这家小店人气很旺。|Tiệm nhỏ này rất được yêu thích.
入场|rùchǎng|v|vào cửa, vào sân||观众请排队入场。|Khán giả xin xếp hàng vào.
入场券|rùchǎngquàn|d|vé vào cửa|🎫|没有入场券不能进去。|Không có vé thì không vào được.
沙龙|shālóng|d|buổi giao lưu, salon||周末有一个文学沙龙。|Cuối tuần có buổi giao lưu văn học.
盛会|shènghuì|d|thịnh hội||这是全世界的体育盛会。|Đây là ngày hội thể thao của toàn thế giới.
盛行|shèngxíng|v|thịnh hành||这种舞蹈在南方很盛行。|Điệu múa này rất thịnh hành ở miền Nam.
探险|tànxiǎn|v|thám hiểm|🧭|他们去沙漠探险。|Họ đi thám hiểm sa mạc.
提名|tímíng|v|đề cử||这部电影获得了三项提名。|Phim này được ba đề cử.
徒步|túbù|f|đi bộ (đường dài)|🥾|他们徒步穿越了沙漠。|Họ đi bộ xuyên sa mạc.
玩耍|wánshuǎ|v|vui chơi|🤸|孩子们在公园里玩耍。|Bọn trẻ vui chơi trong công viên.
围观|wéiguān|v|xúm lại xem||路上发生事故，很多人围观。|Trên đường có tai nạn, nhiều người xúm xem.
温泉|wēnquán|d|suối nước nóng|♨️|冬天泡温泉真舒服。|Mùa đông ngâm suối nước nóng thật thích.
消遣|xiāoqiǎn|v|tiêu khiển||看小说是她的消遣。|Đọc tiểu thuyết là thú tiêu khiển của cô ấy.
野餐|yěcān|v|dã ngoại ăn ngoài trời|🧺|周末我们去河边野餐。|Cuối tuần chúng tôi ra bờ sông ăn picnic.
杂技|zájì|d|xiếc, tạp kỹ|🤹|孩子们最喜欢看杂技表演。|Bọn trẻ thích nhất xem xiếc.
追捧|zhuīpěng|v|săn đón, hâm mộ||这款手机受到年轻人的追捧。|Mẫu điện thoại này được giới trẻ săn đón.
捉迷藏|zhuōmícáng|e|trốn tìm|🙈|孩子们在院子里捉迷藏。|Bọn trẻ chơi trốn tìm trong sân.
# Tiền tệ và đầu tư
暴利|bàolì|d|lãi kếch xù||他靠卖假药获取暴利。|Hắn kiếm lãi kếch xù nhờ bán thuốc giả.
本钱|běnqián|d|vốn||做生意需要本钱。|Làm ăn cần có vốn.
贬值|biǎnzhí|v|mất giá||货币贬值使物价上涨。|Tiền mất giá khiến vật giá leo thang.
飙升|biāoshēng|v|tăng vọt|🚀|石油价格在一周内飙升。|Giá dầu tăng vọt trong một tuần.
拨款|bōkuǎn|v|cấp kinh phí||政府拨款修建了这所学校。|Chính phủ cấp kinh phí xây ngôi trường này.
波动|bōdòng|v|dao động, biến động|📈|最近物价波动很大。|Gần đây giá cả biến động lớn.
不动产|búdòngchǎn|d|bất động sản|🏠|他名下有两处不动产。|Anh ấy đứng tên hai bất động sản.
不景气|bùjǐngqì|a|ế ẩm, đình trệ|📉|今年经济不景气，工作很难找。|Năm nay kinh tế đình trệ, khó tìm việc.
财经|cáijīng|d|tài chính kinh tế|💹|爸爸每天看财经新闻。|Bố ngày nào cũng xem tin tài chính kinh tế.
财力|cáilì|d|tiềm lực tài chính||建大桥需要巨大的财力。|Xây cầu lớn cần tiềm lực tài chính khổng lồ.
差额|chā'é|d|khoản chênh lệch||请补交十元的差额。|Xin nộp bù khoản chênh lệch mười tệ.
偿还|chánghuán|v|hoàn trả (nợ)||他用十年偿还了所有债务。|Anh ấy mất mười năm trả hết mọi khoản nợ.
钞票|chāopiào|d|tiền giấy|💵|他数了数手里的钞票。|Anh ấy đếm lại xấp tiền trong tay.
赤字|chìzì|d|thâm hụt|📉|今年的财政出现了赤字。|Tài chính năm nay bị thâm hụt.
筹|chóu|v|gom góp, xoay (tiền)||他到处筹钱给孩子治病。|Anh ấy chạy khắp nơi gom tiền chữa bệnh cho con.
筹措|chóucuò|v|xoay xở (vốn)||公司正在筹措资金。|Công ty đang xoay xở vốn.
筹集|chóují|v|quyên góp, huy động||大家为灾区筹集了一百万元。|Mọi người quyên góp một triệu tệ cho vùng thiên tai.
出资|chūzī|v|bỏ vốn||这座图书馆由他个人出资修建。|Thư viện này do cá nhân ông bỏ tiền xây.
储备|chǔbèi|v|dự trữ||国家储备了足够的粮食。|Nhà nước đã dự trữ đủ lương thực.
存折|cúnzhé|d|sổ tiết kiệm|📒|奶奶把存折交给了爸爸。|Bà đưa sổ tiết kiệm cho bố.
低迷|dīmí|a|ảm đạm, trì trệ||股市连续几个月低迷。|Thị trường chứng khoán ảm đạm mấy tháng liền.
抵押|dǐyā|v|thế chấp||他用房子做抵押向银行借钱。|Anh ấy thế chấp nhà vay tiền ngân hàng.
跌幅|diēfú|d|mức giảm|📉|这只股票今天跌幅最大。|Cổ phiếu này hôm nay giảm mạnh nhất.
兑|duì|v|đổi (tiền), pha||我想兑一些美元。|Tôi muốn đổi ít đô la.
兑换|duìhuàn|v|quy đổi, đổi tiền|💱|机场可以兑换外币。|Ở sân bay có thể đổi ngoại tệ.
额度|édù|d|hạn mức|💳|这张信用卡的额度是一万元。|Hạn mức thẻ tín dụng này là một vạn tệ.
发财|fācái|v|phát tài|💰|恭喜发财！|Cung hỉ phát tài!
返还|fǎnhuán|v|hoàn trả||租车公司已经返还了押金。|Công ty cho thuê xe đã hoàn lại tiền cọc.
房地产|fángdìchǎn|d|bất động sản|🏘️|近几年房地产市场不太好。|Mấy năm gần đây thị trường bất động sản không tốt lắm.
分红|fēnhóng|v|chia lợi nhuận, cổ tức||公司年底给员工分红。|Cuối năm công ty chia lợi nhuận cho nhân viên.
份额|fèn'é|d|thị phần, phần||这个品牌占了三成市场份额。|Thương hiệu này chiếm ba phần mười thị phần.
浮动|fúdòng|v|trôi nổi, dao động||汇率每天都在浮动。|Tỷ giá ngày nào cũng dao động.
复苏|fùsū|v|hồi phục, hồi sinh||经济正在慢慢复苏。|Kinh tế đang dần hồi phục.
高涨|gāozhǎng|v|tăng cao, dâng cao||大家的热情十分高涨。|Nhiệt tình của mọi người dâng rất cao.
供求|gōngqiú|d|cung cầu||价格由供求关系决定。|Giá do quan hệ cung cầu quyết định.
供需|gōngxū|d|cung và cầu||市场供需基本平衡。|Cung cầu thị trường cơ bản cân bằng.
股东|gǔdōng|d|cổ đông||公司召开了股东大会。|Công ty họp đại hội cổ đông.
股份|gǔfèn|d|cổ phần||他拥有公司三成的股份。|Ông nắm ba phần mười cổ phần công ty.
股民|gǔmín|d|người chơi chứng khoán|📈|股票价格下跌，股民们很着急。|Giá cổ phiếu giảm, người chơi chứng khoán rất sốt ruột.
挂失|guàshī|v|báo mất (thẻ, giấy tờ)||银行卡丢了要马上挂失。|Mất thẻ ngân hàng phải báo mất ngay.
关税|guānshuì|d|thuế quan||两国决定降低关税。|Hai nước quyết định giảm thuế quan.
行情|hángqíng|d|giá cả thị trường||最近黄金的行情不错。|Gần đây giá vàng khá tốt.
耗费|hàofèi|v|hao phí||这项工程耗费了大量资金。|Công trình này hao tốn lượng vốn lớn.
合资|hézī|v|liên doanh||这是一家中外合资企业。|Đây là doanh nghiệp liên doanh Trung Quốc và nước ngoài.
红利|hónglì|d|cổ tức, lợi ích||股东们分到了红利。|Các cổ đông được chia cổ tức.
划不来|huábulái|a|không đáng, không bõ||花这么多钱买它，划不来。|Bỏ ngần ấy tiền mua nó, không đáng.
划得来|huádelái|a|đáng, bõ||花一百块学会游泳，划得来。|Bỏ một trăm tệ học được bơi, đáng lắm.
划算|huásuàn|v|có lợi, hời||两件一起买更划算。|Mua hai cái cùng lúc hời hơn.
环比|huánbǐ|v|so với kỳ liền trước||本月销量环比增长百分之五。|Doanh số tháng này tăng 5% so với tháng trước.
回落|huíluò|v|giảm trở lại||蔬菜价格开始回落。|Giá rau bắt đầu giảm lại.
回升|huíshēng|v|tăng trở lại||明天气温将会回升。|Ngày mai nhiệt độ sẽ tăng trở lại.
活期|huóqī|a|không kỳ hạn (tiền gửi)||这笔钱我存了活期。|Khoản tiền này tôi gửi không kỳ hạn.
积蓄|jīxù|v|tiền dành dụm||他用积蓄买了一辆车。|Anh ấy dùng tiền dành dụm mua một chiếc xe.
积攒|jīzǎn|v|dành dụm, gom góp||孩子把零花钱积攒起来。|Đứa bé dành dụm tiền tiêu vặt.
集资|jízī|v|góp vốn||大家集资修了一条路。|Mọi người góp vốn làm một con đường.
减免|jiǎnmiǎn|v|miễn giảm||贫困学生可以减免学费。|Học sinh nghèo được miễn giảm học phí.
交付|jiāofù|v|bàn giao, giao trả||这批产品将于月底交付。|Lô hàng này sẽ giao vào cuối tháng.
交纳|jiāonà|v|nộp||请按时交纳水电费。|Hãy nộp tiền điện nước đúng hạn.
缴|jiǎo|v|nộp||他忘了缴电费，结果停电了。|Anh ấy quên nộp tiền điện nên bị cắt điện.
缴纳|jiǎonà|v|nộp (thuế, phí)||公民应当依法缴纳税款。|Công dân phải nộp thuế theo luật.
结算|jiésuàn|v|thanh toán, quyết toán||货款每月结算一次。|Tiền hàng mỗi tháng quyết toán một lần.
借条|jiètiáo|d|giấy vay nợ|📝|他借钱时写了一张借条。|Khi vay tiền anh ấy viết giấy nợ.
紧缩|jǐnsuō|v|thắt chặt||公司不得不紧缩开支。|Công ty buộc phải thắt chặt chi tiêu.
经费|jīngfèi|d|kinh phí||研究项目的经费不够了。|Kinh phí dự án nghiên cứu không đủ nữa.
巨头|jùtóu|d|ông lớn, trùm||几家科技巨头参加了会议。|Mấy ông lớn công nghệ dự hội nghị.
开销|kāixiāo|v|chi tiêu||在大城市生活开销很大。|Sống ở thành phố lớn chi tiêu rất tốn.
开支|kāizhī|d|khoản chi||我们要减少不必要的开支。|Ta phải giảm khoản chi không cần thiết.
扣除|kòuchú|v|khấu trừ||扣除税款，他每月拿八千元。|Trừ thuế, mỗi tháng anh ấy nhận tám nghìn.
款项|kuǎnxiàng|d|khoản tiền||这笔款项用来修学校。|Khoản tiền này dùng để sửa trường.
亏本|kuīběn|v|lỗ vốn||这笔生意亏本了。|Vụ làm ăn này lỗ vốn rồi.
阔绰|kuòchuò|a|hào phóng, xa xỉ||他花钱很阔绰。|Anh ấy tiêu tiền rất hào phóng.
拉动|lādòng|v|thúc đẩy, kéo theo||旅游业拉动了当地经济。|Du lịch thúc đẩy kinh tế địa phương.
利率|lìlǜ|d|lãi suất|🏦|银行降低了贷款利率。|Ngân hàng đã hạ lãi suất vay.
廉价|liánjià|a|giá rẻ||工厂需要大量廉价劳动力。|Nhà máy cần nhiều lao động giá rẻ.
垄断|lǒngduàn|v|độc quyền||一家公司垄断了整个市场。|Một công ty độc chiếm cả thị trường.
民营|mínyíng|a|tư doanh||民营企业发展得很快。|Doanh nghiệp tư nhân phát triển rất nhanh.
纳税|nàshuì|v|nộp thuế||纳税是每个公民的责任。|Nộp thuế là trách nhiệm của mỗi công dân.
内需|nèixū|d|nhu cầu trong nước||政府采取措施扩大内需。|Chính phủ có biện pháp kích cầu trong nước.
年薪|niánxīn|d|lương năm||他的年薪超过五十万。|Lương năm của anh ấy hơn năm mươi vạn.
攀升|pānshēng|v|leo thang, tăng||石油价格持续攀升。|Giá dầu liên tục leo thang.
票房|piàofáng|d|doanh thu phòng vé|🎟️|这部电影票房超过十亿。|Phim này doanh thu phòng vé vượt một tỷ.
贫穷|pínqióng|a|nghèo khó||他出生在一个贫穷的家庭。|Anh ấy sinh ra trong gia đình nghèo.
平价|píngjià|v|giá bình dân||这是一家平价超市。|Đây là siêu thị giá bình dân.
钱财|qiáncái|d|tiền của||他把钱财看得很轻。|Ông coi nhẹ tiền của.
欠条|qiàntiáo|d|giấy nợ|🧾|他给我写了一张欠条。|Anh ấy viết cho tôi một giấy nợ.
融资|róngzī|v|gọi vốn, huy động vốn||这家公司成功融资一亿元。|Công ty này gọi vốn thành công một trăm triệu tệ.
上调|shàngtiáo|v|điều chỉnh tăng|📈|石油价格明天将上调。|Giá xăng ngày mai sẽ tăng.
身价|shēnjià|d|giá trị (người), tài sản||这位明星的身价很高。|Ngôi sao này cát-xê rất cao.
审计|shěnjì|v|kiểm toán||公司每年都要进行审计。|Công ty năm nào cũng phải kiểm toán.
升值|shēngzhí|v|tăng giá trị||这套房子几年来升值了不少。|Căn nhà này mấy năm nay tăng giá nhiều.
实体|shítǐ|d|thực thể, (cửa hàng) vật lý||网购影响了实体店的生意。|Mua hàng mạng ảnh hưởng cửa hàng thật.
市场经济|shìchǎng jīngjì|e|kinh tế thị trường||中国实行社会主义市场经济。|Trung Quốc thực hiện kinh tế thị trường xã hội chủ nghĩa.
市值|shìzhí|d|giá trị thị trường, vốn hóa||这家公司的市值超过千亿。|Vốn hóa công ty này vượt trăm tỷ.
收据|shōujù|d|biên lai, giấy thu tiền|🧾|付款后请拿好收据。|Trả tiền xong xin giữ biên lai.
收支|shōuzhī|d|thu chi||公司的收支基本平衡。|Thu chi công ty cơ bản cân bằng.
手头|shǒutóu|d|trong tay, tiền nong||我最近手头有点儿紧。|Dạo này tôi hơi kẹt tiền.
首付|shǒufù|d|trả trước (lần đầu)||买这套房子首付要六十万。|Mua căn nhà này phải trả trước sáu trăm nghìn tệ.
受益|shòuyì|v|được lợi||这项政策使农民受益。|Chính sách này làm nông dân được lợi.
赎|shú|v|chuộc||他把手表赎了回来。|Anh ấy chuộc lại cái đồng hồ.
衰退|shuāituì|v|suy thoái, suy giảm||全球经济出现了衰退。|Kinh tế toàn cầu bị suy thoái.
税收|shuìshōu|d|thuế, nguồn thu thuế||税收是国家的重要收入。|Thuế là nguồn thu quan trọng của nhà nước.
税务|shuìwù|d|thuế vụ||他在税务部门上班。|Anh ấy làm ở ngành thuế.
顺差|shùnchā|d|xuất siêu, thặng dư||今年的贸易顺差继续扩大。|Thặng dư thương mại năm nay tiếp tục tăng.
私营|sīyíng|a|tư doanh||这是一家私营企业。|Đây là một doanh nghiệp tư nhân.
私有|sīyǒu|v|tư hữu||这片海滩是私有的。|Bãi biển này thuộc sở hữu tư nhân.
算账|suànzhàng|v|tính sổ; tính nợ||老板娘正在算账。|Bà chủ đang tính sổ.
掏腰包|tāo yāobāo|e|móc hầu bao|👛|这顿饭由老板掏腰包。|Bữa này do sếp móc hầu bao.
通货膨胀|tōnghuò péngzhàng|e|lạm phát|📈|通货膨胀使人们的钱变少了。|Lạm phát khiến tiền của mọi người ít đi.
同比|tóngbǐ|v|so với cùng kỳ||出口同比增长百分之十。|Xuất khẩu tăng 10% so với cùng kỳ.
投机|tóujī|a|đầu cơ; hợp ý||他靠投机赚了一笔钱。|Anh ta kiếm được một khoản nhờ đầu cơ.
透支|tòuzhī|v|thấu chi; vắt kiệt||长期熬夜会透支健康。|Thức khuya lâu dài sẽ vắt kiệt sức khỏe.
拖欠|tuōqiàn|v|nợ dây dưa||老板拖欠了工人的工资。|Ông chủ nợ lương công nhân.
外币|wàibì|d|ngoại tệ|💵|这里不能用外币付款。|Ở đây không thanh toán bằng ngoại tệ được.
外汇|wàihuì|d|ngoại hối|💱|出口为国家带来了外汇。|Xuất khẩu mang lại ngoại hối cho đất nước.
外贸|wàimào|d|ngoại thương||他做外贸生意。|Anh ấy làm ngoại thương.
外资|wàizī|d|vốn nước ngoài||这个地区吸引了大量外资。|Khu vực này thu hút nhiều vốn nước ngoài.
物力|wùlì|d|vật lực||这项工程花了大量人力物力。|Công trình này tốn nhiều nhân lực vật lực.
下跌|xiàdiē|v|giảm giá, sụt|📉|股票价格连续三天下跌。|Giá cổ phiếu giảm ba ngày liền.
下滑|xiàhuá|v|trượt xuống, giảm sút||公司的利润不断下滑。|Lợi nhuận công ty liên tục giảm.
下调|xiàtiáo|v|điều chỉnh giảm||银行下调了贷款利率。|Ngân hàng hạ lãi suất vay.
萧条|xiāotiáo|a|tiêu điều, đình đốn||经济萧条，很多商店关了门。|Kinh tế đình đốn, nhiều cửa hàng đóng cửa.
小费|xiǎofèi|d|tiền boa|💵|在中国吃饭一般不用给小费。|Ở Trung Quốc ăn uống thường không cần boa.
效益|xiàoyì|d|hiệu quả, lợi ích (kinh tế)||今年公司的效益很好。|Năm nay công ty làm ăn hiệu quả.
信贷|xìndài|d|tín dụng||银行为小企业提供信贷。|Ngân hàng cấp tín dụng cho doanh nghiệp nhỏ.
盈利|yínglì|d|có lãi, lợi nhuận|💹|公司去年开始盈利。|Công ty bắt đầu có lãi từ năm ngoái.
营利|yínglì|v|mưu lợi, vì lợi nhuận||学校不是以营利为目的的。|Trường học không vì mục đích lợi nhuận.
硬币|yìngbì|d|tiền xu|🪙|他往机器里投了一枚硬币。|Anh ấy bỏ một đồng xu vào máy.
预算|yùsuàn|d|dự toán, ngân sách||这次旅行的预算是五千元。|Ngân sách chuyến đi này là năm nghìn tệ.
攒|zǎn|v|tích cóp|🐷|她攒了三年钱才买了电脑。|Cô ấy tích cóp ba năm mới mua được máy tính.
赞助|zànzhù|v|tài trợ|🤝|几家公司赞助了这次比赛。|Mấy công ty tài trợ cuộc thi này.
造价|zàojià|d|giá thành xây dựng||这座大桥造价很高。|Giá thành cây cầu này rất cao.
增收|zēngshōu|v|tăng thu nhập||种水果帮助农民增收。|Trồng cây ăn quả giúp nông dân tăng thu nhập.
增速|zēngsù|v|tốc độ tăng||今年经济增速放慢了。|Tốc độ tăng trưởng kinh tế năm nay chậm lại.
增值|zēngzhí|v|tăng giá trị||房子不一定会增值。|Nhà chưa chắc đã tăng giá.
债|zhài|d|nợ||他终于还清了所有的债。|Cuối cùng anh ấy đã trả hết nợ.
债券|zhàiquàn|d|trái phiếu||他用存款买了一些债券。|Ông dùng tiền tiết kiệm mua ít trái phiếu.
债务|zhàiwù|d|khoản nợ||公司背着巨大的债务。|Công ty gánh món nợ khổng lồ.
涨幅|zhǎngfú|d|mức tăng|📈|今年房价涨幅不大。|Năm nay giá nhà tăng không nhiều.
折合|zhéhé|v|quy đổi, tương đương||一百美元折合多少人民币？|Một trăm đô la quy ra bao nhiêu nhân dân tệ?
征收|zhēngshōu|v|trưng thu, thu (thuế)||政府对香烟征收高税。|Chính phủ đánh thuế cao vào thuốc lá.
证券|zhèngquàn|d|chứng khoán||他在一家证券公司工作。|Anh ấy làm ở công ty chứng khoán.
支票|zhīpiào|d|séc||他开了一张一万元的支票。|Ông viết tấm séc một vạn tệ.
值钱|zhíqián|a|đáng tiền||这幅画非常值钱。|Bức tranh này rất đáng tiền.
纸币|zhǐbì|d|tiền giấy|💵|现在用纸币的人越来越少。|Giờ người dùng tiền giấy ngày càng ít.
指数|zhǐshù|d|chỉ số|📊|今天的空气污染指数很高。|Chỉ số ô nhiễm không khí hôm nay rất cao.
致富|zhìfù|v|làm giàu|💰|勤劳可以致富。|Cần cù có thể làm giàu.
周转|zhōuzhuǎn|v|xoay vòng vốn||公司的资金周转不开。|Công ty không xoay vòng được vốn.
资助|zīzhù|v|tài trợ, chu cấp||他资助了十名贫困学生。|Ông chu cấp cho mười học sinh nghèo.
自费|zìfèi|v|tự túc kinh phí||他自费去国外留学。|Anh ấy đi du học tự túc.
走势|zǒushì|d|xu thế, xu hướng|📈|专家分析了股市的走势。|Chuyên gia phân tích xu hướng chứng khoán.
租赁|zūlìn|v|cho thuê, thuê||这家公司租赁汽车。|Công ty này cho thuê ô tô.
# Buôn bán và sản xuất
并购|bìnggòu|v|mua lại và sáp nhập||这家公司并购了三家小企业。|Công ty này mua lại và sáp nhập ba doanh nghiệp nhỏ.
采矿|cǎikuàng|v|khai thác mỏ|⛏️|这里的居民主要靠采矿生活。|Cư dân ở đây chủ yếu sống bằng nghề khai mỏ.
产业链|chǎnyèliàn|d|chuỗi ngành nghề||当地形成了完整的茶叶产业链。|Địa phương đã hình thành chuỗi ngành chè hoàn chỉnh.
产值|chǎnzhí|d|giá trị sản lượng||今年的工业产值增长了一成。|Giá trị sản lượng công nghiệp năm nay tăng một phần mười.
车间|chējiān|d|phân xưởng|🏭|这个车间有两百名工人。|Phân xưởng này có hai trăm công nhân.
成品|chéngpǐn|d|thành phẩm||这些成品明天就要送走。|Số thành phẩm này mai phải chuyển đi.
承包|chéngbāo|v|nhận thầu, nhận khoán||他承包了一大片土地。|Anh ấy nhận khoán một mảnh đất lớn.
承接|chéngjiē|v|nhận (việc, đơn hàng)||我们公司承接各种婚礼活动。|Công ty chúng tôi nhận tổ chức các loại tiệc cưới.
出厂|chūchǎng|v|xuất xưởng||产品出厂前都要检查。|Sản phẩm trước khi xuất xưởng đều phải kiểm tra.
橱窗|chúchuāng|d|tủ kính trưng bày|🛍️|橱窗里摆着最新的皮鞋。|Trong tủ kính bày giày da mới nhất.
次品|cìpǐn|d|hàng lỗi||这批货里有不少次品。|Trong lô hàng này có không ít hàng lỗi.
存货|cúnhuò|v|hàng tồn||店里的存货不多了。|Hàng tồn trong cửa hàng không còn nhiều.
大宗|dàzōng|a|số lượng lớn (hàng)||公司做的是大宗商品贸易。|Công ty buôn bán hàng hóa số lượng lớn.
单价|dānjià|d|đơn giá|🏷️|这种苹果的单价是五元。|Đơn giá loại táo này là năm tệ.
淡季|dànjì|d|mùa thấp điểm||旅游淡季机票很便宜。|Mùa du lịch thấp điểm vé máy bay rất rẻ.
订购|dìnggòu|v|đặt mua||学校订购了五十台电脑。|Trường đặt mua năm mươi máy tính.
定金|dìngjīn|d|tiền đặt cọc|💴|买车要先付两万定金。|Mua xe phải trả trước hai vạn tiền cọc.
定做|dìngzuò|v|đặt làm||这套西装是定做的。|Bộ vest này là đặt may.
兜售|dōushòu|v|bán rong, chào mời||有人在景区门口兜售纪念品。|Có người bán rong đồ lưu niệm ở cổng khu du lịch.
贩卖|fànmài|v|buôn bán||贩卖野生动物是违法的。|Buôn bán động vật hoang dã là phạm pháp.
仿制|fǎngzhì|v|làm nhái||这个古董是后人仿制的。|Món đồ cổ này do người đời sau làm nhái.
纺织|fǎngzhī|v|dệt may|🧵|这座城市的纺织业很发达。|Ngành dệt may của thành phố này rất phát triển.
供应链|gōngyìngliàn|d|chuỗi cung ứng||这次灾害影响了全球供应链。|Thiên tai lần này ảnh hưởng chuỗi cung ứng toàn cầu.
光顾|guānggù|v|ghé mua (khách)||欢迎光顾本店！|Hoan nghênh quý khách ghé cửa hàng!
柜台|guìtái|d|quầy hàng||请到三号柜台付款。|Mời đến quầy số ba thanh toán.
合伙|héhuǒ|v|hùn vốn, chung vốn||他和朋友合伙开了一家餐厅。|Anh ấy hùn vốn với bạn mở một nhà hàng.
加盟|jiāméng|v|gia nhập, nhượng quyền||几位名演员加盟了这部电影。|Mấy diễn viên nổi tiếng tham gia bộ phim này.
价位|jiàwèi|d|mức giá||您想买什么价位的手机？|Quý khách muốn mua điện thoại tầm giá nào?
剪彩|jiǎncǎi|v|cắt băng khánh thành|🎀|市长为新商场剪彩。|Thị trưởng cắt băng khánh thành trung tâm thương mại mới.
精品|jīngpǐn|d|hàng tinh phẩm||这家商店专卖精品服装。|Cửa hàng này chuyên bán quần áo cao cấp.
开办|kāibàn|v|mở, thành lập||他在家乡开办了一所学校。|Ông mở một trường học ở quê.
开发商|kāifāshāng|d|chủ đầu tư||开发商在这里建了一个小区。|Chủ đầu tư xây một khu chung cư ở đây.
开张|kāizhāng|v|khai trương|🎊|新饭店今天开张。|Quán ăn mới hôm nay khai trương.
库存|kùcún|d|tồn kho|📦|这款鞋已经没有库存了。|Mẫu giày này đã hết hàng tồn.
老字号|lǎozìhao|d|cửa hiệu lâu đời||这家药店是百年老字号。|Hiệu thuốc này là thương hiệu trăm năm.
礼品|lǐpǐn|d|quà tặng|🎁|商店为顾客准备了小礼品。|Cửa hàng chuẩn bị quà nhỏ cho khách.
连锁|liánsuǒ|a|chuỗi, dây chuyền||这是一家连锁超市。|Đây là một siêu thị thuộc chuỗi.
零售|língshòu|v|bán lẻ||这家公司既做批发也做零售。|Công ty này vừa bán buôn vừa bán lẻ.
拍卖|pāimài|v|đấu giá|🔨|这幅画将在下周拍卖。|Bức tranh này tuần sau sẽ đấu giá.
批发|pīfā|v|bán buôn||这个市场专门批发服装。|Chợ này chuyên bán buôn quần áo.
倾销|qīngxiāo|v|bán phá giá||外国商品低价倾销到国内。|Hàng nước ngoài bán phá giá vào trong nước.
热销|rèxiāo|v|bán chạy||这款空调夏天非常热销。|Mẫu điều hòa này mùa hè bán rất chạy.
山寨|shānzhài|d|hàng nhái; sơn trại||这是山寨手机，质量很差。|Đây là điện thoại nhái, chất lượng rất kém.
商机|shāngjī|d|cơ hội kinh doanh||他从旅游中看到了商机。|Anh ấy thấy cơ hội kinh doanh từ du lịch.
商用|shāngyòng|a|thương mại, dùng kinh doanh||这栋楼是商用的。|Tòa nhà này dùng cho kinh doanh.
生产线|shēngchǎnxiàn|d|dây chuyền sản xuất|🏭|工厂引进了新的生产线。|Nhà máy nhập dây chuyền sản xuất mới.
摊|tān|v|sạp hàng; trải ra||他在夜市摆摊卖衣服。|Anh ấy bày sạp bán quần áo ở chợ đêm.
特制|tèzhì|v|làm riêng, đặc chế||这种酱是店里特制的。|Loại sốt này do quán đặc chế.
停业|tíngyè|v|ngừng kinh doanh||那家餐厅已经停业了。|Nhà hàng đó đã ngừng kinh doanh.
网点|wǎngdiǎn|d|điểm giao dịch, chi nhánh||这家银行有上千个网点。|Ngân hàng này có hơn nghìn điểm giao dịch.
旺季|wàngjì|d|mùa cao điểm||旅游旺季酒店很难订。|Mùa du lịch cao điểm rất khó đặt khách sạn.
物流|wùliú|d|hậu cần, vận chuyển|🚚|网购离不开快速的物流。|Mua hàng mạng không thể thiếu vận chuyển nhanh.
销|xiāo|v|bán, tiêu thụ; hủy||这种产品远销国外。|Sản phẩm này bán ra tận nước ngoài.
样本|yàngběn|d|mẫu, mẫu vật||实验室收集了五百份样本。|Phòng thí nghiệm thu thập năm trăm mẫu.
样品|yàngpǐn|d|hàng mẫu||请先寄几件样品给我们。|Hãy gửi chúng tôi vài hàng mẫu trước.
营销|yíngxiāo|v|tiếp thị, marketing|📣|她负责产品的营销工作。|Cô ấy phụ trách tiếp thị sản phẩm.
预售|yùshòu|v|bán trước, mở bán sớm||电影票今天开始预售。|Vé phim hôm nay bắt đầu bán trước.
原装|yuánzhuāng|a|nguyên hộp, hàng gốc||这是原装进口的手机。|Đây là điện thoại nhập khẩu nguyên hộp.
招标|zhāobiāo|v|mời thầu||这个工程正在公开招标。|Công trình này đang mời thầu công khai.
招揽|zhāolǎn|v|chèo kéo, thu hút (khách)||商店用打折来招揽顾客。|Cửa hàng giảm giá để thu hút khách.
招牌|zhāopai|d|biển hiệu; món tủ|🪧|这是我们店的招牌菜。|Đây là món tủ của quán chúng tôi.
招商|zhāoshāng|v|kêu gọi đầu tư||市政府举办了招商大会。|Chính quyền thành phố tổ chức hội nghị kêu gọi đầu tư.
正版|zhèngbǎn|d|bản chính thức||请支持正版软件。|Hãy ủng hộ phần mềm bản quyền.
主打|zhǔdǎ|v|chủ lực, chủ đạo||这是他们的主打产品。|Đây là sản phẩm chủ lực của họ.
铸造|zhùzào|v|đúc||这口大钟是用铜铸造的。|Quả chuông lớn này đúc bằng đồng.
专柜|zhuānguì|d|quầy chuyên doanh||这种口红要去商场专柜买。|Loại son này phải mua ở quầy trong trung tâm thương mại.
专卖|zhuānmài|v|chuyên bán||这是一家体育用品专卖店。|Đây là cửa hàng chuyên đồ thể thao.
# Việc làm và công sở
罢工|bàgōng|v|bãi công, đình công||工人们因为工资太低而罢工。|Công nhân đình công vì lương quá thấp.
报酬|bàochou|d|thù lao||这份工作报酬很高。|Công việc này thù lao rất cao.
报销|bàoxiāo|v|thanh toán lại (chi phí)|🧾|出差的费用公司可以报销。|Chi phí đi công tác được công ty thanh toán lại.
裁员|cáiyuán|v|cắt giảm nhân sự||公司因为亏损不得不裁员。|Công ty vì thua lỗ buộc phải cắt giảm nhân sự.
操劳|cāoláo|v|vất vả lo toan||母亲为这个家操劳了一辈子。|Mẹ vất vả lo toan cho gia đình cả đời.
充当|chōngdāng|v|đóng vai, làm||我来充当你们的翻译。|Tôi sẽ làm phiên dịch cho các bạn.
出任|chūrèn|v|nhậm chức||他将出任公司的总经理。|Ông sẽ nhậm chức tổng giám đốc công ty.
辞呈|cíchéng|d|đơn từ chức|📄|经理昨天递交了辞呈。|Hôm qua giám đốc đã nộp đơn từ chức.
辞退|cítuì|v|cho thôi việc||公司辞退了两名员工。|Công ty cho hai nhân viên thôi việc.
怠工|dàigōng|v|lãn công||工人们用怠工表示不满。|Công nhân lãn công để tỏ sự bất mãn.
董事会|dǒngshìhuì|d|hội đồng quản trị||董事会明天开会讨论投资问题。|Mai hội đồng quản trị họp bàn vấn đề đầu tư.
饭碗|fànwǎn|d|bát cơm; kế sinh nhai|🍚|他不想丢掉这个铁饭碗。|Anh ấy không muốn mất công việc ổn định này.
工会|gōnghuì|d|công đoàn||工会帮助工人争取权利。|Công đoàn giúp công nhân đấu tranh quyền lợi.
公关|gōngguān|d|quan hệ công chúng||她负责公司的公关工作。|Cô ấy phụ trách công việc PR của công ty.
公事|gōngshì|d|việc công||上班时间只谈公事。|Giờ làm chỉ bàn việc công.
雇|gù|v|thuê (người)||老板又雇了两个工人。|Ông chủ lại thuê thêm hai công nhân.
雇佣|gùyōng|v|thuê mướn||这家工厂雇佣了三千人。|Nhà máy này thuê ba nghìn người.
雇员|gùyuán|d|người làm thuê, nhân viên||公司有五十名雇员。|Công ty có năm mươi nhân viên.
雇主|gùzhǔ|d|chủ thuê||雇主必须按时发工资。|Chủ thuê phải trả lương đúng hạn.
会场|huìchǎng|d|hội trường, phòng họp||请大家安静地进入会场。|Xin mọi người vào hội trường trật tự.
绩效|jìxiào|d|hiệu quả công việc||奖金按个人绩效发放。|Tiền thưởng phát theo hiệu quả cá nhân.
兼|jiān|v|kiêm||他是作家兼导演。|Anh ấy là nhà văn kiêm đạo diễn.
兼任|jiānrèn|v|kiêm nhiệm||王教授还兼任学院院长。|Giáo sư Vương còn kiêm nhiệm viện trưởng.
交接|jiāojiē|v|bàn giao (công việc)||离职前要做好工作交接。|Trước khi nghỉ việc phải bàn giao công việc.
接班|jiēbān|v|thay ca, kế nhiệm||晚上八点护士来接班。|Tám giờ tối y tá đến thay ca.
接手|jiēshǒu|v|tiếp quản||他接手了父亲的公司。|Anh ấy tiếp quản công ty của cha.
接替|jiētì|v|thay thế||谁来接替他的工作？|Ai sẽ thay công việc của anh ấy?
解雇|jiěgù|v|sa thải||老板解雇了那名员工。|Ông chủ sa thải nhân viên đó.
晋升|jìnshēng|v|thăng chức|📈|他刚晋升为部门经理。|Anh ấy vừa được thăng chức trưởng phòng.
就任|jiùrèn|v|nhậm chức||新市长昨天正式就任。|Thị trưởng mới hôm qua chính thức nhậm chức.
开除|kāichú|v|đuổi (học, việc)||他因为打架被学校开除了。|Cậu ấy bị đuổi học vì đánh nhau.
劳累|láolèi|a|mệt nhọc, lao lực||他因为劳累病倒了。|Anh ấy ốm vì lao lực.
劳务|láowù|d|dịch vụ lao động||他们签了一份劳务合同。|Họ ký một hợp đồng lao động.
忙活|mánghuo|v|bận rộn làm||妈妈在厨房里忙活了一上午。|Mẹ bận rộn trong bếp cả buổi sáng.
谋生|móushēng|v|mưu sinh||他靠修自行车谋生。|Ông mưu sinh bằng nghề sửa xe đạp.
聘|pìn|v|mời làm, tuyển||学校聘他当外语老师。|Trường mời anh ấy làm giáo viên ngoại ngữ.
聘任|pìnrèn|v|bổ nhiệm, tuyển dụng||他被聘任为总工程师。|Ông được bổ nhiệm làm kỹ sư trưởng.
聘用|pìnyòng|v|tuyển dụng||公司聘用了十名大学生。|Công ty tuyển mười sinh viên.
缺席|quēxí|v|vắng mặt||他因病缺席了会议。|Anh ấy vắng họp vì ốm.
人手|rénshǒu|d|nhân lực||餐厅最近人手不够。|Gần đây nhà hàng thiếu người.
人选|rénxuǎn|d|ứng viên||他是经理的最佳人选。|Anh ấy là ứng viên tốt nhất cho chức giám đốc.
任|rèn|v|đảm nhiệm; mặc cho||他曾任学校校长。|Ông từng làm hiệu trưởng.
任职|rènzhí|v|giữ chức||他在银行任职多年。|Ông giữ chức ở ngân hàng nhiều năm.
上岗|shànggǎng|v|vào vị trí làm việc||新员工明天正式上岗。|Nhân viên mới mai chính thức vào việc.
上任|shàngrèn|v|nhậm chức||新经理下周上任。|Giám đốc mới tuần sau nhậm chức.
提拔|tíbá|v|đề bạt||经理提拔他当了主任。|Giám đốc đề bạt anh ấy làm chủ nhiệm.
跳槽|tiàocáo|v|nhảy việc||他又想跳槽了。|Anh ấy lại muốn nhảy việc.
头衔|tóuxián|d|danh hiệu, chức danh||他名片上有很多头衔。|Danh thiếp ông có rất nhiều chức danh.
务工|wùgōng|v|đi làm thuê||村里很多人外出务工。|Nhiều người trong làng đi làm ăn xa.
下台|xiàtái|v|xuống sân khấu; mất chức||总理因为丑闻下台了。|Thủ tướng mất chức vì bê bối.
现任|xiànrèn|v|đương nhiệm||他是学校的现任校长。|Ông là hiệu trưởng đương nhiệm của trường.
薪酬|xīnchóu|d|thù lao, lương||公司的薪酬制度很合理。|Chế độ lương của công ty rất hợp lý.
业绩|yèjì|d|thành tích kinh doanh||这个月他的业绩最好。|Tháng này doanh số anh ấy tốt nhất.
夜班|yèbān|d|ca đêm|🌙|护士经常要上夜班。|Y tá thường phải làm ca đêm.
议程|yìchéng|d|chương trình nghị sự||会议共有三项议程。|Cuộc họp có ba mục nghị sự.
引荐|yǐnjiàn|v|tiến cử, giới thiệu||老师把他引荐给了一位导演。|Thầy tiến cử anh ấy với một đạo diễn.
在职|zàizhí|v|tại chức, đang làm||他在职期间读完了硕士。|Anh ấy học xong thạc sĩ khi đang đi làm.
招募|zhāomù|v|chiêu mộ||大会正在招募志愿者。|Đại hội đang tuyển tình nguyện viên.
职称|zhíchēng|d|học hàm, chức danh nghề||他今年评上了高级职称。|Năm nay ông được phong chức danh cao cấp.
重用|zhòngyòng|v|trọng dụng||新老板非常重用他。|Sếp mới rất trọng dụng anh ấy.
专职|zhuānzhí|d|chuyên trách, toàn thời gian||她是学校的专职司机。|Cô ấy là tài xế chuyên trách của trường.
资历|zīlì|d|thâm niên, lý lịch||他资历深，经验丰富。|Ông thâm niên cao, giàu kinh nghiệm.
资质|zīzhì|d|tư chất; năng lực (được cấp phép)||这家公司有施工资质。|Công ty này có chứng chỉ năng lực thi công.
# Quản lý và điều hành
把关|bǎguān|v|kiểm soát chặt, thẩm định||产品质量必须严格把关。|Chất lượng sản phẩm phải được kiểm soát nghiêm ngặt.
编制|biānzhì|v|lập, biên soạn; biên chế||他们正在编制明年的预算。|Họ đang lập dự toán năm sau.
重组|chóngzǔ|v|tái cơ cấu||公司正在进行重组。|Công ty đang tái cơ cấu.
抽查|chōuchá|v|kiểm tra ngẫu nhiên||卫生部门抽查了十家餐厅。|Ngành y tế kiểm tra ngẫu nhiên mười nhà hàng.
筹办|chóubàn|v|chuẩn bị tổ chức||他们正忙着筹办婚礼。|Họ đang bận chuẩn bị đám cưới.
筹划|chóuhuà|v|trù tính, lên kế hoạch||展览已经筹划了半年。|Triển lãm đã được lên kế hoạch nửa năm.
处分|chǔfèn|v|kỷ luật||他因为考试作弊受到处分。|Cậu ấy bị kỷ luật vì gian lận thi cử.
处置|chǔzhì|v|xử trí||现场情况已经得到妥善处置。|Tình hình tại hiện trường đã được xử trí ổn thỏa.
带队|dàiduì|v|dẫn đoàn||这次由王老师带队参加比赛。|Lần này thầy Vương dẫn đoàn đi thi.
带头|dàitóu|v|đi đầu, làm gương||班长带头打扫教室。|Lớp trưởng đi đầu quét dọn lớp.
导向|dǎoxiàng|v|định hướng||企业生产要以市场为导向。|Doanh nghiệp sản xuất phải lấy thị trường làm định hướng.
调度|diàodù|v|điều độ, điều phối||车站增加了车辆调度人员。|Bến xe tăng nhân viên điều độ.
动用|dòngyòng|v|huy động, dùng đến||他动用了全部存款买房子。|Anh ấy dùng hết tiền tiết kiệm mua nhà.
动员|dòngyuán|v|động viên, vận động||学校动员学生参加义务劳动。|Trường vận động học sinh tham gia lao động công ích.
督促|dūcù|v|đôn đốc||父母要督促孩子按时睡觉。|Bố mẹ phải nhắc con ngủ đúng giờ.
放宽|fàngkuān|v|nới lỏng||国家放宽了签证要求。|Nhà nước nới lỏng yêu cầu visa.
分发|fēnfā|v|phân phát||志愿者给大家分发食品。|Tình nguyện viên phát đồ ăn cho mọi người.
跟进|gēnjìn|v|theo sát, theo tiếp||这个项目由你来跟进。|Dự án này do bạn theo sát.
供|gōng|v|cung cấp; (gòng) thờ cúng||这些书供大家免费阅读。|Số sách này để mọi người đọc miễn phí.
贯彻|guànchè|v|quán triệt||各部门要认真贯彻新政策。|Các bộ phận phải nghiêm túc quán triệt chính sách mới.
核查|héchá|v|thẩm tra||请核查一下这些数据。|Hãy thẩm tra lại các số liệu này.
核对|héduì|v|đối chiếu kiểm tra||请核对一下您的姓名和地址。|Xin kiểm tra lại họ tên và địa chỉ.
核实|héshí|v|xác minh||记者正在核实这条消息。|Phóng viên đang xác minh tin này.
后勤|hòuqín|d|hậu cần||他在学校负责后勤工作。|Anh ấy phụ trách hậu cần trong trường.
监管|jiānguǎn|v|giám sát quản lý||政府加强了对食品的监管。|Chính phủ tăng cường quản lý thực phẩm.
精简|jīngjiǎn|v|tinh giản||公司决定精简机构。|Công ty quyết định tinh giản bộ máy.
举措|jǔcuò|d|biện pháp, động thái||这项举措受到市民欢迎。|Biện pháp này được người dân hoan nghênh.
考查|kǎochá|v|kiểm tra, sát hạch||这次考试考查学生的写作能力。|Kỳ thi này kiểm tra khả năng viết của học sinh.
领军|lǐngjūn|v|dẫn đầu, đầu đàn||他是这个行业的领军人物。|Ông là nhân vật đầu đàn của ngành này.
落实|luòshí|v|thực hiện, triển khai đến nơi||好政策要落实到位。|Chính sách tốt phải được thực hiện đến nơi.
谋划|móuhuà|v|mưu tính, hoạch định||他们在谋划一个大项目。|Họ đang hoạch định một dự án lớn.
拍板|pāibǎn|v|chốt, quyết định||这件事得老板拍板。|Việc này phải sếp chốt.
排查|páichá|v|rà soát||工人们正在排查安全问题。|Công nhân đang rà soát vấn đề an toàn.
派遣|pàiqiǎn|v|cử đi||公司派遣他去国外工作。|Công ty cử anh ấy ra nước ngoài làm việc.
启用|qǐyòng|v|đưa vào sử dụng||新机场下个月正式启用。|Sân bay mới tháng sau chính thức đưa vào dùng.
牵头|qiāntóu|v|đứng đầu, chủ trì||这个项目由北京大学牵头。|Dự án này do Đại học Bắc Kinh chủ trì.
请示|qǐngshì|v|xin chỉ thị||这件事要先请示领导。|Việc này phải xin ý kiến lãnh đạo trước.
认证|rènzhèng|v|chứng nhận|✅|这款产品通过了质量认证。|Sản phẩm này đã qua chứng nhận chất lượng.
上报|shàngbào|v|báo cáo lên trên; lên báo||请把统计结果上报给经理。|Hãy báo cáo kết quả thống kê lên giám đốc.
设|shè|v|lập, đặt ra||学校设了三个奖项。|Trường đặt ra ba giải thưởng.
审查|shěnchá|v|thẩm tra||所有文件都要经过审查。|Mọi tài liệu đều phải qua thẩm tra.
审定|shěndìng|v|thẩm định||这本教材已由专家审定。|Giáo trình này đã được chuyên gia thẩm định.
审核|shěnhé|v|xét duyệt||您的申请正在审核中。|Đơn của quý khách đang được xét duyệt.
审批|shěnpī|v|phê duyệt||这个项目还在等待审批。|Dự án này còn chờ phê duyệt.
试点|shìdiǎn|v|thí điểm||这项政策先在三个城市试点。|Chính sách này thí điểm trước ở ba thành phố.
试行|shìxíng|v|thử thực hiện||新制度先试行半年。|Chế độ mới thử thực hiện nửa năm trước.
视察|shìchá|v|thị sát||总理到灾区视察。|Thủ tướng đến thị sát vùng thiên tai.
统筹|tǒngchóu|v|trù tính chung||这件事由办公室统筹安排。|Việc này do văn phòng sắp xếp chung.
物色|wùsè|v|tìm chọn (người)||公司正在物色新的经理。|Công ty đang tìm giám đốc mới.
下达|xiàdá|v|đưa xuống (lệnh)||上级下达了新的任务。|Cấp trên giao nhiệm vụ mới.
下令|xiàlìng|v|ra lệnh||队长下令马上撤退。|Đội trưởng ra lệnh rút lui ngay.
巡视|xúnshì|v|đi kiểm tra||经理在车间里巡视。|Giám đốc đi kiểm tra trong phân xưởng.
验|yàn|v|kiểm nghiệm, xét nghiệm||护士带他去验血。|Y tá đưa anh ấy đi xét nghiệm máu.
验收|yànshōu|v|nghiệm thu||工程已经通过验收。|Công trình đã được nghiệm thu.
移交|yíjiāo|v|chuyển giao||警察把案件移交给了法院。|Cảnh sát chuyển vụ án cho tòa.
引领|yǐnlǐng|v|dẫn dắt||科技引领未来。|Công nghệ dẫn dắt tương lai.
预备|yùbèi|v|chuẩn bị||各就各位，预备，跑！|Vào vị trí, sẵn sàng, chạy!
运作|yùnzuò|v|vận hành (tổ chức)||公司的运作十分正常。|Công ty vận hành rất bình thường.
占用|zhànyòng|v|chiếm dụng||对不起，占用您几分钟时间。|Xin lỗi, xin ông vài phút.
掌管|zhǎngguǎn|v|quản lý, nắm giữ||她掌管着家里的钱。|Cô ấy nắm tiền trong nhà.
召集|zhàojí|v|triệu tập||校长召集老师们开会。|Hiệu trưởng triệu tập giáo viên họp.
征|zhēng|v|trưng (binh), thu (thuế)||国家每年征兵一次。|Nhà nước mỗi năm tuyển quân một lần.
征集|zhēngjí|v|thu thập, kêu gọi||网站正在征集老照片。|Trang web đang thu thập ảnh cũ.
整顿|zhěngdùn|v|chấn chỉnh||学校开始整顿纪律。|Trường bắt đầu chấn chỉnh kỷ luật.
整治|zhěngzhì|v|chỉnh đốn, xử lý||政府正在整治河流污染。|Chính quyền đang xử lý ô nhiễm sông.
指令|zhǐlìng|v|chỉ lệnh||机器人能听懂人的指令。|Rô-bốt hiểu được mệnh lệnh của người.
组建|zǔjiàn|v|thành lập||学校组建了一支足球队。|Trường thành lập một đội bóng đá.
# Nhà nước và chính quyền
罢免|bàmiǎn|v|bãi miễn||那位官员因为犯法被罢免了。|Vị quan chức đó bị bãi miễn vì phạm pháp.
表决|biǎojué|v|biểu quyết|🗳️|大会表决通过了这个方案。|Đại hội biểu quyết thông qua phương án này.
剥削|bōxuē|v|bóc lột||资本家剥削工人。|Nhà tư bản bóc lột công nhân.
不正之风|búzhèngzhīfēng|e|thói hư tật xấu, tệ nạn||领导下决心纠正不正之风。|Lãnh đạo quyết tâm chấn chỉnh những thói xấu.
财政|cáizhèng|d|tài chính công||教育是财政支出的重点。|Giáo dục là trọng điểm chi ngân sách.
出台|chūtái|v|ban hành (chính sách)||新政策下个月正式出台。|Chính sách mới tháng sau chính thức ban hành.
党|dǎng|d|đảng||他大学时就入了党。|Anh ấy vào đảng từ hồi đại học.
颠覆|diānfù|v|lật đổ, đảo lộn||这个发现颠覆了人们的认识。|Phát hiện này đảo lộn nhận thức của mọi người.
方针|fāngzhēn|d|phương châm, đường lối||公司制定了新的经营方针。|Công ty đề ra phương châm kinh doanh mới.
否决|fǒujué|v|phủ quyết, bác||他的建议被委员会否决了。|Đề nghị của anh ấy bị ủy ban bác bỏ.
腐败|fǔbài|a|tham nhũng; thối rữa||政府决心打击腐败。|Chính phủ quyết tâm chống tham nhũng.
富强|fùqiáng|a|giàu mạnh||人民希望国家富强。|Nhân dân mong đất nước giàu mạnh.
干部|gànbù|d|cán bộ||村干部帮大家解决困难。|Cán bộ xã giúp mọi người giải quyết khó khăn.
纲领|gānglǐng|d|cương lĩnh||党通过了新的纲领。|Đảng thông qua cương lĩnh mới.
公办|gōngbàn|a|công lập||他在一所公办学校教书。|Anh ấy dạy ở một trường công lập.
公费|gōngfèi|d|chi phí công||他获得了公费留学的机会。|Anh ấy được cơ hội du học bằng kinh phí nhà nước.
公款|gōngkuǎn|d|công quỹ||他因挪用公款被开除了。|Ông ta bị đuổi vì tham ô công quỹ.
公立|gōnglì|a|công lập||公立医院的费用比较低。|Chi phí bệnh viện công khá thấp.
公仆|gōngpú|d|công bộc||干部应该做人民的公仆。|Cán bộ nên làm công bộc của dân.
公示|gōngshì|v|công bố công khai||名单将公示一周。|Danh sách sẽ được công khai một tuần.
公务|gōngwù|d|công vụ||他因公务去了上海。|Ông đi Thượng Hải vì công vụ.
公职|gōngzhí|d|chức vụ nhà nước||他辞去公职，自己创业。|Ông từ bỏ chức vụ nhà nước để khởi nghiệp.
共和国|gònghéguó|d|nước cộng hòa||中华人民共和国成立于1949年。|Nước Cộng hòa Nhân dân Trung Hoa thành lập năm 1949.
官僚|guānliáo|d|quan liêu||我们反对官僚作风。|Chúng tôi phản đối tác phong quan liêu.
管辖|guǎnxiá|v|quản hạt||这个区由上海市管辖。|Khu này do thành phố Thượng Hải quản lý.
国徽|guóhuī|d|quốc huy||法院门口挂着国徽。|Trước cửa tòa án treo quốc huy.
国民|guómín|d|quốc dân||国民收入不断提高。|Thu nhập quốc dân không ngừng tăng.
国土|guótǔ|d|lãnh thổ||我国国土面积很大。|Diện tích lãnh thổ nước ta rất lớn.
国务院|guówùyuàn|d|Quốc vụ viện (chính phủ TQ)||国务院发布了通知。|Quốc vụ viện ban hành thông báo.
国有|guóyǒu|v|quốc hữu, nhà nước||他在一家国有企业上班。|Anh ấy làm ở một doanh nghiệp nhà nước.
候选人|hòuxuǎnrén|d|ứng cử viên|🗳️|三位候选人参加了选举。|Ba ứng cử viên tham gia bầu cử.
机关|jīguān|d|cơ quan (nhà nước)||他在政府机关工作。|Anh ấy làm ở cơ quan nhà nước.
基层|jīcéng|d|cơ sở (cấp thấp)||他在基层工作了十年。|Ông làm việc ở cơ sở mười năm.
集会|jíhuì|v|mít tinh, tụ họp||市民在广场上集会庆祝。|Người dân tụ họp ăn mừng ở quảng trường.
监察|jiānchá|v|giám sát, thanh tra||他在监察部门工作。|Ông làm ở bộ phận thanh tra.
阶层|jiēcéng|d|tầng lớp||这本书受到各阶层读者欢迎。|Cuốn sách này được độc giả mọi tầng lớp yêu thích.
阶级|jiējí|d|giai cấp||工人阶级的力量很强大。|Sức mạnh giai cấp công nhân rất lớn.
竞选|jìngxuǎn|v|tranh cử|🗳️|她决定竞选班长。|Cô ấy quyết định tranh cử lớp trưởng.
就职|jiùzhí|v|nhậm chức, làm việc tại||总统发表了就职演说。|Tổng thống đọc diễn văn nhậm chức.
决议|juéyì|d|nghị quyết||大会通过了一项决议。|Đại hội thông qua một nghị quyết.
连任|liánrèn|v|tái nhiệm||总统成功连任。|Tổng thống tái đắc cử thành công.
廉洁|liánjié|a|liêm khiết||他是一位廉洁的官员。|Ông là một quan chức liêm khiết.
廉正|liánzhèng|a|liêm chính||干部应该廉正无私。|Cán bộ phải liêm chính vô tư.
领袖|lǐngxiù|d|lãnh tụ||他是一位伟大的领袖。|Ông là một lãnh tụ vĩ đại.
免职|miǎnzhí|v|cách chức||那位局长被免职了。|Vị cục trưởng đó bị cách chức.
民办|mínbàn|a|dân lập||她在一所民办学校工作。|Cô ấy làm ở một trường dân lập.
民生|mínshēng|d|dân sinh||政府非常重视民生问题。|Chính phủ rất coi trọng vấn đề dân sinh.
民意|mínyì|d|ý dân||政策应该反映民意。|Chính sách nên phản ánh ý dân.
民用|mínyòng|a|dân dụng||这项技术可以转为民用。|Công nghệ này có thể chuyển sang dân dụng.
弃权|qìquán|v|bỏ phiếu trắng, bỏ cuộc||有两个国家在投票时弃权。|Có hai nước bỏ phiếu trắng.
任命|rènmìng|v|bổ nhiệm||总统任命他为外交部长。|Tổng thống bổ nhiệm ông làm bộ trưởng ngoại giao.
任期|rènqī|d|nhiệm kỳ||市长的任期是五年。|Nhiệm kỳ thị trưởng là năm năm.
上层|shàngcéng|d|tầng trên, thượng tầng||他出身于上层社会。|Ông xuất thân từ giới thượng lưu.
社会主义|shèhuì zhǔyì|e|chủ nghĩa xã hội||中国是社会主义国家。|Trung Quốc là nước xã hội chủ nghĩa.
示威|shìwēi|v|biểu tình|🪧|群众在广场上示威。|Quần chúng biểu tình trên quảng trường.
体制|tǐzhì|d|thể chế||国家正在改革教育体制。|Nhà nước đang cải cách thể chế giáo dục.
推翻|tuīfān|v|lật đổ, bác bỏ||新的证据推翻了原来的结论。|Chứng cứ mới bác bỏ kết luận ban đầu.
推选|tuīxuǎn|v|bầu chọn||大家推选他当代表。|Mọi người bầu anh ấy làm đại diện.
委员会|wěiyuánhuì|d|ủy ban||学校成立了学生委员会。|Trường lập ban đại diện học sinh.
席位|xíwèi|d|ghế (quốc hội, hội nghị)||这个党获得了二十个席位。|Đảng này giành được hai mươi ghế.
辖区|xiáqū|d|khu vực quản hạt||警察在辖区内巡视。|Cảnh sát tuần tra trong khu vực quản lý.
卸任|xièrèn|v|mãn nhiệm||总统下个月卸任。|Tháng sau tổng thống mãn nhiệm.
行政|xíngzhèng|v|hành chính||她负责公司的行政工作。|Cô ấy phụ trách hành chính của công ty.
选举|xuǎnjǔ|v|bầu cử|🗳️|大家选举他当代表。|Mọi người bầu anh ấy làm đại biểu.
选民|xuǎnmín|d|cử tri||他得到了大多数选民的支持。|Ông được đa số cử tri ủng hộ.
拥护|yōnghù|v|ủng hộ||人民拥护这项政策。|Nhân dân ủng hộ chính sách này.
游行|yóuxíng|v|diễu hành, tuần hành||国庆节那天有大型游行。|Ngày Quốc khánh có diễu hành lớn.
政党|zhèngdǎng|d|chính đảng||这个国家有好几个政党。|Nước này có mấy chính đảng.
政权|zhèngquán|d|chính quyền||新政权得到了人民的支持。|Chính quyền mới được nhân dân ủng hộ.
直辖市|zhíxiáshì|d|thành phố trực thuộc trung ương||上海是中国的直辖市之一。|Thượng Hải là một trong các thành phố trực thuộc trung ương.
职能|zhínéng|d|chức năng||政府要转变职能。|Chính phủ phải chuyển đổi chức năng.
专制|zhuānzhì|v|chuyên chế||人民反对专制统治。|Nhân dân chống ách thống trị chuyên chế.
资本主义|zīběn zhǔyì|e|chủ nghĩa tư bản||十九世纪，资本主义发展很快。|Thế kỷ 19, chủ nghĩa tư bản phát triển rất nhanh.
自治区|zìzhìqū|d|khu tự trị||广西是一个自治区。|Quảng Tây là một khu tự trị.
# Quan hệ quốc tế
壁垒|bìlěi|d|hàng rào, rào cản||两国同意减少贸易壁垒。|Hai nước đồng ý giảm rào cản thương mại.
边疆|biānjiāng|d|biên cương||他在边疆当了十年兵。|Anh ấy đi lính ở biên cương mười năm.
边界|biānjiè|d|biên giới, ranh giới||这条河是两国的边界。|Con sông này là biên giới hai nước.
边境|biānjìng|d|vùng biên giới||边境上设有检查站。|Ở biên giới có trạm kiểm soát.
出访|chūfǎng|v|công du nước ngoài||总统下周将出访亚洲。|Tuần sau tổng thống sẽ công du châu Á.
单边|dānbiān|a|đơn phương||我们反对单边贸易保护。|Chúng tôi phản đối bảo hộ thương mại đơn phương.
单方面|dānfāngmiàn|d|đơn phương, một phía||对方单方面取消了合同。|Đối phương đơn phương hủy hợp đồng.
多边|duōbiān|a|đa phương||各国就环境问题举行多边会谈。|Các nước họp đa phương về vấn đề môi trường.
峰会|fēnghuì|d|hội nghị thượng đỉnh||各国领导人出席了峰会。|Lãnh đạo các nước dự hội nghị thượng đỉnh.
干涉|gānshè|v|can thiệp||不要干涉别人的私事。|Đừng can thiệp chuyện riêng của người khác.
公约|gōngyuē|d|công ước||中国加入了这项国际公约。|Trung Quốc đã gia nhập công ước quốc tế này.
共同体|gòngtóngtǐ|d|cộng đồng chung||人类是一个命运共同体。|Nhân loại là một cộng đồng chung vận mệnh.
过境|guòjìng|v|quá cảnh||持这种签证可以过境中国。|Có loại visa này được quá cảnh Trung Quốc.
和平共处|hépíng gòngchǔ|e|chung sống hòa bình||各国应该和平共处。|Các nước nên chung sống hòa bình.
贺电|hèdiàn|d|điện mừng||总统向新当选的主席发去贺电。|Tổng thống gửi điện mừng tới chủ tịch mới đắc cử.
会谈|huìtán|v|hội đàm||会谈在友好的气氛中结束。|Cuộc hội đàm kết thúc trong không khí hữu nghị.
经贸|jīngmào|d|kinh tế thương mại||两国加强了经贸合作。|Hai nước tăng cường hợp tác kinh tế thương mại.
境内|jìngnèi|d|trong lãnh thổ||中国境内有许多大河。|Trong lãnh thổ Trung Quốc có nhiều sông lớn.
境外|jìngwài|d|ngoài lãnh thổ||这家公司在境外也有工厂。|Công ty này có nhà máy ở cả nước ngoài.
跨国|kuàguó|v|xuyên quốc gia||她在一家跨国公司上班。|Cô ấy làm ở một công ty đa quốc gia.
会晤|huìwù|v|hội kiến, gặp gỡ (cấp cao)||两国总理举行了会晤。|Thủ tướng hai nước đã hội kiến.
联盟|liánméng|d|liên minh|🤝|几个国家组成了联盟。|Mấy nước lập thành liên minh.
领事|lǐngshì|d|lãnh sự||他在国外当过三年领事。|Ông từng làm lãnh sự ở nước ngoài ba năm.
领事馆|lǐngshìguǎn|d|lãnh sự quán|🏛️|我去领事馆办签证。|Tôi đến lãnh sự quán làm visa.
领土|lǐngtǔ|d|lãnh thổ||这个小岛是我国的领土。|Hòn đảo nhỏ này là lãnh thổ nước ta.
软实力|ruǎnshílì|d|sức mạnh mềm||文化是国家的软实力。|Văn hóa là sức mạnh mềm của quốc gia.
使者|shǐzhě|d|sứ giả||他被称为和平的使者。|Ông được gọi là sứ giả hòa bình.
首脑|shǒunǎo|d|nguyên thủ, người đứng đầu||两国首脑进行了会谈。|Nguyên thủ hai nước đã hội đàm.
双边|shuāngbiān|a|song phương||两国加强双边贸易。|Hai nước tăng cường thương mại song phương.
条约|tiáoyuē|d|hiệp ước|📜|两国签订了和平条约。|Hai nước ký hiệp ước hòa bình.
同盟|tóngméng|v|đồng minh||三个国家结成了同盟。|Ba nước kết thành đồng minh.
外籍|wàijí|d|quốc tịch nước ngoài||学校有五名外籍教师。|Trường có năm giáo viên nước ngoài.
协定|xiédìng|d|hiệp định||两国签订了贸易协定。|Hai nước ký hiệp định thương mại.
元首|yuánshǒu|d|nguyên thủ||两国元首在北京见面。|Nguyên thủ hai nước gặp nhau tại Bắc Kinh.
阵营|zhènyíng|d|phe, mặt trận||两个阵营展开了激烈的争论。|Hai phe tranh cãi gay gắt.
制裁|zhìcái|v|trừng phạt, cấm vận||多国对他们实行经济制裁。|Nhiều nước trừng phạt kinh tế họ.
中立|zhōnglì|v|trung lập||这个国家一直保持中立。|Nước này luôn giữ trung lập.
主权|zhǔquán|d|chủ quyền||任何国家的主权都应受到尊重。|Chủ quyền của mọi nước đều phải được tôn trọng.
# Luật pháp và xét xử
颁布|bānbù|v|ban hành||国家颁布了新的教育法。|Nhà nước ban hành luật giáo dục mới.
版权|bǎnquán|d|bản quyền|©️|这本书的版权属于作者。|Bản quyền quyển sách này thuộc về tác giả.
被告|bèigào|d|bị cáo, bị đơn||被告否认了所有的罪名。|Bị cáo phủ nhận mọi tội danh.
辩护|biànhù|v|biện hộ||律师为他进行了辩护。|Luật sư đã biện hộ cho anh ấy.
不法|bùfǎ|a|phi pháp||警察严厉打击不法行为。|Cảnh sát trừng trị nghiêm các hành vi phi pháp.
裁定|cáidìng|v|phán định||法院裁定合同无效。|Tòa án phán định hợp đồng vô hiệu.
裁决|cáijué|v|phán quyết||双方都接受了裁决。|Hai bên đều chấp nhận phán quyết.
草案|cǎo'àn|d|dự thảo|📄|会议讨论了新法律的草案。|Cuộc họp thảo luận dự thảo luật mới.
产权|chǎnquán|d|quyền sở hữu tài sản||这套房子的产权属于她。|Quyền sở hữu căn nhà này thuộc về cô ấy.
抄袭|chāoxí|v|đạo văn, sao chép||这篇论文是抄袭的。|Bài luận văn này là đạo văn.
触犯|chùfàn|v|vi phạm, xúc phạm||他的行为触犯了法律。|Hành vi của anh ta đã vi phạm pháp luật.
担保|dānbǎo|v|bảo đảm, bảo lãnh||我敢担保他是个好人。|Tôi dám bảo đảm anh ấy là người tốt.
当事人|dāngshìrén|d|đương sự||法官听取了双方当事人的意见。|Thẩm phán nghe ý kiến của đương sự hai bên.
盗版|dàobǎn|v|hàng lậu, bản lậu||我们不应该买盗版书。|Chúng ta không nên mua sách lậu.
吊销|diàoxiāo|v|tước (giấy phép)||他酒后开车，驾照被吊销了。|Anh ta lái xe sau khi uống rượu, bị tước bằng lái.
订立|dìnglì|v|ký kết, lập||两家公司订立了合同。|Hai công ty đã ký kết hợp đồng.
法人|fǎrén|d|pháp nhân||这家公司的法人是他父亲。|Người đại diện pháp nhân công ty này là bố anh ấy.
法庭|fǎtíng|d|tòa án, phiên tòa|⚖️|证人在法庭上说出了真相。|Nhân chứng nói ra sự thật trước tòa.
法制|fǎzhì|d|pháp chế||我们要加强法制教育。|Chúng ta phải tăng cường giáo dục pháp luật.
法治|fǎzhì|d|pháp trị||这是一个法治社会。|Đây là một xã hội pháp trị.
非法|fēifǎ|a|bất hợp pháp||他们非法占用了农田。|Họ chiếm dụng ruộng đất bất hợp pháp.
废除|fèichú|v|xóa bỏ, bãi bỏ||这条不合理的规定被废除了。|Quy định vô lý này đã bị bãi bỏ.
告状|gàozhuàng|v|mách; kiện cáo||弟弟又跑去向妈妈告状。|Em trai lại chạy đi mách mẹ.
公证|gōngzhèng|v|công chứng||这份合同需要公证。|Bản hợp đồng này cần công chứng.
官司|guānsi|d|vụ kiện||他打赢了这场官司。|Anh ấy đã thắng vụ kiện này.
规章|guīzhāng|d|quy chế||员工要遵守公司的规章。|Nhân viên phải tuân thủ quy chế công ty.
合约|héyuē|d|hợp đồng, giao ước||球员和球队签了三年合约。|Cầu thủ ký hợp đồng ba năm với đội.
监护|jiānhù|v|giám hộ||孩子出门需要大人监护。|Trẻ ra ngoài cần người lớn trông coi.
监狱|jiānyù|d|nhà tù|🔒|他在监狱里待了五年。|Anh ta ở trong tù năm năm.
检察|jiǎnchá|v|kiểm sát||检察机关正在调查这起案件。|Cơ quan kiểm sát đang điều tra vụ này.
解约|jiěyuē|v|hủy hợp đồng||他提前和公司解约了。|Anh ấy hủy hợp đồng với công ty trước hạn.
开庭|kāitíng|v|mở phiên tòa||这起案件明天开庭。|Vụ này ngày mai mở phiên tòa.
控告|kònggào|v|tố cáo, kiện||她控告丈夫使用暴力。|Cô ấy tố cáo chồng bạo hành.
扣押|kòuyā|v|tạm giữ (người, tài sản)||法院扣押了他的财产。|Tòa án tạm giữ tài sản của ông ta.
立案|lì'àn|v|lập án||警察已经对此事立案调查。|Cảnh sát đã lập án điều tra vụ này.
立法|lìfǎ|v|lập pháp||国家通过立法保护动物。|Nhà nước bảo vệ động vật bằng lập pháp.
民事|mínshì|a|dân sự||这是一起民事案件。|Đây là một vụ án dân sự.
没收|mòshōu|v|tịch thu||老师没收了他的手机。|Thầy tịch thu điện thoại của cậu ấy.
判|pàn|v|xử, phán||他被判了三年。|Hắn bị xử ba năm.
判处|pànchǔ|v|tuyên phạt||法院判处他坐牢三年。|Tòa phạt hắn ba năm tù.
判决|pànjué|v|phán quyết||双方都不接受这个判决。|Cả hai bên đều không chấp nhận phán quyết này.
起诉|qǐsù|v|khởi kiện||她决定起诉那家公司。|Cô ấy quyết định kiện công ty đó.
契约|qìyuē|d|khế ước||双方签订了一份契约。|Hai bên ký một bản khế ước.
签署|qiānshǔ|v|ký (văn kiện)|🖊️|两国领导人签署了协议。|Lãnh đạo hai nước ký hiệp định.
签约|qiānyuē|v|ký hợp đồng|✍️|两家公司昨天正式签约。|Hôm qua hai công ty chính thức ký hợp đồng.
枪毙|qiāngbì|v|xử bắn||那个杀人犯被枪毙了。|Tên giết người đó đã bị xử bắn.
侵权|qīnquán|v|vi phạm bản quyền, quyền lợi||未经同意使用照片属于侵权。|Dùng ảnh chưa xin phép là vi phạm bản quyền.
权限|quánxiàn|d|quyền hạn||你没有权限打开这个文件。|Bạn không có quyền mở tệp này.
权益|quányì|d|quyền lợi||法律保护妇女的权益。|Pháp luật bảo vệ quyền lợi phụ nữ.
确凿|quèzáo|a|xác thực (chứng cứ)||警察掌握了确凿的证据。|Cảnh sát nắm chứng cứ xác thực.
人权|rénquán|d|nhân quyền||宪法保护公民的人权。|Hiến pháp bảo vệ nhân quyền của công dân.
人身|rénshēn|d|nhân thân, thân thể||旅客要注意人身安全。|Hành khách phải chú ý an toàn thân thể.
上诉|shàngsù|v|kháng cáo||他不服判决，决定上诉。|Anh ta không phục phán quyết, quyết định kháng cáo.
涉嫌|shèxián|v|bị tình nghi||他涉嫌盗窃，被警察带走了。|Hắn bị tình nghi trộm cắp, bị cảnh sát đưa đi.
申诉|shēnsù|v|khiếu nại||他对处分不服，提出了申诉。|Anh ấy không phục kỷ luật nên khiếu nại.
伸张|shēnzhāng|v|giương cao, phát huy (chính nghĩa)||律师为受害者伸张正义。|Luật sư đòi công lý cho nạn nhân.
审|shěn|v|xét, thẩm||法官正在审这起案件。|Thẩm phán đang xét xử vụ này.
审理|shěnlǐ|v|thụ lý, xét xử||法院将公开审理这起案件。|Tòa án sẽ xét xử công khai vụ này.
审判|shěnpàn|v|xét xử|⚖️|审判的结果很公正。|Kết quả xét xử rất công bằng.
生效|shēngxiào|v|có hiệu lực||合同从签字之日起生效。|Hợp đồng có hiệu lực từ ngày ký.
施行|shīxíng|v|thi hành||新规定从明年起施行。|Quy định mới thi hành từ sang năm.
受理|shòulǐ|v|thụ lý, tiếp nhận||法院受理了这起案件。|Tòa án đã thụ lý vụ này.
授权|shòuquán|v|ủy quyền||公司授权他签合同。|Công ty ủy quyền cho anh ấy ký hợp đồng.
司法|sīfǎ|v|tư pháp||司法必须公正。|Tư pháp phải công bằng.
诉讼|sùsòng|v|kiện tụng||这场诉讼持续了三年。|Vụ kiện này kéo dài ba năm.
索赔|suǒpéi|v|đòi bồi thường||他向保险公司索赔。|Anh ấy đòi công ty bảo hiểm bồi thường.
特权|tèquán|d|đặc quyền||法律面前没有特权。|Trước pháp luật không có đặc quyền.
条款|tiáokuǎn|d|điều khoản||签字前请仔细看合同条款。|Trước khi ký hãy đọc kỹ điều khoản hợp đồng.
条例|tiáolì|d|điều lệ||国家颁布了新的交通条例。|Nhà nước ban hành điều lệ giao thông mới.
违背|wéibèi|v|trái với||他违背了自己的诺言。|Anh ta làm trái lời hứa của mình.
违约|wéiyuē|v|vi phạm hợp đồng||违约的一方要赔钱。|Bên vi phạm hợp đồng phải bồi thường.
维权|wéiquán|v|bảo vệ quyền lợi||消费者要学会依法维权。|Người tiêu dùng phải biết bảo vệ quyền lợi theo luật.
物证|wùzhèng|d|vật chứng||警察在现场找到了物证。|Cảnh sát tìm được vật chứng tại hiện trường.
现行|xiànxíng|a|hiện hành||现行法律禁止这种行为。|Luật hiện hành cấm hành vi này.
宪法|xiànfǎ|d|hiến pháp|📜|宪法是国家的根本法。|Hiến pháp là luật gốc của quốc gia.
享有|xiǎngyǒu|v|được hưởng, có||公民享有选举权。|Công dân có quyền bầu cử.
刑法|xíngfǎ|d|luật hình sự||他的行为违反了刑法。|Hành vi của hắn vi phạm luật hình sự.
刑事|xíngshì|a|hình sự||这是一起刑事案件。|Đây là một vụ án hình sự.
行使|xíngshǐ|v|thực thi (quyền)||公民依法行使自己的权利。|Công dân thực thi quyền của mình theo luật.
依法|yīfǎ|f|theo pháp luật||公司应依法纳税。|Công ty phải nộp thuế theo luật.
原告|yuángào|d|nguyên đơn||法院支持了原告的请求。|Tòa án chấp nhận yêu cầu của nguyên đơn.
章程|zhāngchéng|d|điều lệ||公司的章程写得很清楚。|Điều lệ công ty viết rất rõ.
证人|zhèngrén|d|nhân chứng||证人说出了当时的情况。|Nhân chứng kể lại tình hình lúc đó.
执法|zhífǎ|v|chấp pháp||警察必须公正执法。|Cảnh sát phải chấp pháp công bằng.
指控|zhǐkòng|v|cáo buộc||他否认了所有指控。|Anh ta phủ nhận mọi cáo buộc.
仲裁|zhòngcái|v|trọng tài phân xử||双方同意由第三方仲裁。|Hai bên đồng ý để bên thứ ba phân xử.
准则|zhǔnzé|d|chuẩn tắc||诚实是做人的基本准则。|Trung thực là chuẩn tắc cơ bản làm người.
遵循|zūnxún|v|tuân theo||我们要遵循自然规律。|Chúng ta phải tuân theo quy luật tự nhiên.
遵照|zūnzhào|v|làm theo, chiếu theo||请遵照医生的要求吃药。|Hãy uống thuốc theo yêu cầu bác sĩ.
做证|zuòzhèng|v|làm chứng||有人愿意为他做证。|Có người sẵn lòng làm chứng cho anh ấy.
# Tội phạm và an ninh
案件|ànjiàn|d|vụ án||警察正在调查这起案件。|Cảnh sát đang điều tra vụ án này.
把柄|bǎbǐng|d|điểm yếu bị nắm thóp||他不想让别人抓住把柄。|Anh ta không muốn bị người khác nắm thóp.
绑架|bǎngjià|v|bắt cóc||警察救出了被绑架的孩子。|Cảnh sát giải cứu đứa trẻ bị bắt cóc.
包庇|bāobì|v|bao che||包庇罪犯也是犯罪。|Bao che tội phạm cũng là phạm tội.
报案|bào'àn|v|trình báo, báo án|🚨|他发现家里被偷，立刻报案了。|Phát hiện nhà bị trộm, anh ấy lập tức báo án.
捕获|bǔhuò|v|bắt được||警察捕获了两名逃犯。|Cảnh sát bắt được hai tên tội phạm bỏ trốn.
藏匿|cángnì|v|cất giấu, che giấu||警察找到了他藏匿的毒品。|Cảnh sát tìm thấy ma túy hắn cất giấu.
藏身|cángshēn|v|ẩn náu||小偷藏身在一家小旅馆里。|Tên trộm ẩn náu trong một khách sạn nhỏ.
查处|cháchǔ|v|điều tra xử lý||有关部门查处了这家黑工厂。|Cơ quan chức năng đã điều tra xử lý nhà máy chui này.
查获|cháhuò|v|khám xét thu giữ||海关查获了一批假烟。|Hải quan thu giữ một lô thuốc lá giả.
查明|chámíng|v|điều tra rõ||事故的原因还没有查明。|Nguyên nhân tai nạn vẫn chưa điều tra rõ.
歹徒|dǎitú|d|kẻ gian, côn đồ||他勇敢地跟歹徒搏斗。|Anh ấy dũng cảm vật lộn với kẻ gian.
逮捕|dàibǔ|v|bắt giữ|🚔|警察逮捕了三名嫌疑人。|Cảnh sát bắt giữ ba nghi phạm.
盗|dào|v|trộm||他的银行卡被盗了。|Thẻ ngân hàng của anh ấy bị trộm.
盗窃|dàoqiè|v|trộm cắp||他因盗窃被判了两年。|Hắn bị xử hai năm vì trộm cắp.
毒品|dúpǐn|d|ma túy||千万不要碰毒品。|Tuyệt đối đừng đụng vào ma túy.
赌博|dǔbó|v|cờ bạc|🎲|赌博害了很多家庭。|Cờ bạc hại nhiều gia đình.
讹诈|ézhà|v|tống tiền, lừa đảo||有人用假车祸讹诈司机。|Có người dàn cảnh tai nạn để tống tiền tài xế.
犯罪|fànzuì|v|phạm tội||未成年人犯罪问题值得重视。|Vấn đề người vị thành niên phạm tội đáng được coi trọng.
防盗|fángdào|v|chống trộm|🔒|他家安装了防盗门。|Nhà anh ấy lắp cửa chống trộm.
勾结|gōujié|v|cấu kết||他勾结外人偷公司的钱。|Hắn cấu kết người ngoài trộm tiền công ty.
海盗|hǎidào|d|cướp biển|🏴‍☠️|那艘船在海上遇到了海盗。|Con tàu đó gặp cướp biển ngoài khơi.
贿赂|huìlù|v|hối lộ||他因为接受贿赂被捕。|Ông ta bị bắt vì nhận hối lộ.
机密|jīmì|a|cơ mật|🤐|这份文件是公司机密。|Tài liệu này là cơ mật của công ty.
假冒|jiǎmào|v|giả mạo||这家店卖的是假冒商品。|Cửa hàng này bán hàng giả mạo.
监控|jiānkòng|v|giám sát; camera giám sát|📹|警察查看了路口的监控。|Cảnh sát xem camera ở ngã tư.
监视|jiānshì|v|theo dõi, giám sát||警察正在监视那几个人。|Cảnh sát đang theo dõi mấy người đó.
劫|jié|v|cướp; kiếp nạn||半路上，他的车被劫了。|Giữa đường xe anh ấy bị cướp.
劫持|jiéchí|v|cưỡng đoạt, bắt làm con tin||那架飞机在空中被劫持了。|Chiếc máy bay đó bị không tặc giữa trời.
警犬|jǐngquǎn|d|chó nghiệp vụ|🐕‍🦺|警犬找到了藏起来的毒品。|Chó nghiệp vụ tìm ra ma túy giấu kín.
拘留|jūliú|v|tạm giam||他因为打架被拘留了五天。|Anh ta bị tạm giam năm ngày vì đánh nhau.
举报|jǔbào|v|tố giác||他举报了工厂污染河水的事。|Anh ấy tố giác việc nhà máy làm ô nhiễm sông.
可疑|kěyí|a|khả nghi||门口有个可疑的人。|Ngoài cửa có một người khả nghi.
流氓|liúmáng|d|lưu manh||几个流氓在街上闹事。|Mấy tên lưu manh gây rối trên phố.
掠夺|lüèduó|v|cướp bóc||侵略者掠夺了大量文物。|Quân xâm lược cướp nhiều cổ vật.
冒充|màochōng|v|mạo danh||有人冒充警察骗钱。|Có người giả danh cảnh sát lừa tiền.
谋害|móuhài|v|mưu hại||有人想谋害国王。|Có kẻ muốn mưu hại nhà vua.
闹事|nàoshì|v|gây rối||几个年轻人喝醉了在街上闹事。|Mấy thanh niên say rượu gây rối trên phố.
破案|pò'àn|v|phá án|🔍|警察三天就破案了。|Cảnh sát ba ngày đã phá án.
欺诈|qīzhà|v|lừa đảo||他因商业欺诈被警察逮捕。|Anh ta bị cảnh sát bắt vì lừa đảo thương mại.
潜入|qiánrù|v|lẻn vào; lặn vào||小偷夜里潜入了商店。|Tên trộm ban đêm lẻn vào cửa hàng.
强盗|qiángdào|d|cướp, cường đạo||强盗抢走了他的钱。|Tên cướp cướp mất tiền của anh ấy.
强占|qiángzhàn|v|chiếm đoạt||他们强占了农民的土地。|Họ chiếm đoạt đất của nông dân.
抢劫|qiǎngjié|v|cướp|🔫|昨天晚上有人抢劫了银行。|Tối qua có người cướp ngân hàng.
敲诈|qiāozhà|v|tống tiền||有人用照片敲诈他。|Có kẻ dùng ảnh tống tiền anh ấy.
窃取|qièqǔ|v|đánh cắp||黑客窃取了用户信息。|Tin tặc đánh cắp thông tin người dùng.
侵占|qīnzhàn|v|chiếm đoạt, xâm chiếm||他侵占了公司的财产。|Ông ta chiếm đoạt tài sản công ty.
圈套|quāntào|d|cái bẫy||他一不小心就掉进了圈套。|Anh ấy sơ ý một cái là sa bẫy.
人质|rénzhì|d|con tin||歹徒释放了所有人质。|Kẻ gian thả hết con tin.
杀害|shāhài|v|sát hại||警察找到了杀害老人的凶手。|Cảnh sát tìm ra hung thủ sát hại cụ già.
杀手|shāshǒu|d|sát thủ||高血压是健康的隐形杀手。|Cao huyết áp là sát thủ vô hình của sức khỏe.
收买|shōumǎi|v|mua chuộc||他想用钱收买警察。|Hắn muốn dùng tiền mua chuộc cảnh sát.
受贿|shòuhuì|v|nhận hối lộ||那位官员因受贿被捕。|Quan chức đó bị bắt vì nhận hối lộ.
受骗|shòupiàn|v|bị lừa||老人容易上当受骗。|Người già dễ bị lừa.
搜查|sōuchá|v|lục soát||警察搜查了他的房间。|Cảnh sát lục soát phòng hắn.
贪污|tānwū|v|tham ô||那名官员贪污了几百万。|Quan chức đó tham ô mấy triệu.
通缉|tōngjī|v|truy nã||警察正在通缉那名罪犯。|Cảnh sát đang truy nã tên tội phạm đó.
同伙|tónghuǒ|v|đồng bọn||警察抓住了小偷的同伙。|Cảnh sát bắt được đồng bọn tên trộm.
偷窥|tōukuī|v|nhìn trộm||有人在门缝里偷窥。|Có người nhìn trộm qua khe cửa.
屠杀|túshā|v|tàn sát||战争中，许多人被屠杀。|Trong chiến tranh nhiều người bị tàn sát.
团伙|tuánhuǒ|d|băng nhóm||警察打掉了一个盗窃团伙。|Cảnh sát triệt phá một băng trộm.
伪造|wěizào|v|làm giả||他伪造了一份证明。|Hắn làm giả một giấy chứng nhận.
诬陷|wūxiàn|v|vu oan||他被人诬陷，进了监狱。|Anh ấy bị vu oan phải vào tù.
吸毒|xīdú|v|hút chích ma túy||吸毒会毁了一个人的一生。|Nghiện ma túy hủy hoại cả đời người.
嫌疑|xiányí|d|sự tình nghi||警察认为他有嫌疑。|Cảnh sát cho rằng anh ta đáng nghi.
陷害|xiànhài|v|hãm hại||有人想陷害他。|Có kẻ muốn hãm hại anh ấy.
陷阱|xiànjǐng|d|cái bẫy|🪤|小心，这可能是个陷阱。|Cẩn thận, đây có thể là cái bẫy.
挟持|xiéchí|v|uy hiếp, bắt giữ (người)||歹徒挟持了一名乘客。|Tên côn đồ khống chế một hành khách.
泄露|xièlòu|v|tiết lộ||他泄露了公司的秘密。|Anh ta tiết lộ bí mật công ty.
泄密|xièmì|v|lộ bí mật||员工泄密会被开除。|Nhân viên lộ bí mật sẽ bị đuổi.
凶手|xiōngshǒu|d|hung thủ||警察终于抓住了凶手。|Cảnh sát cuối cùng đã bắt được hung thủ.
巡逻|xúnluó|v|tuần tra|👮|警察每天晚上在街上巡逻。|Cảnh sát tối nào cũng tuần tra trên phố.
阴谋|yīnmóu|v|âm mưu||他们的阴谋很快就被发现了。|Âm mưu của chúng nhanh chóng bị phát hiện.
栽赃|zāizāng|v|vu vạ, gắp lửa bỏ tay người||有人想栽赃给他。|Có kẻ muốn vu vạ cho anh ấy.
造假|zàojiǎ|v|làm giả||这家工厂因造假被关闭。|Nhà máy này bị đóng cửa vì làm giả.
贼|zéi|d|kẻ trộm|🦹|昨天夜里村里来了贼。|Đêm qua làng có trộm.
诈骗|zhàpiàn|v|lừa đảo|📞|警察提醒大家小心电话诈骗。|Cảnh sát nhắc mọi người cẩn thận lừa đảo qua điện thoại.
肇事|zhàoshì|v|gây tai nạn, gây chuyện||肇事司机逃跑了。|Tài xế gây tai nạn đã bỏ chạy.
侦查|zhēnchá|v|điều tra (hình sự)||警察正在侦查这起案件。|Cảnh sát đang điều tra vụ án này.
治安|zhì'ān|d|trị an||这个小区治安很好。|Khu này trị an rất tốt.
追踪|zhuīzōng|v|truy vết||警察正在追踪逃犯。|Cảnh sát đang truy vết tội phạm bỏ trốn.
自首|zìshǒu|v|tự thú||罪犯向警察自首了。|Tội phạm đã tự thú với cảnh sát.
踪迹|zōngjì|d|dấu vết||警察没有发现他的踪迹。|Cảnh sát không tìm thấy dấu vết hắn.
走私|zǒusī|v|buôn lậu||海关抓住了走私香烟的人。|Hải quan bắt được người buôn lậu thuốc lá.
# Quân sự
包围|bāowéi|v|bao vây||小岛被大海包围着。|Hòn đảo nhỏ được biển cả bao quanh.
保卫|bǎowèi|v|bảo vệ (tổ quốc)|🛡️|战士们保卫着祖国的边疆。|Các chiến sĩ bảo vệ biên cương tổ quốc.
堡垒|bǎolěi|d|pháo đài, thành lũy|🏰|士兵们守住了最后的堡垒。|Binh sĩ đã giữ được pháo đài cuối cùng.
备战|bèizhàn|v|chuẩn bị chiến đấu, thi đấu||运动员们正在积极备战全国运动会。|Các vận động viên đang tích cực chuẩn bị cho đại hội thể thao toàn quốc.
补给|bǔjǐ|v|tiếp tế||船上的补给只够用三天。|Đồ tiếp tế trên tàu chỉ đủ dùng ba ngày.
部署|bùshǔ|v|triển khai, bố trí||军队在边境部署了兵力。|Quân đội đã bố trí binh lực ở biên giới.
操练|cāoliàn|v|thao luyện, luyện tập||士兵们天不亮就开始操练。|Binh sĩ chưa sáng đã bắt đầu thao luyện.
撤退|chètuì|v|rút lui||敌人开始撤退了。|Quân địch bắt đầu rút lui.
出动|chūdòng|v|xuất quân, điều động||警察出动了三架直升机。|Cảnh sát điều động ba chiếc trực thăng.
出征|chūzhēng|v|xuất chinh||国家队明天出征，参加国际比赛。|Mai đội tuyển quốc gia lên đường dự giải quốc tế.
导弹|dǎodàn|d|tên lửa|🚀|军队成功试射了一枚导弹。|Quân đội phóng thử thành công một quả tên lửa.
防守|fángshǒu|v|phòng thủ||我们队的防守很强。|Hàng phòng thủ của đội chúng tôi rất mạnh.
防卫|fángwèi|v|tự vệ, phòng vệ||他的行为属于正当防卫。|Hành vi của anh ấy là phòng vệ chính đáng.
防御|fángyù|v|phòng ngự||军队加强了城市的防御。|Quân đội tăng cường phòng thủ thành phố.
俘获|fúhuò|v|bắt được, chinh phục (trái tim)||她的歌声俘获了观众的心。|Tiếng hát cô ấy chinh phục trái tim khán giả.
俘虏|fúlǔ|v|tù binh; bắt làm tù binh||他们没有伤害俘虏。|Họ không làm hại tù binh.
干戈|gāngē|d|can qua, chiến tranh||两国化干戈为友谊。|Hai nước biến chiến tranh thành tình hữu nghị.
弓|gōng|d|cây cung|🏹|猎人拿起了弓和箭。|Người thợ săn cầm cung và tên lên.
攻|gōng|v|tấn công||我们攻，他们守。|Chúng ta công, họ thủ.
官兵|guānbīng|d|sĩ quan và binh lính||全体官兵参加了救灾。|Toàn thể quan binh tham gia cứu trợ thiên tai.
国防|guófáng|d|quốc phòng||国家加强了国防建设。|Nhà nước tăng cường xây dựng quốc phòng.
海军|hǎijūn|d|hải quân|⚓|他哥哥是一名海军。|Anh trai anh ấy là lính hải quân.
捍卫|hànwèi|v|bảo vệ, giữ gìn||我们要捍卫国家主权。|Chúng ta phải bảo vệ chủ quyền quốc gia.
核武器|héwǔqì|d|vũ khí hạt nhân||人类应该消灭核武器。|Loài người nên xóa bỏ vũ khí hạt nhân.
轰炸|hōngzhà|v|ném bom, oanh tạc|💣|敌人的飞机轰炸了这座城市。|Máy bay địch ném bom thành phố này.
后备|hòubèi|a|dự bị||他是球队的后备力量。|Anh ấy là lực lượng dự bị của đội.
歼灭|jiānmiè|v|tiêu diệt||他们歼灭了全部敌人。|Họ tiêu diệt toàn bộ quân địch.
间谍|jiàndié|d|gián điệp|🕵️|他被怀疑是间谍。|Anh ta bị nghi là gián điệp.
戒备|jièbèi|v|canh phòng, đề phòng||会场周围戒备很严。|Xung quanh hội trường canh phòng rất nghiêm.
进攻|jìngōng|v|tấn công||敌人从东面发起了进攻。|Quân địch tấn công từ phía đông.
进军|jìnjūn|v|tiến quân||这个品牌准备进军海外市场。|Thương hiệu này chuẩn bị tiến ra thị trường nước ngoài.
禁区|jìnqū|d|khu cấm; vùng cấm địa||这里是军事禁区。|Đây là khu cấm quân sự.
警戒|jǐngjiè|v|cảnh giới, canh gác||士兵在门口警戒。|Binh sĩ canh gác ở cổng.
军官|jūnguān|d|sĩ quan|🎖️|他父亲是一名军官。|Bố anh ấy là sĩ quan.
军舰|jūnjiàn|d|tàu chiến|🚢|两艘军舰停在港口。|Hai tàu chiến đậu ở cảng.
军事|jūnshì|d|quân sự||这是一个军事基地。|Đây là một căn cứ quân sự.
凯旋|kǎixuán|v|khải hoàn||市民欢迎英雄凯旋。|Người dân đón anh hùng khải hoàn.
空军|kōngjūn|d|không quân|🛩️|他从小就想当空军。|Từ nhỏ anh ấy đã muốn làm lính không quân.
口令|kǒulìng|d|khẩu lệnh||士兵们听口令前进。|Binh sĩ tiến lên theo khẩu lệnh.
扩张|kuòzhāng|v|bành trướng, mở rộng||公司扩张得太快了。|Công ty mở rộng quá nhanh.
立功|lìgōng|v|lập công||他在战场上立功了。|Anh ấy lập công trên chiến trường.
陆军|lùjūn|d|lục quân||他在陆军当了五年兵。|Anh ấy đi lính lục quân năm năm.
埋伏|máifú|v|mai phục||敌人在山里埋伏着。|Quân địch mai phục trong núi.
炮|pào|d|pháo, đại bác|💥|远处传来炮声。|Xa xa vọng tới tiếng pháo.
前线|qiánxiàn|d|tiền tuyến||战士们在前线作战。|Các chiến sĩ chiến đấu ở tiền tuyến.
潜伏|qiánfú|v|ẩn nấp, ủ (bệnh)||这种病毒能在人体潜伏两周。|Loại vi-rút này có thể ủ trong cơ thể người hai tuần.
潜艇|qiántǐng|d|tàu ngầm|🌊|这艘潜艇可以在水下待三个月。|Tàu ngầm này có thể ở dưới nước ba tháng.
侵略|qīnlüè|v|xâm lược||人民勇敢地反抗侵略。|Nhân dân dũng cảm chống xâm lược.
情报|qíngbào|d|tình báo||他们收集了敌人的情报。|Họ thu thập tình báo về quân địch.
入侵|rùqīn|v|xâm nhập, xâm lược||军队打败了入侵的敌人。|Quân đội đánh bại quân xâm lược.
士气|shìqì|d|sĩ khí||教练的话鼓舞了士气。|Lời huấn luyện viên cổ vũ sĩ khí.
收复|shōufù|v|thu hồi (đất)||军队收复了失去的土地。|Quân đội thu hồi đất đã mất.
手枪|shǒuqiāng|d|súng lục|🔫|警察拿出了手枪。|Cảnh sát rút súng lục ra.
司令|sīlìng|d|tư lệnh||司令命令部队立即出发。|Tư lệnh ra lệnh bộ đội xuất phát ngay.
坦克|tǎnkè|d|xe tăng|🪖|几辆坦克开过了广场。|Mấy chiếc xe tăng chạy qua quảng trường.
投降|tóuxiáng|v|đầu hàng|🏳️|敌人最终投降了。|Quân địch cuối cùng đã đầu hàng.
突击|tūjī|v|đột kích, làm gấp||考试前他突击学习了三天。|Trước kỳ thi cậu ấy học gấp ba ngày.
退却|tuìquè|v|rút lui, chùn bước||遇到困难，他从不退却。|Gặp khó khăn anh ấy không bao giờ chùn bước.
退役|tuìyì|v|xuất ngũ, giải nghệ||他二十年前从军队退役。|Ông xuất ngũ hai mươi năm trước.
威力|wēilì|d|uy lực||台风的威力十分惊人。|Uy lực của bão vô cùng đáng sợ.
威慑|wēishè|v|răn đe||这些武器起到了威慑作用。|Số vũ khí này có tác dụng răn đe.
武力|wǔlì|d|vũ lực||我们反对使用武力。|Chúng tôi phản đối dùng vũ lực.
武装|wǔzhuāng|d|vũ trang||武装警察包围了大楼。|Cảnh sát vũ trang bao vây tòa nhà.
牺牲|xīshēng|v|hy sinh||他为国家牺牲了生命。|Ông đã hy sinh mạng sống vì đất nước.
袭击|xíjī|v|tập kích, tấn công||台风袭击了南方沿海。|Bão ập vào ven biển phía nam.
勋章|xūnzhāng|d|huân chương|🎖️|他获得了一枚英雄勋章。|Ông được một tấm huân chương anh hùng.
烟火|yānhuǒ|d|khói lửa; pháo hoa|🎇|仓库里严禁烟火。|Trong kho nghiêm cấm lửa.
掩护|yǎnhù|v|yểm hộ||你们先走，我来掩护！|Các anh đi trước, tôi yểm hộ!
演练|yǎnliàn|v|diễn tập||学校每年都组织防火演练。|Trường năm nào cũng diễn tập phòng cháy.
演习|yǎnxí|v|diễn tập, tập trận||军队正在海上举行演习。|Quân đội đang tập trận trên biển.
炸弹|zhàdàn|d|bom|💣|专家安全地拆除了炸弹。|Chuyên gia tháo bom an toàn.
炸药|zhàyào|d|thuốc nổ|🧨|工人用炸药开山修路。|Công nhân dùng thuốc nổ phá núi làm đường.
占领|zhànlǐng|v|chiếm lĩnh||敌人占领了这座城市。|Quân địch chiếm thành phố này.
战场|zhànchǎng|d|chiến trường||他在战场上受了伤。|Ông bị thương trên chiến trường.
战略|zhànlüè|d|chiến lược||公司制定了长期发展战略。|Công ty đề ra chiến lược phát triển dài hạn.
战士|zhànshì|d|chiến sĩ|🪖|战士们守在边疆。|Các chiến sĩ canh giữ biên cương.
战术|zhànshù|d|chiến thuật||教练改变了比赛的战术。|Huấn luyện viên đổi chiến thuật trận đấu.
战役|zhànyì|d|chiến dịch||这次战役持续了三个月。|Chiến dịch này kéo dài ba tháng.
阵地|zhèndì|d|trận địa||战士们守住了阵地。|Các chiến sĩ giữ vững trận địa.
驻|zhù|v|đóng (quân), thường trú||他是中国驻法国大使。|Ông là đại sứ Trung Quốc tại Pháp.
驻扎|zhùzhā|v|đóng quân||部队驻扎在山脚下。|Bộ đội đóng quân dưới chân núi.
壮烈|zhuàngliè|a|oanh liệt||战士们壮烈牺牲了。|Các chiến sĩ đã hy sinh oanh liệt.
子弹|zǐdàn|d|viên đạn|🔫|枪里没有子弹了。|Súng hết đạn rồi.
自卫|zìwèi|v|tự vệ||女孩子应该学一点儿自卫方法。|Con gái nên học chút cách tự vệ.
作战|zuòzhàn|v|tác chiến||士兵们作战非常勇敢。|Binh sĩ chiến đấu vô cùng dũng cảm.
# Tai nạn và cứu hộ
避难|bìnàn|v|lánh nạn||洪水来时，人们到山上避难。|Khi lũ đến, người ta lên núi lánh nạn.
撤离|chèlí|v|sơ tán, rút khỏi||居民们已经安全撤离。|Cư dân đã sơ tán an toàn.
厄运|èyùn|d|vận rủi||他没有向厄运低头。|Anh ấy không cúi đầu trước vận rủi.
泛滥|fànlàn|v|tràn lan, lụt||夏天这条河经常泛滥。|Mùa hè con sông này hay gây lụt.
防汛|fángxùn|v|phòng chống lụt||雨季到来前要做好防汛准备。|Trước mùa mưa phải chuẩn bị tốt việc chống lụt.
焚烧|fénshāo|v|thiêu đốt|🔥|禁止在田里焚烧稻草。|Cấm đốt rơm rạ ngoài đồng.
海啸|hǎixiào|d|sóng thần|🌊|地震引起了海啸。|Động đất gây ra sóng thần.
浩劫|hàojié|d|đại nạn||这座城市经历了战争的浩劫。|Thành phố này trải qua đại nạn chiến tranh.
呼救|hūjiù|v|kêu cứu|🆘|有人在河里大声呼救。|Có người kêu cứu thất thanh dưới sông.
火焰|huǒyàn|d|ngọn lửa|🔥|火焰从窗口冒出来。|Ngọn lửa phụt ra từ cửa sổ.
解救|jiějiù|v|giải cứu||警察成功解救了人质。|Cảnh sát giải cứu thành công con tin.
警报|jǐngbào|d|báo động|🚨|听到警报，大家立刻离开大楼。|Nghe báo động, mọi người lập tức rời tòa nhà.
空难|kōngnàn|d|tai nạn máy bay||那次空难没有人生还。|Vụ rơi máy bay đó không ai sống sót.
溺水|nìshuǐ|v|đuối nước|🆘|他救了一个溺水的孩子。|Anh ấy cứu một đứa trẻ đuối nước.
丧生|sàngshēng|v|thiệt mạng||二十人在事故中丧生。|Hai mươi người thiệt mạng trong tai nạn.
骚乱|sāoluàn|v|bạo loạn||球赛后，城里发生了骚乱。|Sau trận bóng, trong thành phố xảy ra bạo loạn.
烧毁|shāohuǐ|v|thiêu rụi|🔥|大火烧毁了整栋房子。|Đám cháy thiêu rụi cả căn nhà.
生死|shēngsǐ|d|sống chết||他们是生死与共的朋友。|Họ là những người bạn sống chết có nhau.
尸体|shītǐ|d|thi thể||警察在河里发现了尸体。|Cảnh sát phát hiện thi thể dưới sông.
失事|shīshì|v|gặp nạn (máy bay, tàu)||飞机失事的消息让人震惊。|Tin máy bay gặp nạn khiến người ta bàng hoàng.
失踪|shīzōng|v|mất tích||警察在寻找失踪的孩子。|Cảnh sát đang tìm đứa trẻ mất tích.
受害|shòuhài|v|bị hại||许多居民因污染受害。|Nhiều cư dân bị hại vì ô nhiễm.
疏散|shūsàn|a|sơ tán||大楼里的人很快疏散了。|Người trong tòa nhà nhanh chóng sơ tán.
搜救|sōujiù|v|tìm kiếm cứu nạn||搜救工作还在继续。|Công tác tìm kiếm cứu nạn vẫn tiếp tục.
搜寻|sōuxún|v|tìm kiếm||飞机在海面上搜寻失踪的船。|Máy bay tìm con tàu mất tích trên biển.
逃生|táoshēng|v|thoát thân|🏃|发生火灾时，要从楼梯逃生。|Khi hỏa hoạn phải thoát bằng cầu thang.
挽救|wǎnjiù|v|cứu vớt||医生挽救了他的生命。|Bác sĩ đã cứu mạng anh ấy.
幸存|xìngcún|v|sống sót||只有三个人幸存下来。|Chỉ có ba người sống sót.
幸免|xìngmiǎn|v|may mắn thoát||那场大火，他幸免于难。|Vụ cháy lớn đó, anh ấy may mắn thoát nạn.
性命|xìngmìng|d|tính mạng||医生保住了他的性命。|Bác sĩ đã giữ được tính mạng anh ấy.
隐患|yǐnhuàn|d|mối nguy tiềm ẩn||工厂要及时消除安全隐患。|Nhà máy phải kịp thời loại bỏ mối nguy an toàn.
营救|yíngjiù|v|giải cứu||消防员营救出五名工人。|Lính cứu hỏa giải cứu năm công nhân.
应急|yìngjí|v|ứng phó khẩn cấp||家里应该准备应急药品。|Trong nhà nên có thuốc dùng khẩn cấp.
预警|yùjǐng|v|cảnh báo sớm|⚠️|气象台发布了大雨预警。|Đài khí tượng phát cảnh báo mưa lớn.
遇难|yùnàn|v|gặp nạn, tử nạn||有三名船员遇难。|Có ba thuyền viên tử nạn.
遇险|yùxiǎn|v|gặp nguy hiểm|🆘|一艘渔船在海上遇险。|Một thuyền cá gặp nguy hiểm trên biển.
遭殃|zāoyāng|v|gặp họa||洪水一来，庄稼就遭殃了。|Lũ đến là hoa màu gặp họa.
拯救|zhěngjiù|v|cứu vớt||拯救地球就是拯救我们自己。|Cứu trái đất là cứu chính chúng ta.
重创|zhòngchuāng|v|tổn thất nặng||旅游业受到了重创。|Ngành du lịch bị tổn thất nặng.
撞击|zhuàngjī|v|va đập||汽车撞击了路边的树。|Ô tô đâm vào cây ven đường.
坠落|zhuìluò|v|rơi xuống||一块石头从山上坠落。|Một hòn đá rơi từ trên núi xuống.
# Động tác tay
扒|bā|v|bám, cào, lột||孩子扒着窗户往外看。|Đứa bé bám cửa sổ nhìn ra ngoài.
拔|bá|v|nhổ, rút||医生给他拔了一颗牙。|Bác sĩ nhổ cho anh ấy một chiếc răng.
掰|bāi|v|bẻ, tách (bằng tay)||他把面包掰成两半。|Anh ấy bẻ đôi cái bánh mì.
扳|bān|v|vặn, bẻ, xoay||他用力把开关扳了下来。|Anh ấy dùng sức gạt công tắc xuống.
绑|bǎng|v|buộc, trói|🪢|他用绳子把箱子绑好了。|Anh ấy dùng dây buộc chặt cái thùng lại.
剥|bāo|v|bóc, lột (vỏ)|🥚|孩子学会自己剥鸡蛋了。|Đứa bé đã biết tự bóc trứng.
绷|bēng|v|căng, kéo căng||绳子绷得太紧，快断了。|Dây căng quá, sắp đứt rồi.
拨|bō|v|gạt, quay (số); trích (tiền)||他拨通了家里的电话。|Anh ấy gọi được điện về nhà.
捕捉|bǔzhuō|v|bắt, nắm bắt|📸|相机捕捉到了精彩的瞬间。|Máy ảnh bắt được khoảnh khắc tuyệt vời.
裁|cái|v|cắt (vải, giấy); sa thải|✂️|她把布裁成了两块。|Cô ấy cắt tấm vải làm hai.
采|cǎi|v|hái|💐|孩子们在山上采花。|Bọn trẻ hái hoa trên núi.
蹭|cèng|v|cọ, quẹt; ké, hưởng ké||小猫喜欢在我腿上蹭来蹭去。|Mèo con thích cọ qua cọ lại vào chân tôi.
掺|chān|v|pha, trộn lẫn||他往酒里掺了水。|Hắn pha nước vào rượu.
搀|chān|v|dìu, đỡ||护士搀着病人慢慢走。|Y tá dìu bệnh nhân đi chậm rãi.
缠|chán|v|quấn; quấy rầy||孩子整天缠着妈妈。|Đứa bé suốt ngày bám lấy mẹ.
铲|chǎn|d|xúc, xẻng||大家一起铲掉路上的雪。|Mọi người cùng xúc tuyết trên đường.
扯|chě|v|kéo, giật; tán gẫu||孩子扯着妈妈的衣服不放。|Đứa bé kéo áo mẹ không buông.
持|chí|v|cầm, giữ||他持刀威胁店员。|Hắn cầm dao đe dọa nhân viên cửa hàng.
充|chōng|v|sạc, nạp; làm, giả làm||手机没电了，得充一下。|Điện thoại hết pin rồi, phải sạc chút.
除去|chúqù|v|loại bỏ; ngoài ra||除去房租，他每月只剩两千块。|Trừ tiền nhà, mỗi tháng anh ấy chỉ còn hai nghìn.
触摸|chùmō|v|sờ, chạm|👆|请不要触摸这些作品。|Xin đừng chạm vào các tác phẩm này.
揣|chuāi|v|nhét, giấu (trong áo)||他怀里揣着一封信。|Trong ngực áo anh ấy giấu một lá thư.
捶|chuí|v|đấm, đấm bóp||孙女给奶奶捶背。|Cháu gái đấm lưng cho bà.
戳|chuō|v|chọc, đâm||他用手指戳了我一下。|Anh ấy chọc ngón tay vào tôi một cái.
凑|còu|v|gom góp; ghé sát||大家凑钱给他买了礼物。|Mọi người góp tiền mua quà cho anh ấy.
搓|cuō|v|xoa, vò||他冷得直搓手。|Anh ấy lạnh đến mức cứ xoa tay.
打捞|dǎlāo|v|vớt, trục vớt||工作人员在打捞沉船。|Nhân viên đang trục vớt con tàu chìm.
打消|dǎxiāo|v|xua tan, từ bỏ (ý nghĩ)||他打消了辞职的念头。|Anh ấy từ bỏ ý định nghỉ việc.
逮|dǎi|v|bắt, tóm||猫逮住了一只老鼠。|Mèo tóm được một con chuột.
担|dān|v|(dān) gánh vác; (dàn) gánh||出了问题，我来担责任。|Có chuyện gì, tôi gánh trách nhiệm.
垫|diàn|v|kê, lót; ứng tiền||桌子不稳，垫张纸吧。|Bàn không vững, kê tờ giấy vào đi.
叼|diāo|v|ngậm, tha (bằng miệng)|🐕|小狗叼着一根骨头跑了。|Chó con tha một khúc xương chạy mất.
叠|dié|v|gấp, xếp chồng||起床后要叠被子。|Dậy rồi phải gấp chăn.
钉|dìng|v|đóng (đinh), đính (cúc)|🔨|他把画钉在墙上。|Anh ấy đóng bức tranh lên tường.
丢弃|diūqì|v|vứt bỏ||请不要随便丢弃垃圾。|Xin đừng vứt rác bừa bãi.
兜|dōu|d|túi; bọc lại; đi vòng||他从兜里掏出一把钥匙。|Anh ấy móc từ túi ra một chùm chìa khóa.
耳光|ěrguāng|d|cái tát||她气得打了他一个耳光。|Cô ấy tức quá tát anh ta một cái.
发掘|fājué|v|khai quật, khai thác||教练善于发掘有潜力的球员。|Huấn luyện viên giỏi tìm ra cầu thủ tiềm năng.
仿|fǎng|v|mô phỏng, nhái||这件家具是仿古的。|Món đồ gỗ này là đồ giả cổ.
放置|fàngzhì|v|đặt, để||药品要放置在孩子拿不到的地方。|Thuốc phải để chỗ trẻ con không với tới.
缝|féng|v|(féng) khâu; (fèng) khe hở|🪡|奶奶给我缝好了衣服。|Bà khâu áo xong cho tôi.
敷|fū|v|đắp (thuốc, mặt nạ)||她每晚都敷面膜。|Tối nào cô ấy cũng đắp mặt nạ.
抚摸|fǔmō|v|vuốt ve||她轻轻抚摸着孩子的头。|Cô ấy nhẹ nhàng vuốt đầu đứa bé.
附|fù|v|kèm theo||信里附了一张照片。|Trong thư kèm một tấm ảnh.
改装|gǎizhuāng|v|độ, cải tạo lại||他把旧车改装成了小商店。|Anh ấy cải tạo xe cũ thành cửa hàng nhỏ.
搁|gē|v|đặt, để||把包搁在椅子上吧。|Để túi lên ghế đi.
拱|gǒng|v|cong lên; ủi, đẩy||猪用鼻子拱开了门。|Con lợn dùng mũi ủi cửa ra.
勾|gōu|v|móc; đánh dấu; gợi||老照片勾起了我的回忆。|Ảnh cũ gợi lại ký ức của tôi.
灌|guàn|v|tưới, rót vào, chuốc||他往瓶子里灌满了热水。|Anh ấy rót đầy nước nóng vào chai.
裹|guǒ|v|bọc, quấn||妈妈用毯子裹住孩子。|Mẹ lấy chăn quấn con lại.
轰|hōng|e|ầm; đuổi, nổ súng||他把记者都轰了出去。|Ông ấy đuổi hết phóng viên ra ngoài.
糊|hú|v|dán (hồ); cháy khét, nhão||饭糊了，快关火！|Cơm khét rồi, tắt bếp mau!
挥舞|huīwǔ|v|vung, phất||球迷们挥舞着国旗。|Cổ động viên phất quốc kỳ.
挤压|jǐyā|v|chèn ép, ép||行李里的东西被挤压坏了。|Đồ trong hành lý bị ép hỏng.
拣|jiǎn|v|nhặt, lựa||她拣了几个大苹果。|Cô ấy lựa mấy quả táo to.
绞|jiǎo|v|vặn, xoắn; xay||请帮我把牛肉绞碎。|Hãy xay nhỏ thịt bò giúp tôi.
搅|jiǎo|v|khuấy; quấy rối|🥄|放一点儿糖，搅一搅再喝。|Cho ít đường, khuấy lên rồi uống.
搅拌|jiǎobàn|v|khuấy trộn||把鸡蛋和面粉搅拌在一起。|Khuấy trộn trứng với bột mì.
揭|jiē|v|bóc, vạch, giở||他揭开了锅盖。|Anh ấy giở vung nồi ra.
截|jié|v|chặn, cắt; đoạn||警察截住了一辆可疑的车。|Cảnh sát chặn một chiếc xe khả nghi.
揪|jiū|v|túm, giật||他揪住了小偷的衣服。|Anh ấy túm được áo tên trộm.
扛|káng|v|vác||他扛着箱子上了楼。|Anh ấy vác thùng lên lầu.
磕|kē|v|va, đập, dập||他的头磕在桌子上了。|Đầu anh ấy va vào bàn.
抠|kōu|v|cậy, móc; keo kiệt||别用手抠鼻子。|Đừng lấy tay ngoáy mũi.
挎|kuà|v|khoác, đeo (vai, tay)|👜|她挎着一个小包出门了。|Cô ấy khoác chiếc túi nhỏ ra ngoài.
捆|kǔn|v|bó, buộc||他把旧报纸捆在一起。|Anh ấy buộc báo cũ lại với nhau.
揽|lǎn|v|ôm, kéo vào lòng; nhận về mình||妈妈把孩子揽在怀里。|Mẹ ôm con vào lòng.
捞|lāo|v|vớt; kiếm chác||他从水里捞起一条鱼。|Anh ấy vớt một con cá dưới nước lên.
勒|lēi|v|siết, buộc chặt||这条腰带勒得太紧了。|Cái thắt lưng này siết chặt quá.
拎|līn|v|xách||他拎着两个袋子回家了。|Anh ấy xách hai cái túi về nhà.
搂|lǒu|v|ôm||孩子搂着妈妈的脖子。|Đứa bé ôm cổ mẹ.
抡|lūn|v|vung||他抡起锤子用力砸下去。|Anh ấy vung búa nện mạnh xuống.
蒙|mēng|v|(mēng) lừa, đoán mò; (méng) che, phủ||你别蒙我，我早就知道了。|Đừng lừa tôi, tôi biết từ lâu rồi.
密封|mìfēng|v|bịt kín, niêm phong||请把瓶子密封好。|Hãy đậy kín chai.
瞄准|miáozhǔn|v|nhắm chuẩn|🎯|他瞄准目标，开了一枪。|Anh ấy nhắm mục tiêu, bắn một phát.
磨|mó|v|mài, cọ; (mò) cối xay||鞋太小，脚都磨破了。|Giày chật quá, chân cọ rách cả.
抹|mǒ|v|bôi, phết, lau||她在面包上抹了一层黄油。|Cô ấy phết một lớp bơ lên bánh mì.
挠|náo|v|gãi||他不好意思地挠了挠头。|Anh ấy ngượng ngùng gãi đầu.
撵|niǎn|v|đuổi||他把小狗撵出了屋子。|Anh ấy đuổi con chó con ra khỏi nhà.
捏|niē|v|nặn, bóp, véo|🤏|孩子用泥捏了一只小猫。|Đứa bé nặn con mèo bằng đất.
拧|níng|v|(níng) vắt, véo; (nǐng) vặn||请帮我把毛巾拧干。|Vắt khô khăn giúp tôi với.
挪|nuó|v|dịch, xê dịch||请把椅子往旁边挪一挪。|Hãy dịch ghế sang bên một chút.
刨|páo|v|đào, bới; trừ ra||小狗在院子里刨土。|Chó con bới đất trong sân.
劈|pī|v|bổ, chẻ|🪓|爷爷在院子里劈木头。|Ông bổ củi ngoài sân.
撇|piě|v|nét phẩy; bỏ, gạt sang||这个汉字的第一笔是撇。|Nét đầu của chữ này là nét phẩy.
拼接|pīnjiē|v|ghép nối||这条被子是用碎布拼接的。|Tấm chăn này ghép từ vải vụn.
掐|qiā|v|véo, bấm, ngắt|🤏|别掐花，让大家一起看。|Đừng ngắt hoa, để mọi người cùng ngắm.
撬|qiào|v|cạy||小偷撬开了门锁。|Tên trộm cạy khóa cửa.
切割|qiēgē|v|cắt (kim loại, vật liệu)||这台机器可以切割玻璃。|Máy này có thể cắt kính.
清除|qīngchú|v|dọn sạch, loại bỏ||工人们清除了路上的垃圾。|Công nhân dọn sạch rác trên đường.
去除|qùchú|v|loại bỏ||醋可以去除鱼的味道。|Giấm có thể khử mùi cá.
揉|róu|v|xoa, dụi, nhào||别用手揉眼睛。|Đừng lấy tay dụi mắt.
筛|shāi|v|sàng, lọc||把面粉筛一遍再用。|Rây bột một lượt rồi hãy dùng.
捎|shāo|v|mang giúp, tiện mang||你去超市时帮我捎一斤苹果吧。|Bạn đi siêu thị tiện mua hộ tôi nửa cân táo nhé.
伸手|shēnshǒu|v|chìa tay, giơ tay|🤲|他伸手拿桌子上的书。|Anh ấy với tay lấy sách trên bàn.
疏通|shūtōng|v|khơi thông||工人们在疏通下水道。|Công nhân đang thông cống.
耍|shuǎ|v|chơi, đùa; giở (trò)||别在我面前耍小聪明。|Đừng giở trò khôn vặt trước mặt tôi.
甩|shuǎi|v|vung, vẫy; đá (người yêu)||她把水从手上甩掉。|Cô ấy vẩy nước khỏi tay.
拴|shuān|v|buộc, cột||他把马拴在树上。|Anh ấy buộc ngựa vào cây.
撕|sī|v|xé||她生气地把信撕了。|Cô ấy giận dữ xé lá thư.
淘|táo|v|đãi, vo (gạo); săn (hàng)||做饭前要先淘米。|Trước khi nấu cơm phải vo gạo.
腾|téng|v|dọn ra, bỏ trống; phi||请腾出一个房间给客人。|Hãy dọn một phòng cho khách.
剔除|tīchú|v|loại bỏ||要剔除不合格的产品。|Phải loại bỏ sản phẩm không đạt.
填充|tiánchōng|v|nhồi, lấp đầy||枕头里填充的是棉花。|Trong gối nhồi bông.
捅|tǒng|v|chọc, đâm; gây (chuyện)||他把窗纸捅破了。|Nó chọc thủng giấy dán cửa sổ.
投掷|tóuzhì|v|ném|🥏|禁止向动物投掷食物。|Cấm ném thức ăn cho động vật.
涂|tú|v|bôi, tô, quét|🖌️|她在手上涂了一点儿油。|Cô ấy bôi chút dầu lên tay.
退回|tuìhuí|v|trả lại; lui về||他把礼物退回去了。|Anh ấy trả lại món quà rồi.
托|tuō|v|đỡ, nâng; nhờ||她用双手托着脸。|Cô ấy chống hai tay lên má.
驮|tuó|v|cõng, thồ|🐫|马驮着货物走过山路。|Ngựa thồ hàng đi qua đường núi.
挖掘|wājué|v|đào, khai thác|⛏️|他们在这里挖掘出了古墓。|Họ đào được mộ cổ ở đây.
挽|wǎn|v|khoác (tay), kéo; vãn hồi||她挽着妈妈的胳膊。|Cô ấy khoác tay mẹ.
捂|wǔ|v|bịt, che, ấp|🙊|她捂着嘴笑了。|Cô ấy che miệng cười.
掀|xiān|v|vén, lật, giở||他掀开了锅盖。|Anh ấy mở vung nồi.
削|xiāo|v|gọt|🍎|妈妈在给我削苹果。|Mẹ đang gọt táo cho tôi.
卸|xiè|v|dỡ, tháo||工人们正在卸货。|Công nhân đang dỡ hàng.
修补|xiūbǔ|v|tu bổ, vá||他把破了的网修补好了。|Anh ấy vá xong tấm lưới rách.
悬挂|xuánguà|v|treo|🚩|大楼上悬挂着国旗。|Trên tòa nhà treo quốc kỳ.
寻|xún|v|tìm||他四处寻人，却没有结果。|Anh ấy tìm người khắp nơi mà không có kết quả.
寻觅|xúnmì|v|tìm kiếm||她一直在寻觅真正的爱情。|Cô ấy luôn tìm kiếm tình yêu đích thực.
押|yā|v|cầm cố, áp giải||警察押着犯人上了车。|Cảnh sát áp giải phạm nhân lên xe.
遗失|yíshī|v|đánh mất||证件遗失要马上报告。|Mất giấy tờ phải báo ngay.
倚|yǐ|v|tựa, dựa||他倚着门站着。|Anh ấy đứng tựa cửa.
砸|zá|v|đập, rơi trúng; hỏng||他不小心把杯子砸了。|Anh ấy vô ý làm vỡ cái cốc.
凿|záo|v|đục||工人在石头上凿了一个洞。|Công nhân đục một lỗ trên đá.
榨|zhà|v|ép (dầu, nước)|🧃|她喜欢自己在家榨果汁。|Cô ấy thích tự ép nước quả ở nhà.
沾|zhān|v|dính, chấm||他的衣服上沾了很多泥。|Áo anh ấy dính nhiều bùn.
斩|zhǎn|v|chém, chặt||他一刀斩断了绳子。|Anh ấy một nhát chém đứt dây.
张贴|zhāngtiē|v|dán (thông báo)||墙上不准张贴广告。|Không được dán quảng cáo lên tường.
罩|zhào|v|chụp, trùm; cái chụp||她用布把钢琴罩起来。|Cô ấy lấy vải trùm đàn piano lại.
遮|zhē|v|che||帽子遮住了她的脸。|Cái mũ che mất mặt cô ấy.
遮盖|zhēgài|v|che phủ||厚厚的雪遮盖了道路。|Tuyết dày phủ kín đường.
折叠|zhédié|v|gấp|🪑|这把椅子可以折叠。|Cái ghế này gấp lại được.
枕|zhěn|v|gối đầu||孩子枕着妈妈的手臂睡着了。|Đứa bé gối đầu lên tay mẹ ngủ.
置|zhì|v|đặt, để; sắm||他把别人的意见置于一边。|Anh ấy gạt ý kiến người khác sang một bên.
拄|zhǔ|v|chống (gậy)||老人拄着拐杖过马路。|Cụ già chống gậy qua đường.
贮藏|zhùcáng|v|cất trữ||冬天农民贮藏了很多白菜。|Mùa đông nông dân trữ nhiều cải thảo.
拽|zhuài|v|kéo, lôi||他一把拽住了我的胳膊。|Anh ấy kéo lấy cánh tay tôi.
组装|zǔzhuāng|v|lắp ráp|🔧|他自己组装了一台电脑。|Anh ấy tự lắp một máy tính.
# Vận động và di chuyển
挨|āi|v|(āi) sát cạnh, lần lượt; (ái) chịu, bị||我们挨着坐，说了一路的话。|Chúng tôi ngồi sát nhau, nói chuyện suốt dọc đường.
摆动|bǎidòng|v|đung đưa, lắc lư||树枝在风中轻轻摆动。|Cành cây khẽ đung đưa trong gió.
绊|bàn|v|vấp, vướng chân||他被石头绊了一下，差点儿摔倒。|Anh ấy vấp phải hòn đá, suýt ngã.
奔波|bēnbō|v|bôn ba||他为了生活四处奔波。|Anh ấy bôn ba khắp nơi vì cuộc sống.
奔驰|bēnchí|v|phi nhanh, lao nhanh||几匹马在草原上奔驰。|Mấy con ngựa phi trên thảo nguyên.
奔赴|bēnfù|v|lao đến, lên đường tới||医生们连夜奔赴灾区。|Các bác sĩ lên đường tới vùng thiên tai ngay trong đêm.
奔|bèn|v|lao tới, nhắm tới||他下了车就直奔医院。|Anh ấy xuống xe là lao thẳng đến bệnh viện.
蹦|bèng|v|nhảy|🦘|孩子高兴得蹦了起来。|Đứa bé vui đến mức nhảy cẫng lên.
逼近|bījìn|v|áp sát, đến gần||台风正在逼近沿海地区。|Bão đang áp sát khu vực ven biển.
憋|biē|v|nín, nhịn; bức bối||他在水里能憋气两分钟。|Anh ấy nín thở dưới nước được hai phút.
并肩|bìngjiān|v|kề vai, sát cánh||我们并肩走在街上。|Chúng tôi sánh vai đi trên phố.
步伐|bùfá|d|bước đi, nhịp bước||队伍迈着整齐的步伐前进。|Đội ngũ tiến lên với bước đi đều tăm tắp.
步入|bùrù|v|bước vào||他已经步入中年。|Anh ấy đã bước vào tuổi trung niên.
撤|chè|v|rút, dẹp bỏ||这里危险，快撤！|Chỗ này nguy hiểm, mau rút!
重返|chóngfǎn|v|quay trở lại||他病好后重返工作岗位。|Khỏi bệnh, anh ấy quay lại vị trí công tác.
踹|chuài|v|đạp|🦵|他一脚把门踹开了。|Anh ấy một cước đạp tung cửa.
穿梭|chuānsuō|v|qua lại như con thoi||服务员在客人中间穿梭。|Người phục vụ qua lại như con thoi giữa khách.
穿越|chuānyuè|v|xuyên qua, vượt qua||火车穿越了一片沙漠。|Tàu hỏa xuyên qua một sa mạc.
垂|chuí|v|rủ xuống, cúi||长长的树枝垂到水面上。|Cành cây dài rủ xuống mặt nước.
簇拥|cùyōng|v|vây quanh||歌迷们簇拥着他走出机场。|Người hâm mộ vây quanh anh ấy ra khỏi sân bay.
窜|cuàn|v|chạy tán loạn, lủi||一只老鼠从床底下窜出来。|Một con chuột lủi ra từ gầm giường.
带路|dàilù|v|dẫn đường||我不认识路，你来带路吧。|Tôi không biết đường, bạn dẫn đường đi.
倒退|dàotuì|v|lùi lại, thụt lùi||他吓得倒退了几步。|Anh ấy sợ quá lùi lại mấy bước.
登陆|dēnglù|v|đổ bộ|🌀|台风今天晚上将在海南登陆。|Tối nay bão sẽ đổ bộ vào Hải Nam.
蹬|dēng|v|đạp (chân)|🚲|他用力蹬着自行车上坡。|Anh ấy ra sức đạp xe lên dốc.
抵|dǐ|v|đến, tới; chống||代表团昨天已抵上海。|Đoàn đại biểu hôm qua đã tới Thượng Hải.
动身|dòngshēn|v|lên đường||他们明天一早动身去北京。|Sáng sớm mai họ lên đường đi Bắc Kinh.
动弹|dòngtan|v|nhúc nhích||车里太挤，连动弹都难。|Trong xe chật quá, nhúc nhích cũng khó.
抖|dǒu|v|run; giũ||她冷得全身发抖，手也抖个不停。|Cô ấy lạnh run cả người, tay cũng run không ngừng.
逗留|dòuliú|v|nán lại, lưu lại||我们在上海逗留了三天。|Chúng tôi lưu lại Thượng Hải ba ngày.
翻身|fānshēn|v|trở mình; đổi đời||病人自己不能翻身。|Bệnh nhân không tự trở mình được.
飞翔|fēixiáng|v|bay lượn|🕊️|小鸟在天空自由飞翔。|Chim nhỏ tự do bay lượn trên trời.
赴|fù|v|đi, tới||他将赴国外参加会议。|Ông sẽ ra nước ngoài dự hội nghị.
赶赴|gǎnfù|v|vội đến||消防员立刻赶赴现场。|Lính cứu hỏa lập tức đến hiện trường.
归来|guīlái|v|trở về||英雄归来，全城欢呼。|Anh hùng trở về, cả thành phố hoan hô.
滚动|gǔndòng|v|lăn, cuộn||足球慢慢滚动到他脚边。|Quả bóng từ từ lăn đến chân anh ấy.
环绕|huánrào|v|bao quanh, vòng quanh||小村庄四周群山环绕。|Ngôi làng nhỏ bốn bề núi bao quanh.
晃|huǎng|v|(huǎng) lóa mắt, vụt qua; (huàng) lắc lư||阳光太强，晃得我眼睛疼。|Nắng gắt quá, lóa đau cả mắt.
晃荡|huàngdang|v|lắc lư; lang thang||小船在水面上晃荡。|Con thuyền nhỏ lắc lư trên mặt nước.
回归|huíguī|v|trở về||1997年，香港回归中国。|Năm 1997, Hồng Kông trở về Trung Quốc.
降临|jiànglín|v|giáng xuống, buông xuống||夜幕降临，灯都亮了。|Màn đêm buông xuống, đèn đều sáng.
经|jīng|v|qua, trải qua; kinh sách||这趟火车经上海去南方。|Chuyến tàu này đi miền Nam qua Thượng Hải.
靠拢|kàolǒng|v|sáp lại gần||小船慢慢向岸边靠拢。|Thuyền nhỏ từ từ áp vào bờ.
跨|kuà|v|bước qua, vượt qua||他一步跨过了小沟。|Anh ấy bước một bước qua con rãnh.
溜|liū|v|lẻn, chuồn; trượt||他趁人不注意溜走了。|Cậu ấy thừa lúc không ai để ý chuồn mất.
溜达|liūda|v|đi dạo, tản bộ||吃完饭出去溜达溜达吧。|Ăn xong ra ngoài đi dạo đi.
流浪|liúlàng|v|lang thang||路边有一只流浪猫。|Ven đường có một con mèo hoang.
流淌|liútǎng|v|chảy tràn||河水静静地流淌。|Nước sông lặng lẽ chảy.
流向|liúxiàng|d|hướng chảy||这些钱的流向还不清楚。|Dòng chảy của số tiền này còn chưa rõ.
遛|liù|v|dắt đi dạo|🐕|他每天早上去公园遛狗。|Sáng nào anh ấy cũng dắt chó đi dạo công viên.
逆|nì|v|ngược||他逆着风骑车，很吃力。|Anh ấy đạp xe ngược gió, rất vất vả.
扭头|niǔtóu|v|quay đầu||她什么也没说，扭头就走。|Cô ấy chẳng nói gì, quay đầu bỏ đi.
趴|pā|v|nằm sấp, bò||小狗趴在地上睡觉。|Chó con nằm sấp ngủ dưới đất.
徘徊|páihuái|v|quanh quẩn, do dự||他在门口徘徊了很久。|Anh ấy quanh quẩn trước cửa rất lâu.
攀|pān|v|leo, trèo||他攀着绳子爬上了墙。|Anh ấy bám dây leo lên tường.
盘旋|pánxuán|v|lượn vòng||一只老鹰在空中盘旋。|Một con đại bàng lượn vòng trên không.
偏离|piānlí|v|chệch khỏi||飞机偏离了方向。|Máy bay chệch hướng.
漂泊|piāobó|v|phiêu bạt||他在外漂泊了二十年。|Ông phiêu bạt xứ người hai mươi năm.
漂浮|piāofú|v|nổi trên mặt nước||水面上漂浮着几片叶子。|Mặt nước nổi mấy chiếc lá.
飘浮|piāofú|v|lơ lửng (trên không)|☁️|白云在天上飘浮。|Mây trắng lơ lửng trên trời.
飘扬|piāoyáng|v|tung bay (cờ)|🚩|国旗在广场上空飘扬。|Quốc kỳ tung bay trên quảng trường.
启程|qǐchéng|v|khởi hành||代表团明天启程回国。|Đoàn đại biểu mai khởi hành về nước.
起程|qǐchéng|v|lên đường||天刚亮，他们就起程了。|Trời vừa sáng họ đã lên đường.
迁|qiān|v|dời, chuyển||公司总部迁到了上海。|Trụ sở công ty dời đến Thượng Hải.
迁移|qiānyí|v|di chuyển, di dời||很多农村人口迁移到城市。|Nhiều dân nông thôn chuyển đến thành phố.
舒展|shūzhǎn|v|duỗi ra, giãn ra||起来舒展一下身体吧。|Đứng dậy duỗi người chút đi.
摔跤|shuāijiāo|v|ngã; đấu vật|🤼|路太滑，他不小心摔跤了。|Đường trơn quá, anh ấy sơ ý bị ngã.
缩|suō|v|co, rụt||他冷得把手缩进衣服里。|Anh ấy lạnh quá rụt tay vào áo.
踏|tà|v|giẫm, bước||他终于踏上了回家的路。|Cuối cùng anh ấy đã bước lên đường về nhà.
淌|tǎng|v|chảy (mồ hôi, nước mắt)||他热得直淌汗。|Anh ấy nóng chảy cả mồ hôi.
逃亡|táowáng|v|chạy trốn, lưu vong||他带着家人逃亡国外。|Ông đưa gia đình lưu vong ra nước ngoài.
跳动|tiàodòng|v|đập (tim), nhảy|💓|他的心脏在有力地跳动。|Tim anh ấy đang đập mạnh mẽ.
跳跃|tiàoyuè|v|nhảy nhót||几只猴子在树上跳跃。|Mấy con khỉ nhảy nhót trên cây.
投奔|tóubèn|v|đến nương nhờ||他去城里投奔亲戚。|Anh ấy lên thành phố nương nhờ họ hàng.
脱身|tuōshēn|v|thoát thân, dứt ra||他工作太忙，一时难以脱身。|Anh ấy bận việc quá, nhất thời khó dứt ra.
卧|wò|v|nằm||老牛卧在树下休息。|Con bò già nằm nghỉ dưới gốc cây.
下坠|xiàzhuì|v|rơi xuống||飞机突然开始下坠。|Máy bay đột nhiên rơi xuống.
陷|xiàn|v|sa vào, lún||车轮陷进了泥里。|Bánh xe lún vào bùn.
悬|xuán|v|treo, lơ lửng||这个问题一直悬着没解决。|Vấn đề này cứ treo mãi chưa giải quyết.
扬|yáng|v|giương lên, bay lên||风一吹，地上的沙子就扬起来了。|Gió thổi là cát dưới đất bay lên.
摇摆|yáobǎi|v|lắc lư, dao động||树枝随风摇摆。|Cành cây lắc lư theo gió.
摇晃|yáohuàng|v|rung lắc, chao đảo||地震时，房子不停地摇晃。|Khi động đất, nhà rung lắc không ngừng.
涌|yǒng|v|trào, ùa||泪水从她眼里涌了出来。|Nước mắt trào ra từ mắt cô ấy.
越过|yuèguò|v|vượt qua||他们越过了高山和大河。|Họ vượt qua núi cao sông lớn.
辗转|zhǎnzhuǎn|v|trằn trọc; lòng vòng, qua nhiều nơi||这封信辗转多地才到他手里。|Bức thư này qua nhiều nơi mới đến tay anh ấy.
站立|zhànlì|v|đứng||他的腿受伤了，不能站立。|Chân anh ấy bị thương, không đứng được.
止步|zhǐbù|v|dừng bước|🛑|前方施工，行人止步。|Phía trước thi công, người đi bộ dừng bước.
驻足|zhùzú|v|dừng chân||美丽的风景让人驻足。|Phong cảnh đẹp khiến người ta dừng chân.
转悠|zhuànyou|v|đi loanh quanh||他在公园里转悠了一上午。|Ông đi loanh quanh trong công viên cả sáng.
坠|zhuì|v|rơi, trĩu xuống||一块石头从高处坠了下来。|Một hòn đá rơi từ trên cao xuống.
# Biến đổi của vật thể
迸发|bèngfā|v|bùng ra, bắn ra||心中的热情突然迸发出来。|Nhiệt huyết trong lòng đột nhiên bùng ra.
变换|biànhuàn|v|biến đổi, hoán đổi||灯光不断变换着颜色。|Ánh đèn không ngừng đổi màu.
变形|biànxíng|v|biến dạng||这个塑料盒子已经变形了。|Cái hộp nhựa này đã biến dạng.
缠绕|chánrào|v|quấn quanh||绳子缠绕在一起，解不开。|Dây quấn vào nhau, không gỡ được.
沉淀|chéndiàn|v|lắng đọng||这壶水要沉淀一下才能用。|Bình nước này phải để lắng mới dùng được.
重叠|chóngdié|v|chồng lên nhau||这两个影子重叠在一起。|Hai cái bóng này chồng lên nhau.
重合|chónghé|v|trùng khít||两条线完全重合了。|Hai đường thẳng trùng khít.
重现|chóngxiàn|v|tái hiện||电影重现了当年的场面。|Bộ phim tái hiện cảnh tượng năm xưa.
摧毁|cuīhuǐ|v|phá hủy||地震摧毁了整个村庄。|Động đất phá hủy cả ngôi làng.
错位|cuòwèi|v|lệch vị trí||他的骨头有点儿错位。|Xương anh ấy hơi lệch.
淡化|dànhuà|v|làm nhạt đi, giảm nhẹ||时间会淡化一切痛苦。|Thời gian sẽ làm nhạt mọi nỗi đau.
倒塌|dǎotā|v|sụp đổ|🏚️|大风把那面墙吹倒塌了。|Gió lớn thổi sập bức tường đó.
抵消|dǐxiāo|v|triệt tiêu, bù trừ||这两种力量互相抵消了。|Hai lực này triệt tiêu lẫn nhau.
冻结|dòngjié|v|đóng băng, phong tỏa|🧊|银行冻结了他的账户。|Ngân hàng đã phong tỏa tài khoản của anh ta.
断裂|duànliè|v|gãy, đứt||地震使大桥断裂了。|Động đất làm cầu lớn bị gãy.
堆积|duījī|v|chất đống||桌子上堆积着厚厚的文件。|Trên bàn chất đống tài liệu dày cộp.
反弹|fǎntán|v|bật lại, phục hồi||股市今天反弹了。|Chứng khoán hôm nay đã bật lại.
沸腾|fèiténg|v|sôi; sôi sục|♨️|水在一百度时沸腾。|Nước sôi ở một trăm độ.
分化|fēnhuà|v|phân hóa||社会出现了严重的分化。|Xã hội xuất hiện phân hóa nghiêm trọng.
分裂|fēnliè|v|chia rẽ, phân tách||细胞正在不断分裂。|Tế bào đang không ngừng phân chia.
粉碎|fěnsuì|a|vỡ vụn; đập tan||杯子掉在地上，摔得粉碎。|Cái cốc rơi xuống đất vỡ tan tành.
浮现|fúxiàn|v|hiện lên||往事又浮现在眼前。|Chuyện cũ lại hiện lên trước mắt.
腐烂|fǔlàn|v|thối rữa|🍎|天太热，水果很快就腐烂了。|Trời nóng quá, hoa quả nhanh thối.
腐蚀|fǔshí|v|ăn mòn||酸会腐蚀金属。|Axit ăn mòn kim loại.
复原|fùyuán|v|khôi phục như cũ||专家复原了这件文物。|Chuyên gia đã phục nguyên hiện vật này.
固化|gùhuà|v|đông cứng, cố định||这种材料几分钟就能固化。|Vật liệu này vài phút là đông cứng.
毁|huǐ|v|phá, hủy hoại||大火毁了整座工厂。|Đám cháy lớn hủy hoại cả nhà máy.
毁坏|huǐhuài|v|phá hỏng||请勿毁坏公园的树木。|Xin đừng phá hoại cây cối trong công viên.
毁灭|huǐmiè|v|hủy diệt||核战争会毁灭人类。|Chiến tranh hạt nhân sẽ hủy diệt loài người.
激荡|jīdàng|v|xao động, cuộn trào||他的演讲激荡着每个人的心。|Bài diễn thuyết làm lòng ai cũng xao động.
减退|jiǎntuì|v|giảm sút||老人的听力逐渐减退。|Thính lực người già dần giảm sút.
溅|jiàn|v|bắn tung tóe|💦|水溅了他一身。|Nước bắn khắp người anh ấy.
解散|jiěsàn|v|giải tán||那支乐队去年解散了。|Ban nhạc đó giải tán năm ngoái.
解体|jiětǐ|v|tan rã||飞机在空中解体了。|Máy bay vỡ tan giữa không trung.
剧变|jùbiàn|v|biến đổi lớn||社会正在发生剧变。|Xã hội đang biến đổi dữ dội.
垮|kuǎ|v|sụp, đổ||别把身体累垮了。|Đừng để kiệt quệ sức khỏe.
扩散|kuòsàn|v|lan rộng, khuếch tán||病毒正在迅速扩散。|Vi rút đang lan nhanh.
老化|lǎohuà|v|lão hóa, xuống cấp||这些电线已经老化了。|Mấy dây điện này đã xuống cấp.
裂|liè|v|nứt|💔|镜子裂了一道缝。|Gương nứt một đường.
蔓延|mànyán|v|lan tràn|🔥|大火迅速蔓延到旁边的楼。|Lửa nhanh chóng lan sang tòa nhà bên.
磨损|mósǔn|v|hao mòn||这双鞋的鞋底已经磨损了。|Đế đôi giày này đã mòn.
凝固|nínggù|v|đông lại, ngưng đọng||血已经凝固了。|Máu đã đông lại.
凝结|níngjié|v|ngưng tụ||空气中的水凝结成了冰。|Nước trong không khí ngưng tụ thành băng.
浓缩|nóngsuō|v|cô đặc||这种果汁是浓缩的，要加水喝。|Loại nước quả này là loại cô đặc, phải pha thêm nước.
膨胀|péngzhàng|v|phình ra, bành trướng||物体受热会膨胀。|Vật thể gặp nóng sẽ nở ra.
破裂|pòliè|v|vỡ, rạn nứt||水管破裂，水流了一地。|Ống nước vỡ, nước chảy đầy sàn.
破碎|pòsuì|v|vỡ nát||地上到处是破碎的玻璃。|Dưới đất đầy kính vỡ.
切换|qiēhuàn|v|chuyển đổi (qua lại)|🔀|手机可以在两种语言间切换。|Điện thoại có thể chuyển giữa hai ngôn ngữ.
趋于|qūyú|v|có xu hướng||局势逐渐趋于稳定。|Tình thế dần đi vào ổn định.
融|róng|v|tan chảy; hòa vào||春天来了，冰雪都融了。|Xuân về, băng tuyết tan hết.
伸缩|shēnsuō|v|co giãn||这根杆子可以伸缩。|Cây gậy này có thể co giãn.
渗|shèn|v|thấm, rỉ||雨水从墙上渗了进来。|Nước mưa thấm qua tường vào.
渗透|shèntòu|v|thẩm thấu, thâm nhập||水渗透到土里去了。|Nước đã thấm vào đất.
升华|shēnghuá|v|thăng hoa||艺术是生活的升华。|Nghệ thuật là sự thăng hoa của cuộc sống.
收缩|shōusuō|v|co lại||天气一冷，金属就会收缩。|Trời lạnh là kim loại co lại.
衰减|shuāijiǎn|v|suy giảm (tín hiệu, sức)||信号随着距离衰减。|Tín hiệu suy giảm theo khoảng cách.
缩水|suōshuǐ|v|co rút (giặt); teo lại||这件衣服洗了以后缩水了。|Áo này giặt xong bị co.
塌|tā|v|sập, sụp||老房子的墙塌了。|Tường nhà cũ sập rồi.
替换|tìhuàn|v|thay thế||请用别的词替换这个词。|Hãy thay từ này bằng từ khác.
退化|tuìhuà|v|thoái hóa||长期不用，眼睛会退化。|Lâu ngày không dùng, mắt sẽ thoái hóa.
脱落|tuōluò|v|rụng, bong||墙上的漆开始脱落。|Sơn tường bắt đầu bong.
瓦解|wǎjiě|v|tan rã||敌人的军队很快瓦解了。|Quân địch nhanh chóng tan rã.
消|xiāo|v|tan, tiêu; cần||脸上的红点慢慢消了。|Nốt đỏ trên mặt dần tan.
泄|xiè|v|xả, rò; trút||轮胎慢慢地泄了气。|Lốp xe dần dần xì hơi.
泄漏|xièlòu|v|rò rỉ||化工厂发生了气体泄漏。|Nhà máy hóa chất bị rò khí.
削弱|xuēruò|v|làm suy yếu||长期战争削弱了国家的力量。|Chiến tranh kéo dài làm suy yếu đất nước.
衍生|yǎnshēng|v|phái sinh||网络衍生出许多新职业。|Mạng sinh ra nhiều nghề mới.
溢|yì|v|tràn ra||水太满，从杯子里溢出来了。|Nước đầy quá, tràn khỏi cốc.
诱发|yòufā|v|gây ra, dẫn đến||压力太大会诱发疾病。|Áp lực quá lớn sẽ gây bệnh.
再现|zàixiàn|v|tái hiện||这幅画再现了当时的生活。|Bức tranh này tái hiện cuộc sống thời đó.
震|zhèn|v|rung, chấn động||爆炸声震碎了玻璃。|Tiếng nổ làm vỡ kính.
震动|zhèndòng|v|rung động, chấn động||火车开过，窗户都在震动。|Tàu chạy qua, cửa sổ rung lên.
蒸发|zhēngfā|v|bốc hơi|💧|太阳一晒，水很快就蒸发了。|Nắng chiếu là nước bốc hơi nhanh.
转化|zhuǎnhuà|v|chuyển hóa||太阳能可以转化为电能。|Năng lượng mặt trời có thể chuyển thành điện.
滋生|zīshēng|v|sinh sôi||脏水容易滋生蚊子。|Nước bẩn dễ sinh muỗi.
# Nói năng và trao đổi
哀求|āiqiú|v|van xin, cầu khẩn||他哀求父母再给他一次机会。|Anh ấy van xin bố mẹ cho thêm một cơ hội.
保密|bǎomì|v|giữ bí mật|🤫|这件事请你一定要保密。|Việc này xin bạn nhất định phải giữ bí mật.
保重|bǎozhòng|v|giữ gìn sức khỏe||天冷了，请多保重。|Trời lạnh rồi, xin giữ gìn sức khỏe.
报|bào|v|báo, trình báo; tờ báo||请报一下你的姓名和电话。|Xin cho biết họ tên và số điện thoại.
辩|biàn|v|tranh luận, biện||他们为这个问题辩了一上午。|Họ tranh luận vấn đề này cả buổi sáng.
辩解|biànjiě|v|phân bua, biện bạch||事实很清楚，你不用辩解了。|Sự thật rõ ràng, bạn khỏi biện bạch.
辩论|biànlùn|v|tranh biện||他们参加了大学生辩论比赛。|Họ tham gia cuộc thi tranh biện sinh viên.
表述|biǎoshù|v|trình bày, diễn đạt||请把你的观点表述清楚。|Hãy trình bày rõ quan điểm của bạn.
表态|biǎotài|v|tỏ thái độ, bày tỏ lập trường||经理还没有表态。|Giám đốc vẫn chưa bày tỏ lập trường.
驳回|bóhuí|v|bác bỏ||法院驳回了他的请求。|Tòa án bác bỏ yêu cầu của anh ta.
插嘴|chāzuǐ|v|nói leo, chen lời||大人说话，小孩儿别插嘴。|Người lớn nói chuyện, trẻ con đừng chen vào.
阐释|chǎnshì|v|giảng giải, diễn giải||作者阐释了自己的观点。|Tác giả diễn giải quan điểm của mình.
阐述|chǎnshù|v|trình bày, luận giải||他在会上阐述了改革的意义。|Ông trình bày ý nghĩa của cải cách tại cuộc họp.
畅谈|chàngtán|v|trò chuyện thỏa thích||朋友们畅谈各自的理想。|Bạn bè thỏa thích nói về ước mơ của mình.
倡议|chàngyì|v|kêu gọi, sáng kiến||学生会倡议大家节约用水。|Hội sinh viên kêu gọi mọi người tiết kiệm nước.
陈述|chénshù|v|trình bày, trần thuật||请你陈述一下事情的经过。|Xin anh trình bày diễn biến sự việc.
澄清|chéngqīng|a|làm sáng tỏ, đính chính||他出面澄清了事实。|Ông ra mặt làm sáng tỏ sự thật.
重申|chóngshēn|v|nhắc lại, tái khẳng định||发言人重申了政府的立场。|Người phát ngôn tái khẳng định lập trường của chính phủ.
传言|chuányán|d|tin đồn||不要相信没有根据的传言。|Đừng tin những tin đồn vô căn cứ.
辞|cí|v|từ (chức, việc); lời lẽ||他辞了工作去旅行。|Anh ấy bỏ việc đi du lịch.
催促|cuīcù|v|thúc giục||妈妈不停地催促我快一点儿。|Mẹ không ngừng giục tôi nhanh lên.
磋商|cuōshāng|v|đàm phán, bàn bạc||双方就价格进行了磋商。|Hai bên đã bàn bạc về giá.
打岔|dǎchà|v|ngắt lời, nói xen||你先别打岔，听我说完。|Khoan ngắt lời, nghe tôi nói hết đã.
当心|dāngxīn|v|cẩn thận|⚠️|地上滑，当心一点儿！|Sàn trơn, cẩn thận đấy!
嘀咕|dígu|v|lẩm bẩm, thì thầm||你们俩在嘀咕什么？|Hai người đang thì thầm gì thế?
叮嘱|dīngzhǔ|v|dặn dò||妈妈再三叮嘱我注意安全。|Mẹ dặn đi dặn lại tôi chú ý an toàn.
敦促|dūncù|v|hối thúc, thúc giục||联合国敦促双方停火。|Liên Hợp Quốc hối thúc hai bên ngừng bắn.
发誓|fāshì|v|thề||我发誓，我没有骗你。|Tôi thề tôi không lừa bạn.
反驳|fǎnbó|v|phản bác||他的话很有道理，我无法反驳。|Lời anh ấy rất có lý, tôi không phản bác được.
反问|fǎnwèn|v|hỏi vặn lại||他不回答，反问我为什么。|Anh ấy không trả lời mà hỏi vặn lại tôi vì sao.
诽谤|fěibàng|v|phỉ báng||他因诽谤他人被告上法庭。|Anh ta bị kiện ra tòa vì phỉ báng người khác.
废话|fèihuà|d|lời thừa, nói nhảm||少说废话，快干活儿！|Bớt nói nhảm, làm việc mau!
吩咐|fēnfù|v|dặn, sai bảo||经理吩咐秘书准备材料。|Giám đốc dặn thư ký chuẩn bị tài liệu.
附和|fùhè|v|phụ họa||他自己没有想法，总是附和别人。|Anh ấy không có ý riêng, toàn phụ họa người khác.
高见|gāojiàn|d|cao kiến||请问您有什么高见？|Xin hỏi ngài có cao kiến gì?
告|gào|v|báo; kiện||他把那家公司告了。|Anh ấy đã kiện công ty đó.
告诫|gàojiè|v|răn dạy, cảnh báo||父亲告诫他不要骄傲。|Cha răn anh ấy đừng kiêu ngạo.
告知|gàozhī|v|cho biết, thông báo||如有变化，请及时告知。|Nếu có thay đổi, xin kịp thời báo cho biết.
鼓动|gǔdòng|v|cổ động, xúi||在朋友的鼓动下，他报了名。|Được bạn bè cổ động, anh ấy đã đăng ký.
过问|guòwèn|v|hỏi đến, can dự||父亲从不过问我的工作。|Bố chẳng bao giờ hỏi đến công việc của tôi.
寒暄|hánxuān|v|hàn huyên, chào hỏi||两人寒暄了几句就进入正题。|Hai người chào hỏi vài câu rồi vào chuyện chính.
呵|hē|v|hà hơi; quở mắng||他呵了口气，暖暖手。|Anh ấy hà hơi cho ấm tay.
哼|hēng|v|hừ; ngân nga|🎵|她一边做饭一边哼着歌。|Cô ấy vừa nấu cơm vừa ngân nga hát.
吼|hǒu|v|gào, gầm|🦁|他生气地吼了一声。|Anh ấy giận dữ gầm lên một tiếng.
呼|hū|v|gọi, hô; thở ra||他长长地呼了一口气。|Anh ấy thở ra một hơi dài.
呼唤|hūhuàn|v|kêu gọi, gọi||妈妈在远处呼唤我的名字。|Mẹ ở đằng xa gọi tên tôi.
呼声|hūshēng|d|tiếng hô, tiếng nói (dư luận)||政府听到了群众的呼声。|Chính phủ đã nghe tiếng nói của quần chúng.
呼吁|hūyù|v|kêu gọi|📣|专家呼吁大家保护野生动物。|Chuyên gia kêu gọi mọi người bảo vệ động vật hoang dã.
胡说|húshuō|v|nói bậy||你胡说，我没拿你的东西。|Anh nói bậy, tôi không lấy đồ của anh.
话语|huàyǔ|d|lời nói||老师温暖的几句话语让我很感动。|Mấy lời ấm áp của thầy làm tôi rất cảm động.
谎话|huǎnghuà|d|lời nói dối|🤥|他说的全是谎话。|Anh ta nói toàn lời dối trá.
谎言|huǎngyán|d|lời dối trá||谎言早晚会被揭穿。|Lời dối trá sớm muộn cũng bị vạch trần.
回应|huíyìng|v|đáp lại||公司至今没有回应。|Công ty đến nay chưa phản hồi.
获悉|huòxī|v|được biết||记者获悉，两国将恢复谈判。|Phóng viên được biết hai nước sẽ nối lại đàm phán.
检讨|jiǎntǎo|v|kiểm điểm||他写了一份检讨。|Cậu ấy viết một bản kiểm điểm.
讲理|jiǎnglǐ|v|nói lý lẽ||你这个人怎么不讲理呢？|Anh này sao không biết lý lẽ gì cả?
交代|jiāodài|v|dặn dò, khai báo, bàn giao||经理交代我下午去机场接人。|Giám đốc dặn tôi chiều ra sân bay đón người.
交涉|jiāoshè|v|thương lượng, giao thiệp||他代表公司和对方交涉。|Anh ấy thay mặt công ty thương lượng với đối phương.
揭发|jiēfā|v|tố giác||有人揭发了他的罪行。|Có người tố giác tội của hắn.
揭露|jiēlù|v|phơi bày, vạch trần||记者揭露了事情的真相。|Phóng viên phơi bày sự thật.
借口|jièkǒu|d|cái cớ||迟到就是迟到，别找借口。|Muộn là muộn, đừng kiếm cớ.
警示|jǐngshì|v|cảnh báo||路边立着一块警示牌。|Ven đường dựng một tấm biển cảnh báo.
据悉|jùxī|v|được biết||据悉，新地铁明年开通。|Được biết, tàu điện ngầm mới năm sau thông xe.
开场白|kāichǎngbái|d|lời mở đầu||主持人的开场白很幽默。|Lời mở đầu của người dẫn rất dí dỏm.
抗议|kàngyì|v|phản đối|✊|市民上街抗议房价上涨。|Người dân xuống đường phản đối giá nhà tăng.
恳求|kěnqiú|v|khẩn cầu||孩子恳求妈妈别走。|Đứa bé khẩn cầu mẹ đừng đi.
口气|kǒuqì|d|giọng điệu||听他的口气，好像不太高兴。|Nghe giọng thì có vẻ anh ấy không vui.
口头禅|kǒutóuchán|d|câu cửa miệng||“没问题”是他的口头禅。|"Không vấn đề" là câu cửa miệng của anh ấy.
口音|kǒuyīn|d|giọng (vùng miền)||他说话带南方口音。|Anh ấy nói giọng miền Nam.
朗诵|lǎngsòng|v|ngâm, đọc diễn cảm||她在晚会上朗诵了一首诗。|Cô ấy đọc diễn cảm một bài thơ trong đêm hội.
唠叨|láodao|v|lải nhải, cằn nhằn||妈妈总是唠叨我穿得太少。|Mẹ cứ cằn nhằn tôi mặc ít quá.
列举|lièjǔ|v|liệt kê||请列举三个例子。|Hãy liệt kê ba ví dụ.
论述|lùnshù|v|luận bàn, trình bày||作者论述了教育的重要性。|Tác giả luận bàn tầm quan trọng của giáo dục.
论证|lùnzhèng|v|luận chứng, chứng minh||专家反复论证了这个方案。|Chuyên gia đã luận chứng phương án này nhiều lần.
啰唆|luōsuo|a|dài dòng||你别这么啰唆，快说重点。|Đừng dài dòng thế, vào ý chính đi.
瞒|mán|v|giấu, che giấu||这件事不能瞒着父母。|Việc này không được giấu bố mẹ.
鸣|míng|v|kêu, hót, réo||夏天的晚上，虫子鸣个不停。|Đêm hè, côn trùng kêu không ngớt.
呐喊|nàhǎn|v|hò hét||球迷们为自己的球队呐喊。|Cổ động viên hò hét cho đội mình.
诺言|nuòyán|d|lời hứa||他实现了自己的诺言。|Anh ấy đã giữ lời hứa.
抨击|pēngjī|v|đả kích, chỉ trích||媒体纷纷抨击这项政策。|Truyền thông đua nhau chỉ trích chính sách này.
批判|pīpàn|v|phê phán||小说批判了旧社会的不公平。|Tiểu thuyết phê phán sự bất công của xã hội cũ.
泼冷水|pō lěngshuǐ|e|dội gáo nước lạnh||别给孩子泼冷水，多鼓励他。|Đừng dội nước lạnh vào con, hãy động viên nó.
乞求|qǐqiú|v|cầu xin||他跪在地上乞求原谅。|Anh ta quỳ xuống cầu xin tha thứ.
洽谈|qiàtán|v|đàm phán, trao đổi (làm ăn)||两家公司正在洽谈合作。|Hai công ty đang đàm phán hợp tác.
谴责|qiǎnzé|v|lên án||各国强烈谴责这次袭击。|Các nước lên án mạnh mẽ vụ tấn công này.
倾诉|qīngsù|v|giãi bày||她向朋友倾诉心中的烦恼。|Cô ấy trút nỗi phiền muộn với bạn.
诠释|quánshì|v|diễn giải||演员完美地诠释了这个角色。|Diễn viên diễn giải hoàn hảo vai này.
劝告|quàngào|v|khuyên bảo||他不听医生的劝告，还在抽烟。|Ông không nghe lời khuyên bác sĩ, vẫn hút thuốc.
劝说|quànshuō|v|khuyên nhủ||朋友们劝说他留下来。|Bạn bè khuyên anh ấy ở lại.
劝阻|quànzǔ|v|can ngăn||大家的劝阻没有用，他还是走了。|Mọi người can ngăn vô ích, anh ấy vẫn đi.
嚷|rǎng|v|la, gào||别嚷了，孩子在睡觉。|Đừng la nữa, con đang ngủ.
撒谎|sāhuǎng|v|nói dối|🤥|他撒谎时会脸红。|Anh ấy nói dối là đỏ mặt.
商讨|shāngtǎo|v|bàn thảo||大家正在商讨解决办法。|Mọi người đang bàn cách giải quyết.
商议|shāngyì|v|thương nghị||这件事需要全家商议。|Việc này cần cả nhà bàn bạc.
声称|shēngchēng|v|tuyên bố, tự nhận||他声称自己是无辜的。|Anh ta tuyên bố mình vô tội.
声明|shēngmíng|v|tuyên bố||公司发表了一份声明。|Công ty ra một tuyên bố.
实话实说|shíhuà-shíshuō|e|nói thẳng nói thật||实话实说，我不喜欢这份工作。|Nói thật thì tôi không thích công việc này.
说谎|shuōhuǎng|v|nói dối|🤥|好孩子不说谎。|Bé ngoan không nói dối.
说情|shuōqíng|v|xin hộ, nói giúp||他找人替自己说情。|Anh ta nhờ người nói giúp cho mình.
怂恿|sǒngyǒng|v|xúi giục||朋友怂恿他逃课。|Bạn xúi cậu ấy trốn học.
诉苦|sùkǔ|v|than khổ||她常常向朋友诉苦。|Cô ấy hay than khổ với bạn.
诉求|sùqiú|v|yêu cầu, nguyện vọng||公司应该听听员工的诉求。|Công ty nên lắng nghe nguyện vọng nhân viên.
诉说|sùshuō|v|kể lể, giãi bày||他诉说着自己的不幸。|Anh ấy kể về nỗi bất hạnh của mình.
谈及|tánjí|v|nhắc đến||谈及家乡，他非常自豪。|Nhắc đến quê hương, anh ấy rất tự hào.
坦白|tǎnbái|a|thú thật, thẳng thắn||他向妻子坦白了一切。|Anh ấy thú thật mọi chuyện với vợ.
坦言|tǎnyán|v|nói thẳng, thừa nhận||他坦言自己压力很大。|Anh ấy thừa nhận áp lực rất lớn.
讨|tǎo|v|đòi, xin; chuốc lấy||他上门讨债来了。|Anh ta đến tận nhà đòi nợ.
提及|tíjí|v|nhắc tới||他从未提及自己的过去。|Anh ấy chưa bao giờ nhắc quá khứ của mình.
提议|tíyì|v|đề nghị, đề xuất||我提议大家休息十分钟。|Tôi đề nghị mọi người nghỉ mười phút.
调侃|tiáokǎn|v|trêu đùa||朋友们常拿他的身高调侃。|Bạn bè hay lấy chiều cao anh ấy ra trêu.
通报|tōngbào|v|thông báo (chính thức)||学校通报批评了三名学生。|Trường ra thông báo phê bình ba học sinh.
吐槽|tǔcáo|v|cà khịa, than phiền||网友们纷纷吐槽这部电视剧。|Cư dân mạng thi nhau chê phim này.
挖苦|wāku|v|mỉa mai, chế giễu||别挖苦他，他已经尽力了。|Đừng mỉa mai anh ấy, anh ấy đã cố hết sức.
委婉|wěiwǎn|a|khéo léo, uyển chuyển||她委婉地拒绝了邀请。|Cô ấy khéo léo từ chối lời mời.
污蔑|wūmiè|v|bôi nhọ||你这是污蔑，我没有偷东西！|Anh đang bôi nhọ, tôi không ăn trộm!
闲话|xiánhuà|d|chuyện phiếm, lời đàm tiếu||别在背后说人闲话。|Đừng nói xấu sau lưng người khác.
响应|xiǎngyìng|v|hưởng ứng||大家积极响应学校的号召。|Mọi người tích cực hưởng ứng lời kêu gọi của trường.
协商|xiéshāng|v|hiệp thương, thương lượng||双方通过协商解决了问题。|Hai bên giải quyết vấn đề bằng thương lượng.
心声|xīnshēng|d|tiếng lòng||这首歌唱出了农民工的心声。|Bài hát này nói lên tiếng lòng người lao động xa quê.
许|xǔ|v|cho phép; hứa; có lẽ||爷爷不许我们在屋子里踢球。|Ông không cho chúng tôi đá bóng trong nhà.
絮叨|xùdao|a|lải nhải||奶奶一见面就絮叨个不停。|Bà cứ gặp là lải nhải không ngừng.
宣称|xuānchēng|v|tuyên bố||他宣称自己发现了新大陆。|Ông tuyên bố mình phát hiện lục địa mới.
宣读|xuāndú|v|đọc (văn bản)||法官宣读了判决书。|Thẩm phán đọc bản án.
宣告|xuāngào|v|tuyên cáo||新中国于1949年宣告成立。|Nước Trung Quốc mới tuyên bố thành lập năm 1949.
宣誓|xuānshì|v|tuyên thệ|✋|新总统今天宣誓就职。|Tổng thống mới hôm nay tuyên thệ nhậm chức.
宣扬|xuānyáng|v|tuyên truyền, rêu rao||他从不宣扬自己做的好事。|Anh ấy không bao giờ rêu rao việc tốt mình làm.
训|xùn|v|mắng, dạy bảo||他因为迟到被老师训了一顿。|Cậu ấy đến muộn bị thầy mắng một trận.
言论|yánlùn|d|ngôn luận||公民有言论自由。|Công dân có tự do ngôn luận.
演说|yǎnshuō|v|diễn thuyết|🎤|他的演说打动了所有人。|Bài diễn thuyết của ông làm lay động mọi người.
谣言|yáoyán|d|tin đồn nhảm||不要相信网上的谣言。|Đừng tin tin đồn trên mạng.
议|yì|v|bàn, nghị||这件事明天再议。|Việc này mai bàn tiếp.
议题|yìtí|d|chủ đề thảo luận||环保是大会的主要议题。|Môi trường là chủ đề chính của đại hội.
异议|yìyì|d|ý kiến phản đối||对这个决定，没有人提出异议。|Không ai phản đối quyết định này.
隐瞒|yǐnmán|v|giấu giếm||他隐瞒了自己的病情。|Anh ấy giấu bệnh của mình.
预言|yùyán|v|tiên đoán|🔮|他的预言变成了现实。|Lời tiên đoán của ông thành hiện thực.
曰|yuē|v|nói rằng (văn ngôn)||古文中“曰”是“说”的意思。|Trong cổ văn, "viết" nghĩa là "nói".
赞美|zànměi|v|ca ngợi||诗人赞美了春天。|Nhà thơ ca ngợi mùa xuân.
赞扬|zànyáng|v|biểu dương, khen ngợi||大家都赞扬他的勇敢。|Mọi người đều khen sự dũng cảm của anh ấy.
责备|zébèi|v|trách mắng||妈妈没有责备他，只是摇了摇头。|Mẹ không trách cậu ấy, chỉ lắc đầu.
争辩|zhēngbiàn|v|tranh cãi||他不想跟别人争辩。|Anh ấy không muốn tranh cãi với ai.
争执|zhēngzhí|v|tranh chấp, cãi cọ||他们为一点儿小事争执起来。|Họ cãi cọ vì chuyện nhỏ.
指点|zhǐdiǎn|v|chỉ bảo||谢谢您的指点。|Cảm ơn sự chỉ bảo của ông.
质问|zhìwèn|v|chất vấn||她生气地质问他为什么撒谎。|Cô ấy giận dữ chất vấn sao anh nói dối.
致辞|zhìcí|v|đọc diễn văn|🎤|校长在典礼上致辞。|Hiệu trưởng đọc diễn văn trong buổi lễ.
忠告|zhōnggào|v|lời khuyên chân thành||我会记住您的忠告。|Tôi sẽ nhớ lời khuyên của ông.
嘱咐|zhǔfù|v|dặn dò||医生嘱咐他按时吃药。|Bác sĩ dặn anh ấy uống thuốc đúng giờ.
转达|zhuǎndá|v|chuyển lời||请转达我对他的问候。|Xin chuyển lời hỏi thăm của tôi tới ông ấy.
追问|zhuīwèn|v|gặng hỏi||在大家的追问下，他说了实话。|Bị mọi người gặng hỏi, anh ấy nói thật.
自称|zìchēng|v|tự xưng||那个人自称是记者。|Người đó tự xưng là phóng viên.
走漏|zǒulòu|v|để lộ (tin)||有人走漏了消息。|Có người để lộ tin.
座谈|zuòtán|v|tọa đàm||校长和学生们座谈。|Hiệu trưởng tọa đàm với sinh viên.
# Cư xử và giúp đỡ
安抚|ānfǔ|v|vỗ về, trấn an||老师安抚着哭泣的孩子。|Cô giáo vỗ về đứa trẻ đang khóc.
安置|ānzhì|v|sắp xếp chỗ ở, ổn định chỗ||政府已经安置好了灾区群众。|Chính quyền đã bố trí chỗ ở cho người dân vùng thiên tai.
摆平|bǎipíng|v|dàn xếp ổn thỏa||这件事他很快就摆平了。|Việc này anh ấy nhanh chóng dàn xếp xong.
拜会|bàihuì|v|đến chào, thăm hỏi (ngoại giao)||代表团明天将拜会总理。|Ngày mai đoàn đại biểu sẽ đến chào thủ tướng.
拜见|bàijiàn|v|bái kiến, yết kiến||他专程去拜见自己的老师。|Anh ấy đặc biệt đến bái kiến thầy mình.
拜托|bàituō|v|nhờ vả, làm ơn|🙏|拜托你帮我照顾一下孩子。|Làm ơn trông con giúp tôi một chút.
颁发|bānfā|v|trao, cấp (giải, bằng)||校长为毕业生颁发证书。|Hiệu trưởng trao bằng cho sinh viên tốt nghiệp.
报答|bàodá|v|báo đáp||我不知道怎么报答您。|Tôi không biết báo đáp ông thế nào.
表彰|biǎozhāng|v|biểu dương, khen thưởng|🏅|大会表彰了十名优秀教师。|Đại hội biểu dương mười giáo viên ưu tú.
补救|bǔjiù|v|cứu vãn, khắc phục||现在补救还来得及。|Bây giờ khắc phục vẫn còn kịp.
补助|bǔzhù|v|trợ cấp||学校给贫困学生发放补助。|Trường phát trợ cấp cho học sinh nghèo.
不敢当|bùgǎndāng|v|không dám nhận (lời khen)||您太夸奖我了，真不敢当。|Ông khen quá, tôi thật không dám nhận.
成全|chéngquán|v|tác thành, giúp toại nguyện||父母终于成全了他们。|Cuối cùng bố mẹ cũng tác thành cho họ.
出面|chūmiàn|v|đứng ra||最后由经理出面解决问题。|Cuối cùng giám đốc đứng ra giải quyết vấn đề.
处事|chǔshì|v|xử sự||他处事公平，大家都信任他。|Ông xử sự công bằng, ai cũng tin tưởng.
串门|chuànmén|v|sang nhà chơi||过年时邻居们互相串门。|Dịp Tết hàng xóm sang nhà nhau chơi.
慈善|císhàn|a|từ thiện|💝|她热心慈善事业。|Cô ấy nhiệt tâm với sự nghiệp từ thiện.
伺候|cìhou|v|hầu hạ, chăm nom||她伺候生病的母亲三年了。|Cô ấy chăm sóc người mẹ ốm đã ba năm.
赐|cì|v|ban cho||这是上天赐给我们的礼物。|Đây là món quà trời ban cho chúng ta.
赐教|cìjiào|v|chỉ giáo (khiêm nhường)||有不对的地方，请您赐教。|Có chỗ nào sai, xin ngài chỉ giáo.
促成|cùchéng|v|thúc đẩy thành công||他促成了两家公司的合作。|Ông đã giúp hai công ty hợp tác thành công.
打发|dǎfa|v|đuổi khéo; giết (thời gian)||他靠看书打发时间。|Anh ấy đọc sách giết thời gian.
打搅|dǎjiǎo|v|làm phiền||对不起，打搅您休息了。|Xin lỗi đã làm phiền ông nghỉ ngơi.
道别|dàobié|v|từ biệt|👋|他跟大家一一道别。|Anh ấy từ biệt từng người.
得体|détǐ|a|đúng mực, phù hợp||她说话做事都很得体。|Cô ấy nói năng làm việc đều đúng mực.
得罪|dézuì|v|đắc tội, làm mất lòng||他说话太直，得罪了不少人。|Anh ấy nói thẳng quá, làm mất lòng nhiều người.
断绝|duànjué|v|cắt đứt||两国断绝了外交关系。|Hai nước cắt đứt quan hệ ngoại giao.
对得起|duìdeqǐ|v|xứng đáng với, không phụ||只有努力才对得起父母。|Chỉ có cố gắng mới không phụ lòng bố mẹ.
兑现|duìxiàn|v|thực hiện (lời hứa); đổi ra tiền||他兑现了自己的承诺。|Anh ấy đã thực hiện lời hứa của mình.
放过|fàngguò|v|bỏ qua, tha||请你放过他这一次吧。|Xin anh tha cho nó lần này.
分寸|fēncun|d|chừng mực||说话要有分寸。|Nói năng phải có chừng mực.
分担|fēndān|v|san sẻ||丈夫应该分担家务。|Người chồng nên san sẻ việc nhà.
扶持|fúchí|v|nâng đỡ, hỗ trợ||政府扶持小企业发展。|Chính phủ hỗ trợ doanh nghiệp nhỏ phát triển.
抚恤|fǔxù|v|trợ cấp, an ủi (gia đình người mất)||政府抚恤了死者的家属。|Chính phủ trợ cấp cho gia đình người đã mất.
告辞|gàocí|v|cáo từ||时间不早了，我该告辞了。|Muộn rồi, tôi xin cáo từ.
恭敬|gōngjìng|a|cung kính||他恭敬地给老师倒茶。|Anh ấy cung kính rót trà cho thầy.
恭维|gōngwéi|v|tâng bốc, khen lấy lòng||他说了很多恭维的话。|Anh ta nói nhiều lời tâng bốc.
关照|guānzhào|v|quan tâm giúp đỡ||我刚来，请多多关照。|Tôi mới đến, xin giúp đỡ nhiều.
过奖|guòjiǎng|v|quá khen||您过奖了，我做得还不够好。|Ông quá khen, tôi làm vẫn chưa đủ tốt.
好说|hǎoshuō|v|dễ nói, dễ bàn||价钱好说，质量要保证。|Giá dễ bàn, chất lượng phải đảm bảo.
和好|héhǎo|a|làm lành||他们吵完架很快就和好了。|Họ cãi nhau xong nhanh chóng làm lành.
和睦|hémù|a|hòa thuận||他们家庭和睦，生活幸福。|Gia đình họ hòa thuận, sống hạnh phúc.
贺信|hèxìn|d|thư chúc mừng|💌|大会收到了很多贺信。|Đại hội nhận được nhiều thư chúc mừng.
哄|hǒng|v|dỗ dành||妈妈在哄孩子睡觉。|Mẹ đang dỗ con ngủ.
回避|huíbì|v|né tránh||他总是回避这个话题。|Anh ấy luôn né tránh chủ đề này.
回馈|huíkuì|v|đền đáp||他捐钱回馈社会。|Ông quyên tiền đền đáp xã hội.
会面|huìmiàn|v|gặp mặt||两位领导人在北京会面。|Hai nhà lãnh đạo gặp mặt tại Bắc Kinh.
基金会|jījīnhuì|d|quỹ (tổ chức)||这个基金会帮助贫困儿童。|Quỹ này giúp trẻ em nghèo.
兼顾|jiāngù|v|lo được cả hai||她能兼顾工作和家庭。|Cô ấy lo được cả công việc và gia đình.
见外|jiànwài|a|khách sáo, coi như người ngoài||都是一家人，别见外。|Đều là người nhà, đừng khách sáo.
奖赏|jiǎngshǎng|v|khen thưởng, phần thưởng||老板奖赏了表现好的员工。|Ông chủ thưởng cho nhân viên làm tốt.
接济|jiējì|v|cứu tế, giúp đỡ tiền của||他常接济贫困的亲戚。|Anh ấy hay giúp đỡ họ hàng nghèo.
接见|jiējiàn|v|tiếp kiến||总理接见了获奖的运动员。|Thủ tướng tiếp các vận động viên đoạt giải.
接纳|jiēnà|v|tiếp nhận, kết nạp||新同学很快被大家接纳了。|Bạn mới nhanh chóng được mọi người đón nhận.
结识|jiéshí|v|làm quen||旅行中他结识了不少朋友。|Trong chuyến đi anh ấy quen nhiều bạn.
解围|jiěwéi|v|giải vây||谢谢你刚才替我解围。|Cảm ơn bạn vừa nãy đã giải vây cho tôi.
锦旗|jǐnqí|d|cờ thưởng||病人给医生送来一面锦旗。|Bệnh nhân tặng bác sĩ một lá cờ thêu cảm ơn.
敬|jìng|v|kính, mời (rượu)||他站起来，给老师敬了酒。|Anh ấy đứng dậy kính rượu thầy.
敬礼|jìnglǐ|v|chào (kiểu quân đội), kính chào|🫡|士兵向国旗敬礼。|Người lính chào quốc kỳ.
敬请|jìngqǐng|v|kính mời||展览即将开幕，敬请光临。|Triển lãm sắp khai mạc, kính mời quý vị ghé thăm.
久违|jiǔwéi|v|lâu ngày không gặp||今天终于见到了久违的阳光。|Hôm nay cuối cùng cũng thấy lại ánh nắng đã lâu vắng bóng.
久仰|jiǔyǎng|v|nghe danh đã lâu||久仰大名，很高兴认识您。|Nghe danh đã lâu, rất vui được gặp ngài.
救济|jiùjì|v|cứu tế||政府向灾区人民提供救济。|Chính phủ cứu trợ người dân vùng thiên tai.
就座|jiùzuò|v|ngồi vào chỗ||请来宾按号就座。|Mời khách ngồi theo số ghế.
鞠躬|jūgōng|v|cúi chào|🙇|演员向观众鞠躬。|Diễn viên cúi chào khán giả.
捐献|juānxiàn|v|hiến tặng||他把藏书捐献给了学校。|Ông hiến tặng sách cho nhà trường.
宽恕|kuānshù|v|tha thứ||请你宽恕我的过错。|Xin hãy tha thứ lỗi lầm của tôi.
款待|kuǎndài|v|khoản đãi||谢谢您的热情款待。|Cảm ơn sự khoản đãi nhiệt tình của ông.
拉拢|lālǒng|v|lôi kéo||他想用钱拉拢我。|Anh ta muốn dùng tiền lôi kéo tôi.
来访|láifǎng|v|đến thăm||外国代表团来访。|Đoàn đại biểu nước ngoài đến thăm.
劳驾|láojià|v|làm ơn, phiền||劳驾，请让一下。|Làm ơn cho tôi qua một chút.
冷落|lěngluò|a|lạnh nhạt, bỏ rơi||别只顾玩手机，冷落了客人。|Đừng mải nghịch điện thoại mà lạnh nhạt với khách.
礼节|lǐjié|d|lễ tiết||握手是一种常见的礼节。|Bắt tay là một lễ tiết thường gặp.
礼仪|lǐyí|d|lễ nghi, phép tắc||去别的国家要了解当地的礼仪。|Đến nước khác phải hiểu lễ nghi nơi đó.
理睬|lǐcǎi|v|để ý tới||他说了半天，没人理睬他。|Anh ta nói mãi mà chẳng ai để ý.
莅临|lìlín|v|quang lâm||热烈欢迎各位领导莅临指导。|Nhiệt liệt chào mừng các lãnh đạo đến chỉ đạo.
谅解|liàngjiě|v|thông cảm||给您带来不便，请谅解。|Gây bất tiện cho quý khách, mong thông cảm.
留念|liúniàn|v|lưu niệm||大家在学校门口合影留念。|Mọi người chụp ảnh kỷ niệm trước cổng trường.
露面|lòumiàn|v|lộ diện||那位明星很久没有公开露面了。|Ngôi sao đó lâu rồi không lộ diện.
冒犯|màofàn|v|mạo phạm||对不起，我不是有意冒犯您。|Xin lỗi, tôi không cố ý mạo phạm ngài.
冒昧|màomèi|a|mạo muội||请原谅我冒昧地打扰您。|Xin thứ lỗi tôi mạo muội làm phiền.
磨合|móhé|v|hòa hợp dần||新同事之间需要时间磨合。|Đồng nghiệp mới cần thời gian để hợp nhau.
默契|mòqì|a|ăn ý||两个队员配合得很默契。|Hai cầu thủ phối hợp rất ăn ý.
募捐|mùjuān|v|quyên góp|💝|学生们为灾区募捐。|Học sinh quyên góp cho vùng thiên tai.
捧场|pěngchǎng|v|ủng hộ, cổ vũ||谢谢大家来捧场！|Cảm ơn mọi người đã đến ủng hộ!
乞讨|qǐtǎo|v|ăn xin||老人在街头乞讨。|Cụ già ăn xin trên phố.
迁就|qiānjiù|v|chiều theo, nhân nhượng||你不能什么都迁就孩子。|Bạn không thể cái gì cũng chiều con.
请柬|qǐngjiǎn|d|thiệp mời|💌|我收到了他的结婚请柬。|Tôi nhận được thiệp mời cưới của anh ấy.
请帖|qǐngtiě|d|thiệp mời|💌|他们给亲戚朋友发了请帖。|Họ gửi thiệp mời cho họ hàng bạn bè.
庆贺|qìnghè|v|chúc mừng||全家人一起庆贺他考上大学。|Cả nhà cùng mừng anh ấy đỗ đại học.
让步|ràngbù|v|nhượng bộ||谈判双方都不肯让步。|Hai bên đàm phán đều không chịu nhượng bộ.
饶|ráo|v|tha, tha thứ||饶了我吧，我再也不敢了。|Tha cho tôi đi, tôi không dám nữa.
饶恕|ráoshù|v|tha thứ||这种罪行不可饶恕。|Tội này không thể tha thứ.
人情|rénqíng|d|tình người, ân tình||他帮过我，这个人情我一定要还。|Anh ấy từng giúp tôi, món nợ ân tình này tôi nhất định phải trả.
人缘儿|rényuánr|d|nhân duyên, được lòng người||她性格好，人缘儿也好。|Cô ấy tính tốt, được lòng mọi người.
荣幸|róngxìng|a|vinh hạnh||很荣幸能参加今天的会议。|Rất vinh hạnh được dự buổi họp hôm nay.
融洽|róngqià|a|hòa hợp||同事之间的关系很融洽。|Quan hệ giữa đồng nghiệp rất hòa hợp.
社交|shèjiāo|d|giao tiếp xã hội||他不太喜欢社交活动。|Anh ấy không thích hoạt động xã giao lắm.
生疏|shēngshū|a|xa lạ, lạ tay||多年不联系，我们有些生疏了。|Nhiều năm không liên lạc, chúng tôi có phần xa lạ.
失礼|shīlǐ|v|thất lễ||刚才失礼了，请您原谅。|Vừa rồi thất lễ, xin ông thứ lỗi.
使唤|shǐhuan|v|sai bảo||他总喜欢使唤别人。|Anh ta cứ thích sai bảo người khác.
侍候|shìhòu|v|hầu hạ||她细心侍候着生病的老人。|Cô ấy tận tình chăm sóc cụ già ốm.
收留|shōuliú|v|cưu mang, cho ở nhờ||她收留了一只流浪猫。|Cô ấy cưu mang một con mèo hoang.
守候|shǒuhòu|v|đợi, túc trực||记者在门口守候了一夜。|Phóng viên túc trực ngoài cửa cả đêm.
授予|shòuyǔ|v|trao tặng (danh hiệu)|🎖️|学校授予他博士学位。|Trường trao học vị tiến sĩ cho anh ấy.
疏远|shūyuǎn|a|xa cách||他们慢慢疏远了。|Họ dần dần xa cách.
顺从|shùncóng|v|thuận theo, nghe lời||她不愿事事顺从父母。|Cô ấy không muốn việc gì cũng nghe theo bố mẹ.
送别|sòngbié|v|tiễn biệt|👋|他到机场送别老朋友。|Anh ấy ra sân bay tiễn bạn cũ.
送行|sòngxíng|v|tiễn đưa||全村的人都来为他送行。|Cả làng đến tiễn anh ấy.
算数|suànshù|v|giữ lời, tính||你说话要算数！|Bạn nói phải giữ lời đấy!
索取|suǒqǔ|v|đòi lấy||爱是给予，不是索取。|Yêu là cho đi, không phải đòi hỏi.
探望|tànwàng|v|thăm hỏi||同事们去医院探望他。|Đồng nghiệp đến bệnh viện thăm anh ấy.
特邀|tèyāo|v|mời riêng, đặc biệt mời||他是大会的特邀嘉宾。|Ông là khách mời đặc biệt của đại hội.
体谅|tǐliàng|v|thông cảm||请体谅一下父母的难处。|Hãy thông cảm cho cái khó của bố mẹ.
听从|tīngcóng|v|nghe theo||他听从了医生的建议。|Anh ấy nghe theo lời khuyên của bác sĩ.
推辞|tuīcí|v|từ chối, thoái thác||他推辞不了，只好答应。|Anh ấy không từ chối được, đành nhận lời.
退让|tuìràng|v|nhường nhịn, nhượng bộ||在原则问题上不能退让。|Vấn đề nguyên tắc thì không thể nhượng bộ.
托付|tuōfù|v|gửi gắm||他把孩子托付给了邻居。|Anh ấy gửi gắm con cho hàng xóm.
外援|wàiyuán|d|viện trợ bên ngoài; ngoại binh||球队今年请来了两名外援。|Năm nay đội mời hai ngoại binh.
慰劳|wèiláo|v|úy lạo, khao||老板请大家吃饭，慰劳员工。|Sếp mời cơm khao nhân viên.
慰问|wèiwèn|v|thăm hỏi động viên||领导去医院慰问伤员。|Lãnh đạo đến bệnh viện thăm hỏi người bị thương.
问候|wènhòu|v|hỏi thăm||请代我问候你的父母。|Cho tôi gửi lời hỏi thăm bố mẹ bạn.
献|xiàn|v|dâng, hiến|💐|孩子们给老师献花。|Bọn trẻ tặng hoa cô giáo.
相伴|xiāngbàn|v|bầu bạn bên nhau||他们相伴走过了五十年。|Họ đồng hành bên nhau năm mươi năm.
相识|xiāngshí|v|quen biết||我们相识已经十年了。|Chúng tôi quen nhau đã mười năm.
相遇|xiāngyù|v|gặp gỡ||他们在火车上相遇。|Họ gặp nhau trên tàu.
相约|xiāngyuē|v|hẹn nhau||我们相约明年再见。|Chúng tôi hẹn sang năm gặp lại.
携手|xiéshǒu|v|chung tay||让我们携手保护地球。|Hãy cùng chung tay bảo vệ trái đất.
心意|xīnyì|d|tấm lòng, tâm ý|🎁|这是我的一点儿心意，请收下。|Đây là chút tấm lòng của tôi, xin nhận cho.
言行|yánxíng|d|lời nói việc làm||他言行一致，值得信任。|Anh ấy lời nói đi đôi việc làm, đáng tin.
邀|yāo|v|mời||他应朋友之邀来到上海。|Anh ấy đến Thượng Hải theo lời mời của bạn.
要好|yàohǎo|a|thân thiết||她们俩从小就很要好。|Hai cô ấy thân nhau từ nhỏ.
殷勤|yīnqín|a|ân cần niềm nở||服务员殷勤地招待客人。|Nhân viên niềm nở tiếp khách.
应|yìng|v|(yìng) đáp lại, nhận lời; (yīng) nên||他应朋友的要求唱了一首歌。|Theo yêu cầu của bạn, anh ấy hát một bài.
应酬|yìngchou|v|xã giao, tiếp khách||爸爸晚上有应酬，不回家吃饭。|Tối bố có tiệc tiếp khách, không về ăn cơm.
应邀|yìngyāo|v|nhận lời mời||他应邀参加了开幕式。|Ông nhận lời mời dự lễ khai mạc.
予以|yǔyǐ|v|dành cho, cho||请对这个问题予以重视。|Xin hãy coi trọng vấn đề này.
援助|yuánzhù|v|viện trợ||国际社会向灾区提供援助。|Cộng đồng quốc tế viện trợ vùng thiên tai.
缘分|yuánfèn|d|duyên phận||我们能认识真是缘分。|Chúng ta quen nhau thật là duyên phận.
造福|zàofú|v|tạo phúc||科学应该造福人类。|Khoa học nên tạo phúc cho loài người.
沾光|zhānguāng|v|được thơm lây||弟弟出名了，全家都沾光。|Em trai nổi tiếng, cả nhà thơm lây.
瞻仰|zhānyǎng|v|chiêm ngưỡng, viếng||人们来到这里瞻仰英雄雕像。|Mọi người đến đây chiêm ngưỡng tượng anh hùng.
照料|zhàoliào|v|trông nom||她细心照料着花园里的花。|Cô ấy tỉ mỉ chăm hoa trong vườn.
支援|zhīyuán|v|chi viện||各地派医生支援灾区。|Các nơi cử bác sĩ chi viện vùng thiên tai.
指教|zhǐjiào|v|chỉ giáo||我是新来的，请多指教。|Tôi mới đến, xin chỉ giáo nhiều.
致|zhì|v|gửi tới; gây ra||大会向获奖者致以祝贺。|Đại hội gửi lời chúc mừng tới người đoạt giải.
致敬|zhìjìng|v|kính chào, tỏ lòng kính trọng|🫡|让我们向医务人员致敬。|Hãy bày tỏ kính trọng với nhân viên y tế.
周旋|zhōuxuán|v|xoay xở, giao thiệp||他很会跟各种人周旋。|Anh ấy rất giỏi giao thiệp với đủ hạng người.
嘱托|zhǔtuō|v|phó thác, dặn dò||他没有忘记父亲的嘱托。|Anh ấy không quên lời cha phó thác.
助力|zhùlì|v|trợ lực, góp sức||新技术助力农业发展。|Công nghệ mới góp sức phát triển nông nghiệp.
作客|zuòkè|v|làm khách||欢迎你来我家作客。|Chào mừng bạn đến nhà tôi làm khách.
# Xung đột và đối đầu
碍事|àishì|v|vướng víu, cản trở; (không) sao||箱子放在门口太碍事了。|Để thùng ở cửa vướng quá.
报仇|bàochóu|v|báo thù||他一心想为父亲报仇。|Anh ta một lòng muốn báo thù cho cha.
报复|bàofù|v|trả đũa||他这么做是为了报复我。|Anh ta làm vậy là để trả đũa tôi.
博弈|bóyì|v|đọ sức, đấu trí|♟️|两家公司在市场上展开博弈。|Hai công ty đấu trí với nhau trên thị trường.
搏斗|bódòu|v|vật lộn, ẩu đả||他跟小偷搏斗时受了伤。|Anh ấy bị thương khi vật lộn với tên trộm.
插手|chāshǒu|v|nhúng tay||别人的家事你最好别插手。|Chuyện nhà người ta bạn tốt nhất đừng nhúng tay.
冲撞|chōngzhuàng|v|va chạm, xúc phạm||两辆车冲撞在一起。|Hai chiếc xe đâm vào nhau.
仇|chóu|d|thù||他们两家有仇。|Hai nhà họ có thù.
出手|chūshǒu|v|ra tay||看到有人被欺负，他立刻出手。|Thấy có người bị bắt nạt, anh ấy lập tức ra tay.
摧残|cuīcán|v|tàn phá, hủy hoại||过度劳累会摧残身体。|Lao lực quá độ sẽ tàn phá cơ thể.
打倒|dǎdǎo|v|đánh đổ, đánh gục||困难打倒不了我们。|Khó khăn không quật ngã được chúng ta.
敌视|díshì|v|thù địch||他们不应该互相敌视。|Họ không nên thù địch lẫn nhau.
斗|dòu|v|đấu, tranh đấu||你一个人斗不过他们。|Một mình bạn không đấu lại họ đâu.
对付|duìfu|v|đối phó; tạm dùng||这种对手不好对付。|Đối thủ kiểu này không dễ đối phó.
对峙|duìzhì|v|đối đầu, giằng co||警察和歹徒对峙了三个小时。|Cảnh sát và kẻ gian giằng co ba tiếng.
反击|fǎnjī|v|phản công, đánh trả||下半场我们开始反击。|Hiệp hai chúng tôi bắt đầu phản công.
反抗|fǎnkàng|v|phản kháng||人民起来反抗侵略者。|Nhân dân vùng lên chống quân xâm lược.
风波|fēngbō|d|sóng gió, rắc rối||一句玩笑引起了一场风波。|Một câu đùa gây ra cả một trận sóng gió.
隔阂|géhé|d|khoảng cách, ngăn cách||沟通可以消除人与人的隔阂。|Giao tiếp có thể xóa bỏ khoảng cách giữa người với người.
瓜分|guāfēn|v|chia nhau, xâu xé||几家公司瓜分了市场。|Mấy công ty chia nhau thị trường.
过不去|guòbuqù|v|không qua được; gây khó dễ||你为什么总跟我过不去？|Sao anh cứ gây khó dễ với tôi?
和解|héjiě|v|hòa giải||双方最终同意和解。|Cuối cùng hai bên đồng ý hòa giải.
化解|huàjiě|v|hóa giải||他们之间的矛盾终于化解了。|Mâu thuẫn giữa họ cuối cùng cũng được hóa giải.
缓和|huǎnhé|a|hòa hoãn, dịu bớt||两国的关系有所缓和。|Quan hệ hai nước đã dịu đi phần nào.
激化|jīhuà|v|trở nên gay gắt||争吵只会使矛盾激化。|Cãi vã chỉ khiến mâu thuẫn gay gắt thêm.
践踏|jiàntà|v|giẫm đạp, chà đạp||请不要践踏草地。|Xin đừng giẫm lên cỏ.
僵局|jiāngjú|d|thế bế tắc||谈判陷入了僵局。|Đàm phán rơi vào bế tắc.
交锋|jiāofēng|v|giao tranh, đọ sức||两支强队今天晚上首次交锋。|Hai đội mạnh tối nay lần đầu đọ sức.
叫板|jiàobǎn|v|thách thức||小公司敢跟大企业叫板。|Công ty nhỏ dám thách thức doanh nghiệp lớn.
较劲|jiàojìn|v|đọ sức, găng nhau||你别跟自己较劲。|Bạn đừng tự làm khó mình.
较量|jiàoliàng|v|đọ sức||两位高手再次较量。|Hai cao thủ lại đọ sức.
介入|jièrù|v|can dự, xen vào||这件事警察已经介入。|Việc này cảnh sát đã vào cuộc.
惊动|jīngdòng|v|làm kinh động||别惊动孩子，他刚睡着。|Đừng làm kinh động đứa bé, nó mới ngủ.
纠缠|jiūchán|v|dây dưa, quấy rầy||别再纠缠她了。|Đừng quấy rầy cô ấy nữa.
卷入|juǎnrù|v|bị cuốn vào||我不想卷入你们的矛盾。|Tôi không muốn bị cuốn vào mâu thuẫn của các bạn.
抗衡|kànghéng|v|chống chọi, đối trọng||没有球队能与他们抗衡。|Không đội nào đọ được với họ.
抗争|kàngzhēng|v|đấu tranh||他一直在和疾病抗争。|Anh ấy vẫn luôn chiến đấu với bệnh tật.
恐吓|kǒnghè|v|đe dọa||他收到了一封恐吓信。|Anh ấy nhận được một lá thư đe dọa.
冷战|lěngzhàn|d|chiến tranh lạnh||夫妻俩冷战了一个星期。|Hai vợ chồng chiến tranh lạnh cả tuần.
摩擦|mócā|v|ma sát, xích mích||同事之间难免有摩擦。|Đồng nghiệp khó tránh xích mích.
虐待|nüèdài|v|ngược đãi||虐待动物是不对的。|Ngược đãi động vật là sai.
殴打|ōudǎ|v|đánh đập||他因殴打他人被拘留。|Anh ta bị tạm giam vì đánh người.
排斥|páichì|v|bài xích||不要排斥新的观点。|Đừng bài xích quan điểm mới.
平息|píngxī|v|lắng xuống, dẹp yên||这场风波终于平息了。|Sóng gió này cuối cùng cũng lắng.
迫害|pòhài|v|bức hại||他曾经受过政治迫害。|Ông từng bị bức hại chính trị.
歧视|qíshì|v|kỳ thị||我们反对任何形式的歧视。|Chúng tôi phản đối mọi hình thức kỳ thị.
强硬|qiángyìng|a|cứng rắn||对方的态度十分强硬。|Thái độ đối phương vô cùng cứng rắn.
抢夺|qiǎngduó|v|giành giật||两个孩子抢夺一个玩具。|Hai đứa trẻ giành giật một món đồ chơi.
侵犯|qīnfàn|v|xâm phạm||这样做侵犯了别人的隐私。|Làm vậy là xâm phạm riêng tư của người khác.
侵害|qīnhài|v|xâm hại||法律保护儿童不受侵害。|Luật pháp bảo vệ trẻ em khỏi bị xâm hại.
屈服|qūfú|v|khuất phục||他从不向困难屈服。|Anh ấy không bao giờ khuất phục khó khăn.
扰乱|rǎoluàn|v|quấy rối, làm rối loạn||他们扰乱了课堂秩序。|Họ làm rối trật tự lớp học.
骚扰|sāorǎo|v|quấy rối, làm phiền||我每天都接到骚扰电话。|Ngày nào tôi cũng nhận điện thoại quấy rối.
煽动|shāndòng|v|kích động||有人在煽动工人闹事。|Có người kích động công nhân gây rối.
诉诸|sùzhū|v|viện đến, dùng đến||解决问题不能诉诸暴力。|Giải quyết vấn đề không được dùng đến bạo lực.
调解|tiáojiě|v|hòa giải||他负责调解邻居之间的矛盾。|Ông phụ trách hòa giải mâu thuẫn hàng xóm.
挑拨|tiǎobō|v|chia rẽ, xúi bẩy||他在背后挑拨我们的关系。|Anh ta sau lưng chia rẽ quan hệ chúng tôi.
挑衅|tiǎoxìn|v|khiêu khích||面对挑衅，他保持了冷静。|Trước khiêu khích, anh ấy giữ được bình tĩnh.
妥协|tuǒxié|v|thỏa hiệp|🤝|双方都不愿意妥协。|Hai bên đều không muốn thỏa hiệp.
侮辱|wǔrǔ|v|sỉ nhục||你可以批评我，但不能侮辱我。|Anh có thể phê bình tôi nhưng không được sỉ nhục.
下手|xiàshǒu|v|ra tay, bắt tay||小偷趁人多时下手。|Kẻ trộm ra tay lúc đông người.
吓唬|xiàhu|v|dọa||别吓唬孩子。|Đừng dọa trẻ con.
压迫|yāpò|v|áp bức||人民受够了压迫。|Nhân dân đã chịu đủ áp bức.
压榨|yāzhà|v|bóc lột, ép||资本家压榨工人。|Nhà tư bản bóc lột công nhân.
应付|yìngfu|v|đối phó||工作太多，我应付不过来。|Nhiều việc quá, tôi xoay không xuể.
争端|zhēngduān|d|tranh chấp||两国通过谈判解决了争端。|Hai nước giải quyết tranh chấp bằng đàm phán.
揍|zòu|v|đánh, nện|👊|小时候他常挨爸爸揍。|Hồi nhỏ anh ấy hay bị bố đánh.
作对|zuòduì|v|đối đầu, chống đối||他总是跟我作对。|Anh ta cứ chống đối tôi.
# Suy nghĩ và hiểu biết
变通|biàntōng|v|linh hoạt, biến báo||遇到问题要学会变通。|Gặp vấn đề phải biết linh hoạt.
辨别|biànbié|v|phân biệt, nhận rõ||你能辨别真假吗？|Bạn có phân biệt được thật giả không?
辨认|biànrèn|v|nhận ra, nhận dạng||这些古字很难辨认。|Những chữ cổ này rất khó nhận ra.
辩证|biànzhèng|v|biện chứng||我们要辩证地看待问题。|Chúng ta phải nhìn vấn đề một cách biện chứng.
不解|bùjiě|v|không hiểu||他的话让我十分不解。|Lời anh ấy làm tôi vô cùng khó hiểu.
猜想|cāixiǎng|v|phỏng đoán||这只是我个人的猜想。|Đây chỉ là phỏng đoán của riêng tôi.
参谋|cānmóu|d|tham mưu, góp ý||买房子的事你帮我参谋参谋。|Chuyện mua nhà bạn góp ý giúp tôi với.
参照|cānzhào|v|tham chiếu, dựa theo||请参照说明书安装。|Hãy lắp đặt dựa theo sách hướng dẫn.
察觉|chájué|v|phát giác, nhận thấy||他察觉到有人在跟着他。|Anh ấy nhận thấy có người đang theo mình.
察看|chákàn|v|xem xét, quan sát||市长到灾区察看情况。|Thị trưởng đến vùng thiên tai xem xét tình hình.
沉思|chénsī|v|trầm tư||他坐在窗前沉思。|Anh ấy ngồi trầm tư bên cửa sổ.
迟疑|chíyí|a|do dự||他迟疑了一下，还是开了门。|Anh ấy do dự một chút rồi vẫn mở cửa.
揣测|chuǎicè|v|suy đoán||不要随便揣测别人的想法。|Đừng tùy tiện suy đoán ý nghĩ người khác.
揣摩|chuǎimó|v|nghiền ngẫm, đoán ý||演员反复揣摩人物的心理。|Diễn viên nghiền ngẫm tâm lý nhân vật nhiều lần.
错觉|cuòjué|d|ảo giác, cảm giác sai||镜子让房间有变大的错觉。|Gương tạo cảm giác căn phòng rộng ra.
当真|dàngzhēn|v|tưởng thật; quả thật||我开玩笑的，你别当真。|Tôi đùa thôi, bạn đừng tưởng thật.
提防|dīfang|v|đề phòng||出门要提防小偷。|Ra ngoài phải đề phòng trộm.
点子|diǎnzi|d|ý hay, sáng kiến|💡|他总能想出好点子。|Anh ấy luôn nghĩ ra ý hay.
定论|dìnglùn|d|kết luận cuối cùng||这个问题至今没有定论。|Vấn đề này đến nay chưa có kết luận cuối cùng.
断定|duàndìng|v|kết luận chắc chắn||我断定他在说谎。|Tôi chắc chắn anh ta đang nói dối.
对策|duìcè|d|đối sách||我们得赶快想个对策。|Chúng ta phải mau nghĩ ra đối sách.
发觉|fājué|v|phát hiện ra||他发觉自己走错了路。|Anh ấy phát hiện mình đi nhầm đường.
反省|fǎnxǐng|v|tự kiểm điểm||你应该好好反省一下自己。|Bạn nên tự kiểm điểm bản thân cho kỹ.
分辨|fēnbiàn|v|phân biệt||雾太大，分辨不出方向。|Sương dày quá, không phân biệt được hướng.
分歧|fēnqí|a|bất đồng||双方在价格上存在分歧。|Hai bên bất đồng về giá cả.
改观|gǎiguān|v|thay đổi cách nhìn, đổi khác||这件事让我对他改观了。|Việc này khiến tôi thay đổi cách nhìn về anh ấy.
感悟|gǎnwù|v|chiêm nghiệm, cảm ngộ||旅行让他对人生有了新的感悟。|Du lịch cho anh ấy những chiêm nghiệm mới về cuộc đời.
共识|gòngshí|d|nhận thức chung, đồng thuận||双方达成了共识。|Hai bên đã đạt đồng thuận.
构想|gòuxiǎng|v|ý tưởng, thiết kế ý||他提出了一个大胆的构想。|Anh ấy đưa ra một ý tưởng táo bạo.
估算|gūsuàn|v|ước tính||他估算了一下装修费用。|Anh ấy ước tính chi phí sửa nhà.
顾及|gùjí|v|để tâm tới, lo tới||他忙得顾及不了家庭。|Anh ấy bận đến mức không lo được cho gia đình.
观感|guāngǎn|d|cảm nhận khi xem||请谈谈你对电影的观感。|Hãy nói cảm nhận của bạn về bộ phim.
观望|guānwàng|v|chờ xem, nghe ngóng||很多人还在观望，不敢投资。|Nhiều người còn nghe ngóng, chưa dám đầu tư.
归结|guījié|v|quy lại, tóm lại||他把失败归结为运气不好。|Anh ấy quy thất bại cho vận xui.
归纳|guīnà|v|quy nạp, tổng hợp||请归纳文章的主要内容。|Hãy tổng hợp nội dung chính của bài.
唤醒|huànxǐng|v|đánh thức||清晨，鸟叫声唤醒了我。|Sáng sớm, tiếng chim đánh thức tôi.
回首|huíshǒu|v|ngoảnh lại, nhìn lại||回首过去，他没有后悔。|Nhìn lại quá khứ, ông không hối hận.
回想|huíxiǎng|v|nhớ lại||回想起童年，她笑了。|Nhớ lại tuổi thơ, cô ấy mỉm cười.
会意|huìyì|v|hiểu ý||她会意地点了点头。|Cô ấy gật đầu hiểu ý.
混淆|hùnxiáo|v|lẫn lộn||这两个概念很容易混淆。|Hai khái niệm này rất dễ lẫn lộn.
计策|jìcè|d|kế sách||他想出了一个好计策。|Anh ấy nghĩ ra một kế hay.
记性|jìxing|d|trí nhớ||我记性不好，常常忘事。|Trí nhớ tôi kém, hay quên việc.
见解|jiànjiě|d|kiến giải||他对历史有独特的见解。|Anh ấy có kiến giải độc đáo về lịch sử.
见识|jiànshi|v|kiến thức, mở mang tầm mắt||出国留学让他长了不少见识。|Du học giúp anh ấy mở mang nhiều.
见闻|jiànwén|d|điều mắt thấy tai nghe||他给大家讲旅途中的见闻。|Anh ấy kể mọi người nghe chuyện trên đường.
揭示|jiēshì|v|chỉ ra, làm rõ||这个实验揭示了一条重要规律。|Thí nghiệm này chỉ ra một quy luật quan trọng.
解析|jiěxī|v|phân tích||老师详细解析了这道题。|Thầy phân tích chi tiết bài này.
界定|jièdìng|v|xác định ranh giới, định nghĩa||这个概念很难界定。|Khái niệm này rất khó định nghĩa.
借用|jièyòng|v|mượn dùng||我能借用一下你的笔吗？|Tôi mượn dùng bút của bạn được không?
警惕|jǐngtì|v|cảnh giác||对陌生人要保持警惕。|Phải cảnh giác với người lạ.
聚焦|jùjiāo|v|tập trung (tiêu điểm)|🎯|媒体的目光都聚焦在这场比赛上。|Mọi ánh mắt truyền thông tập trung vào trận này.
抉择|juézé|v|lựa chọn (hệ trọng)||他面临人生的重大抉择。|Anh ấy đứng trước lựa chọn lớn của đời.
觉悟|juéwù|v|giác ngộ, ý thức||大家的环保觉悟提高了。|Ý thức bảo vệ môi trường của mọi người được nâng cao.
觉醒|juéxǐng|v|thức tỉnh||人民终于觉醒了。|Nhân dân cuối cùng đã thức tỉnh.
空想|kōngxiǎng|v|ảo tưởng, mơ mộng hão||光空想不行动是没有用的。|Chỉ mơ mộng mà không làm thì vô ích.
困惑|kùnhuò|a|bối rối, khó hiểu||他的态度让我很困惑。|Thái độ của anh ấy khiến tôi rất bối rối.
牢记|láojì|v|nhớ kỹ||请牢记我的话。|Hãy nhớ kỹ lời tôi.
理会|lǐhuì|v|để tâm, hiểu||别理会那些闲话。|Đừng để tâm mấy lời đàm tiếu.
灵感|línggǎn|d|cảm hứng|💡|大自然给了画家灵感。|Thiên nhiên cho họa sĩ cảm hứng.
领会|lǐnghuì|v|lĩnh hội||他还没领会老师的意思。|Cậu ấy vẫn chưa hiểu ý thầy.
领略|lǐnglüè|v|cảm nhận, thưởng thức||游客可以领略大自然的美。|Du khách có thể cảm nhận vẻ đẹp thiên nhiên.
领悟|lǐngwù|v|lĩnh ngộ, hiểu ra||慢慢地，他领悟了其中的道理。|Dần dần anh ấy hiểu ra đạo lý trong đó.
留神|liúshén|v|lưu ý, để ý||下楼梯时留神脚下。|Xuống cầu thang để ý dưới chân.
留心|liúxīn|v|để tâm||平时要留心观察生活。|Ngày thường phải để tâm quan sát cuộc sống.
留意|liúyì|v|chú ý||请留意车站的广播。|Hãy chú ý loa của nhà ga.
迷惑|míhuò|a|mê hoặc, hoang mang||别被他的话迷惑了。|Đừng để lời anh ta mê hoặc.
谜|mí|d|câu đố, bí ẩn||他的死因至今是个谜。|Nguyên nhân cái chết của ông đến nay vẫn là bí ẩn.
谜底|mídǐ|d|lời giải đố||你猜得出谜底吗？|Bạn có đoán được lời giải không?
谜团|mítuán|d|bí ẩn, mớ nghi vấn||这个谜团终于解开了。|Bí ẩn này cuối cùng cũng được giải.
铭记|míngjì|v|khắc ghi||我们会永远铭记历史。|Chúng ta sẽ mãi khắc ghi lịch sử.
摸索|mōsuǒ|v|mò mẫm, tìm tòi||他在实践中摸索出了经验。|Anh ấy tìm tòi rút ra kinh nghiệm từ thực tế.
目睹|mùdǔ|v|tận mắt thấy||他目睹了事故的全过程。|Anh ấy tận mắt thấy toàn bộ vụ tai nạn.
纳闷儿|nàmènr|v|thắc mắc, lấy làm lạ||我正纳闷儿他怎么没来呢。|Tôi đang thắc mắc sao anh ấy không đến.
脑海|nǎohǎi|d|tâm trí||她的笑容常出现在我的脑海里。|Nụ cười của cô ấy hay hiện lên trong tâm trí tôi.
念头|niàntou|d|ý nghĩ||他打消了离开的念头。|Anh ấy gạt bỏ ý nghĩ ra đi.
盘算|pánsuan|v|tính toán, trù tính||他心里盘算着怎么过年。|Anh ấy thầm tính xem ăn Tết thế nào.
偏见|piānjiàn|d|định kiến||我们要消除对他们的偏见。|Chúng ta phải xóa định kiến về họ.
破解|pòjiě|v|giải mã, bẻ khóa||科学家破解了古代文字。|Nhà khoa học giải mã được chữ cổ.
启迪|qǐdí|v|gợi mở, khai sáng||这本书启迪了无数年轻人。|Cuốn sách này khai mở cho vô số người trẻ.
切记|qièjì|v|nhớ kỹ||过马路时切记要看红绿灯。|Qua đường nhớ kỹ phải nhìn đèn.
求证|qiúzhèng|v|tìm bằng chứng, kiểm chứng||听到消息要先求证。|Nghe tin phải kiểm chứng trước.
确信|quèxìn|v|tin chắc||我确信他没有说谎。|Tôi tin chắc anh ấy không nói dối.
深思|shēnsī|v|suy nghĩ sâu||他的话值得我们深思。|Lời ông đáng để ta suy nghĩ kỹ.
审视|shěnshì|v|xem xét kỹ||我们应该重新审视这个问题。|Ta nên xem xét lại vấn đề này.
实地|shídì|d|thực địa||专家到农村进行实地调查。|Chuyên gia về nông thôn khảo sát thực địa.
试探|shìtan|v|thăm dò, dò hỏi||他想试探一下我的态度。|Anh ấy muốn thăm dò thái độ của tôi.
视角|shìjiǎo|d|góc nhìn||作者从孩子的视角写故事。|Tác giả viết truyện từ góc nhìn trẻ em.
视野|shìyě|d|tầm nhìn|🔭|旅行可以开阔视野。|Du lịch giúp mở rộng tầm nhìn.
梳理|shūlǐ|v|chải; sắp xếp lại (ý)||请把思路梳理清楚。|Hãy sắp xếp lại mạch suy nghĩ cho rõ.
思索|sīsuǒ|v|suy ngẫm||他思索了很久才回答。|Anh ấy suy ngẫm rất lâu mới trả lời.
思绪|sīxù|d|dòng suy nghĩ||音乐把他的思绪带回了童年。|Âm nhạc đưa dòng suy nghĩ của anh ấy về tuổi thơ.
探|tàn|v|thăm dò; thò ra||他把头探出窗外。|Anh ấy thò đầu ra cửa sổ.
探究|tànjiū|v|tìm tòi nghiên cứu||科学家在探究生命的起源。|Nhà khoa học đang tìm hiểu nguồn gốc sự sống.
探求|tànqiú|v|tìm kiếm (chân lý)||他一生都在探求真理。|Ông cả đời tìm kiếm chân lý.
提炼|tíliàn|v|chiết xuất, tinh luyện||这种油是从花中提炼的。|Loại dầu này chiết xuất từ hoa.
条理|tiáolǐ|d|mạch lạc, ngăn nắp||他说话很有条理。|Anh ấy nói năng rất mạch lạc.
透彻|tòuchè|a|thấu đáo||老师把问题讲得很透彻。|Thầy giảng vấn đề rất thấu đáo.
推断|tuīduàn|v|suy đoán||根据脚印可以推断他的身高。|Dựa vào dấu chân có thể suy ra chiều cao của hắn.
推理|tuīlǐ|v|suy luận|🕵️|她爱看推理小说。|Cô ấy thích đọc truyện trinh thám.
推论|tuīlùn|v|suy luận, kết luận||这个推论缺乏证据。|Suy luận này thiếu bằng chứng.
推敲|tuīqiāo|v|cân nhắc câu chữ||他写诗时反复推敲每个字。|Khi làm thơ ông cân nhắc từng chữ.
推算|tuīsuàn|v|suy tính||科学家推算出地球的年龄。|Nhà khoa học tính ra tuổi trái đất.
误区|wùqū|d|ngộ nhận||减肥不吃饭是一个误区。|Giảm cân mà nhịn ăn là một ngộ nhận.
下意识|xiàyìshí|d|theo bản năng, vô thức||他下意识地往后退了一步。|Anh ấy theo bản năng lùi lại một bước.
效仿|xiàofǎng|v|bắt chước, noi theo||他的做法值得大家效仿。|Cách làm của anh ấy đáng để mọi người noi theo.
心得|xīndé|d|điều tâm đắc, kinh nghiệm||请谈谈你学汉语的心得。|Hãy chia sẻ kinh nghiệm học tiếng Trung của bạn.
心思|xīnsi|d|tâm tư, tâm trí||他没有心思学习。|Cậu ấy không còn tâm trí học hành.
醒悟|xǐngwù|v|tỉnh ngộ||他终于醒悟过来了。|Cuối cùng anh ấy đã tỉnh ngộ.
眼界|yǎnjiè|d|tầm mắt||这次旅行让我开了眼界。|Chuyến đi này giúp tôi mở rộng tầm mắt.
遗漏|yílòu|v|bỏ sót||检查一下，看有没有遗漏。|Kiểm tra xem có bỏ sót gì không.
遗忘|yíwàng|v|lãng quên||那段历史不应该被遗忘。|Đoạn lịch sử đó không nên bị lãng quên.
疑点|yídiǎn|d|điểm đáng ngờ||这起案件还有许多疑点。|Vụ án này còn nhiều điểm đáng ngờ.
疑虑|yílǜ|v|nghi ngại||他的话消除了我的疑虑。|Lời anh ấy xóa tan nghi ngại của tôi.
意料|yìliào|v|dự liệu||结果完全在我的意料之中。|Kết quả hoàn toàn trong dự liệu của tôi.
意图|yìtú|v|ý đồ||没人明白他的真正意图。|Không ai hiểu ý đồ thật của anh ta.
印证|yìnzhèng|v|chứng thực||事实印证了他的看法。|Sự thật chứng thực quan điểm của anh ấy.
用意|yòngyì|d|dụng ý||我明白你的用意。|Tôi hiểu dụng ý của bạn.
预感|yùgǎn|v|linh cảm||我预感到会发生什么事。|Tôi linh cảm sẽ có chuyện gì xảy ra.
预见|yùjiàn|v|dự kiến, thấy trước||谁也无法预见未来。|Không ai thấy trước được tương lai.
预示|yùshì|v|báo hiệu||乌云预示着大雨将至。|Mây đen báo hiệu mưa lớn sắp đến.
远见|yuǎnjiàn|d|tầm nhìn xa||他是一位有远见的企业家。|Ông là doanh nhân có tầm nhìn xa.
阅历|yuèlì|v|từng trải||他年轻，但阅历丰富。|Anh ấy trẻ nhưng nhiều từng trải.
酝酿|yùnniàng|v|ấp ủ, ủ men||他酝酿了很久才写出这篇文章。|Anh ấy ấp ủ rất lâu mới viết bài này.
展望|zhǎnwàng|v|nhìn về tương lai||展望未来，我们充满信心。|Nhìn về tương lai, chúng ta đầy tin tưởng.
斟酌|zhēnzhuó|v|cân nhắc||每个字他都反复斟酌。|Từng chữ ông đều cân nhắc kỹ.
正视|zhèngshì|v|nhìn thẳng (vấn đề)||我们要正视自己的缺点。|Ta phải nhìn thẳng khuyết điểm của mình.
直觉|zhíjué|d|trực giác||我的直觉告诉我他在说谎。|Trực giác mách tôi anh ta đang nói dối.
着想|zhuóxiǎng|v|nghĩ cho||父母总是为孩子着想。|Cha mẹ luôn nghĩ cho con.
着眼|zhuóyǎn|v|nhìn từ, xét từ||做事要着眼于未来。|Làm việc phải hướng đến tương lai.
纵观|zòngguān|v|nhìn suốt||纵观历史，和平最宝贵。|Nhìn suốt lịch sử, hòa bình là quý nhất.
琢磨|zuómo|v|ngẫm nghĩ; mài giũa||他琢磨了半天才明白。|Anh ấy ngẫm mãi mới hiểu.
# Đánh giá và lựa chọn
褒贬|bāobiǎn|v|khen chê||大家对这部电影褒贬不一。|Mọi người khen chê bộ phim này khác nhau.
鄙视|bǐshì|v|khinh bỉ||大家都鄙视说谎的人。|Mọi người đều khinh những kẻ nói dối.
贬低|biǎndī|v|hạ thấp, chê bai||不要贬低别人来抬高自己。|Đừng hạ thấp người khác để nâng mình lên.
不及|bùjí|v|không bằng; không kịp||我的汉语不及他流利。|Tiếng Trung của tôi không lưu loát bằng anh ấy.
不亚于|búyàyú|v|không thua kém||她的能力不亚于哥哥。|Năng lực của cô ấy không thua kém anh trai.
侧重|cèzhòng|v|thiên về, chú trọng||这门课侧重口语练习。|Môn này thiên về luyện nói.
衬托|chèntuō|v|làm nổi bật||绿色的叶子把红花衬托得更美。|Lá xanh làm nền cho hoa đỏ thêm đẹp.
驰名|chímíng|v|nổi tiếng gần xa||这里的丝绸驰名中外。|Lụa ở đây nổi tiếng trong và ngoài nước.
凑合|còuhe|v|tạm được, đối phó||这台旧电脑还能凑合用。|Cái máy tính cũ này còn dùng tạm được.
达标|dábiāo|v|đạt chuẩn||这里的空气质量已经达标。|Chất lượng không khí ở đây đã đạt chuẩn.
低估|dīgū|v|đánh giá thấp||千万别低估对手。|Tuyệt đối đừng đánh giá thấp đối thủ.
对照|duìzhào|v|đối chiếu||请对照原文检查翻译。|Hãy đối chiếu nguyên văn để kiểm tra bản dịch.
反差|fǎnchā|d|sự tương phản||他台上台下的反差很大。|Anh ấy trên và dưới sân khấu khác nhau một trời một vực.
号称|hàochēng|v|được mệnh danh; xưng là||这座城市号称“花城”。|Thành phố này được mệnh danh là "thành phố hoa".
合乎|héhū|v|hợp với||他的说法合乎情理。|Cách nói của anh ấy hợp tình hợp lý.
荒谬|huāngmiù|a|phi lý||他的理论十分荒谬。|Lý thuyết của ông ta vô cùng phi lý.
荒唐|huāngtáng|a|hoang đường, lố bịch||你怎么会有这么荒唐的想法？|Sao bạn lại có ý nghĩ lố bịch thế?
鉴别|jiànbié|v|giám định, phân biệt||专家能鉴别古画的真假。|Chuyên gia có thể giám định tranh cổ thật giả.
将就|jiāngjiu|v|tạm bợ, chịu tạm||房间小了一点儿，你先将就一晚吧。|Phòng hơi nhỏ, bạn chịu tạm một đêm nhé.
堪称|kānchēng|v|xứng đáng gọi là||这幅画堪称世界一流。|Bức tranh này xứng là hàng đầu thế giới.
考量|kǎoliáng|v|cân nhắc||公司有自己的考量。|Công ty có cân nhắc riêng.
可贵|kěguì|a|đáng quý||这种精神十分可贵。|Tinh thần này vô cùng đáng quý.
酷似|kùsì|v|giống hệt||他的长相酷似他的父亲。|Tướng mạo anh ấy giống hệt bố.
雷同|léitóng|a|giống hệt, trùng lặp||这两篇作文内容雷同。|Hai bài văn này nội dung trùng nhau.
离谱儿|lípǔr|a|quá đáng, vô lý||这个价格也太离谱儿了。|Giá này cũng quá vô lý rồi.
美誉|měiyù|d|tiếng thơm, mỹ danh||这座城市有“花城”的美誉。|Thành phố này có mỹ danh "thành phố hoa".
藐视|miǎoshì|v|coi rẻ||他藐视法律，结果进了监狱。|Hắn coi rẻ pháp luật, kết cục vào tù.
蔑视|mièshì|v|khinh miệt||他用蔑视的眼神看着我。|Hắn nhìn tôi bằng ánh mắt khinh miệt.
抹杀|mǒshā|v|xóa bỏ, phủ nhận||谁也不能抹杀他的功劳。|Không ai phủ nhận được công lao của ông.
判定|pàndìng|v|phán định||裁判判定这个球无效。|Trọng tài phán bóng không hợp lệ.
媲美|pìměi|v|sánh ngang||他的画可以跟大师媲美。|Tranh của anh ấy có thể sánh với bậc thầy.
偏向|piānxiàng|d|thiên về, bênh||妈妈总是偏向弟弟。|Mẹ lúc nào cũng bênh em trai.
评定|píngdìng|v|đánh giá xếp loại||学校根据成绩评定奖学金。|Trường xét học bổng theo thành tích.
评判|píngpàn|v|phán xét, chấm||不要随便评判别人的生活。|Đừng tùy tiện phán xét cuộc sống người khác.
评审|píngshěn|v|thẩm định, bình xét||专家正在评审参赛作品。|Chuyên gia đang chấm các tác phẩm dự thi.
器重|qìzhòng|v|coi trọng (cấp dưới)||经理非常器重这个年轻人。|Giám đốc rất coi trọng chàng trai này.
青睐|qīnglài|v|sự ưu ái||这款手机受到年轻人青睐。|Mẫu điện thoại này được giới trẻ ưa chuộng.
轻蔑|qīngmiè|v|khinh miệt||他轻蔑地看了对手一眼。|Hắn khinh miệt liếc nhìn đối thủ.
轻视|qīngshì|v|xem nhẹ, coi thường||我们不能轻视这个问题。|Chúng ta không được xem nhẹ vấn đề này.
权衡|quánhéng|v|cân nhắc||权衡之后，他选择了留下。|Cân nhắc xong, anh ấy chọn ở lại.
赏识|shǎngshí|v|tán thưởng, đánh giá cao||老板很赏识他的才能。|Sếp rất đánh giá cao tài năng của anh ấy.
贴切|tiēqiè|a|sát, thích đáng||这个词用得很贴切。|Từ này dùng rất sát.
推崇|tuīchóng|v|đề cao, tôn sùng||他非常推崇孔子的思想。|Ông vô cùng đề cao tư tưởng Khổng Tử.
吻合|wěnhé|a|khớp||他的话和事实完全吻合。|Lời anh ấy hoàn toàn khớp sự thật.
相近|xiāngjìn|a|gần giống||他们俩年龄相近。|Hai người họ tuổi gần nhau.
小看|xiǎokàn|v|coi thường||别小看这个孩子。|Đừng coi thường đứa trẻ này.
悬殊|xuánshū|a|chênh lệch lớn||两队实力悬殊。|Thực lực hai đội chênh lệch lớn.
选用|xuǎnyòng|v|chọn dùng||这道菜选用了最新鲜的鱼。|Món này chọn dùng cá tươi nhất.
逊色|xùnsè|d|thua kém||她的表演毫不逊色。|Màn diễn của cô ấy không hề thua kém.
赞许|zànxǔ|v|tán thưởng||老师赞许地点了点头。|Thầy gật đầu tán thưởng.
著称|zhùchēng|v|nổi tiếng (về)||这座城市以美食著称。|Thành phố này nổi tiếng về ẩm thực.
着重|zhuózhòng|v|nhấn mạnh, chú trọng||老师着重讲了语法。|Thầy chú trọng giảng ngữ pháp.
# Ý chí và nỗ lực
罢休|bàxiū|v|thôi, chịu dừng||不达到目的，他不会罢休。|Chưa đạt mục đích anh ấy sẽ không chịu thôi.
抱负|bàofù|d|hoài bão||他是一个有抱负的年轻人。|Anh ấy là một thanh niên có hoài bão.
本事|běnshi|d|bản lĩnh, tài cán||他有本事，也肯吃苦。|Anh ấy có tài lại chịu khó.
鞭策|biāncè|v|thúc giục, khích lệ||老师的话时时鞭策着我。|Lời thầy luôn thúc giục tôi.
秉持|bǐngchí|v|giữ vững||我们始终秉持客户第一的原则。|Chúng tôi luôn giữ vững nguyên tắc khách hàng là trên hết.
不惜|bùxī|v|không tiếc||为了救人，他不惜冒生命危险。|Để cứu người, anh ấy không tiếc mạng sống.
不懈|búxiè|a|không ngừng, bền bỉ||经过不懈的努力，他成功了。|Nhờ nỗ lực không ngừng, anh ấy đã thành công.
才干|cáigàn|d|tài cán||他年轻但很有才干。|Anh ấy trẻ nhưng rất có tài.
倡导|chàngdǎo|v|đề xướng, cổ vũ||我们倡导健康的生活方式。|Chúng tôi cổ vũ lối sống lành mạnh.
吃苦|chīkǔ|v|chịu khổ, chịu khó||年轻人要能吃苦。|Người trẻ phải biết chịu khổ.
担当|dāndāng|v|đảm đương; tinh thần trách nhiệm||男人要有担当。|Đàn ông phải có trách nhiệm.
胆量|dǎnliàng|d|gan dạ, sự can đảm||你有没有胆量跳下去？|Bạn có gan nhảy xuống không?
动摇|dòngyáo|a|dao động, lung lay||什么都动摇不了他的决心。|Không gì lay chuyển được quyết tâm của anh ấy.
斗志|dòuzhì|d|ý chí chiến đấu|🔥|队员们充满斗志。|Các cầu thủ tràn đầy ý chí chiến đấu.
费劲|fèijìn|v|tốn sức||这箱子搬起来真费劲。|Cái thùng này khiêng tốn sức thật.
费力|fèilì|v|tốn công||他费力地爬上了楼。|Anh ấy khó nhọc leo lên lầu.
奋力|fènlì|f|gắng sức||消防员奋力救出了孩子。|Lính cứu hỏa gắng sức cứu được đứa bé.
奋勇|fènyǒng|v|hăng hái dũng cảm||战士们奋勇前进。|Các chiến sĩ dũng cảm tiến lên.
干劲|gànjìn|d|hăng hái, nhiệt huyết làm việc|💪|年轻人干活儿很有干劲。|Thanh niên làm việc rất hăng hái.
功底|gōngdǐ|d|nền tảng, công phu||他的书法功底很深。|Nền tảng thư pháp của ông rất sâu.
功力|gōnglì|d|công lực, tài nghệ||从这幅画能看出他的功力。|Nhìn bức tranh này có thể thấy tài nghệ của ông.
豁|huō|v|sứt, hở; liều||碗边豁了一个口子。|Miệng bát sứt một miếng.
豁出去|huōchuqu|v|liều, bất chấp tất cả||这次我豁出去了！|Lần này tôi liều luôn!
基本功|jīběngōng|d|kỹ năng cơ bản||学跳舞先要练好基本功。|Học múa trước hết phải luyện cơ bản.
极力|jílì|f|ra sức||父母极力反对他们结婚。|Bố mẹ hết sức phản đối họ kết hôn.
加紧|jiājǐn|v|đẩy nhanh, khẩn trương||工人们正加紧修路。|Công nhân đang khẩn trương sửa đường.
坚守|jiānshǒu|v|kiên trì giữ||医生们坚守在自己的岗位上。|Các bác sĩ bám trụ ở vị trí của mình.
坚信|jiānxìn|v|tin chắc||我坚信我们一定会赢。|Tôi tin chắc chúng ta nhất định thắng.
竭力|jiélì|f|hết sức||他竭力控制自己的情绪。|Anh ấy hết sức kìm nén cảm xúc.
进取|jìnqǔ|v|tiến thủ||年轻人要有进取精神。|Người trẻ phải có tinh thần tiến thủ.
劲|jìn|d|sức, hứng||他全身没劲，只想睡觉。|Anh ấy rã rời không còn sức, chỉ muốn ngủ.
劲头|jìntóu|d|hăng hái, khí thế||大家学习的劲头很足。|Khí thế học tập của mọi người rất hăng.
经受|jīngshòu|v|chịu đựng, trải qua||他经受住了各种考验。|Anh ấy đã vượt qua mọi thử thách.
敬业|jìngyè|v|tận tâm với nghề||她是一位敬业的老师。|Cô ấy là một giáo viên tận tâm.
开动|kāidòng|v|khởi động, vận hành||机器已经开动了。|Máy đã khởi động.
刻苦|kèkǔ|a|chịu khó, khổ luyện||他学习非常刻苦。|Cậu ấy học vô cùng chịu khó.
口才|kǒucái|d|tài ăn nói||他口才好，适合当律师。|Anh ấy ăn nói giỏi, hợp làm luật sư.
苦心|kǔxīn|d|khổ tâm, công sức||孩子没有理解父母的苦心。|Con không hiểu nỗi khổ tâm của cha mẹ.
力求|lìqiú|v|cố gắng đạt||我们力求做到最好。|Chúng tôi cố gắng làm tốt nhất.
力争|lìzhēng|v|phấn đấu, cố giành||我们力争年底完成任务。|Chúng tôi phấn đấu cuối năm hoàn thành.
励志|lìzhì|v|truyền cảm hứng, nuôi chí|💪|这是一部励志电影。|Đây là một bộ phim truyền cảm hứng.
炼|liàn|v|luyện (kim loại), rèn||这家工厂主要炼铁。|Nhà máy này chủ yếu luyện sắt.
两手|liǎngshǒu|d|hai tay; tài nghệ||他做菜还真有两手。|Anh ấy nấu ăn đúng là có tài.
两下子|liǎngxiàzi|q|có chút tài||没想到你还真有两下子！|Không ngờ bạn cũng có tài đấy!
勉励|miǎnlì|v|khích lệ||老师勉励我们努力学习。|Thầy khích lệ chúng tôi học chăm.
磨炼|móliàn|v|tôi luyện||困难能磨炼人的意志。|Khó khăn tôi luyện ý chí con người.
谋求|móuqiú|v|mưu cầu||两国都在谋求和平。|Hai nước đều đang mưu cầu hòa bình.
拿手|náshǒu|a|sở trường||红烧肉是妈妈的拿手菜。|Thịt kho tàu là món sở trường của mẹ.
能耐|néngnai|d|bản lĩnh, tài||他真有能耐，什么都会修。|Anh ấy tài thật, cái gì cũng biết sửa.
拼搏|pīnbó|v|phấn đấu hết mình||运动员们在赛场上奋力拼搏。|Các vận động viên thi đấu hết mình trên sân.
拼命|pīnmìng|v|liều mạng, ra sức||为了赶上火车，他拼命地跑。|Để kịp tàu, anh ấy chạy bán sống bán chết.
企图|qǐtú|v|mưu toan, ý đồ||小偷企图从窗户逃走。|Tên trộm định trốn qua cửa sổ.
潜能|qiánnéng|d|tiềm năng||每个孩子都有巨大的潜能。|Đứa trẻ nào cũng có tiềm năng to lớn.
潜心|qiánxīn|v|chuyên tâm||他潜心研究古代历史。|Ông chuyên tâm nghiên cứu lịch sử cổ đại.
强项|qiángxiàng|d|điểm mạnh, sở trường||数学是他的强项。|Toán là thế mạnh của anh ấy.
情商|qíngshāng|d|trí tuệ cảm xúc, EQ||他情商很高，跟谁都处得好。|EQ anh ấy rất cao, hòa hợp với mọi người.
全身心|quánshēnxīn|f|toàn tâm toàn ý||她全身心投入到工作中。|Cô ấy dồn hết tâm trí vào công việc.
忍耐|rěnnài|v|nhẫn nại||再忍耐一下，马上就到了。|Ráng chịu thêm chút, sắp tới rồi.
韧性|rènxìng|d|tính dẻo dai||这种材料很有韧性。|Loại vật liệu này rất dẻo dai.
入手|rùshǒu|v|bắt tay vào (từ đâu)||学汉字可以从简单的入手。|Học chữ Hán có thể bắt đầu từ chữ dễ.
弱项|ruòxiàng|d|điểm yếu, môn yếu||听力是我的弱项。|Nghe là điểm yếu của tôi.
设法|shèfǎ|v|tìm cách||我们会设法帮助你。|Chúng tôi sẽ tìm cách giúp bạn.
胜任|shèngrèn|v|đảm đương được||她完全能胜任这份工作。|Cô ấy hoàn toàn đảm đương được việc này.
施展|shīzhǎn|v|thi thố, phát huy||这里能让你施展才能。|Ở đây bạn có thể phát huy tài năng.
天分|tiānfèn|d|năng khiếu||她很有音乐天分。|Cô ấy rất có năng khiếu âm nhạc.
天赋|tiānfù|v|thiên phú||他有音乐天赋。|Anh ấy có năng khiếu âm nhạc.
投身|tóushēn|v|dấn thân, dốc sức vào||她投身于教育事业。|Cô ấy dấn thân vào sự nghiệp giáo dục.
心血|xīnxuè|d|tâm huyết||这本书花了他十年心血。|Cuốn sách này tốn mười năm tâm huyết của ông.
辛勤|xīnqín|a|cần cù||农民在田里辛勤地劳动。|Nông dân cần cù lao động ngoài đồng.
一心|yìxīn|f|một lòng||他一心想当飞行员。|Cậu ấy một lòng muốn làm phi công.
意向|yìxiàng|d|ý định, nguyện vọng||双方都有合作的意向。|Hai bên đều có ý định hợp tác.
意愿|yìyuàn|d|nguyện vọng||要尊重孩子自己的意愿。|Phải tôn trọng nguyện vọng của con.
意志|yìzhì|d|ý chí||他有坚强的意志。|Anh ấy có ý chí kiên cường.
毅力|yìlì|d|nghị lực||学好外语需要毅力。|Học giỏi ngoại ngữ cần nghị lực.
英勇|yīngyǒng|a|anh dũng||战士们英勇地保卫家园。|Các chiến sĩ anh dũng bảo vệ quê nhà.
踊跃|yǒngyuè|v|hăng hái||同学们踊跃报名参加比赛。|Các bạn hăng hái đăng ký dự thi.
有意|yǒuyì|v|có ý định; cố ý||他有意买下这套房子。|Anh ấy có ý mua căn nhà này.
振作|zhènzuò|a|phấn chấn lên||别难过了，振作起来！|Đừng buồn nữa, phấn chấn lên!
争光|zhēngguāng|v|làm rạng danh||运动员们为国争光。|Các vận động viên làm rạng danh đất nước.
争气|zhēngqì|v|có chí, không chịu thua kém||孩子很争气，考上了好大学。|Đứa bé có chí, đỗ đại học tốt.
挣扎|zhēngzhá|v|giãy giụa, vật lộn||小鸟在网里挣扎。|Chim nhỏ giãy giụa trong lưới.
执意|zhíyì|f|khăng khăng||他执意要付钱。|Anh ấy khăng khăng đòi trả tiền.
执着|zhízhuó|a|kiên trì theo đuổi||他对艺术非常执着。|Anh ấy vô cùng kiên định với nghệ thuật.
志气|zhìqì|d|chí khí||人穷志气不能短。|Người nghèo nhưng chí không được hèn.
志向|zhìxiàng|d|chí hướng||他从小就有远大的志向。|Từ nhỏ anh ấy đã có chí lớn.
志愿|zhìyuàn|d|nguyện vọng, tình nguyện||他的第一志愿是北京大学。|Nguyện vọng một của cậu ấy là Đại học Bắc Kinh.
致力于|zhìlì yú|e|dốc sức cho||他一生致力于教育事业。|Ông cả đời dốc sức cho giáo dục.
智商|zhìshāng|d|chỉ số thông minh, IQ|🧠|他的智商比普通人高。|IQ anh ấy cao hơn người thường.
专长|zhuāncháng|d|sở trường||每个人都有自己的专长。|Mỗi người đều có sở trường riêng.
追赶|zhuīgǎn|v|đuổi theo||警察正在追赶小偷。|Cảnh sát đang đuổi theo tên trộm.
追随|zhuīsuí|v|đi theo||很多年轻人追随他学习艺术。|Nhiều người trẻ theo ông học nghệ thuật.
着力|zhuólì|v|dốc sức||政府着力改善人民生活。|Chính phủ dốc sức cải thiện đời sống dân.
着手|zhuóshǒu|v|bắt tay vào||我们已经着手准备了。|Chúng tôi đã bắt tay chuẩn bị.
自立|zìlì|v|tự lập||孩子大了，应该学会自立。|Con lớn rồi nên học tự lập.
自主|zìzhǔ|v|tự chủ||学生要学会自主学习。|Học sinh phải biết tự chủ học tập.
# Thành công và thất bại
波折|bōzhé|d|trắc trở||经过几番波折，他们终于结婚了。|Qua mấy phen trắc trở, cuối cùng họ cũng cưới.
差错|chācuò|d|sai sót||工作中不能出一点儿差错。|Trong công việc không được có chút sai sót nào.
成才|chéngcái|v|thành tài||父母都希望孩子早日成才。|Bố mẹ đều mong con sớm thành tài.
吃亏|chīkuī|v|chịu thiệt||老实人常常吃亏。|Người thật thà hay chịu thiệt.
出头|chūtóu|v|ngóc đầu lên; ngoài, hơn||他看上去四十出头。|Trông ông ấy ngoài bốn mươi.
出息|chūxi|d|triển vọng, có tiền đồ||这孩子将来一定有出息。|Đứa trẻ này sau này nhất định có tiền đồ.
挫败|cuòbài|v|thất bại, đánh bại||这次挫败让他更加努力。|Thất bại lần này khiến anh ấy cố gắng hơn.
得手|déshǒu|a|đắc thủ, trót lọt||小偷刚得手就被抓住了。|Tên trộm vừa trót lọt đã bị bắt.
得益|déyì|v|được lợi, nhờ có||他的成功得益于父母的支持。|Thành công của anh ấy nhờ có bố mẹ ủng hộ.
低谷|dīgǔ|d|đáy, giai đoạn thấp điểm||朋友陪他走过了人生的低谷。|Bạn bè cùng anh ấy vượt qua giai đoạn tăm tối.
巅峰|diānfēng|d|đỉnh cao|🏔️|他正处在事业的巅峰。|Anh ấy đang ở đỉnh cao sự nghiệp.
掉队|diàoduì|v|tụt lại phía sau||大家跟紧一点儿，别掉队！|Mọi người bám sát, đừng tụt lại!
丰硕|fēngshuò|a|to lớn, dồi dào (thành quả)||两国合作取得了丰硕成果。|Hợp tác hai nước đạt thành quả to lớn.
攻克|gōngkè|v|đánh chiếm, khắc phục được||科学家攻克了这个难题。|Nhà khoa học đã giải được bài toán khó này.
过错|guòcuò|d|lỗi lầm||他承认了自己的过错。|Anh ấy thừa nhận lỗi lầm của mình.
过关|guòguān|v|vượt ải, qua kiểm tra||他的口语终于过关了。|Khẩu ngữ của anh ấy cuối cùng cũng đạt.
过失|guòshī|d|sơ suất, lỗi||这起事故是司机的过失造成的。|Tai nạn này do sơ suất của tài xế.
辉煌|huīhuáng|a|huy hoàng||他取得了辉煌的成就。|Ông đạt thành tựu huy hoàng.
建树|jiànshù|v|đóng góp, thành tựu||他在医学上很有建树。|Ông có nhiều đóng góp cho y học.
跨越|kuàyuè|v|vượt qua||他们的友谊跨越了国界。|Tình bạn của họ vượt qua biên giới.
立足|lìzú|v|đứng vững, chỗ đứng||他终于在大城市立足了。|Cuối cùng anh ấy đã đứng vững ở thành phố lớn.
难关|nánguān|d|cửa ải khó khăn||大家一起渡过了难关。|Mọi người cùng vượt qua khó khăn.
碰钉子|pèng dīngzi|e|bị từ chối, vấp phải tường||他去借钱，结果碰钉子了。|Anh ấy đi vay tiền, kết quả bị từ chối.
瓶颈|píngjǐng|d|nút thắt cổ chai||他的研究遇到了瓶颈。|Nghiên cứu của anh ấy gặp nút thắt.
荣获|rónghuò|v|vinh dự nhận||她荣获了最佳演员奖。|Cô ấy vinh dự nhận giải diễn viên xuất sắc nhất.
失控|shīkòng|v|mất kiểm soát||汽车失控，撞到了树上。|Ô tô mất kiểm soát, đâm vào cây.
失灵|shīlíng|v|hỏng, mất tác dụng||刹车突然失灵了。|Phanh đột nhiên bị hỏng.
失效|shīxiào|v|hết hiệu lực||这张优惠券已经失效了。|Phiếu giảm giá này đã hết hiệu lực.
受挫|shòucuò|v|gặp trắc trở||计划受挫，大家都很失望。|Kế hoạch gặp trắc trở, ai cũng thất vọng.
双赢|shuāngyíng|v|đôi bên cùng có lợi||合作的目的是双赢。|Mục đích hợp tác là đôi bên cùng có lợi.
硕果|shuòguǒ|d|thành quả to lớn||多年的研究结出了硕果。|Nhiều năm nghiên cứu đã kết quả to lớn.
徒劳|túláo|v|uổng công||再等下去也是徒劳。|Đợi tiếp cũng uổng công.
退步|tuìbù|v|thụt lùi||最近他的成绩退步了。|Gần đây thành tích cậu ấy thụt lùi.
脱节|tuōjié|v|tách rời, lệch pha||学习不能和实际脱节。|Học tập không được tách rời thực tế.
挽回|wǎnhuí|v|cứu vãn||他想挽回这段感情。|Anh ấy muốn cứu vãn mối tình này.
造就|zàojiù|v|tạo nên, đào tạo||困难造就了他坚强的性格。|Khó khăn tạo nên tính kiên cường của anh ấy.
征服|zhēngfú|v|chinh phục||他们征服了世界最高峰。|Họ đã chinh phục đỉnh núi cao nhất thế giới.
周折|zhōuzhé|d|trắc trở, vất vả||费了一番周折，他才找到我。|Vất vả một hồi anh ấy mới tìm được tôi.
走弯路|zǒu wānlù|e|đi đường vòng, mắc sai lầm||有老师指导，可以少走弯路。|Có thầy hướng dẫn, có thể bớt đi đường vòng.
奏效|zòuxiào|v|có hiệu quả||这个方法终于奏效了。|Cách này cuối cùng có hiệu quả.
作废|zuòfèi|v|hết hiệu lực, hủy bỏ||这张票已经作废了。|Vé này đã hết hiệu lực.
# Phát triển và cải tiến
变革|biàngé|v|biến cách, đổi mới||社会正在经历巨大的变革。|Xã hội đang trải qua biến cách to lớn.
变更|biàngēng|v|thay đổi (văn bản)||如有变更，我们会提前通知。|Nếu có thay đổi, chúng tôi sẽ báo trước.
变迁|biànqiān|v|đổi thay, biến thiên||老街见证了时代的变迁。|Con phố cổ chứng kiến sự đổi thay của thời đại.
长足|chángzú|a|(tiến bộ) vượt bậc||我国的科技有了长足的进步。|Khoa học công nghệ nước ta có bước tiến vượt bậc.
创|chuàng|v|sáng lập, lập nên||他创下了新的世界纪录。|Anh ấy lập kỷ lục thế giới mới.
奠定|diàndìng|v|đặt (nền móng)||这次实验为研究奠定了基础。|Thí nghiệm này đặt nền móng cho nghiên cứu.
发扬|fāyáng|v|phát huy||我们要发扬互相帮助的精神。|Chúng ta phải phát huy tinh thần giúp đỡ nhau.
飞跃|fēiyuè|v|nhảy vọt||他的汉语水平有了飞跃。|Trình độ tiếng Trung của anh ấy có bước nhảy vọt.
复兴|fùxīng|v|phục hưng||我们要实现民族复兴。|Chúng ta phải thực hiện phục hưng dân tộc.
改动|gǎidòng|v|sửa đổi||剧本改动了很多地方。|Kịch bản đã sửa nhiều chỗ.
改良|gǎiliáng|v|cải tiến, cải lương||科学家改良了水稻品种。|Nhà khoa học đã cải tiến giống lúa.
革新|géxīn|v|cách tân||技术革新提高了产量。|Cải tiến kỹ thuật đã nâng sản lượng.
更改|gēnggǎi|v|thay đổi, sửa||航班时间已经更改了。|Giờ bay đã thay đổi.
更正|gēngzhèng|v|đính chính||报纸更正了昨天的错误。|Tờ báo đính chính lỗi hôm qua.
构建|gòujiàn|v|xây dựng, kiến tạo||我们要构建和谐社会。|Chúng ta phải xây dựng xã hội hài hòa.
弘扬|hóngyáng|v|phát huy, truyền bá||我们应该弘扬传统文化。|Chúng ta nên phát huy văn hóa truyền thống.
崛起|juéqǐ|v|trỗi dậy, vươn lên||一座现代化城市正在崛起。|Một thành phố hiện đại đang vươn lên.
开辟|kāipì|v|mở ra, khai phá||公司开辟了新的市场。|Công ty mở ra thị trường mới.
开拓|kāituò|v|khai thác, mở rộng||他们努力开拓海外业务。|Họ nỗ lực mở rộng nghiệp vụ nước ngoài.
扩|kuò|v|mở rộng||这条路要扩到二十米宽。|Con đường này phải mở rộng ra hai mươi mét.
扭转|niǔzhuǎn|v|xoay chuyển||下半场我们扭转了局面。|Hiệp hai chúng tôi xoay chuyển cục diện.
深化|shēnhuà|v|đi sâu, làm sâu sắc||两国同意深化合作。|Hai nước đồng ý làm sâu sắc hợp tác.
首创|shǒuchuàng|v|sáng tạo đầu tiên||这种技术是我国首创的。|Công nghệ này do nước ta sáng tạo đầu tiên.
填补|tiánbǔ|v|lấp, bù vào||这项研究填补了科学空白。|Nghiên cứu này lấp khoảng trống khoa học.
拓宽|tuòkuān|v|mở rộng||这条路正在拓宽。|Con đường này đang được mở rộng.
拓展|tuòzhǎn|v|phát triển mở rộng||公司正在拓展海外市场。|Công ty đang mở rộng thị trường nước ngoài.
掀起|xiānqǐ|v|dấy lên||全国掀起了学习的热潮。|Cả nước dấy lên phong trào học tập.
修正|xiūzhèng|v|sửa đổi, chỉnh lại||报告中的错误已经修正。|Lỗi trong báo cáo đã được sửa.
演变|yǎnbiàn|v|diễn biến, biến đổi||汉字经过了几千年的演变。|Chữ Hán trải qua mấy nghìn năm biến đổi.
演化|yǎnhuà|v|tiến hóa||这种动物是由古代的鱼演化来的。|Loài vật này tiến hóa từ loài cá cổ đại.
营造|yíngzào|v|tạo dựng||灯光营造出浪漫的气氛。|Ánh đèn tạo nên không khí lãng mạn.
孕育|yùnyù|v|thai nghén, ấp ủ||黄河孕育了中华文明。|Hoàng Hà đã nuôi dưỡng nền văn minh Trung Hoa.
振兴|zhènxīng|v|chấn hưng||我们要振兴民族经济。|Chúng ta phải chấn hưng kinh tế dân tộc.
转型|zhuǎnxíng|v|chuyển đổi mô hình||很多企业正在转型。|Nhiều doanh nghiệp đang chuyển đổi.
转折|zhuǎnzhé|v|bước ngoặt, chuyển biến||故事在这里有了转折。|Câu chuyện chuyển hướng ở đây.
壮大|zhuàngdà|a|lớn mạnh||志愿者队伍不断壮大。|Đội ngũ tình nguyện không ngừng lớn mạnh.
# Kiểm soát và hạn chế
绊脚石|bànjiǎoshí|d|vật cản, chướng ngại||骄傲是进步的绊脚石。|Kiêu ngạo là vật cản của tiến bộ.
背负|bēifù|v|mang trên lưng, gánh||他背负着全家人的希望。|Anh ấy gánh trên vai hy vọng của cả nhà.
逼迫|bīpò|v|ép buộc||生活逼迫他放弃了学业。|Cuộc sống ép anh ấy phải bỏ học.
剥夺|bōduó|v|tước đoạt||谁也不能剥夺孩子受教育的权利。|Không ai được tước đoạt quyền học hành của trẻ em.
不容|bùróng|v|không cho phép||时间紧迫，不容我们多想。|Thời gian gấp gáp, không cho ta nghĩ nhiều.
不予|bù yǔ|e|không cho, không||对于这个问题，他不予回答。|Với câu hỏi này, ông ấy không trả lời.
不准|bù zhǔn|e|không được phép|🚫|医院里不准抽烟。|Trong bệnh viện không được hút thuốc.
操控|cāokòng|v|điều khiển, thao túng||他用手机操控机器人。|Anh ấy dùng điện thoại điều khiển rô-bốt.
操纵|cāozòng|v|thao túng, điều khiển||这台机器由电脑操纵。|Máy này do máy tính điều khiển.
承载|chéngzài|v|chở, mang trong mình||这张老照片承载着全家的回忆。|Tấm ảnh cũ này chứa đựng ký ức cả nhà.
担负|dānfù|v|gánh vác||他担负起照顾全家的责任。|Anh ấy gánh vác trách nhiệm chăm lo cả nhà.
担子|dànzi|d|gánh nặng, trọng trách||父亲去世后，他挑起了家庭的担子。|Cha mất, anh ấy gánh vác gia đình.
抵挡|dǐdǎng|v|chống đỡ||这件大衣能抵挡冬天的寒冷。|Chiếc áo khoác này chống được cái lạnh mùa đông.
抵御|dǐyù|v|chống lại||锻炼能帮助身体抵御疾病。|Rèn luyện giúp cơ thể chống lại bệnh tật.
抵制|dǐzhì|v|tẩy chay||消费者开始抵制这个品牌。|Người tiêu dùng bắt đầu tẩy chay thương hiệu này.
杜绝|dùjué|v|chấm dứt hẳn||必须杜绝酒后开车。|Phải chấm dứt hẳn việc lái xe sau khi uống rượu.
遏制|èzhì|v|kiềm chế, ngăn chặn||政府努力遏制物价上涨。|Chính phủ cố gắng kiềm chế giá cả tăng.
防范|fángfàn|v|phòng ngừa||要加强防范，避免事故发生。|Phải tăng cường phòng ngừa, tránh xảy ra tai nạn.
防护|fánghù|v|phòng hộ, bảo hộ|🥽|进实验室要穿防护服。|Vào phòng thí nghiệm phải mặc đồ bảo hộ.
废|fèi|v|bỏ, phế||这张废纸还能用来写字。|Tờ giấy bỏ này vẫn dùng viết được.
废弃|fèiqì|v|bỏ hoang, vứt bỏ||这座工厂已经废弃多年。|Nhà máy này đã bỏ hoang nhiều năm.
封锁|fēngsuǒ|v|phong tỏa|🚧|警察封锁了现场。|Cảnh sát phong tỏa hiện trường.
负|fù|v|gánh, chịu; âm (số); thua||这件事由我负全部责任。|Việc này tôi chịu toàn bộ trách nhiệm.
干预|gānyù|v|can dự, can thiệp||政府出手干预市场。|Chính phủ ra tay can thiệp thị trường.
搁置|gēzhì|v|gác lại||由于缺钱，计划被搁置了。|Vì thiếu tiền, kế hoạch bị gác lại.
管教|guǎnjiào|v|dạy dỗ, quản giáo||孩子太调皮，需要好好管教。|Đứa trẻ nghịch quá, cần dạy dỗ cẩn thận.
黑名单|hēimíngdān|d|danh sách đen|📵|我把他拉进了黑名单。|Tôi đã cho anh ta vào danh sách đen.
护|hù|v|bảo vệ, che chở||母鸡张开翅膀护着小鸡。|Gà mẹ dang cánh che chở gà con.
忌|jì|v|kiêng||吃这种药忌喝酒。|Uống thuốc này phải kiêng rượu.
驾驭|jiàyù|v|điều khiển, làm chủ||他能驾驭各种角色。|Anh ấy có thể làm chủ mọi loại vai.
肩负|jiānfù|v|gánh vác trên vai||年轻人肩负着国家的未来。|Người trẻ gánh trên vai tương lai đất nước.
减负|jiǎnfù|v|giảm gánh nặng||学校要给学生减负。|Trường phải giảm tải cho học sinh.
节制|jiézhì|v|tiết chế||喝酒要有节制。|Uống rượu phải có chừng mực.
解除|jiěchú|v|dỡ bỏ, hủy bỏ||大风警报已经解除了。|Cảnh báo gió lớn đã được dỡ bỏ.
戒|jiè|v|cai, bỏ|🚭|爸爸终于把烟戒了。|Bố cuối cùng cũng cai thuốc lá.
看管|kānguǎn|v|trông coi||请帮我看管一下行李。|Nhờ bạn trông hành lý giúp tôi.
看守|kānshǒu|v|canh giữ||两个警察看守着犯人。|Hai cảnh sát canh giữ phạm nhân.
抗拒|kàngjù|v|kháng cự||谁能抗拒美食的诱惑？|Ai cưỡng lại được sức hút của món ngon?
克制|kèzhì|v|kiềm chế||请你克制一下自己的情绪。|Xin bạn kiềm chế cảm xúc một chút.
扣留|kòuliú|v|giữ lại, tạm giữ||警察扣留了他的驾照。|Cảnh sát giữ bằng lái của anh ta.
宽松|kuānsōng|a|rộng, thoải mái, nới lỏng|👕|她喜欢穿宽松的衣服。|Cô ấy thích mặc đồ rộng.
累赘|léizhui|a|vướng víu, gánh nặng||行李太多，反而成了累赘。|Hành lý nhiều quá lại thành vướng víu.
免除|miǎnchú|v|miễn trừ||学校免除了他的学费。|Trường miễn học phí cho cậu ấy.
屏障|píngzhàng|d|tấm chắn, lá chắn||森林是防风的天然屏障。|Rừng là lá chắn gió tự nhiên.
迫使|pòshǐ|v|buộc phải||疾病迫使他离开了舞台。|Bệnh tật buộc ông rời sân khấu.
破除|pòchú|v|phá bỏ (hủ tục)||我们要破除迷信。|Chúng ta phải bài trừ mê tín.
破例|pòlì|v|phá lệ||今天破例让你晚一点儿睡觉。|Hôm nay phá lệ cho con ngủ muộn một chút.
牵制|qiānzhì|v|kiềm chế, kìm chân||两股力量互相牵制。|Hai thế lực kìm chế nhau.
强加|qiángjiā|v|áp đặt||不要把自己的想法强加给别人。|Đừng áp đặt suy nghĩ của mình lên người khác.
强行|qiángxíng|f|cưỡng ép, dùng sức||警察强行打开了门。|Cảnh sát phá cửa vào.
强制|qiángzhì|v|cưỡng chế||法院决定强制执行。|Tòa án quyết định cưỡng chế thi hành.
切忌|qièjì|v|tối kỵ||空腹切忌喝酒。|Bụng đói tối kỵ uống rượu.
驱逐|qūzhú|v|trục xuất||他被驱逐出境了。|Anh ta bị trục xuất khỏi nước.
取缔|qǔdì|v|dẹp bỏ, cấm||政府取缔了非法商店。|Chính quyền dẹp các cửa hàng trái phép.
容忍|róngrěn|v|dung thứ, chịu đựng||我不能容忍这种行为。|Tôi không thể dung thứ hành vi này.
容许|róngxǔ|v|cho phép||这件事不容许再出差错。|Việc này không được phép có sai sót nữa.
扫除|sǎochú|v|quét dọn; xóa bỏ|🧹|新年前家家都要大扫除。|Trước Tết nhà nhà đều tổng vệ sinh.
施加|shījiā|v|gây (áp lực), tác động||不要给孩子施加太大压力。|Đừng gây áp lực quá lớn cho con.
施压|shīyā|v|gây áp lực||各国向他们施压。|Các nước gây áp lực lên họ.
收敛|shōuliǎn|v|bớt lại, kiềm chế||被批评后，他收敛了许多。|Bị phê bình xong, anh ta bớt đi nhiều.
守护|shǒuhù|v|canh giữ, bảo vệ||士兵守护着祖国的边境。|Người lính canh giữ biên giới tổ quốc.
疏导|shūdǎo|v|khơi thông, điều tiết||警察正在疏导交通。|Cảnh sát đang điều tiết giao thông.
束缚|shùfù|v|trói buộc||不要被旧观念束缚。|Đừng để quan niệm cũ trói buộc.
顺应|shùnyìng|v|thuận theo, thích ứng||企业要顺应时代的发展。|Doanh nghiệp phải thuận theo thời đại.
调控|tiáokòng|v|điều tiết, kiểm soát||政府加强对房价的调控。|Chính phủ tăng cường điều tiết giá nhà.
拖累|tuōlěi|v|làm liên lụy||我不想拖累家人。|Tôi không muốn làm liên lụy gia đình.
脱离|tuōlí|v|thoát khỏi, tách rời||病人已经脱离危险。|Bệnh nhân đã qua cơn nguy hiểm.
危及|wēijí|v|nguy hại đến||吸烟会危及健康。|Hút thuốc nguy hại đến sức khỏe.
勿|wù|f|chớ, đừng||参观时请勿拍照。|Khi tham quan xin đừng chụp ảnh.
闲置|xiánzhì|v|để không||这间房子闲置了很久。|Căn nhà này để không đã lâu.
限定|xiàndìng|v|giới hạn, hạn định||报名时间限定在本周内。|Thời gian đăng ký giới hạn trong tuần này.
销毁|xiāohuǐ|v|tiêu hủy||警察销毁了大量毒品。|Cảnh sát tiêu hủy lượng lớn ma túy.
谢绝|xièjué|v|từ chối, miễn||工地谢绝参观。|Công trường miễn tham quan.
压制|yāzhì|v|đàn áp, kìm hãm||不要压制不同的意见。|Đừng đàn áp ý kiến khác biệt.
遮挡|zhēdǎng|v|che chắn||大树遮挡了阳光。|Cây lớn che nắng.
支配|zhīpèi|v|chi phối||不要被情绪支配。|Đừng để cảm xúc chi phối.
制约|zhìyuē|v|ràng buộc, hạn chế||交通不便制约了当地发展。|Giao thông bất tiện hạn chế địa phương phát triển.
制止|zhìzhǐ|v|ngăn chặn||老师制止了两个打架的学生。|Thầy ngăn hai học sinh đánh nhau.
重任|zhòngrèn|d|trọng trách||他接受了这项重任。|Anh ấy nhận trọng trách này.
主宰|zhǔzǎi|v|làm chủ, chi phối||每个人都能主宰自己的命运。|Ai cũng có thể làm chủ vận mệnh mình.
准许|zhǔnxǔ|v|cho phép||医生准许他明天出院。|Bác sĩ cho phép anh ấy mai ra viện.
阻拦|zǔlán|v|ngăn cản||谁也阻拦不了他。|Không ai ngăn cản được anh ấy.
阻力|zǔlì|d|lực cản||改革遇到了很大的阻力。|Cải cách gặp lực cản lớn.
阻挠|zǔnáo|v|cản trở, phá||他们阻挠谈判的进行。|Họ cản trở cuộc đàm phán.
做主|zuòzhǔ|v|làm chủ, quyết định||这件事我不能做主。|Việc này tôi không quyết được.
# Liên hệ và kết hợp
附带|fùdài|v|kèm theo, phụ thêm||买手机附带送耳机。|Mua điện thoại tặng kèm tai nghe.
附加|fùjiā|v|phụ thêm||合同里有两项附加条件。|Trong hợp đồng có hai điều kiện phụ thêm.
附属|fùshǔ|a|phụ thuộc, trực thuộc||这家医院附属于一所大学。|Bệnh viện này trực thuộc một trường đại học.
复合|fùhé|v|phức hợp; quay lại với nhau||他们分手一年后又复合了。|Họ chia tay một năm rồi lại quay về với nhau.
挂钩|guàgōu|v|gắn với, liên kết||工资与业绩挂钩。|Lương gắn với thành tích.
贯穿|guànchuān|v|xuyên suốt||这条铁路贯穿南北。|Tuyến đường sắt này xuyên suốt nam bắc.
贯通|guàntōng|v|thông suốt||新隧道今天全线贯通。|Đường hầm mới hôm nay thông toàn tuyến.
归属|guīshǔ|v|thuộc về||大家都需要归属感。|Ai cũng cần cảm giác thuộc về.
归于|guīyú|v|quy về, thuộc về||一切又归于平静。|Mọi thứ lại trở về yên tĩnh.
呼应|hūyìng|v|hô ứng||文章的开头和结尾互相呼应。|Mở đầu và kết thúc bài văn hô ứng nhau.
互补|hùbǔ|v|bổ sung cho nhau||两个人的性格正好互补。|Tính cách hai người vừa khéo bù cho nhau.
换取|huànqǔ|v|đổi lấy||他用劳动换取食物。|Anh ấy dùng sức lao động đổi lấy thức ăn.
汇合|huìhé|v|hội tụ, hợp lưu||两条江在这里汇合。|Hai con sông hợp lưu ở đây.
汇集|huìjí|v|tập hợp||大厅里汇集了各地的专家。|Trong đại sảnh tập hợp chuyên gia các nơi.
汇聚|huìjù|v|quy tụ||人才汇聚到大城市。|Nhân tài quy tụ về thành phố lớn.
夹杂|jiāzá|v|lẫn, xen||雨里夹杂着雪。|Trong mưa lẫn tuyết.
交集|jiāojí|v|điểm chung, giao thoa||我们的生活没有什么交集。|Cuộc sống của chúng tôi chẳng có điểm chung nào.
交织|jiāozhī|v|đan xen||他心里交织着快乐和悲伤。|Trong lòng anh ấy đan xen vui buồn.
接轨|jiēguǐ|v|nối ray; hội nhập||中国的标准正与国际接轨。|Tiêu chuẩn Trung Quốc đang hội nhập quốc tế.
介于|jièyú|v|nằm giữa||他的年龄介于三十到四十岁之间。|Tuổi anh ấy khoảng ba mươi đến bốn mươi.
联络|liánluò|v|liên lạc||毕业后，同学们一直保持联络。|Tốt nghiệp rồi các bạn vẫn giữ liên lạc.
联手|liánshǒu|v|bắt tay cùng||两家公司联手开发新产品。|Hai công ty bắt tay phát triển sản phẩm mới.
流转|liúzhuǎn|v|luân chuyển, lưu chuyển||土地可以依法流转。|Đất đai có thể chuyển nhượng theo luật.
纳入|nàrù|v|đưa vào||学校把游泳纳入了课程。|Trường đưa môn bơi vào chương trình.
凝聚|níngjù|v|kết tụ, gắn kết||这本书凝聚了他一生的心血。|Cuốn sách này kết tụ tâm huyết cả đời ông.
匹配|pǐpèi|v|khớp, tương xứng||密码和用户名不匹配。|Mật khẩu và tên người dùng không khớp.
牵扯|qiānchě|v|dính líu||这件事牵扯到很多人。|Việc này dính líu nhiều người.
牵涉|qiānshè|v|liên can||这起案件牵涉到几位官员。|Vụ án này liên can mấy quan chức.
取决|qǔjué|v|tùy thuộc, do … quyết định||成功取决于自己的努力。|Thành công tùy vào nỗ lực của bản thân.
所属|suǒshǔ|a|trực thuộc, sở thuộc||请写上你所属的部门。|Hãy ghi bộ phận bạn trực thuộc.
调和|tiáohé|a|điều hòa, pha trộn; hòa giải||他在两个朋友之间调和关系。|Anh ấy hòa giải quan hệ giữa hai người bạn.
调剂|tiáojì|v|điều tiết, làm phong phú||看电影可以调剂生活。|Xem phim giúp cuộc sống bớt đơn điệu.
吸纳|xīnà|v|thu nạp||新公司吸纳了许多人才。|Công ty mới thu nạp nhiều nhân tài.
衔接|xiánjiē|v|nối tiếp, ăn khớp||两个段落衔接得很自然。|Hai đoạn nối tiếp nhau rất tự nhiên.
相通|xiāngtōng|v|thông nhau||人的感情是相通的。|Tình cảm con người thông hiểu nhau.
镶嵌|xiāngqiàn|v|khảm||门上镶嵌着彩色玻璃。|Cửa khảm kính màu.
协同|xiétóng|v|hiệp đồng, phối hợp||各部门协同完成了任务。|Các bộ phận phối hợp hoàn thành nhiệm vụ.
协作|xiézuò|v|hợp tác||这个项目需要大家协作。|Dự án này cần mọi người hợp tác.
一体|yìtǐ|d|nhất thể, một khối||这座楼集购物和娱乐于一体。|Tòa nhà này gồm cả mua sắm lẫn giải trí.
依附|yīfù|v|bám vào, lệ thuộc||她不想依附任何人。|Cô ấy không muốn lệ thuộc vào ai.
依托|yītuō|v|dựa vào||当地依托山水发展旅游。|Địa phương dựa vào cảnh núi nước phát triển du lịch.
整合|zhěnghé|v|hợp nhất, tích hợp||公司整合了三个部门。|Công ty hợp nhất ba bộ phận.
# Thời gian và thứ tự
毕生|bìshēng|d|cả đời||他毕生研究古代文字。|Ông cả đời nghiên cứu chữ cổ.
并列|bìngliè|v|đồng hạng, ngang hàng||他们俩并列第一名。|Hai người họ đồng hạng nhất.
并行|bìngxíng|v|song song, tiến hành cùng lúc||两个项目可以并行。|Hai dự án có thể tiến hành song song.
刹那|chànà|d|khoảnh khắc, sát-na||就在那一刹那，灯全灭了。|Đúng khoảnh khắc đó, đèn tắt hết.
长期以来|chángqī yǐlái|e|từ lâu nay||长期以来，他一直坚持锻炼。|Từ lâu nay anh ấy vẫn kiên trì tập luyện.
超前|chāoqián|a|đi trước, vượt trước||他的设计理念非常超前。|Ý tưởng thiết kế của anh ấy đi trước thời đại.
彻夜|chèyè|f|suốt đêm||他彻夜没睡，等着孩子的消息。|Ông thức trắng đêm chờ tin con.
成天|chéngtiān|f|suốt ngày||他成天待在家里玩手机。|Nó suốt ngày ở nhà nghịch điện thoại.
次日|cìrì|d|ngày hôm sau||今天下单，次日就能送到。|Đặt hôm nay, hôm sau là giao tới.
次序|cìxù|d|thứ tự||请按次序排队。|Xin xếp hàng theo thứ tự.
从头|cóngtóu|f|từ đầu||失败了就从头再来。|Thất bại thì làm lại từ đầu.
耽搁|dānge|v|làm chậm trễ, nán lại||路上堵车，耽搁了半小时。|Tắc đường, chậm mất nửa tiếng.
当日|dāngrì|d|ngay hôm đó, trong ngày||这张票只限当日使用。|Vé này chỉ dùng trong ngày.
当晚|dàngwǎn|d|tối hôm đó||事故发生当晚，他不在家。|Tối xảy ra tai nạn, anh ấy không ở nhà.
倒计时|dàojìshí|v|đếm ngược|⏳|新年倒计时开始了！|Đếm ngược năm mới bắt đầu rồi!
短暂|duǎnzàn|a|ngắn ngủi||我们的见面短暂而快乐。|Cuộc gặp của chúng tôi ngắn ngủi mà vui.
断断续续|duànduànxùxù|a|đứt quãng, lúc có lúc không||雨断断续续下了一个星期。|Mưa lúc có lúc không suốt một tuần.
多年来|duō nián lái|e|nhiều năm nay||多年来，他一直住在这个小镇。|Nhiều năm nay ông vẫn sống ở thị trấn nhỏ này.
逢|féng|v|gặp, mỗi khi (dịp)||每逢新年，全家都会团聚。|Mỗi dịp Tết, cả nhà đều đoàn tụ.
改日|gǎirì|f|hôm khác||今天没空，改日再聊吧。|Hôm nay không rảnh, hôm khác nói chuyện nhé.
关头|guāntóu|d|thời khắc (quan trọng)||紧要关头，他站了出来。|Thời khắc then chốt, anh ấy đứng ra.
过往|guòwǎng|v|quá khứ, đã qua||过往的事就别再提了。|Chuyện đã qua đừng nhắc lại nữa.
耗时|hàoshí|v|tốn thời gian||这部电影耗时三年才拍完。|Bộ phim này mất ba năm mới quay xong.
后世|hòushì|d|đời sau||他的作品对后世影响很大。|Tác phẩm của ông ảnh hưởng lớn đến đời sau.
后续|hòuxù|a|tiếp theo sau||这件事的后续工作由他负责。|Việc tiếp theo của chuyện này do anh ấy lo.
即日|jírì|d|ngay hôm nay, trong vài ngày tới||本规定自即日起执行。|Quy định này thi hành kể từ hôm nay.
继|jì|c|tiếp nối, sau||继北京之后，上海也举办了展览。|Tiếp sau Bắc Kinh, Thượng Hải cũng tổ chức triển lãm.
见证|jiànzhèng|v|chứng kiến, làm chứng||朋友们见证了他们的爱情。|Bạn bè chứng kiến tình yêu của họ.
间断|jiànduàn|v|gián đoạn||他每天学汉语，从未间断。|Anh ấy học tiếng Trung hằng ngày, chưa từng gián đoạn.
间歇|jiànxiē|v|ngắt quãng, giải lao||比赛间歇，教练给队员讲战术。|Giờ nghỉ trận đấu, huấn luyện viên nói chiến thuật.
交替|jiāotì|v|luân phiên, giao thời||在季节交替的时候容易生病。|Lúc giao mùa dễ ốm.
届时|jièshí|f|đến lúc đó||大会下周开幕，届时欢迎参加。|Đại hội khai mạc tuần sau, mời bạn đến dự khi đó.
进程|jìnchéng|d|tiến trình||谈判的进程十分缓慢。|Tiến trình đàm phán vô cùng chậm.
居于|jūyú|v|đứng ở (vị trí)||这家公司的销量居于首位。|Doanh số công ty này đứng đầu.
腊月|làyuè|d|tháng chạp||进了腊月，家家准备过年。|Vào tháng chạp, nhà nhà chuẩn bị Tết.
来年|láinián|d|năm tới||祝你来年一切顺利。|Chúc bạn năm tới mọi việc thuận lợi.
历程|lìchéng|d|chặng đường||展览介绍了城市的发展历程。|Triển lãm giới thiệu chặng đường phát triển của thành phố.
历届|lìjiè|a|các khóa, các kỳ||历届毕业生都回来看望老师。|Học sinh tốt nghiệp các khóa đều về thăm thầy.
历时|lìshí|v|kéo dài (thời gian)||大桥历时五年才建成。|Cây cầu mất năm năm mới xây xong.
连年|liánnián|v|nhiều năm liền||这里连年丰收。|Ở đây được mùa nhiều năm liền.
连夜|liányè|f|ngay trong đêm||消防队连夜赶到山区。|Đội cứu hỏa đến vùng núi ngay trong đêm.
了结|liǎojié|v|kết thúc, giải quyết xong||这起案件终于了结了。|Vụ án này cuối cùng cũng xong.
临近|línjìn|v|cận kề||考试临近，大家都很紧张。|Kỳ thi cận kề, ai cũng căng thẳng.
流逝|liúshì|v|trôi đi||时间在不知不觉中流逝。|Thời gian trôi đi lúc nào không hay.
轮换|lúnhuàn|v|luân phiên||大家轮换着照顾病人。|Mọi người luân phiên chăm bệnh nhân.
末日|mòrì|d|ngày tận thế||有人相信世界末日会到来。|Có người tin ngày tận thế sẽ đến.
年迈|niánmài|a|già cả||他要照顾年迈的父母。|Anh ấy phải chăm bố mẹ già.
年限|niánxiàn|d|thời hạn (năm)||这台机器已经超过使用年限。|Máy này đã quá niên hạn sử dụng.
农历|nónglì|d|âm lịch|📅|农历八月十五的月亮最圆。|Trăng rằm tháng tám âm lịch tròn nhất.
平日|píngrì|d|ngày thường||平日里他很少喝酒。|Ngày thường anh ấy ít uống rượu.
起步|qǐbù|v|khởi bước, mới bắt đầu||公司刚刚起步，困难很多。|Công ty mới khởi bước, còn nhiều khó khăn.
迄今|qìjīn|v|cho đến nay||这是迄今最大的发现。|Đây là phát hiện lớn nhất cho đến nay.
前夕|qiánxī|d|đêm trước, ngay trước||新年前夕，车站里挤满了人。|Ngay trước Tết, nhà ga chật ních người.
日程|rìchéng|d|lịch trình|🗓️|明天的日程已经排满了。|Lịch ngày mai đã kín.
如期|rúqī|f|đúng hẹn||比赛将如期举行。|Trận đấu sẽ diễn ra đúng hẹn.
稍后|shāohòu|f|lát nữa||您拨的电话正忙，请稍后再拨。|Số quý khách gọi đang bận, xin gọi lại sau.
生平|shēngpíng|d|cuộc đời||这本书介绍了诗人的生平。|Cuốn sách này giới thiệu cuộc đời nhà thơ.
生前|shēngqián|d|lúc sinh thời||他生前最喜欢这首歌。|Lúc sinh thời ông thích nhất bài hát này.
生涯|shēngyá|d|sự nghiệp, cuộc đời (nghề)||他结束了自己的足球生涯。|Anh ấy kết thúc sự nghiệp bóng đá.
时段|shíduàn|d|khung giờ||早上八点是交通繁忙时段。|Tám giờ sáng là giờ cao điểm.
时隔|shí gé|e|cách (thời gian), sau||时隔十年，他们再次见面。|Sau mười năm, họ gặp lại nhau.
时节|shíjié|d|mùa, dịp||春天是种树的好时节。|Mùa xuân là thời điểm tốt để trồng cây.
世代|shìdài|d|đời đời, thế hệ||他们家世代当医生。|Nhà họ đời đời làm thầy thuốc.
适时|shìshí|a|đúng lúc||老师适时地鼓励了他。|Thầy khích lệ cậu ấy đúng lúc.
首批|shǒupī|q|đợt đầu||首批志愿者已经出发。|Đợt tình nguyện viên đầu tiên đã lên đường.
顺延|shùnyán|v|lùi lại||如果下雨，比赛就顺延一天。|Nếu mưa, trận đấu lùi một ngày.
停顿|tíngdùn|v|ngừng, ngắt||他停顿了一下，又继续说。|Anh ấy ngừng một chút rồi nói tiếp.
通宵|tōngxiāo|d|suốt đêm|🌃|为了考试，他通宵复习。|Vì kỳ thi, cậu ấy ôn suốt đêm.
同步|tóngbù|v|đồng bộ||手机和电脑可以同步资料。|Điện thoại và máy tính có thể đồng bộ dữ liệu.
同期|tóngqī|d|cùng kỳ||销量比去年同期高一倍。|Doanh số gấp đôi cùng kỳ năm ngoái.
推移|tuīyí|v|trôi đi, dịch chuyển||随着时间的推移，伤口慢慢好了。|Theo thời gian, vết thương dần lành.
完毕|wánbì|v|xong xuôi||准备工作已经完毕。|Công tác chuẩn bị đã xong xuôi.
晚年|wǎnnián|d|tuổi già||他晚年生活得很幸福。|Tuổi già ông sống rất hạnh phúc.
晚期|wǎnqī|d|giai đoạn cuối||医生说他已经是癌症晚期。|Bác sĩ nói ông đã ung thư giai đoạn cuối.
往常|wǎngcháng|d|thường ngày, mọi khi||他像往常一样六点起床。|Anh ấy dậy lúc sáu giờ như mọi khi.
往日|wǎngrì|d|ngày trước||老街失去了往日的热闹。|Phố cũ mất đi vẻ náo nhiệt ngày trước.
往事|wǎngshì|d|chuyện cũ||爷爷常给我们讲往事。|Ông hay kể chuyện cũ cho chúng tôi.
尾声|wěishēng|d|hồi kết||比赛已经接近尾声。|Trận đấu đã gần đến hồi kết.
昔日|xīrì|d|ngày xưa||昔日的小村子变成了大城市。|Ngôi làng nhỏ ngày xưa đã thành thành phố lớn.
消磨|xiāomó|v|giết (thời gian), mài mòn||他靠看小说消磨时间。|Anh ấy đọc tiểu thuyết giết thời gian.
新春|xīnchūn|d|tân xuân|🧧|祝您新春快乐！|Chúc ông năm mới vui vẻ!
序列|xùliè|d|dãy, trình tự||请按数字序列排好。|Hãy xếp theo dãy số.
续|xù|v|nối tiếp, gia hạn, châm thêm||我的签证快到期了，要续一年。|Thị thực của tôi sắp hết hạn, phải gia hạn thêm một năm.
旬|xún|q|tuần (mười ngày); mười tuổi||爷爷已年过八旬。|Ông đã ngoài tám mươi.
延|yán|v|kéo dài, hoãn||会议延到下周了。|Cuộc họp hoãn sang tuần sau.
延缓|yánhuǎn|v|làm chậm lại||运动可以延缓衰老。|Vận động có thể làm chậm lão hóa.
延误|yánwù|v|chậm trễ||航班因大雾延误了。|Chuyến bay trễ vì sương mù.
眼下|yǎnxià|d|trước mắt, hiện giờ||眼下最重要的是救人。|Trước mắt quan trọng nhất là cứu người.
阳历|yánglì|d|dương lịch|📅|他过阳历生日。|Anh ấy mừng sinh nhật theo dương lịch.
一度|yídù|q|có một dạo||他一度想放弃学习。|Có một dạo cậu ấy muốn bỏ học.
一晃|yíhuàng|v|thoắt cái||一晃十年过去了。|Thoắt cái mười năm đã trôi qua.
一早|yìzǎo|d|sáng sớm; từ sớm||他今天一早就出发了。|Sáng sớm nay anh ấy đã lên đường.
阴历|yīnlì|d|âm lịch|🌙|奶奶习惯过阴历生日。|Bà quen mừng sinh nhật theo âm lịch.
永恒|yǒnghéng|a|vĩnh hằng||母爱是文学永恒的主题。|Tình mẹ là chủ đề vĩnh hằng của văn học.
永久|yǒngjiǔ|a|vĩnh viễn, lâu dài||战争给他留下了永久的伤害。|Chiến tranh để lại cho ông tổn thương vĩnh viễn.
逾期|yúqī|v|quá hạn||图书逾期不还要罚款。|Sách quá hạn không trả sẽ bị phạt.
预先|yùxiān|f|trước||请预先准备好材料。|Hãy chuẩn bị sẵn tài liệu trước.
再度|zàidù|f|lần nữa||两人再度合作拍电影。|Hai người lần nữa hợp tác làm phim.
早年|zǎonián|d|những năm đầu đời, trước kia||他早年在国外留过学。|Hồi trẻ ông từng du học.
早日|zǎorì|f|sớm ngày||祝你早日恢复健康！|Chúc bạn sớm ngày bình phục!
正月|zhēngyuè|d|tháng giêng|🧧|正月里亲戚们互相拜年。|Tháng giêng họ hàng chúc Tết nhau.
之际|zhījì|d|nhân dịp, lúc||毕业之际，我们拍了很多照片。|Nhân dịp tốt nghiệp, chúng tôi chụp nhiều ảnh.
至此|zhìcǐ|v|đến đây||故事至此就结束了。|Câu chuyện đến đây là hết.
中途|zhōngtú|d|giữa chừng||他中途下了车。|Anh ấy xuống xe giữa chừng.
中叶|zhōngyè|d|giữa (thế kỷ, thời kỳ)||这座桥建于十九世纪中叶。|Cây cầu này xây giữa thế kỷ 19.
中止|zhōngzhǐ|v|ngừng giữa chừng||比赛因大雨中止了。|Trận đấu phải ngừng vì mưa to.
终结|zhōngjié|v|kết thúc, chấm dứt||和平协议终结了多年的战争。|Hiệp định hòa bình chấm dứt nhiều năm chiến tranh.
终生|zhōngshēng|d|suốt đời||这件事让我终生难忘。|Việc này khiến tôi suốt đời khó quên.
终止|zhōngzhǐ|v|chấm dứt||双方同意终止合同。|Hai bên đồng ý chấm dứt hợp đồng.
周岁|zhōusuì|d|tròn tuổi|🎂|孩子今天满一周岁了。|Con hôm nay tròn một tuổi.
昼夜|zhòuyè|d|ngày đêm||工地昼夜不停地施工。|Công trường thi công ngày đêm không nghỉ.
转眼|zhuǎnyǎn|v|chớp mắt, thoáng cái||转眼又到了新年。|Thoáng cái lại đến Tết.
# Số lượng và phạm vi
百分比|bǎifēnbǐ|d|tỷ lệ phần trăm|📊|请算出男生所占的百分比。|Hãy tính tỷ lệ phần trăm nam sinh.
板块|bǎnkuài|d|mảng, khối; chuyên mục||这个网站有新闻和体育两个板块。|Trang web này có hai mục tin tức và thể thao.
半数|bànshù|d|một nửa (số lượng)||超过半数的人投了赞成票。|Hơn một nửa số người bỏ phiếu tán thành.
编号|biānhào|v|số hiệu, mã số||每件产品都有自己的编号。|Mỗi sản phẩm đều có mã số riêng.
遍布|biànbù|v|có mặt khắp||这家公司的商店遍布全国。|Cửa hàng của công ty này có khắp cả nước.
丙|bǐng|d|bính, thứ ba||甲、乙、丙三个队都来了。|Ba đội A, B, C đều đã đến.
波及|bōjí|v|lan đến, ảnh hưởng tới||地震波及了附近三个县。|Động đất ảnh hưởng tới ba huyện lân cận.
不乏|bùfá|v|không thiếu||参加比赛的人中不乏高手。|Trong số người dự thi không thiếu cao thủ.
持平|chípíng|v|ngang bằng, không đổi||今年的产量与去年持平。|Sản lượng năm nay ngang năm ngoái.
充斥|chōngchì|v|tràn ngập (điều xấu)||网上充斥着虚假广告。|Trên mạng tràn ngập quảng cáo giả.
充裕|chōngyù|a|dư dả||时间很充裕，不用着急。|Thời gian còn dư dả, không cần vội.
重重|chóngchóng|a|trùng trùng, lớp lớp||他克服了重重困难。|Anh ấy vượt qua muôn vàn khó khăn.
倒数|dàoshǔ|v|đếm ngược; thứ … từ dưới lên||他考了全班倒数第一。|Cậu ấy thi đứng bét lớp.
递增|dìzēng|v|tăng dần||公司的收入逐年递增。|Doanh thu công ty tăng dần từng năm.
丁|dīng|d|đinh, thứ tư; (thịt, rau) thái hạt lựu||妈妈把肉切成丁。|Mẹ thái thịt hạt lựu.
额外|éwài|a|thêm, ngoài định mức||周末加班有额外的收入。|Tăng ca cuối tuần có thu nhập thêm.
翻番|fānfān|v|tăng gấp đôi||五年内农民收入翻番。|Trong năm năm thu nhập nông dân tăng gấp đôi.
繁多|fánduō|a|nhiều, đa dạng||商店里的商品种类繁多。|Hàng hóa trong cửa hàng đủ mọi chủng loại.
方圆|fāngyuán|d|chu vi, phạm vi xung quanh||方圆十里没有一户人家。|Trong vòng mười dặm không có một nhà dân.
分成|fēnchéng|v|chia thành||老师把我们分成四个小组。|Thầy chia chúng tôi thành bốn nhóm.
分割|fēngē|v|chia cắt||这块土地被分割成了几份。|Mảnh đất này bị chia thành mấy phần.
分支|fēnzhī|d|chi nhánh, nhánh||这家银行在国外有许多分支。|Ngân hàng này có nhiều chi nhánh ở nước ngoài.
高额|gāo'é|a|số tiền lớn||他欠了银行高额债务。|Anh ấy nợ ngân hàng khoản tiền lớn.
高龄|gāolíng|d|cao tuổi||他八十岁高龄还在工作。|Ông tám mươi tuổi vẫn còn làm việc.
过半|guòbàn|v|quá nửa||时间已经过半，任务才完成一点儿。|Thời gian đã quá nửa, việc mới xong một chút.
过剩|guòshèng|v|dư thừa||工厂生产能力过剩。|Năng lực sản xuất của nhà máy dư thừa.
海量|hǎiliàng|d|lượng khổng lồ||网上有海量的信息。|Trên mạng có lượng thông tin khổng lồ.
涵盖|hángài|v|bao trùm, bao gồm||考试内容涵盖了整本书。|Nội dung thi bao gồm cả cuốn sách.
行列|hángliè|d|hàng ngũ||他加入了志愿者的行列。|Anh ấy gia nhập hàng ngũ tình nguyện viên.
耗|hào|v|tốn, hao||这辆车很耗油。|Chiếc xe này rất tốn xăng.
浩瀚|hàohàn|a|mênh mông, bao la|🌌|宇宙浩瀚无边。|Vũ trụ bao la vô tận.
合计|héjì|v|tính tổng; bàn tính||这些东西合计三百元。|Những thứ này tổng cộng ba trăm tệ.
积|jī|v|tích lại, đọng||路上积了厚厚的一层雪。|Đường đọng một lớp tuyết dày.
激增|jīzēng|v|tăng vọt||放假期间，游客数量激增。|Kỳ nghỉ, lượng du khách tăng vọt.
级别|jíbié|d|cấp bậc||他们参加的是同一级别的比赛。|Họ dự giải đấu cùng cấp.
计|jì|v|tính, đếm; mưu kế||参加人数共计五百人。|Số người tham gia tính cả thảy năm trăm.
界|jiè|d|giới, ranh giới||他在音乐界很有名。|Anh ấy rất nổi tiếng trong giới âm nhạc.
界限|jièxiàn|d|giới hạn, ranh giới||朋友之间也要有界限。|Bạn bè cũng phải có ranh giới.
紧缺|jǐnquē|a|khan hiếm||医院的药品十分紧缺。|Thuốc ở bệnh viện vô cùng khan hiếm.
巨额|jù'é|a|số tiền khổng lồ||他继承了一笔巨额遗产。|Anh ấy thừa kế khoản tài sản khổng lồ.
均衡|jūnhéng|a|cân bằng||饮食要营养均衡。|Ăn uống phải cân bằng dinh dưỡng.
可观|kěguān|a|đáng kể||他每月有一笔可观的收入。|Mỗi tháng anh ấy có khoản thu nhập đáng kể.
跨度|kuàdù|d|nhịp (cầu), khoảng||这座桥的跨度有五百米。|Nhịp cây cầu này dài năm trăm mét.
宽泛|kuānfàn|a|rộng, chung chung||这个题目太宽泛了。|Đề tài này quá rộng.
扩充|kuòchōng|v|bổ sung, mở rộng||图书馆扩充了藏书。|Thư viện bổ sung thêm sách.
累积|lěijī|v|tích lũy, dồn lại||经验是慢慢累积起来的。|Kinh nghiệm tích lũy dần mà có.
累计|lěijì|v|tính lũy kế||参观人数累计超过十万。|Lượng khách tham quan lũy kế vượt mười vạn.
立方|lìfāng|d|lập phương, khối||二的立方是八。|Hai lập phương bằng tám.
量化|liànghuà|v|lượng hóa||工作成绩很难量化。|Thành tích công việc khó lượng hóa.
零星|língxīng|a|lác đác, lẻ tẻ||街上只有零星几个行人。|Trên phố chỉ lác đác vài người.
流失|liúshī|v|thất thoát, chảy đi||公司人才流失严重。|Công ty thất thoát nhân tài nghiêm trọng.
落差|luòchā|d|độ chênh||理想和现实有很大落差。|Lý tưởng và hiện thực chênh nhau lớn.
漫|màn|v|tràn; khắp||水漫到地板上了。|Nước tràn ra sàn nhà rồi.
年均|niánjūn|v|bình quân năm||这里的年均气温是十五度。|Nhiệt độ trung bình năm ở đây là 15 độ.
偏差|piānchā|d|sai lệch||计算结果有一点儿偏差。|Kết quả tính có chút sai lệch.
贫乏|pínfá|a|nghèo nàn||这篇文章内容贫乏。|Bài văn này nội dung nghèo nàn.
欠缺|qiànquē|v|thiếu, khiếm khuyết||他工作经验还比较欠缺。|Anh ấy còn khá thiếu kinh nghiệm làm việc.
区间|qūjiān|d|khoảng, đoạn||这个区间的车票是五元。|Vé chặng này là năm tệ.
区区|qūqū|a|cỏn con||区区小事，不用客气。|Chuyện cỏn con, không cần khách sáo.
缺失|quēshī|d|thiếu sót, khuyết thiếu||这本书缺失了几页。|Cuốn sách này thiếu mất vài trang.
人次|réncì|q|lượt người||今天有一万人次参观了展览。|Hôm nay có một vạn lượt người xem triển lãm.
容纳|róngnà|v|chứa được||这个体育场能容纳八万人。|Sân vận động này chứa được tám vạn người.
若干|ruògān|r|một số, vài||会议讨论了若干重要问题。|Cuộc họp bàn một số vấn đề quan trọng.
上限|shàngxiàn|d|hạn mức trên||每人购买的上限是五件。|Mỗi người được mua tối đa năm món.
适量|shìliàng|a|lượng vừa phải||适量运动对身体有好处。|Vận động vừa phải tốt cho sức khỏe.
首府|shǒufǔ|d|thủ phủ||这座城市是自治区的首府。|Thành phố này là thủ phủ của khu tự trị.
数额|shù'é|d|số tiền, con số||这笔钱的数额很大。|Số tiền này rất lớn.
双重|shuāngchóng|a|kép, gấp đôi||她面临工作和家庭的双重压力。|Cô ấy chịu áp lực kép từ công việc và gia đình.
缩减|suōjiǎn|v|cắt giảm||公司缩减了广告费用。|Công ty cắt giảm chi phí quảng cáo.
同等|tóngděng|a|ngang nhau||男女享有同等的权利。|Nam nữ có quyền ngang nhau.
无穷|wúqióng|v|vô cùng, bất tận||人民的力量是无穷的。|Sức mạnh nhân dân là vô tận.
误差|wùchā|d|sai số||测量结果有一点儿误差。|Kết quả đo có chút sai số.
稀少|xīshǎo|a|thưa thớt, ít||山里人口稀少。|Trên núi dân cư thưa thớt.
削减|xuējiǎn|v|cắt giảm||政府削减了教育经费。|Chính phủ cắt giảm kinh phí giáo dục.
一连串|yìliánchuàn|a|một loạt||警察问了他一连串问题。|Cảnh sát hỏi anh ta một loạt câu hỏi.
一行|yìxíng|d|đoàn người||代表团一行五人到达了北京。|Đoàn đại biểu năm người đã đến Bắc Kinh.
亿万|yìwàn|m|hàng tỷ, vô số||亿万观众看了这场比赛。|Hàng tỷ khán giả đã xem trận này.
余|yú|v|dư, còn lại; hơn||这座桥有百余年的历史。|Cây cầu này có hơn trăm năm lịch sử.
余地|yúdì|d|chỗ trống, đường lui||这件事没有商量的余地。|Việc này không có chỗ để thương lượng.
增添|zēngtiān|v|thêm vào||鲜花为房间增添了色彩。|Hoa tươi thêm sắc màu cho căn phòng.
整数|zhěngshù|d|số nguyên||一、二、三都是整数。|Một, hai, ba đều là số nguyên.
指标|zhǐbiāo|d|chỉ tiêu||工厂完成了今年的生产指标。|Nhà máy đã hoàn thành chỉ tiêu năm nay.
总额|zǒng'é|d|tổng số tiền||今年的出口总额超过了去年。|Tổng kim ngạch xuất khẩu năm nay vượt năm ngoái.
总和|zǒnghé|d|tổng cộng||三个数的总和是一百。|Tổng của ba số là một trăm.
纵深|zòngshēn|d|chiều sâu||改革正在向纵深发展。|Cải cách đang đi vào chiều sâu.
# Lượng từ hay gặp
磅|bàng|q|pao (cân Anh, ≈ 0,45 kg)||这个孩子出生时有七磅重。|Đứa bé này lúc sinh nặng bảy pao.
丛|cóng|q|khóm, bụi||院子里有一丛竹子。|Trong sân có một khóm trúc.
公顷|gōngqǐng|q|héc-ta||这个农场有五百公顷土地。|Nông trường này có năm trăm héc-ta đất.
股|gǔ|q|(lượng từ) luồng, tốp; cổ phần||一股冷空气正在南下。|Một luồng không khí lạnh đang tràn xuống phía nam.
剂|jì|d|(lượng từ) thang, liều||他吃了三剂中药，病就好了。|Anh ấy uống ba thang thuốc bắc là khỏi.
立方米|lìfāngmǐ|q|mét khối||这个水池能装十立方米水。|Bể này chứa được mười mét khối nước.
缕|lǚ|q|(lượng từ) sợi, làn||一缕阳光照进房间。|Một tia nắng chiếu vào phòng.
枚|méi|q|(lượng từ) tấm, chiếc (vật nhỏ)||她得了三枚金牌。|Cô ấy giành ba tấm huy chương vàng.
亩|mǔ|q|mẫu (đất, ≈ 667 m²)||他家种了十亩水稻。|Nhà ông trồng mười mẫu lúa.
丸|wán|d|viên (thuốc, thịt)|💊|这种药一次吃两丸。|Thuốc này mỗi lần uống hai viên.
盏|zhǎn|q|(lượng từ) cây, ngọn (đèn)|🏮|桌子上有一盏小灯。|Trên bàn có một ngọn đèn nhỏ.
桩|zhuāng|d|cọc; (lượng từ) vụ, việc||他终于了结了一桩心事。|Cuối cùng anh ấy giải quyết xong một nỗi lo.
幢|zhuàng|q|(lượng từ) tòa, căn (nhà)|🏢|河边有一幢白色的房子。|Bờ sông có một căn nhà trắng.
宗|zōng|q|tông (phái); (lượng từ) vụ||两家公司谈成了一宗生意。|Hai công ty đàm phán xong một vụ làm ăn.
# Hình dáng và màu sắc
凹|āo|a|lõm||这辆车的车门凹进去一块。|Cửa chiếc xe này bị lõm một chỗ.
斑点|bāndiǎn|d|đốm||这条狗身上有黑色斑点。|Con chó này có đốm đen trên người.
饱满|bǎomǎn|a|căng tròn, đầy đặn; dồi dào||今年的花生颗颗饱满。|Lạc năm nay hạt nào cũng căng mẩy.
背面|bèimiàn|d|mặt sau||请在支票背面签名。|Hãy ký tên ở mặt sau tấm séc.
碧绿|bìlǜ|a|xanh biếc|💚|湖水碧绿，像一块宝石。|Nước hồ xanh biếc như một viên ngọc.
扁|biǎn|a|dẹt, bẹt||盒子被压扁了。|Cái hộp bị đè bẹp rồi.
缤纷|bīnfēn|a|rực rỡ, muôn màu|🎨|花园里的花色彩缤纷。|Hoa trong vườn rực rỡ sắc màu.
布局|bùjú|v|bố cục, cách bố trí||这套房子的布局很合理。|Bố cục căn nhà này rất hợp lý.
残缺|cánquē|v|khuyết, không toàn vẹn||这本古书已经残缺不全。|Cuốn sách cổ này đã khuyết mất nhiều chỗ.
灿烂|cànlàn|a|rực rỡ, xán lạn|🌞|她脸上露出灿烂的笑容。|Gương mặt cô ấy nở nụ cười rạng rỡ.
嘈杂|cáozá|a|ồn ào||车站里人声嘈杂。|Trong nhà ga tiếng người ồn ào.
侧面|cèmiàn|d|mặt bên, khía cạnh khác||从侧面看，这座山像一个人。|Nhìn từ mặt bên, ngọn núi này giống một người.
敞开|chǎngkāi|v|mở toang||大门敞开着，欢迎大家进来。|Cổng mở toang, chào đón mọi người vào.
沉甸甸|chéndiàndiàn|a|nặng trĩu||他背着一个沉甸甸的书包。|Cậu ấy đeo chiếc cặp nặng trĩu.
成型|chéngxíng|v|thành hình||新的计划已经基本成型。|Kế hoạch mới về cơ bản đã thành hình.
呈|chéng|v|hiện ra, có (dạng); trình||湖水呈深绿色。|Nước hồ có màu xanh lục đậm.
稠密|chóumì|a|dày đặc, đông đúc||这个地区人口稠密。|Khu vực này dân cư đông đúc.
丑陋|chǒulòu|a|xấu xí||他长相丑陋，内心却很善良。|Anh ấy ngoại hình xấu xí nhưng lòng rất lương thiện.
刺耳|cì'ěr|a|chói tai||机器发出刺耳的声音。|Máy phát ra tiếng chói tai.
刺眼|cìyǎn|a|chói mắt||阳光太刺眼了，我睁不开眼。|Nắng chói quá, tôi không mở mắt nổi.
粗糙|cūcāo|a|thô ráp, sơ sài||爸爸的手很粗糙。|Bàn tay bố rất thô ráp.
璀璨|cuǐcàn|a|lấp lánh, rực rỡ|✨|夜空中的星星十分璀璨。|Sao trên trời đêm vô cùng lấp lánh.
翠绿|cuìlǜ|a|xanh biếc|🌿|春天，山上的树木一片翠绿。|Mùa xuân, cây cối trên núi một màu xanh biếc.
单薄|dānbó|a|mỏng manh, gầy yếu||天冷，你穿得太单薄了。|Trời lạnh, bạn mặc mỏng quá.
颠倒|diāndǎo|v|đảo lộn, ngược||这两个字的顺序颠倒了。|Thứ tự hai chữ này bị đảo ngược.
点缀|diǎnzhuì|v|tô điểm||几朵白云点缀着蓝天。|Vài đám mây trắng tô điểm trời xanh.
动感|dònggǎn|d|cảm giác sống động||这首歌节奏快，很有动感。|Bài hát này nhịp nhanh, rất sôi động.
动静|dòngjing|d|động tĩnh, tiếng động||屋子里一点儿动静也没有。|Trong nhà chẳng có chút động tĩnh nào.
队形|duìxíng|d|đội hình||舞蹈演员不停地变换队形。|Diễn viên múa không ngừng đổi đội hình.
反常|fǎncháng|a|bất thường||今年冬天气温反常。|Nhiệt độ mùa đông năm nay bất thường.
反面|fǎnmiàn|d|mặt trái, mặt sau||卡片反面写着答案。|Mặt sau tấm thẻ ghi đáp án.
分明|fēnmíng|a|rõ ràng||这里四季分明。|Ở đây bốn mùa rõ rệt.
芬芳|fēnfāng|a|thơm ngát|🌸|春天的公园里花草芬芳。|Công viên mùa xuân hoa cỏ thơm ngát.
粉末|fěnmò|d|bột mịn||把药片压成粉末再吃。|Nghiền viên thuốc thành bột rồi uống.
风采|fēngcǎi|d|phong thái, vẻ đẹp||运动员展现了青春的风采。|Các vận động viên thể hiện vẻ đẹp tuổi trẻ.
风貌|fēngmào|d|diện mạo||老街保留了古城的风貌。|Phố cũ giữ được diện mạo thành cổ.
风趣|fēngqù|a|dí dỏm||老师讲课风趣，大家都爱听。|Thầy giảng bài dí dỏm, ai cũng thích nghe.
锋利|fēnglì|a|sắc bén|🔪|这把刀非常锋利。|Con dao này vô cùng sắc.
干枯|gānkū|a|khô héo||河水干枯了。|Nước sông đã khô cạn.
高雅|gāoyǎ|a|tao nhã||她喜欢高雅的音乐。|Cô ấy thích âm nhạc tao nhã.
格子|gézi|d|ô vuông, kẻ ca rô||他穿着一件格子衬衫。|Anh ấy mặc áo sơ mi kẻ ca rô.
工整|gōngzhěng|a|ngay ngắn, nắn nót||他的字写得很工整。|Chữ anh ấy viết rất ngay ngắn.
孤零零|gūlínglíng|a|trơ trọi||山上孤零零地立着一间房子。|Trên núi trơ trọi một căn nhà.
古怪|gǔguài|a|kỳ quặc||他的脾气有些古怪。|Tính ông ấy hơi kỳ quặc.
古朴|gǔpǔ|a|cổ kính mộc mạc||小镇的建筑古朴美丽。|Kiến trúc thị trấn cổ kính mộc mạc.
骨架|gǔjià|d|khung xương, khung||大楼的骨架已经建好了。|Khung tòa nhà đã dựng xong.
怪异|guàiyì|a|kỳ dị||那幅画的风格十分怪异。|Phong cách bức tranh đó rất kỳ dị.
光彩|guāngcǎi|d|rực rỡ; vẻ vang||她的眼睛闪着光彩。|Đôi mắt cô ấy lấp lánh.
光滑|guānghuá|a|trơn nhẵn||这块石头表面很光滑。|Bề mặt hòn đá này rất nhẵn.
光环|guānghuán|d|hào quang||他没有被明星的光环迷住。|Anh ấy không bị hào quang ngôi sao mê hoặc.
光辉|guānghuī|d|ánh sáng rực rỡ, huy hoàng||太阳的光辉照亮了大地。|Ánh mặt trời soi sáng mặt đất.
光芒|guāngmáng|d|tia sáng, ánh hào quang|🌟|星星发出微弱的光芒。|Ngôi sao phát ra ánh sáng yếu ớt.
光泽|guāngzé|d|độ bóng||她的头发又黑又有光泽。|Tóc cô ấy vừa đen vừa bóng.
横向|héngxiàng|a|chiều ngang||请把纸横向放好。|Hãy đặt giấy theo chiều ngang.
烘托|hōngtuō|v|làm nổi bật||灯光烘托出浪漫的气氛。|Ánh đèn làm nổi bật không khí lãng mạn.
红扑扑|hóngpūpū|a|đỏ hây hây|☺️|孩子的小脸红扑扑的。|Khuôn mặt nhỏ của đứa bé đỏ hây hây.
洪亮|hóngliàng|a|vang, sang sảng||他的声音非常洪亮。|Giọng ông ấy vô cùng sang sảng.
呼啸|hūxiào|v|rít, gào (gió)||北风呼啸，天气寒冷。|Gió bấc gào rít, trời giá rét.
花纹|huāwén|d|hoa văn||这个盘子上的花纹很精致。|Hoa văn trên chiếc đĩa này rất tinh xảo.
花样|huāyàng|d|kiểu, trò||食堂的饭菜每天换花样。|Cơm canh nhà ăn mỗi ngày đổi kiểu.
华丽|huálì|a|lộng lẫy|👗|她穿着华丽的礼服。|Cô ấy mặc lễ phục lộng lẫy.
滑稽|huájī|a|hài hước, buồn cười|🤡|小丑的动作很滑稽。|Động tác của chú hề rất buồn cười.
幻影|huànyǐng|d|ảo ảnh||他看到的只是沙漠中的幻影。|Thứ anh ấy thấy chỉ là ảo ảnh trên sa mạc.
焕发|huànfā|v|bừng sáng, tỏa ra||老城焕发出新的活力。|Phố cổ bừng lên sức sống mới.
荒诞|huāngdàn|a|hoang đường||这个故事情节很荒诞。|Tình tiết câu chuyện này rất hoang đường.
混浊|hùnzhuó|a|đục||河水很混浊，看不见底。|Nước sông rất đục, không thấy đáy.
火花|huǒhuā|d|tia lửa|✨|电线冒出了火花。|Dây điện tóe ra tia lửa.
火辣辣|huǒlàlà|a|bỏng rát, nóng rực||太阳晒得皮肤火辣辣的。|Nắng rọi da bỏng rát.
火热|huǒrè|a|nóng bỏng, sôi nổi||大家干得火热。|Mọi người làm việc sôi nổi.
急促|jícù|a|gấp gáp, dồn dập||门外传来急促的脚步声。|Ngoài cửa vọng vào tiếng bước chân dồn dập.
寂静|jìjìng|a|tĩnh mịch|🌙|深夜的山村非常寂静。|Làng núi lúc khuya vô cùng tĩnh mịch.
尖锐|jiānruì|a|sắc nhọn, gay gắt||记者提出了一个尖锐的问题。|Phóng viên đưa ra một câu hỏi sắc bén.
简洁|jiǎnjié|a|súc tích, gọn gàng||这篇文章语言简洁。|Bài văn này ngôn từ súc tích.
间隙|jiànxì|d|khe hở, lúc xen giữa||他利用工作间隙看书。|Anh ấy tranh thủ lúc nghỉ giữa giờ đọc sách.
僵|jiāng|a|cứng đờ; căng, bế tắc||我的手冻僵了。|Tay tôi lạnh cứng rồi.
僵硬|jiāngyìng|a|cứng nhắc, đơ||他脸上的笑容很僵硬。|Nụ cười trên mặt anh ấy rất gượng.
交叉|jiāochā|v|giao nhau, đan chéo|❌|两条铁路在这里交叉。|Hai tuyến đường sắt giao nhau ở đây.
焦|jiāo|a|cháy khét; lo sốt ruột||面包烤焦了。|Bánh mì nướng cháy rồi.
洁白|jiébái|a|trắng tinh||山上覆盖着洁白的雪。|Núi phủ tuyết trắng tinh.
洁净|jiéjìng|a|sạch sẽ, tinh khiết||这里空气洁净，环境优美。|Ở đây không khí trong lành, cảnh vật đẹp.
界线|jièxiàn|d|đường ranh giới||地上画着一条白色的界线。|Trên đất vẽ một vạch ranh giới trắng.
紧凑|jǐncòu|a|chặt chẽ, dày (lịch)||这次旅行的日程很紧凑。|Lịch trình chuyến đi này rất dày.
晶莹|jīngyíng|a|trong suốt lấp lánh|💧|她的眼里有晶莹的泪水。|Mắt cô ấy long lanh ngấn lệ.
精巧|jīngqiǎo|a|khéo léo tinh xảo||这个小盒子做得很精巧。|Chiếc hộp nhỏ này làm rất tinh xảo.
精细|jīngxì|a|tỉ mỉ, tinh tế||这件工艺品做得十分精细。|Món đồ mỹ nghệ này làm rất tinh xảo.
静止|jìngzhǐ|v|đứng yên||水面静止，像一面镜子。|Mặt nước đứng yên như tấm gương.
局部|júbù|d|cục bộ||明天局部地区有雨。|Ngày mai một số nơi có mưa.
开阔|kāikuò|a|rộng mở, khoáng đạt||站在山顶，视野开阔。|Đứng trên đỉnh núi, tầm nhìn rộng mở.
颗粒|kēlì|d|hạt, viên nhỏ||空气中有许多细小的颗粒。|Trong không khí có nhiều hạt nhỏ li ti.
壳|ké|d|vỏ (cứng)|🥚|鸡蛋壳很容易碎。|Vỏ trứng rất dễ vỡ.
空荡荡|kōngdàngdàng|a|trống huơ trống hoác||放假了，教室里空荡荡的。|Nghỉ rồi, lớp học trống huơ.
空洞|kōngdòng|d|rỗng tuếch||他的讲话内容空洞。|Bài nói của ông nội dung rỗng tuếch.
孔|kǒng|d|lỗ||墙上打了两个孔。|Trên tường khoan hai cái lỗ.
空白|kòngbái|d|chỗ trống||请在空白处写上名字。|Hãy viết tên vào chỗ trống.
空隙|kòngxì|d|khe hở, kẽ||阳光从叶子的空隙中照下来。|Nắng rọi xuống qua kẽ lá.
口子|kǒuzi|d|vết rách, chỗ hở||他的手划了一道口子。|Tay anh ấy bị rạch một đường.
窟窿|kūlong|d|cái lỗ, lỗ thủng|🕳️|袜子上有个窟窿。|Tất có một lỗ thủng.
宽敞|kuānchang|a|rộng rãi||新教室又宽敞又明亮。|Lớp học mới vừa rộng vừa sáng.
宽广|kuānguǎng|a|rộng lớn||眼前是宽广的大海。|Trước mắt là biển rộng mênh mông.
宽阔|kuānkuò|a|rộng rãi, thênh thang||城市里有宽阔的马路。|Thành phố có những con đường thênh thang.
牢固|láogù|a|vững chắc||这座桥非常牢固。|Cây cầu này vô cùng vững chắc.
牢牢|láoláo|f|chắc, chặt||他牢牢地抓住绳子。|Anh ấy nắm chặt sợi dây.
棱角|léngjiǎo|d|góc cạnh||海边的石头没有棱角。|Đá bên biển không có góc cạnh.
冷淡|lěngdàn|a|lạnh nhạt||她对我的态度很冷淡。|Thái độ của cô ấy với tôi rất lạnh nhạt.
离奇|líqí|a|ly kỳ||这起案件十分离奇。|Vụ án này vô cùng ly kỳ.
立体|lìtǐ|a|lập thể, 3D||这幅画看起来很有立体感。|Bức tranh này trông rất nổi khối.
连贯|liánguàn|v|mạch lạc, liền mạch||这篇文章前后不太连贯。|Bài văn này trước sau không liền mạch lắm.
连绵|liánmián|v|liên miên, trải dài||远处是连绵的群山。|Xa xa là dãy núi trải dài.
两翼|liǎngyì|d|hai cánh, hai bên||军队从两翼包围了敌人。|Quân đội bao vây địch từ hai cánh.
亮丽|liànglì|a|tươi sáng rực rỡ||她喜欢穿颜色亮丽的裙子。|Cô ấy thích mặc váy màu tươi sáng.
辽阔|liáokuò|a|bao la||草原辽阔，牛羊成群。|Thảo nguyên bao la, trâu bò cừu từng đàn.
潦草|liáocǎo|a|(chữ) nguệch ngoạc||医生的字太潦草，我看不懂。|Chữ bác sĩ ngoáy quá, tôi đọc không ra.
裂缝|lièfèng|v|vết nứt||墙上出现了一条裂缝。|Trên tường xuất hiện một vết nứt.
裂痕|lièhén|d|vết rạn||两人的感情有了裂痕。|Tình cảm hai người đã có vết rạn.
零碎|língsuì|a|lặt vặt, vụn vặt||他利用零碎的时间背单词。|Anh ấy tận dụng thời gian lẻ học từ.
流畅|liúchàng|a|trôi chảy, mượt||这篇文章写得很流畅。|Bài văn này viết rất trôi chảy.
笼罩|lǒngzhào|v|bao trùm||大雾笼罩着整个城市。|Sương mù bao trùm cả thành phố.
轮廓|lúnkuò|d|đường nét, đường viền||远处能看见山的轮廓。|Xa xa thấy được đường nét của núi.
裸露|luǒlù|v|lộ ra, phơi trần||山上到处是裸露的石头。|Trên núi đâu cũng là đá trơ trọi.
茫茫|mángmáng|a|mênh mông||茫茫大海上只有一条船。|Giữa biển mênh mông chỉ có một con thuyền.
朦胧|ménglóng|a|mờ ảo||月光朦胧，湖面很美。|Ánh trăng mờ ảo, mặt hồ rất đẹp.
梦幻|mènghuàn|d|mộng ảo||舞台灯光像梦幻世界一样。|Ánh đèn sân khấu như thế giới mộng ảo.
弥漫|mímàn|v|tràn ngập (khói, mùi)||房间里弥漫着咖啡的香味。|Trong phòng tràn ngập mùi cà phê.
密布|mìbù|v|dày đặc||天上乌云密布，要下雨了。|Trời mây đen dày đặc, sắp mưa rồi.
面貌|miànmào|d|diện mạo||几年间，农村的面貌全变了。|Vài năm mà diện mạo nông thôn đổi hẳn.
渺小|miǎoxiǎo|a|nhỏ bé||在大自然面前，人很渺小。|Trước thiên nhiên, con người thật nhỏ bé.
明朗|mínglǎng|a|sáng sủa, rõ ràng||天空明朗，没有一片云。|Bầu trời sáng sủa không một gợn mây.
明媚|míngmèi|a|tươi sáng (nắng xuân)|🌞|阳光明媚，我们去郊游吧。|Nắng đẹp, chúng ta đi dã ngoại nhé.
嫩|nèn|a|non, mềm|🌱|这块牛肉又嫩又香。|Miếng thịt bò này vừa mềm vừa thơm.
黏|nián|a|dính||糖化了，手上黏黏的。|Kẹo chảy ra, tay dính nhớp.
宁静|níngjìng|a|yên bình, tĩnh lặng||乡村的夜晚十分宁静。|Đêm làng quê vô cùng yên tĩnh.
浓郁|nóngyù|a|đậm, nồng nàn||咖啡散发着浓郁的香味。|Cà phê tỏa hương nồng nàn.
浓重|nóngzhòng|a|đậm đặc||他说话有浓重的家乡口音。|Anh ấy nói giọng quê đặc sệt.
暖烘烘|nuǎnhōnghōng|a|ấm sực||屋子里生着火，暖烘烘的。|Trong nhà đốt lửa, ấm sực.
僻静|pìjìng|a|vắng vẻ||他们找了一个僻静的地方谈话。|Họ tìm một chỗ vắng vẻ nói chuyện.
偏|piān|a|lệch; cứ, thiên||墙上的画挂偏了。|Bức tranh trên tường treo lệch rồi.
平淡|píngdàn|a|bình lặng, nhạt||他喜欢平淡的生活。|Anh ấy thích cuộc sống bình lặng.
平面|píngmiàn|d|mặt phẳng||这是房子的平面图。|Đây là bản vẽ mặt bằng căn nhà.
平坦|píngtǎn|a|bằng phẳng||这条路又宽又平坦。|Con đường này vừa rộng vừa bằng phẳng.
平稳|píngwěn|a|êm, ổn định||飞机平稳地降落了。|Máy bay hạ cánh êm ái.
平行|píngxíng|a|song song||这两条街是平行的。|Hai con phố này song song.
破旧|pòjiù|a|cũ nát||他住在破旧的房子里。|Anh ấy sống trong căn nhà cũ nát.
漆黑|qīhēi|a|tối đen như mực||外面漆黑一片，什么也看不见。|Bên ngoài tối đen, chẳng thấy gì.
蹊跷|qīqiao|a|kỳ quặc, khả nghi||这件事有点儿蹊跷。|Việc này có gì đó kỳ quặc.
奇特|qítè|a|kỳ lạ, độc đáo||这种花的形状很奇特。|Hình dáng loài hoa này rất lạ.
起伏|qǐfú|v|nhấp nhô, lên xuống||远处的山高低起伏。|Núi xa xa nhấp nhô cao thấp.
气派|qìpài|d|bề thế, sang||新办公楼非常气派。|Tòa văn phòng mới rất bề thế.
气泡|qìpào|d|bọt khí, bong bóng|🫧|鱼缸里冒出很多气泡。|Trong bể cá nổi lên nhiều bọt khí.
气势|qìshì|d|khí thế||黄河的气势十分雄伟。|Khí thế Hoàng Hà vô cùng hùng vĩ.
气息|qìxī|d|hơi thở; hơi hướng||空气中有春天的气息。|Trong không khí có hơi thở mùa xuân.
抢眼|qiǎngyǎn|a|nổi bật, bắt mắt||她的红裙子非常抢眼。|Chiếc váy đỏ của cô ấy rất bắt mắt.
翘|qiào|v|vểnh, cong lên||小狗高高地翘着尾巴。|Chó con vểnh cao cái đuôi.
倾斜|qīngxié|v|nghiêng||这座塔有点儿倾斜。|Ngọn tháp này hơi nghiêng.
清澈|qīngchè|a|trong vắt||小河的水清澈见底。|Nước sông nhỏ trong vắt thấy đáy.
清脆|qīngcuì|a|trong trẻo (âm thanh)||树上传来清脆的鸟叫声。|Trên cây vọng xuống tiếng chim trong trẻo.
清静|qīngjìng|a|yên tĩnh, thanh tịnh||他想找个清静的地方看书。|Anh ấy muốn tìm nơi yên tĩnh đọc sách.
清凉|qīngliáng|a|mát lạnh||海边的风清凉舒服。|Gió biển mát mẻ dễ chịu.
清新|qīngxīn|a|trong lành, tươi mới||雨后的空气非常清新。|Không khí sau mưa vô cùng trong lành.
情调|qíngdiào|d|tình điệu, không khí||这家咖啡店很有情调。|Quán cà phê này rất có không khí.
情境|qíngjìng|d|tình huống, bối cảnh||学语言要有真实的情境。|Học ngôn ngữ cần tình huống thật.
曲线|qūxiàn|d|đường cong|📈|这条曲线表示气温的变化。|Đường cong này thể hiện biến đổi nhiệt độ.
曲折|qūzhé|a|quanh co; trắc trở||这个故事的情节很曲折。|Tình tiết truyện này rất ly kỳ khúc khuỷu.
缺口|quēkǒu|d|chỗ khuyết, thiếu hụt||墙上有一个缺口。|Trên tường có một lỗ hổng.
柔和|róuhé|a|dịu nhẹ||卧室的灯光很柔和。|Ánh đèn phòng ngủ rất dịu.
如一|rúyī|v|trước sau như một||他几十年始终如一地爱着妻子。|Mấy chục năm ông yêu vợ trước sau như một.
润|rùn|v|ẩm mượt, nhuận||多喝水可以润嗓子。|Uống nhiều nước giúp dịu họng.
三角|sānjiǎo|d|tam giác|🔺|孩子在纸上画了一个三角。|Đứa bé vẽ một hình tam giác lên giấy.
三维|sānwéi|d|ba chiều, 3D||电影使用了三维动画技术。|Bộ phim dùng công nghệ hoạt hình ba chiều.
散落|sànluò|v|rơi vãi, rải rác||叶子散落在地上。|Lá cây rơi vãi trên đất.
闪烁|shǎnshuò|v|lấp lánh, nhấp nháy|✨|星星在夜空中闪烁。|Sao lấp lánh trên trời đêm.
深沉|shēnchén|a|trầm lắng, sâu lắng||他的声音低而深沉。|Giọng anh ấy thấp và trầm.
深邃|shēnsuì|a|sâu thẳm||他有一双深邃的眼睛。|Anh ấy có đôi mắt sâu thẳm.
生硬|shēngyìng|a|cứng nhắc||他的态度十分生硬。|Thái độ anh ta vô cùng cứng nhắc.
竖立|shùlì|v|dựng đứng, sừng sững||村口竖立着一块大牌子。|Đầu làng dựng một tấm biển lớn.
双向|shuāngxiàng|a|hai chiều|↔️|交流应该是双向的。|Giao tiếp nên là hai chiều.
顺畅|shùnchàng|a|thông suốt, trôi chảy||这条路修好后，交通顺畅多了。|Đường sửa xong, giao thông thông thoáng hơn nhiều.
四方|sìfāng|d|bốn phương; hình vuông||他们从四方赶来参加婚礼。|Họ từ bốn phương về dự đám cưới.
松弛|sōngchí|a|lỏng, nhão, thư giãn||老人的皮肤松弛了。|Da người già nhão đi.
耸立|sǒnglì|v|sừng sững||高楼耸立在江边。|Tòa nhà cao sừng sững bên sông.
体面|tǐmiàn|d|thể diện; tươm tất||他有一份体面的工作。|Anh ấy có công việc tử tế.
甜美|tiánměi|a|ngọt ngào||她的声音非常甜美。|Giọng cô ấy vô cùng ngọt ngào.
挺拔|tǐngbá|a|thẳng tắp, cao ráo||路边的树又高又挺拔。|Cây ven đường vừa cao vừa thẳng.
通畅|tōngchàng|a|thông suốt||放假期间道路通畅。|Kỳ nghỉ đường sá thông thoáng.
通红|tōnghóng|a|đỏ bừng||他的脸冻得通红。|Mặt anh ấy rét đỏ bừng.
投射|tóushè|v|chiếu, phóng||灯光把影子投射到墙上。|Ánh đèn chiếu bóng lên tường.
透气|tòuqì|v|thoáng khí||这种布料很透气。|Loại vải này rất thoáng.
凸|tū|a|lồi||这面墙有一块凸出来了。|Bức tường này có chỗ lồi ra.
凸显|tūxiǎn|v|làm nổi rõ||这件事凸显了管理的问题。|Việc này làm lộ rõ vấn đề quản lý.
突兀|tūwù|a|đột ngột, lạc lõng||这座高楼在老城里显得很突兀。|Tòa nhà cao này trông lạc lõng giữa phố cổ.
图形|túxíng|d|hình, đồ hình|🔷|请画出下面的图形。|Hãy vẽ hình dưới đây.
椭圆|tuǒyuán|d|hình bầu dục|🥚|鸡蛋的形状是椭圆的。|Quả trứng có hình bầu dục.
汪洋|wāngyáng|a|biển nước mênh mông||洪水使村庄变成一片汪洋。|Lũ biến làng thành biển nước.
威风|wēifēng|d|oai phong||他骑在马上，非常威风。|Anh ấy cưỡi ngựa trông rất oai phong.
微|wēi|f|nhỏ, khẽ, hơi||他微闭着双眼听音乐。|Anh ấy khẽ nhắm mắt nghe nhạc.
微型|wēixíng|a|cỡ nhỏ, mini||这是一台微型相机。|Đây là một chiếc máy ảnh mini.
蔚蓝|wèilán|a|xanh thẳm|🌊|眼前是一片蔚蓝的大海。|Trước mắt là biển xanh thẳm.
紊乱|wěnluàn|a|rối loạn||熬夜会使生活规律紊乱。|Thức khuya làm rối loạn nhịp sinh hoạt.
稳|wěn|a|vững, ổn||桌子放得不稳。|Cái bàn đặt không vững.
稳固|wěngù|a|vững chắc||他们的友谊十分稳固。|Tình bạn của họ vô cùng vững chắc.
污秽|wūhuì|a|dơ bẩn||他说了很多污秽的话。|Hắn nói nhiều lời dơ bẩn.
无形|wúxíng|a|vô hình||他感到一种无形的压力。|Anh ấy cảm thấy một áp lực vô hình.
稀|xī|a|loãng, thưa||这碗粥太稀了。|Bát cháo này loãng quá.
犀利|xīlì|a|sắc sảo||他的批评非常犀利。|Lời phê bình của anh ấy rất sắc sảo.
细腻|xìnì|a|mịn; tinh tế||这部小说感情细腻。|Tiểu thuyết này tình cảm tinh tế.
狭小|xiáxiǎo|a|chật hẹp||他们一家住在狭小的房子里。|Cả nhà họ sống trong căn nhà chật hẹp.
狭窄|xiázhǎi|a|chật hẹp||这条街非常狭窄，汽车过不去。|Con phố này rất hẹp, ô tô không qua được.
鲜活|xiānhuó|a|sống động, tươi sống||书中的人物非常鲜活。|Nhân vật trong sách rất sống động.
显赫|xiǎnhè|a|hiển hách||他出身显赫的家族。|Anh ấy xuất thân gia tộc hiển hách.
显露|xiǎnlù|v|lộ ra||他很早就显露出音乐才能。|Anh ấy sớm bộc lộ tài năng âm nhạc.
显现|xiǎnxiàn|v|hiện ra||雾散了，山慢慢显现出来。|Sương tan, núi dần hiện ra.
显眼|xiǎnyǎn|a|nổi bật, dễ thấy||他把通知贴在显眼的地方。|Anh ấy dán thông báo ở chỗ dễ thấy.
线条|xiàntiáo|d|đường nét||这幅画线条简单。|Bức tranh này đường nét đơn giản.
祥和|xiánghé|a|an lành||节日的城市一片祥和。|Thành phố ngày lễ một vẻ an lành.
响亮|xiǎngliàng|a|vang dội||孩子们响亮地回答了问题。|Bọn trẻ trả lời câu hỏi thật vang.
醒目|xǐngmù|a|bắt mắt, nổi bật||大楼上挂着醒目的广告。|Tòa nhà treo quảng cáo rất bắt mắt.
性感|xìnggǎn|a|gợi cảm||她的声音低沉性感。|Giọng cô ấy trầm và gợi cảm.
修长|xiūcháng|a|thon dài||她有一双修长的腿。|Cô ấy có đôi chân thon dài.
秀美|xiùměi|a|đẹp thanh tú||她的字写得非常秀美。|Chữ cô ấy viết rất thanh tú.
虚幻|xūhuàn|a|hư ảo||他生活在虚幻的世界里。|Anh ấy sống trong thế giới hư ảo.
喧哗|xuānhuá|a|ồn ào||医院里禁止大声喧哗。|Trong bệnh viện cấm làm ồn.
喧闹|xuānnào|a|huyên náo||我不喜欢喧闹的城市。|Tôi không thích thành phố huyên náo.
玄|xuán|a|huyền bí, khó tin||他说得太玄了，没人相信。|Anh ta nói huyền hoặc quá, chẳng ai tin.
严密|yánmì|a|chặt chẽ, kín kẽ||警察制定了严密的计划。|Cảnh sát lập kế hoạch chặt chẽ.
艳丽|yànlì|a|rực rỡ, diễm lệ|🌺|花园里开满了艳丽的花。|Vườn nở đầy hoa rực rỡ.
耀眼|yàoyǎn|a|chói lọi|✨|舞台上的灯光非常耀眼。|Ánh đèn sân khấu vô cùng chói lọi.
一面|yímiàn|d|một mặt; vừa …||他一面走，一面唱歌。|Anh ấy vừa đi vừa hát.
一旁|yìpáng|d|bên cạnh||他站在一旁，一个字也不说。|Anh ấy đứng một bên, không nói một lời.
屹立|yìlì|v|đứng sừng sững||长城屹立在群山之上。|Trường Thành sừng sững trên núi non.
抑扬顿挫|yìyáng-dùncuò|e|trầm bổng||他朗诵得抑扬顿挫。|Anh ấy đọc diễn cảm trầm bổng.
阴暗|yīn'àn|a|âm u, tối tăm||这间屋子又阴暗又潮湿。|Căn phòng này vừa tối vừa ẩm.
阴影|yīnyǐng|d|bóng tối, bóng đen||那次事故给他留下了心理阴影。|Tai nạn đó để lại bóng đen tâm lý cho anh ấy.
隐蔽|yǐnbì|v|ẩn kín||洞口非常隐蔽，很难发现。|Cửa hang rất kín, khó phát hiện.
隐形|yǐnxíng|a|tàng hình, vô hình|👓|她戴着隐形眼镜。|Cô ấy đeo kính áp tròng.
隐性|yǐnxìng|a|lặn, tiềm ẩn||公司里有隐性的歧视。|Trong công ty có sự kỳ thị ngầm.
隐约|yǐnyuē|a|lờ mờ, loáng thoáng||远处隐约传来歌声。|Xa xa loáng thoáng tiếng hát.
迎面|yíngmiàn|f|trước mặt, đối diện||迎面走来一位老人。|Trước mặt đi tới một cụ già.
荧光|yíngguāng|d|huỳnh quang||他用荧光笔画出重点。|Anh ấy dùng bút dạ quang đánh dấu ý chính.
优雅|yōuyǎ|a|tao nhã||她优雅地走进了大厅。|Cô ấy tao nhã bước vào đại sảnh.
悦耳|yuè'ěr|a|êm tai||远处传来悦耳的歌声。|Xa xa vọng lại tiếng hát êm tai.
韵味|yùnwèi|d|ý vị, phong vị||这首古诗很有韵味。|Bài thơ cổ này rất có ý vị.
渣|zhā|d|cặn, vụn||桌子上都是面包渣。|Trên bàn toàn vụn bánh mì.
胀|zhàng|v|trướng, phình||吃得太多，肚子有点儿胀。|Ăn nhiều quá, bụng hơi trướng.
照射|zhàoshè|v|chiếu rọi||植物需要阳光的照射。|Cây cần ánh nắng chiếu.
照耀|zhàoyào|v|soi sáng|🌞|阳光照耀着大地。|Ánh nắng soi sáng mặt đất.
整洁|zhěngjié|a|gọn gàng sạch sẽ||她的房间总是很整洁。|Phòng cô ấy lúc nào cũng gọn gàng.
直线|zhíxiàn|d|đường thẳng||请在纸上画一条直线。|Hãy vẽ một đường thẳng trên giấy.
指向|zhǐxiàng|v|chỉ về, hướng về||所有的证据都指向他。|Mọi chứng cứ đều chỉ về anh ta.
质地|zhìdì|d|chất liệu||这件衣服质地柔软。|Áo này chất liệu mềm.
稚嫩|zhìnèn|a|non nớt||孩子稚嫩的声音很可爱。|Giọng non nớt của đứa bé rất đáng yêu.
周密|zhōumì|a|chu đáo, kỹ càng||他们做了周密的安排。|Họ sắp xếp rất chu đáo.
朱红|zhūhóng|a|đỏ son|🟥|故宫有朱红的大门。|Cố Cung có cánh cổng đỏ son.
庄严|zhuāngyán|a|trang nghiêm||大会的气氛非常庄严。|Không khí đại hội vô cùng trang nghiêm.
灼热|zhuórè|a|nóng bỏng|🔥|灼热的阳光照在沙滩上。|Nắng bỏng rát chiếu xuống bãi cát.
滋润|zīrùn|a|tưới tắm, ẩm mượt||春天的雨水滋润着大地。|Mưa xuân tưới mát mặt đất.
自如|zìrú|a|thoải mái, thành thạo||她能自如地用汉语交流。|Cô ấy giao tiếp tiếng Trung thành thạo.
纵横|zònghéng|a|ngang dọc||城市里道路纵横。|Trong thành phố đường sá ngang dọc.
# Chất lượng và đặc điểm
笨重|bènzhòng|a|cồng kềnh||这些旧家具太笨重了。|Đồ nội thất cũ này cồng kềnh quá.
逼真|bīzhēn|a|giống như thật||这幅画画得十分逼真。|Bức tranh này vẽ y như thật.
便携式|biànxiéshì|a|(kiểu) xách tay, gọn nhẹ||他买了一台便携式电脑。|Anh ấy mua một máy tính xách tay.
别致|biézhì|a|độc đáo, lạ mắt||这个瓶子的样子很别致。|Kiểu dáng lọ hoa này rất lạ mắt.
不当|búdàng|a|không thỏa đáng, không đúng||这台机器因使用不当坏了。|Máy này hỏng do sử dụng không đúng cách.
不力|búlì|a|kém hiệu quả, không tích cực||他因管理不力被批评了。|Anh ấy bị phê bình vì quản lý kém.
残酷|cánkù|a|tàn khốc||战争是残酷的。|Chiến tranh là tàn khốc.
长效|chángxiào|d|tác dụng lâu dài||我们要建立保护环境的长效机制。|Chúng ta phải lập cơ chế lâu dài bảo vệ môi trường.
陈旧|chénjiù|a|cũ kỹ||学校的设备太陈旧了。|Thiết bị của trường cũ kỹ quá.
出众|chūzhòng|a|nổi trội||她的歌唱才能十分出众。|Tài ca hát của cô ấy vô cùng nổi trội.
纯粹|chúncuì|a|thuần túy||这纯粹是一场误会。|Đây thuần túy là một sự hiểu lầm.
档次|dàngcì|d|đẳng cấp, hạng||这家酒店档次很高。|Khách sạn này đẳng cấp rất cao.
到位|dàowèi|v|đúng chỗ, đâu ra đấy||这家酒店的服务很到位。|Dịch vụ của khách sạn này rất chu đáo.
得当|dédàng|a|thỏa đáng, thích hợp||只要方法得当，问题就能解决。|Chỉ cần phương pháp thích hợp là giải quyết được.
得力|délì|a|đắc lực||她是经理的得力助手。|Cô ấy là trợ thủ đắc lực của giám đốc.
第一手|dìyīshǒu|a|trực tiếp, tận gốc (tư liệu)||记者拿到了第一手资料。|Phóng viên có được tư liệu trực tiếp.
顶级|dǐngjí|a|đỉnh cao, hàng đầu||这是一家顶级酒店。|Đây là khách sạn hàng đầu.
顶尖|dǐngjiān|d|bậc nhất||他考上了世界顶尖大学。|Anh ấy thi đỗ trường đại học bậc nhất thế giới.
定向|dìngxiàng|v|định hướng, có mục tiêu||学校为农村定向培养教师。|Trường đào tạo giáo viên theo địa chỉ cho nông thôn.
非凡|fēifán|a|phi thường||这位科学家有非凡的才能。|Nhà khoa học này có tài năng phi thường.
高明|gāomíng|a|cao minh, giỏi giang||这位医生的技术很高明。|Tay nghề của vị bác sĩ này rất cao.
管用|guǎnyòng|a|có tác dụng||这种药很管用。|Thuốc này rất có tác dụng.
过硬|guòyìng|a|vững vàng, đáng tin||他的技术非常过硬。|Tay nghề anh ấy vô cùng vững.
豪华|háohuá|a|sang trọng, xa hoa||他们住在一家豪华酒店里。|Họ ở trong một khách sạn sang trọng.
宏伟|hóngwěi|a|hùng vĩ, to lớn||长城是一座宏伟的建筑。|Trường Thành là công trình hùng vĩ.
划时代|huàshídài|a|mang tính thời đại||这是一项划时代的发明。|Đây là phát minh mang tính thời đại.
机动|jīdòng|a|cơ động; chạy bằng máy||我们留了两天机动时间。|Chúng tôi chừa hai ngày linh động.
坚实|jiānshí|a|vững chắc||他为成功打下了坚实的基础。|Anh ấy đã đặt nền móng vững chắc cho thành công.
简陋|jiǎnlòu|a|sơ sài, tồi tàn||他们住在简陋的房子里。|Họ sống trong căn nhà tồi tàn.
简易|jiǎnyì|a|đơn giản, giản tiện||工地上有几间简易的房子。|Công trường có mấy căn nhà tạm.
精|jīng|a|tinh, giỏi, tinh ranh||他的画少而精。|Tranh của ông ít mà tinh.
精妙|jīngmiào|a|tinh diệu||这个设计非常精妙。|Thiết kế này vô cùng tinh diệu.
精湛|jīngzhàn|a|điêu luyện||演员的表演十分精湛。|Màn diễn của diễn viên vô cùng điêu luyện.
冷门|lěngmén|d|ít người quan tâm, kén người||他选了一个冷门专业。|Anh ấy chọn một ngành ít người học.
利索|lìsuo|a|nhanh nhẹn, gọn gàng||她干活儿特别利索。|Cô ấy làm việc đặc biệt nhanh nhẹn.
良|liáng|f|tốt, lành||老师给他的成绩是“良”。|Thầy cho cậu ấy điểm "khá".
良性|liángxìng|a|lành tính, tốt||医生说肿瘤是良性的。|Bác sĩ nói khối u là lành tính.
劣质|lièzhì|a|kém chất lượng||这家店卖劣质商品。|Cửa hàng này bán hàng kém chất lượng.
灵|líng|a|hiệu nghiệm, nhạy||这个办法真灵！|Cách này linh nghiệm thật!
灵敏|língmǐn|a|nhạy bén||狗的鼻子非常灵敏。|Mũi chó vô cùng thính.
灵巧|língqiǎo|a|khéo léo||她有一双灵巧的手。|Cô ấy có đôi tay khéo léo.
灵通|língtōng|a|thạo tin||他消息灵通，什么都知道。|Anh ấy thạo tin, cái gì cũng biết.
美妙|měimiào|a|tuyệt diệu||她的歌声十分美妙。|Tiếng hát cô ấy vô cùng tuyệt diệu.
敏捷|mǐnjié|a|nhanh nhẹn||猫的动作十分敏捷。|Động tác của mèo vô cùng nhanh nhẹn.
敏锐|mǐnruì|a|nhạy bén||记者要有敏锐的观察力。|Phóng viên phải có óc quan sát nhạy bén.
名贵|míngguì|a|quý giá||这种药材非常名贵。|Loại dược liệu này vô cùng quý.
明智|míngzhì|a|sáng suốt||这是一个明智的选择。|Đây là một lựa chọn sáng suốt.
耐|nài|v|chịu được, bền||这种布料很耐洗。|Loại vải này giặt rất bền.
耐用|nàiyòng|a|bền||这把伞又便宜又耐用。|Cái ô này vừa rẻ vừa bền.
难得一见|nándé yí jiàn|e|hiếm thấy||这是难得一见的美景。|Đây là cảnh đẹp hiếm thấy.
平庸|píngyōng|a|tầm thường||他不想过平庸的一生。|Anh ấy không muốn sống đời tầm thường.
奇妙|qímiào|a|kỳ diệu||大海里有一个奇妙的世界。|Trong lòng biển có một thế giới kỳ diệu.
浅显|qiǎnxiǎn|a|dễ hiểu, đơn giản||他用浅显的语言解释科学。|Ông giải thích khoa học bằng ngôn ngữ dễ hiểu.
轻型|qīngxíng|a|loại nhẹ||这是一架轻型飞机。|Đây là một máy bay hạng nhẹ.
全方位|quánfāngwèi|d|toàn diện mọi mặt||酒店提供全方位的服务。|Khách sạn cung cấp dịch vụ toàn diện.
确切|quèqiè|a|chính xác, xác thực||我还不知道确切的时间。|Tôi còn chưa biết thời gian chính xác.
深奥|shēn'ào|a|thâm thúy, khó hiểu||这本哲学书太深奥了。|Cuốn sách triết này quá khó hiểu.
省事|shěngshì|v|đỡ việc, tiện||网上订票省事多了。|Đặt vé trên mạng tiện hơn nhiều.
手动|shǒudòng|a|thủ công, bằng tay||这扇门需要手动打开。|Cửa này phải mở bằng tay.
水准|shuǐzhǔn|d|mức, tiêu chuẩn||这场演出的水准很高。|Buổi diễn này đẳng cấp rất cao.
通俗|tōngsú|a|phổ thông, dễ hiểu||他用通俗的话讲科学。|Ông giảng khoa học bằng lời dễ hiểu.
头号|tóuhào|a|số một||癌症是人类健康的头号敌人。|Ung thư là kẻ thù số một của sức khỏe con người.
妥|tuǒ|a|ổn, xong xuôi||行李都收拾妥了。|Hành lý thu xếp xong cả rồi.
妥当|tuǒdàng|a|ổn thỏa||一切都安排妥当了。|Mọi thứ đã sắp xếp ổn thỏa.
妥善|tuǒshàn|a|thỏa đáng, chu đáo||请妥善保管您的证件。|Hãy giữ giấy tờ cẩn thận.
完备|wánbèi|a|đầy đủ||这家医院设备完备。|Bệnh viện này trang bị đầy đủ.
完好|wánhǎo|a|nguyên vẹn||箱子里的东西都很完好。|Đồ trong thùng đều nguyên vẹn.
万能|wànnéng|a|vạn năng||钱不是万能的。|Tiền không phải vạn năng.
稳妥|wěntuǒ|a|ổn thỏa, chắc ăn||这个办法比较稳妥。|Cách này khá chắc ăn.
无偿|wúcháng|a|miễn phí, không lấy công|🩸|他每年都去无偿献血。|Năm nào anh ấy cũng đi hiến máu tình nguyện.
无敌|wúdí|v|vô địch||这支球队天下无敌。|Đội bóng này vô địch thiên hạ.
稀罕|xīhan|a|hiếm lạ||这种水果在北方很稀罕。|Loại quả này ở miền bắc rất hiếm.
稀奇|xīqí|a|kỳ lạ, hiếm thấy||这没什么稀奇的。|Cái này chẳng có gì lạ.
稀有|xīyǒu|a|quý hiếm||这是一种稀有金属。|Đây là một kim loại hiếm.
显性|xiǎnxìng|a|trội, rõ rệt||这种显性的变化很容易看到。|Thay đổi rõ rệt này rất dễ thấy.
现成|xiànchéng|a|có sẵn||冰箱里有现成的饭菜。|Trong tủ lạnh có cơm canh sẵn.
像样|xiàngyàng|a|ra trò, ra hồn||他没有一件像样的衣服。|Anh ấy không có bộ quần áo nào ra hồn.
效力|xiàolì|v|hiệu lực; phục vụ||这份合同没有法律效力。|Hợp đồng này không có hiệu lực pháp lý.
新奇|xīnqí|a|mới lạ||孩子对什么都感到新奇。|Trẻ con thấy cái gì cũng mới lạ.
新式|xīnshì|a|kiểu mới||厨房里都是新式家具。|Trong bếp toàn đồ kiểu mới.
星级|xīngjí|d|hạng sao|⭐|这是一家五星级酒店。|Đây là khách sạn năm sao.
雄伟|xióngwěi|a|hùng vĩ||天安门广场十分雄伟。|Quảng trường Thiên An Môn vô cùng hùng vĩ.
袖珍|xiùzhēn|a|bỏ túi, cỡ nhỏ||他带着一本袖珍词典。|Anh ấy mang theo cuốn từ điển bỏ túi.
寻常|xúncháng|a|bình thường||这不是一件寻常的事。|Đây không phải chuyện bình thường.
一揽子|yìlǎnzi|a|trọn gói, toàn diện||政府公布了一揽子经济计划。|Chính phủ công bố gói kế hoạch kinh tế trọn gói.
一线|yīxiàn|d|tuyến đầu; hạng nhất||医生们战斗在一线。|Các bác sĩ chiến đấu ở tuyến đầu.
宜人|yírén|a|dễ chịu||这里四季气候宜人。|Khí hậu bốn mùa ở đây dễ chịu.
英明|yīngmíng|a|anh minh, sáng suốt||这是一个英明的决定。|Đây là quyết định sáng suốt.
优越|yōuyuè|a|ưu việt||这里的地理条件十分优越。|Điều kiện địa lý ở đây rất ưu việt.
诱人|yòurén|v|hấp dẫn||桌子上的菜散发着诱人的香味。|Món ăn trên bàn tỏa hương hấp dẫn.
扎实|zhāshi|a|vững chắc||她的基本功非常扎实。|Kỹ năng cơ bản của cô ấy vô cùng vững.
珍稀|zhēnxī|a|quý hiếm|🐼|大熊猫是珍稀动物。|Gấu trúc là động vật quý hiếm.
正当|zhèngdàng|a|chính đáng||他有正当的理由请假。|Anh ấy có lý do chính đáng để xin nghỉ.
直观|zhíguān|a|trực quan||图片比文字更直观。|Hình ảnh trực quan hơn chữ.
中性|zhōngxìng|d|trung tính||这个词是中性的，没有褒贬。|Từ này trung tính, không khen chê.
重量级|zhòngliàngjí|a|hạng nặng, tầm cỡ||他是文学界的重量级人物。|Ông là nhân vật tầm cỡ trong giới văn học.
重型|zhòngxíng|a|loại nặng||工地上有很多重型机器。|Công trường có nhiều máy hạng nặng.
专项|zhuānxiàng|d|chuyên đề, chuyên mục riêng||国家设立了专项资金。|Nhà nước lập quỹ chuyên dụng.
拙劣|zhuōliè|a|vụng về, tồi||他拙劣的表演让人想笑。|Màn diễn vụng về của anh ta khiến người ta buồn cười.
卓越|zhuóyuè|a|kiệt xuất||他为科学作出了卓越贡献。|Ông có cống hiến kiệt xuất cho khoa học.
资深|zīshēn|a|kỳ cựu||她是一位资深记者。|Bà là một phóng viên kỳ cựu.
尊贵|zūnguì|a|tôn quý||尊贵的客人，欢迎您！|Kính chào quý khách!
# Mức độ mạnh yếu
不定|búdìng|a|không chừng, chưa biết chừng||他一会儿哭一会儿笑，情绪不定。|Anh ấy lúc khóc lúc cười, cảm xúc thất thường.
不堪|bùkān|v|không chịu nổi; vô cùng (tệ)||他一天工作十几个小时，疲惫不堪。|Anh ấy làm hơn mười tiếng một ngày, mệt không chịu nổi.
不下|búxià|v|không dưới; (sau động từ) không xuể||这本书我看了不下十遍。|Cuốn sách này tôi đọc không dưới mười lần.
惨重|cǎnzhòng|a|nặng nề (tổn thất)||这次台风造成的损失十分惨重。|Tổn thất do trận bão này gây ra vô cùng nặng nề.
超标|chāobiāo|v|vượt tiêu chuẩn||河水中的有害物质超标了。|Chất độc hại trong nước sông vượt tiêu chuẩn.
吃力|chīlì|a|vất vả, tốn sức||爷爷走路有点儿吃力。|Ông đi lại hơi vất vả.
迟缓|chíhuǎn|a|chậm rãi, trì trệ||老人的动作越来越迟缓。|Động tác của cụ ngày càng chậm.
充沛|chōngpèi|a|dồi dào||孩子们的精力十分充沛。|Bọn trẻ tràn đầy năng lượng.
次要|cìyào|a|thứ yếu||价格是次要的，质量最重要。|Giá là thứ yếu, chất lượng mới quan trọng nhất.
粗略|cūlüè|a|sơ lược||我粗略地看了一遍报告。|Tôi xem lướt bản báo cáo một lượt.
低下|dīxià|a|thấp kém||旧机器的生产效率低下。|Hiệu suất của máy cũ thấp kém.
繁杂|fánzá|a|lắt nhắt, phức tạp||秘书的工作十分繁杂。|Công việc thư ký vô cùng lắt nhắt.
繁重|fánzhòng|a|nặng nề (công việc)||学生的作业太繁重了。|Bài tập của học sinh nặng quá.
分量|fènliàng|d|trọng lượng; sức nặng||这家饭馆的菜分量很足。|Món ở quán này rất nhiều.
分外|fènwài|f|đặc biệt, vô cùng||今天晚上的月亮分外明亮。|Trăng tối nay sáng lạ thường.
丰厚|fēnghòu|a|hậu hĩnh, dày||公司给他丰厚的奖金。|Công ty thưởng anh ấy hậu hĩnh.
高昂|gāo'áng|v|đắt đỏ; hào hứng||大城市的房租十分高昂。|Tiền thuê nhà ở thành phố lớn vô cùng đắt đỏ.
够呛|gòuqiàng|a|quá sức, khó lòng||今天累得够呛。|Hôm nay mệt muốn chết.
过量|guòliàng|v|quá liều, quá lượng||喝酒过量对身体不好。|Uống rượu quá nhiều không tốt cho sức khỏe.
过头|guòtóu|a|quá đà||玩笑开过头了，他生气了。|Đùa quá đà, anh ấy giận rồi.
缓|huǎn|v|chậm lại, hoãn||这件事先缓一缓再说。|Việc này cứ từ từ rồi tính.
极度|jídù|f|cực độ||连续工作两天，他极度疲劳。|Làm liền hai ngày, anh ấy cực kỳ mệt.
极限|jíxiàn|d|cực hạn, giới hạn||他想挑战自己的极限。|Anh ấy muốn thử thách giới hạn của mình.
急剧|jíjù|a|nhanh chóng, đột ngột||气温急剧下降。|Nhiệt độ giảm đột ngột.
急迫|jípò|a|cấp bách||灾区急迫需要药品。|Vùng thiên tai cần thuốc cấp bách.
棘手|jíshǒu|a|gai góc, khó xử lý||这起案件非常棘手。|Vụ án này vô cùng gai góc.
艰巨|jiānjù|a|gian nan, nặng nề||这是一项艰巨的任务。|Đây là một nhiệm vụ nặng nề.
艰险|jiānxiǎn|a|gian nguy||前方的道路充满艰险。|Con đường phía trước đầy gian nguy.
紧迫|jǐnpò|a|cấp bách||时间紧迫，我们马上出发。|Thời gian cấp bách, ta đi ngay.
绝|jué|v|tuyệt, dứt; tuyệt đối||他的话说得太绝了。|Lời anh ta nói tuyệt tình quá.
空前|kōngqián|v|chưa từng có||这次活动取得了空前的成功。|Hoạt động này thành công chưa từng có.
隆重|lóngzhòng|a|long trọng||开幕式十分隆重。|Lễ khai mạc vô cùng long trọng.
猛|měng|a|mạnh, dữ dội||雨下得很猛。|Mưa rất dữ.
猛烈|měngliè|a|mãnh liệt, dữ dội||敌人发起了猛烈的进攻。|Quân địch tấn công dữ dội.
莫大|mòdà|a|vô cùng lớn||这是对我莫大的鼓励。|Đây là sự khích lệ vô cùng lớn với tôi.
强劲|qiángjìng|a|mạnh mẽ||经济增长十分强劲。|Tăng trưởng kinh tế vô cùng mạnh mẽ.
强势|qiángshì|d|thế mạnh, lấn lướt||她在公司里非常强势。|Trong công ty cô ấy rất áp đảo.
轻微|qīngwēi|a|nhẹ, chút ít||他只是受了轻微的伤。|Anh ấy chỉ bị thương nhẹ.
深切|shēnqiè|a|sâu sắc, tha thiết||我们对死者表示深切的怀念。|Chúng tôi vô cùng thương nhớ người đã khuất.
盛大|shèngdà|a|long trọng, hoành tráng||他们举行了盛大的婚礼。|Họ tổ chức đám cưới hoành tráng.
琐碎|suǒsuì|a|vụn vặt||家里总有做不完的琐碎事情。|Trong nhà luôn có việc vụn vặt làm không hết.
万分|wànfēn|f|muôn phần, vô cùng||对您的帮助，我万分感谢。|Tôi vô cùng cảm ơn sự giúp đỡ của ông.
旺|wàng|a|vượng, đông, mạnh||炉子里的火烧得很旺。|Lửa trong lò cháy rất đượm.
旺盛|wàngshèng|a|dồi dào, thịnh vượng||年轻人精力旺盛。|Người trẻ tinh lực dồi dào.
危急|wēijí|a|nguy cấp||病人情况危急，马上抢救！|Bệnh nhân nguy cấp, cấp cứu ngay!
微妙|wēimiào|a|tế nhị, vi diệu||他们之间的关系很微妙。|Quan hệ giữa họ rất tế nhị.
微弱|wēiruò|a|yếu ớt||病人的呼吸十分微弱。|Hơi thở bệnh nhân vô cùng yếu ớt.
细微|xìwēi|a|nhỏ, tinh vi||两张画有细微的差别。|Hai bức tranh có khác biệt rất nhỏ.
凶猛|xiōngměng|a|hung dữ, mạnh mẽ|🐅|狮子是一种凶猛的动物。|Sư tử là loài vật hung dữ.
雄厚|xiónghòu|a|hùng hậu||这家公司资金雄厚。|Công ty này vốn hùng hậu.
迅猛|xùnměng|a|nhanh mạnh||互联网发展十分迅猛。|Internet phát triển vô cùng nhanh mạnh.
压倒|yādǎo|v|áp đảo||他以压倒性优势获得了胜利。|Anh ấy giành thắng lợi áp đảo.
严峻|yánjùn|a|nghiêm trọng, gay go||我们面临严峻的考验。|Chúng ta đối mặt thử thách gay go.
要紧|yàojǐn|a|quan trọng, nghiêm trọng||别担心，我的伤不要紧。|Đừng lo, vết thương tôi không sao.
要命|yàomìng|v|chết người, kinh khủng||今天热得要命。|Hôm nay nóng chết đi được.
终极|zhōngjí|d|cuối cùng, tột cùng||科学家在寻找终极答案。|Nhà khoa học đi tìm câu trả lời cuối cùng.
# Trạng thái và hoàn cảnh
暧昧|àimèi|a|mập mờ, mờ ám||他们俩的关系很暧昧。|Quan hệ hai người họ rất mập mờ.
安定|āndìng|a|ổn định, yên ổn||老百姓都希望社会安定。|Người dân đều mong xã hội yên ổn.
安宁|ānníng|a|yên bình||村子里的生活非常安宁。|Cuộc sống trong làng rất yên bình.
安稳|ānwěn|a|yên ổn, êm||昨天夜里她睡得很安稳。|Đêm qua cô ấy ngủ rất yên.
安逸|ānyì|a|an nhàn||他不想过太安逸的生活。|Anh ấy không muốn sống quá an nhàn.
饱和|bǎohé|v|bão hòa||这个市场已经饱和了。|Thị trường này đã bão hòa rồi.
卑微|bēiwēi|a|thấp hèn, hèn mọn||他出身卑微，但很有志气。|Ông xuất thân thấp hèn nhưng rất có chí.
变故|biàngù|d|biến cố||家里突然发生了变故。|Gia đình đột nhiên xảy ra biến cố.
别扭|bièniu|a|gượng gạo, khó chịu||穿着这双鞋走路真别扭。|Đi đôi giày này thấy khó chịu thật.
濒临|bīnlín|v|sắp, kề cận (nguy cơ)||这家工厂已经濒临破产。|Nhà máy này đã kề cận phá sản.
不妙|búmiào|a|không ổn, chẳng lành||情况不妙，我们快走吧。|Tình hình không ổn, ta đi mau thôi.
残留|cánliú|v|tồn dư, sót lại||衣服上还残留着酒味。|Trên áo còn vương mùi rượu.
仓促|cāngcù|a|vội vàng||时间仓促，我没准备好。|Thời gian gấp quá, tôi chưa chuẩn bị xong.
昌盛|chāngshèng|a|hưng thịnh||我们祝愿祖国繁荣昌盛。|Chúng tôi chúc tổ quốc phồn vinh hưng thịnh.
出路|chūlù|d|lối thoát, đầu ra||只有改革才有出路。|Chỉ có cải cách mới có lối thoát.
处境|chǔjìng|d|hoàn cảnh, tình cảnh||我很理解你现在的处境。|Tôi rất hiểu tình cảnh hiện giờ của bạn.
倒霉|dǎoméi|a|xui xẻo||今天真倒霉，钱包丢了。|Hôm nay xui thật, mất ví rồi.
地步|dìbù|d|mức, nông nỗi||事情怎么发展到了这个地步？|Sự việc sao lại đến nông nỗi này?
动荡|dòngdàng|v|bất ổn, biến động||那时社会动荡，人民生活很苦。|Khi đó xã hội bất ổn, dân sống rất khổ.
恶化|èhuà|v|xấu đi||病人的情况突然恶化了。|Tình trạng bệnh nhân đột nhiên xấu đi.
风云|fēngyún|d|phong vân, biến động lớn||他是那个时代的风云人物。|Ông là nhân vật lừng lẫy thời ấy.
福气|fúqi|d|phúc khí, số may||有这样的女儿真是您的福气。|Có con gái như vậy thật là phúc của bác.
复活|fùhuó|v|sống lại, phục sinh||人死了不能复活。|Người chết không thể sống lại.
富足|fùzú|a|sung túc||农民们过上了富足的生活。|Nông dân đã có cuộc sống sung túc.
孤立|gūlì|a|cô lập||在班里他被孤立了。|Trong lớp cậu ấy bị cô lập.
红火|hónghuo|a|sôi động, phát đạt||他的生意越来越红火。|Việc buôn bán của anh ấy ngày càng phát đạt.
境地|jìngdì|d|tình cảnh||他陷入了困难的境地。|Anh ấy rơi vào tình cảnh khó khăn.
境遇|jìngyù|d|cảnh ngộ||他的境遇令人同情。|Cảnh ngộ của anh ấy đáng thương.
就绪|jiùxù|v|đâu vào đấy, sẵn sàng||一切准备就绪，可以开始了。|Mọi thứ đã sẵn sàng, có thể bắt đầu.
局势|júshì|d|cục diện, tình thế||那个地区的局势很紧张。|Tình thế khu vực đó rất căng thẳng.
坎坷|kǎnkě|a|gập ghềnh, trắc trở||他的人生道路十分坎坷。|Đường đời ông vô cùng trắc trở.
困境|kùnjìng|d|khốn cảnh||朋友帮他走出了困境。|Bạn bè giúp anh ấy thoát khốn cảnh.
狼狈|lángbèi|a|thảm hại, nhếch nhác||他全身湿透，十分狼狈。|Anh ấy ướt sũng, trông thật thảm hại.
劣势|lièshì|d|thế yếu||上半场我们处于劣势。|Hiệp một chúng tôi ở thế yếu.
忙乱|mángluàn|a|bận rộn rối ren||第一天上班有些忙乱。|Ngày đầu đi làm hơi rối ren.
没辙|méizhé|v|hết cách, bó tay|🤷|遇到这种人，我也没辙了。|Gặp loại người này tôi cũng bó tay.
迷失|míshī|v|lạc lối||他在森林里迷失了方向。|Anh ấy mất phương hướng trong rừng.
没落|mòluò|v|suy tàn||这个家族渐渐没落了。|Gia tộc này dần suy tàn.
逆境|nìjìng|d|nghịch cảnh||逆境使人成长。|Nghịch cảnh giúp con người trưởng thành.
蓬勃|péngbó|a|phồn thịnh, mạnh mẽ||旅游业正在蓬勃发展。|Du lịch đang phát triển mạnh mẽ.
弱势|ruòshì|d|thế yếu, yếu thế||社会应该关心弱势人群。|Xã hội nên quan tâm người yếu thế.
生机|shēngjī|d|sức sống||春天到处充满生机。|Mùa xuân khắp nơi tràn đầy sức sống.
势头|shìtou|d|thế, đà||经济保持了良好的发展势头。|Kinh tế giữ được đà phát triển tốt.
事态|shìtài|d|tình thế||事态正在进一步恶化。|Tình thế đang xấu thêm.
衰落|shuāiluò|v|suy tàn||这座港口城市逐渐衰落了。|Thành phố cảng này dần suy tàn.
太平|tàipíng|a|thái bình||人人都希望天下太平。|Ai cũng mong thiên hạ thái bình.
态势|tàishì|d|tình thế||经济呈现良好的发展态势。|Kinh tế cho thấy thế phát triển tốt.
停滞|tíngzhì|v|đình trệ||经济发展停滞不前。|Kinh tế phát triển đình trệ.
小康|xiǎokāng|a|khá giả (đủ ăn đủ mặc)||农民们过上了小康生活。|Nông dân đã có cuộc sống khá giả.
兴隆|xīnglóng|a|hưng thịnh (buôn bán)||祝您生意兴隆！|Chúc ông buôn may bán đắt!
兴盛|xīngshèng|a|hưng thịnh||当时的文化十分兴盛。|Văn hóa thời ấy vô cùng hưng thịnh.
兴旺|xīngwàng|a|thịnh vượng||他们家人丁兴旺。|Nhà họ con cháu đông đúc.
震荡|zhèndàng|v|chấn động, biến động||股市最近震荡得很厉害。|Chứng khoán gần đây biến động mạnh.
滞后|zhìhòu|v|tụt hậu, chậm sau||这里的教育发展比较滞后。|Giáo dục ở đây phát triển khá tụt hậu.
着落|zhuóluò|d|chỗ dựa, kết quả||他的工作还没有着落。|Việc làm của anh ấy còn chưa đâu vào đâu.
# Khái niệm trừu tượng
包袱|bāofu|d|tay nải; gánh nặng||放下思想包袱，轻松地去考试吧。|Hãy trút gánh nặng tâm lý, thoải mái đi thi.
本分|běnfèn|d|bổn phận; biết phận||做好工作是我的本分。|Làm tốt công việc là bổn phận của tôi.
本色|běnsè|d|bản sắc||他仍然保持着农民的本色。|Ông vẫn giữ bản sắc của người nông dân.
本意|běnyì|d|ý định ban đầu||我的本意是想帮你。|Ý định ban đầu của tôi là muốn giúp bạn.
弊病|bìbìng|d|tệ nạn, khuyết tật||旧制度存在许多弊病。|Chế độ cũ có nhiều khuyết tật.
弊端|bìduān|d|mặt hại, tiêu cực||这种做法有不少弊端。|Cách làm này có không ít mặt hại.
产物|chǎnwù|d|sản phẩm, kết quả||这种思想是时代的产物。|Tư tưởng này là sản phẩm của thời đại.
常理|chánglǐ|d|lẽ thường||按常理，他不会拒绝。|Theo lẽ thường, anh ấy sẽ không từ chối.
常态|chángtài|d|trạng thái bình thường||加班已经成了他们的常态。|Tăng ca đã thành chuyện thường của họ.
尺度|chǐdù|d|thước đo, chừng mực||开玩笑也要注意尺度。|Đùa cũng phải biết chừng mực.
筹码|chóumǎ|d|quân bài (đàm phán), phỉnh||我们手里没有谈判的筹码。|Trong tay ta không có quân bài đàm phán.
出发点|chūfādiǎn|d|điểm xuất phát||他的出发点是好的。|Xuất phát điểm của anh ấy là tốt.
初衷|chūzhōng|d|ý nguyện ban đầu||我们不能忘记自己的初衷。|Chúng ta không được quên ý nguyện ban đầu.
大局|dàjú|d|đại cục||我们应该从大局出发。|Chúng ta nên xuất phát từ đại cục.
导火索|dǎohuǒsuǒ|d|ngòi nổ|🧨|这件小事成了战争的导火索。|Việc nhỏ này thành ngòi nổ chiến tranh.
得失|déshī|d|được mất||不要太在意个人的得失。|Đừng quá để ý được mất cá nhân.
底线|dǐxiàn|d|giới hạn cuối cùng||诚信是做人的底线。|Trung thực là giới hạn cuối cùng của đạo làm người.
底蕴|dǐyùn|d|nền tảng, chiều sâu (văn hóa)||这座城市有深厚的文化底蕴。|Thành phố này có chiều sâu văn hóa.
底子|dǐzi|d|nền tảng, vốn cơ bản||他的汉语底子很好。|Nền tảng tiếng Trung của anh ấy rất tốt.
典范|diǎnfàn|d|điển hình, mẫu mực||他们的婚姻是幸福的典范。|Hôn nhân của họ là mẫu mực hạnh phúc.
定心丸|dìngxīnwán|d|liều thuốc an thần (lời trấn an)||医生的话给他吃了一颗定心丸。|Lời bác sĩ như liều thuốc an thần cho anh ấy.
动向|dòngxiàng|d|động thái, xu hướng||公司密切关注市场动向。|Công ty theo sát động thái thị trường.
恩怨|ēnyuàn|d|ân oán||他们之间的恩怨早已过去。|Ân oán giữa họ đã qua từ lâu.
法则|fǎzé|d|quy luật||谁也不能违背自然法则。|Không ai trái được quy luật tự nhiên.
范畴|fànchóu|d|phạm trù||这不属于我们研究的范畴。|Cái này không thuộc phạm trù nghiên cứu của chúng tôi.
风气|fēngqì|d|nếp, phong khí||学校里读书的风气很浓。|Không khí đọc sách trong trường rất đậm.
概况|gàikuàng|d|tình hình khái quát||请介绍一下公司的概况。|Hãy giới thiệu khái quát về công ty.
高潮|gāocháo|d|cao trào||故事在这里达到了高潮。|Câu chuyện đạt cao trào ở đây.
格局|géjú|d|cục diện, bố cục||世界经济格局正在改变。|Cục diện kinh tế thế giới đang thay đổi.
个案|gè'àn|d|trường hợp riêng lẻ||这只是个案，不代表全部。|Đây chỉ là trường hợp cá biệt, không đại diện tất cả.
根基|gēnjī|d|nền móng, gốc rễ||诚信是企业的根基。|Chữ tín là nền móng của doanh nghiệp.
根源|gēnyuán|d|căn nguyên||贫困是许多问题的根源。|Nghèo đói là căn nguyên của nhiều vấn đề.
功|gōng|d|công lao, công sức||他为国家立了大功。|Ông đã lập công lớn cho đất nước.
功劳|gōngláo|d|công lao||成功是大家的功劳。|Thành công là công lao của mọi người.
共性|gòngxìng|d|điểm chung||这些问题有共性。|Những vấn đề này có điểm chung.
固有|gùyǒu|a|vốn có||每个民族都有固有的文化。|Mỗi dân tộc đều có văn hóa vốn có.
惯例|guànlì|d|thông lệ||按照惯例，客人先入座。|Theo thông lệ, khách ngồi trước.
归宿|guīsù|d|chốn về, bến đỗ||她终于找到了幸福的归宿。|Cuối cùng cô ấy đã tìm được bến đỗ hạnh phúc.
瑰宝|guībǎo|d|báu vật, của quý||京剧是中国文化的瑰宝。|Kinh kịch là báu vật của văn hóa Trung Quốc.
宏观|hóngguān|a|vĩ mô||政府加强了宏观经济管理。|Chính phủ tăng cường quản lý kinh tế vĩ mô.
后盾|hòudùn|d|hậu thuẫn||祖国永远是我们的坚强后盾。|Tổ quốc mãi là hậu thuẫn vững chắc của chúng ta.
化身|huàshēn|d|hóa thân||在孩子眼里，妈妈是爱的化身。|Trong mắt con, mẹ là hiện thân của tình yêu.
积淀|jīdiàn|v|tích tụ, bề dày||这座古城有深厚的历史积淀。|Thành cổ này có bề dày lịch sử.
基准|jīzhǔn|d|chuẩn, mốc chuẩn||我们以去年的数据为基准。|Chúng tôi lấy số liệu năm ngoái làm chuẩn.
迹象|jìxiàng|d|dấu hiệu||经济出现了好转的迹象。|Kinh tế đã có dấu hiệu khởi sắc.
价值观|jiàzhíguān|d|giá trị quan||每个人的价值观都不同。|Giá trị quan của mỗi người mỗi khác.
精华|jīnghuá|d|tinh hoa||这一章是全书的精华。|Chương này là tinh hoa của cả cuốn sách.
精髓|jīngsuǐ|d|cốt tủy, tinh túy||他掌握了太极拳的精髓。|Ông nắm được tinh túy của Thái Cực quyền.
警钟|jǐngzhōng|d|hồi chuông cảnh tỉnh|🔔|这次事故给大家敲响了警钟。|Vụ tai nạn này gióng hồi chuông cảnh tỉnh mọi người.
境界|jìngjiè|d|cảnh giới||他的书法达到了很高的境界。|Thư pháp của ông đạt đến cảnh giới rất cao.
诀窍|juéqiào|d|bí quyết||做好这道菜有什么诀窍？|Làm món này ngon có bí quyết gì?
口径|kǒujìng|d|cỡ nòng; cách nói thống nhất||大家对外要统一口径。|Mọi người phải thống nhất cách nói với bên ngoài.
框架|kuàngjià|d|khung sườn||论文的框架已经写好了。|Khung sườn luận văn đã viết xong.
蓝图|lántú|d|bản kế hoạch, viễn cảnh|📐|他们描绘了城市的未来蓝图。|Họ vẽ ra viễn cảnh tương lai của thành phố.
里程碑|lǐchéngbēi|d|cột mốc||这是两国关系的里程碑。|Đây là cột mốc trong quan hệ hai nước.
利弊|lìbì|d|lợi và hại||做决定前要考虑利弊。|Trước khi quyết định phải cân nhắc lợi hại.
利害|lìhài|d|lợi hại, lợi ích liên quan||这件事和我没有利害关系。|Việc này không liên quan lợi ích của tôi.
亮点|liàngdiǎn|d|điểm sáng||服务好是这家店的亮点。|Phục vụ tốt là điểm sáng của tiệm này.
龙头|lóngtóu|d|vòi nước; đầu tàu|🚰|水龙头坏了，一直滴水。|Vòi nước hỏng rồi, cứ nhỏ giọt mãi.
路子|lùzi|d|đường lối, cách||这个思考的路子是对的。|Hướng suy nghĩ này là đúng.
伦理|lúnlǐ|d|luân lý, đạo đức||医生要遵守职业伦理。|Bác sĩ phải tuân thủ đạo đức nghề nghiệp.
马后炮|mǎhòupào|d|chuyện đã rồi mới nói||现在说这些都是马后炮。|Giờ nói mấy cái này cũng muộn rồi.
脉络|màiluò|d|mạch lạc, mạch||这篇文章的脉络很清楚。|Mạch bài văn này rất rõ.
矛头|máotóu|d|mũi nhọn (chỉ trích)||大家把矛头都指向了他。|Mọi người đều chĩa mũi nhọn vào anh ta.
门槛|ménkǎn|d|ngưỡng cửa||这个行业的门槛很高。|Ngưỡng cửa vào ngành này rất cao.
门路|ménlu|d|mối, cửa quen||他到处找门路挣钱。|Anh ấy tìm mối kiếm tiền khắp nơi.
萌芽|méngyá|v|mầm mống|🌱|要把矛盾消除在萌芽状态。|Phải xóa mâu thuẫn từ khi còn trứng nước.
秘诀|mìjué|d|bí quyết||他成功的秘诀是坚持。|Bí quyết thành công của anh ấy là kiên trì.
苗头|miáotou|d|manh nha, dấu hiệu||发现不好的苗头要及时处理。|Thấy dấu hiệu xấu phải xử lý ngay.
名利|mínglì|d|danh lợi||他一生不追求名利。|Ông cả đời không theo đuổi danh lợi.
名声|míngshēng|d|tiếng tăm||这家医院的名声很好。|Tiếng tăm bệnh viện này rất tốt.
名义|míngyì|d|danh nghĩa||他以公司的名义发了邮件。|Anh ấy gửi thư với danh nghĩa công ty.
名誉|míngyù|d|danh dự||这件事影响了他的名誉。|Việc này ảnh hưởng danh dự của ông.
魔力|mólì|d|ma lực, sức hút||音乐有一种神奇的魔力。|Âm nhạc có một ma lực kỳ diệu.
难处|nánchù|d|chỗ khó||每个人都有自己的难处。|Ai cũng có cái khó riêng.
内在|nèizài|a|bên trong, nội tại||内在美比外表更重要。|Vẻ đẹp bên trong quan trọng hơn bề ngoài.
纽带|niǔdài|d|sợi dây gắn kết||语言是两国人民的纽带。|Ngôn ngữ là sợi dây gắn kết nhân dân hai nước.
派别|pàibié|d|phe phái||党内有不同的派别。|Trong đảng có nhiều phe phái.
泡沫|pàomò|d|bọt, bong bóng|🫧|啤酒上有一层白色泡沫。|Trên bia có lớp bọt trắng.
品位|pǐnwèi|d|gu, phẩm vị||她穿衣服很有品位。|Cô ấy ăn mặc rất có gu.
旗帜|qízhì|d|cờ, ngọn cờ|🚩|街道两边挂满了旗帜。|Hai bên phố treo đầy cờ.
契机|qìjī|d|thời cơ||这次比赛是他人生的契机。|Cuộc thi này là bước ngoặt đời anh ấy.
前程|qiánchéng|d|tiền đồ||祝你前程远大。|Chúc bạn tiền đồ rộng mở.
潜在|qiánzài|a|tiềm ẩn||这个计划有潜在的风险。|Kế hoạch này có rủi ro tiềm ẩn.
巧合|qiǎohé|a|trùng hợp||这只是一个巧合。|Đây chỉ là sự trùng hợp.
窍门|qiàomén|d|mẹo, bí quyết|💡|妈妈教我做饭的小窍门。|Mẹ dạy tôi mẹo nấu ăn.
情理|qínglǐ|d|tình lý||他的要求合乎情理。|Yêu cầu của anh ấy hợp tình hợp lý.
去处|qùchù|d|chỗ đi, nơi đến||这里是夏天避暑的好去处。|Đây là chỗ tránh nóng tốt vào mùa hè.
去向|qùxiàng|d|hướng đi, tung tích||没有人知道他的去向。|Không ai biết tung tích anh ấy.
圈子|quānzi|d|vòng tròn; giới, nhóm||他的朋友圈子很小。|Nhóm bạn của anh ấy rất nhỏ.
权威|quánwēi|d|quyền uy, có thẩm quyền||他是这个领域的权威。|Ông là chuyên gia đầu ngành lĩnh vực này.
全局|quánjú|d|toàn cục||做决定要考虑全局。|Quyết định phải nghĩ đến toàn cục.
人间|rénjiān|d|nhân gian||这里美得像人间天堂。|Nơi này đẹp như thiên đường trần gian.
人文|rénwén|d|nhân văn||这座城市有丰富的人文景观。|Thành phố này giàu cảnh quan nhân văn.
人性|rénxìng|d|nhân tính, tính người||这部小说写出了人性的复杂。|Tiểu thuyết này viết ra sự phức tạp của con người.
荣耀|róngyào|a|vinh quang||冠军是全队的荣耀。|Chức vô địch là vinh quang của cả đội.
生命线|shēngmìngxiàn|d|huyết mạch, đường sinh mệnh||质量是企业的生命线。|Chất lượng là sinh mệnh của doanh nghiệp.
声势|shēngshì|d|thanh thế||这次活动声势很大。|Hoạt động lần này thanh thế rất lớn.
声望|shēngwàng|d|danh vọng||他在当地很有声望。|Ông rất có danh vọng ở địa phương.
声誉|shēngyù|d|danh tiếng||质量问题影响了公司的声誉。|Vấn đề chất lượng ảnh hưởng danh tiếng công ty.
时空|shíkōng|d|thời gian và không gian||电影里的人能穿越时空。|Người trong phim có thể xuyên thời gian.
使命|shǐmìng|d|sứ mệnh||保护人民是军队的使命。|Bảo vệ nhân dân là sứ mệnh của quân đội.
世间|shìjiān|d|thế gian||世间没有完美的人。|Thế gian không có người hoàn hảo.
是非|shìfēi|d|phải trái, thị phi||孩子还不能分清是非。|Trẻ con chưa phân biệt được phải trái.
属性|shǔxìng|d|thuộc tính||每种物质都有自己的属性。|Mỗi chất đều có thuộc tính riêng.
私事|sīshì|d|việc riêng||上班时间不要处理私事。|Giờ làm đừng giải quyết việc riêng.
缩影|suōyǐng|d|hình ảnh thu nhỏ||这个小镇是中国农村的缩影。|Thị trấn này là hình ảnh thu nhỏ của nông thôn Trung Quốc.
所在|suǒzài|d|nơi, chỗ||坚持是成功的关键所在。|Kiên trì chính là mấu chốt thành công.
特例|tèlì|d|trường hợp đặc biệt||这只是一个特例。|Đây chỉ là trường hợp đặc biệt.
特质|tèzhì|d|tố chất riêng||好奇是科学家的共同特质。|Tò mò là tố chất chung của các nhà khoa học.
天生|tiānshēng|a|bẩm sinh||她天生就是当演员的料。|Cô ấy sinh ra là để làm diễn viên.
突破口|tūpòkǒu|d|điểm đột phá||警察找到了案件的突破口。|Cảnh sát tìm được điểm đột phá vụ án.
外在|wàizài|a|bên ngoài||外在条件并不是最重要的。|Điều kiện bên ngoài không phải quan trọng nhất.
王牌|wángpái|d|át chủ bài|🃏|他是球队的王牌。|Anh ấy là át chủ bài của đội.
威望|wēiwàng|d|uy tín, danh vọng||村长在村里很有威望。|Trưởng thôn rất có uy tín trong làng.
威信|wēixìn|d|uy tín||说话不算数会失去威信。|Nói không giữ lời sẽ mất uy tín.
未知数|wèizhīshù|d|ẩn số||比赛结果还是个未知数。|Kết quả trận đấu còn là ẩn số.
洗礼|xǐlǐ|d|lễ rửa tội; tôi luyện||这座城市经历了战争的洗礼。|Thành phố này đã trải qua thử lửa của chiến tranh.
瑕疵|xiácī|d|tì vết, khuyết điểm nhỏ||这块玉没有任何瑕疵。|Miếng ngọc này không có tì vết nào.
下场|xiàchǎng|d|kết cục (xấu)||做坏事不会有好下场。|Làm việc xấu sẽ không có kết cục tốt.
下落|xiàluò|d|tung tích; rơi xuống||至今没有他的下落。|Đến nay vẫn chưa có tung tích anh ấy.
先例|xiānlì|d|tiền lệ||这种事以前没有先例。|Chuyện này trước đây chưa có tiền lệ.
信誉|xìnyù|d|chữ tín, uy tín||这家公司信誉很好。|Công ty này rất uy tín.
序幕|xùmù|d|màn mở đầu||这场比赛拉开了运动会的序幕。|Trận này mở màn cho đại hội thể thao.
玄机|xuánjī|d|điều huyền bí ẩn chứa||这幅画里暗藏玄机。|Bức tranh này ẩn chứa điều bí mật.
要害|yàohài|d|chỗ hiểm, điểm yếu||你的话说到了要害。|Lời bạn nói trúng chỗ hiểm.
要领|yàolǐng|d|điểm cốt yếu||他很快掌握了游泳的要领。|Anh ấy nhanh chóng nắm được điểm cốt yếu của bơi.
意味|yìwèi|d|ý vị, hàm ý||他的话意味深长。|Lời anh ấy đầy hàm ý.
隐情|yǐnqíng|d|uẩn khúc, điều khó nói||他突然离开，一定有隐情。|Anh ấy đột ngột ra đi, ắt có uẩn khúc.
诱饵|yòu'ěr|d|mồi nhử|🪱|他们用假消息做诱饵。|Họ dùng tin giả làm mồi nhử.
预兆|yùzhào|d|điềm báo||动物不安可能是地震的预兆。|Động vật bồn chồn có thể là điềm báo động đất.
渊源|yuānyuán|d|ngọn nguồn, cội nguồn||两个民族有很深的历史渊源。|Hai dân tộc có cội nguồn lịch sử sâu xa.
缘故|yuángù|d|nguyên do||因为生病的缘故，他没来上课。|Vì bị ốm nên cậu ấy không đến lớp.
源泉|yuánquán|d|suối nguồn||生活是艺术的源泉。|Cuộc sống là suối nguồn của nghệ thuật.
源头|yuántóu|d|đầu nguồn||探险队找到了长江的源头。|Đội thám hiểm tìm ra đầu nguồn Trường Giang.
蕴含|yùnhán|v|hàm chứa||这个故事蕴含着深刻的道理。|Câu chuyện này hàm chứa đạo lý sâu sắc.
载体|zàitǐ|d|vật mang, phương tiện||语言是文化的载体。|Ngôn ngữ là vật chuyên chở văn hóa.
糟粕|zāopò|d|cặn bã||要取其精华，去其糟粕。|Phải lấy tinh hoa, bỏ cặn bã.
招数|zhāoshù|d|chiêu, mánh||他用尽了各种招数。|Anh ta dùng hết mọi chiêu.
兆头|zhàotou|d|điềm||下雪被看作丰收的好兆头。|Tuyết rơi được coi là điềm lành được mùa.
哲理|zhélǐ|d|triết lý||他的话充满哲理。|Lời ông đầy triết lý.
真理|zhēnlǐ|d|chân lý||科学家一生追求真理。|Nhà khoa học cả đời theo đuổi chân lý.
症结|zhēngjié|d|mấu chốt (vấn đề)||我们找到了问题的症结。|Chúng tôi đã tìm ra mấu chốt vấn đề.
支柱|zhīzhù|d|trụ cột||父亲是家里的支柱。|Cha là trụ cột gia đình.
旨在|zhǐzài|v|nhằm mục đích||这次活动旨在帮助贫困学生。|Hoạt động này nhằm giúp học sinh nghèo.
主体|zhǔtǐ|d|chủ thể, phần chính||大楼的主体已经完成。|Phần chính của tòa nhà đã xong.
主义|zhǔyì|d|chủ nghĩa||这幅画属于现实主义风格。|Bức tranh này theo phong cách chủ nghĩa hiện thực.
转折点|zhuǎnzhédiǎn|d|bước ngoặt||那次见面是他人生的转折点。|Lần gặp đó là bước ngoặt đời anh ấy.
宗旨|zōngzhǐ|d|tôn chỉ||我们的宗旨是为大家服务。|Tôn chỉ của chúng tôi là phục vụ mọi người.
走向|zǒuxiàng|d|hướng đi; đi tới||改革开放使国家走向富强。|Cải cách mở cửa đưa đất nước tới giàu mạnh.
足迹|zújì|d|dấu chân|👣|他的足迹遍布全世界。|Dấu chân ông in khắp thế giới.
# Phó từ và ngữ khí từ
挨家挨户|āijiā-āihù|e|từng nhà từng hộ||志愿者挨家挨户地送药品。|Tình nguyện viên đi từng nhà phát thuốc.
按理|ànlǐ|f|theo lý||按理他早该到了。|Theo lý thì anh ấy phải đến từ lâu rồi.
按说|ànshuō|f|theo lẽ thường||按说这个季节不该这么冷。|Theo lẽ thường mùa này không lạnh thế.
暗地里|àndìlǐ|d|ngấm ngầm, sau lưng||他暗地里帮了我不少忙。|Anh ấy âm thầm giúp tôi không ít.
暗中|ànzhōng|d|trong bóng tối, ngấm ngầm||警察一直在暗中保护他。|Cảnh sát vẫn luôn ngầm bảo vệ anh ấy.
八成|bāchéng|q|tám phần; rất có thể||这么晚了，他八成不来了。|Muộn thế này, chắc tám phần anh ấy không đến.
百般|bǎibān|f|đủ mọi cách||父母百般劝说，他还是不听。|Bố mẹ khuyên đủ cách, anh ấy vẫn không nghe.
必定|bìdìng|f|ắt hẳn||他没来，必定有原因。|Anh ấy không đến ắt hẳn có lý do.
必将|bìjiāng|f|ắt sẽ||我们的努力必将得到回报。|Nỗ lực của chúng ta ắt sẽ được đền đáp.
并非|bìngfēi|v|hoàn toàn không phải||事情并非你想的那样。|Mọi việc không phải như bạn nghĩ.
不得已|bùdéyǐ|a|bất đắc dĩ||不得已，他只好卖掉了房子。|Bất đắc dĩ anh ấy đành bán nhà.
不妨|bùfáng|f|không ngại, cứ thử||你不妨先试一试再决定。|Bạn cứ thử trước rồi hãy quyết định.
不见得|bújiàndé|f|chưa chắc||贵的东西不见得就好。|Đồ đắt chưa chắc đã tốt.
不经意|bù jīngyì|e|vô tình, không để ý||他不经意间说出了秘密。|Anh ấy vô tình nói ra bí mật.
不愧|búkuì|f|xứng đáng là, không hổ là||你不愧是我们的冠军。|Bạn thật xứng đáng là nhà vô địch của chúng tôi.
不免|bùmiǎn|f|khó tránh khỏi||第一次上台，不免有点儿紧张。|Lần đầu lên sân khấu, khó tránh hơi căng thẳng.
不慎|búshèn|a|không cẩn thận, sơ ý||奶奶下楼时不慎摔倒了。|Bà sơ ý ngã khi xuống cầu thang.
不算|bú suàn|e|không tính là||这一点儿小事不算什么。|Chút chuyện nhỏ này chẳng là gì.
不由得|bùyóude|v|bất giác, không kìm được||听到这首歌，她不由得哭了。|Nghe bài hát này, cô ấy bất giác khóc.
趁机|chènjī|f|nhân cơ hội||他趁机溜走了。|Anh ta nhân cơ hội lẻn đi.
趁早|chènzǎo|f|càng sớm càng tốt||有病要趁早治。|Có bệnh phải chữa càng sớm càng tốt.
成心|chéngxīn|f|cố tình||你这不是成心气我吗？|Anh cố tình chọc tức tôi đấy à?
迟迟|chíchí|f|mãi (chưa)||飞机迟迟没有起飞。|Máy bay mãi chưa cất cánh.
迟早|chízǎo|f|sớm muộn||骗人迟早会被发现的。|Lừa người sớm muộn cũng bị phát hiện.
凑巧|còuqiǎo|a|tình cờ, đúng lúc||我去找他，凑巧他也来找我。|Tôi đi tìm anh ấy, tình cờ anh ấy cũng đến tìm tôi.
存心|cúnxīn|v|cố ý||他存心不告诉我。|Anh ta cố ý không nói tôi biết.
大不了|dàbuliǎo|a|cùng lắm là||大不了重新再做一次。|Cùng lắm thì làm lại lần nữa.
大肆|dàsì|f|ngang nhiên, rầm rộ||媒体大肆宣传这件事。|Truyền thông rầm rộ đưa tin chuyện này.
大体|dàtǐ|d|đại thể, nhìn chung||我大体上同意你的看法。|Về đại thể tôi đồng ý với bạn.
大为|dàwéi|f|rất, vô cùng||他的表现让老师大为惊讶。|Biểu hiện của cậu ấy khiến thầy vô cùng ngạc nhiên.
但愿|dànyuàn|v|mong rằng||但愿明天是个好天气。|Mong rằng ngày mai đẹp trời.
当即|dāngjí|f|lập tức, ngay lúc đó||他听完，当即表示同意。|Nghe xong, anh ấy lập tức đồng ý.
当众|dāngzhòng|f|trước mặt mọi người||老板当众批评了他。|Ông chủ phê bình anh ấy trước mặt mọi người.
到头来|dàotóulái|f|rốt cuộc||他忙了半天，到头来什么也没得到。|Anh ấy bận rộn mãi, rốt cuộc chẳng được gì.
顶多|dǐngduō|f|nhiều nhất là||这件衣服顶多一百块。|Cái áo này nhiều nhất một trăm tệ.
动不动|dòngbudòng|f|hơi tí là||她动不动就哭。|Cô ấy hơi tí là khóc.
独|dú|f|một mình; riêng, chỉ||大家都来了，独缺他一个。|Mọi người đều đến, chỉ thiếu mình anh ấy.
独身|dúshēn|v|độc thân, một mình||他一直独身，没有结婚。|Ông vẫn luôn độc thân, không kết hôn.
断然|duànrán|a|dứt khoát||他断然拒绝了对方的要求。|Anh ấy dứt khoát từ chối yêu cầu của đối phương.
多半|duōbàn|m|phần lớn; rất có thể||他现在还没到，多半是堵车了。|Giờ anh ấy chưa tới, chắc là tắc đường.
而已|éryǐ|u|mà thôi||我只是随便问问而已。|Tôi chỉ hỏi chơi vậy mà thôi.
反倒|fǎndào|f|trái lại||吃了药，病反倒更重了。|Uống thuốc rồi bệnh trái lại nặng hơn.
非|fēi|v|không, phi; nhất định||这件事非你做不可。|Việc này nhất định phải là bạn làm.
非得|fēiděi|f|nhất định phải||你非得今天走吗？|Bạn nhất định phải đi hôm nay à?
概|gài|f|nhất loạt; khái quát||出门以后，概不退换。|Ra khỏi cửa hàng nhất loạt không đổi trả.
公然|gōngrán|f|công khai, ngang nhiên||他公然违反规定。|Anh ta ngang nhiên vi phạm quy định.
姑且|gūqiě|f|tạm thời, cứ tạm||这个问题姑且不谈。|Vấn đề này tạm chưa bàn.
怪不得|guàibude|v|thảo nào||怪不得他不高兴，原来考砸了。|Thảo nào anh ấy không vui, hóa ra thi hỏng.
果真|guǒzhēn|f|quả thật||他说会下雨，果真下了。|Anh ấy bảo sẽ mưa, quả thật mưa rồi.
好歹|hǎodǎi|d|tốt xấu; dù sao đi nữa||他好歹也是你的弟弟。|Dù sao nó cũng là em trai bạn.
好似|hǎosì|v|giống như||湖水平静，好似一面镜子。|Nước hồ phẳng lặng như tấm gương.
好在|hǎozài|f|may mà||好在他及时赶到了。|May mà anh ấy đến kịp.
何|hé|r|gì, nào, đâu||这是为何？|Vì sao lại thế?
何必|hébì|f|hà tất||都是朋友，何必这么客气？|Đều là bạn bè, hà tất khách sáo thế?
何等|héděng|r|biết bao, nhường nào||这是何等的幸福啊！|Thật hạnh phúc biết bao!
何苦|hékǔ|f|tội gì||你何苦为难自己呢？|Bạn tội gì làm khó mình?
何止|hézhǐ|v|đâu chỉ||喜欢她的人何止你一个。|Người thích cô ấy đâu chỉ mình bạn.
赫然|hèrán|a|sừng sững, đập vào mắt||墙上赫然写着三个大字。|Trên tường đập vào mắt ba chữ lớn.
恨不得|hènbude|v|hận không thể, chỉ muốn||我恨不得马上飞回家。|Tôi chỉ muốn bay ngay về nhà.
胡乱|húluàn|f|bừa, qua loa||他胡乱吃了几口就走了。|Anh ấy ăn qua loa vài miếng rồi đi.
火速|huǒsù|f|hỏa tốc||救护车火速赶到现场。|Xe cứu thương hỏa tốc tới hiện trường.
及早|jízǎo|f|kịp thời, sớm||发现问题要及早处理。|Phát hiện vấn đề phải xử lý sớm.
即|jí|f|tức là; ngay, liền||本次会议的主题即环境保护。|Chủ đề cuộc họp lần này chính là bảo vệ môi trường.
即可|jíkě|v|là được||打开盖子，加热水即可。|Mở nắp, đổ nước nóng vào là được.
即时|jíshí|f|ngay lập tức||手机可以即时翻译外语。|Điện thoại có thể dịch ngoại ngữ tức thì.
急于|jíyú|v|nóng lòng||他急于知道考试结果。|Cậu ấy nóng lòng muốn biết kết quả thi.
皆|jiē|f|đều, tất cả||人人皆可参加这个活动。|Mọi người đều có thể tham gia hoạt động này.
禁不住|jīnbuzhù|v|không kìm được||听到好消息，她禁不住笑了。|Nghe tin vui, cô ấy không kìm được mà cười.
尽早|jǐnzǎo|f|sớm nhất có thể||请尽早给我答复。|Xin trả lời tôi sớm nhất có thể.
径直|jìngzhí|f|đi thẳng, một mạch||他径直走进了经理办公室。|Anh ấy đi thẳng vào phòng giám đốc.
竞相|jìngxiāng|f|đua nhau||春天来了，百花竞相开放。|Xuân về, trăm hoa đua nhau nở.
竟|jìng|f|lại, mà lại (bất ngờ)||这么大的事他竟不知道。|Việc lớn thế mà anh ấy lại không biết.
就此|jiùcǐ|f|từ đây, về việc này||事情并没有就此结束。|Sự việc không kết thúc ở đó.
就地|jiùdì|f|tại chỗ||医生就地抢救伤员。|Bác sĩ cấp cứu người bị thương ngay tại chỗ.
就近|jiùjìn|f|ở gần||我们就近找一家旅馆吧。|Ta tìm khách sạn nào gần đây đi.
均|jūn|a|đều, bình quân||以上商品均打八折。|Các mặt hàng trên đều giảm 20%.
可不是|kěbúshi|f|đúng vậy còn gì||可不是，今天真热！|Đúng thế còn gì, hôm nay nóng thật!
可谓|kěwèi|v|có thể nói là||他的生活可谓丰富多彩。|Cuộc sống của anh ấy có thể nói là muôn màu.
刻意|kèyì|f|cố ý, chủ tâm||她没有刻意打扮。|Cô ấy không cố ý ăn diện.
历来|lìlái|f|xưa nay||中国人历来重视教育。|Người Trung Quốc xưa nay coi trọng giáo dục.
连连|liánlián|f|liên tục, lia lịa||他连连点头表示同意。|Anh ấy gật đầu lia lịa tỏ ý đồng ý.
临|lín|v|sắp, trước khi; kề||临出门，她又检查了一遍行李。|Trước khi ra cửa, cô ấy kiểm tra lại hành lý.
屡|lǚ|f|nhiều lần||他屡次失败，但从不放弃。|Anh ấy nhiều lần thất bại nhưng không bao giờ bỏ cuộc.
屡次|lǚcì|f|nhiều lần, liên tiếp||他屡次迟到，被老板批评了。|Anh ấy đi muộn nhiều lần, bị sếp phê bình.
屡屡|lǚlǚ|f|hết lần này đến lần khác||他的计划屡屡失败。|Kế hoạch của anh ấy thất bại hết lần này đến lần khác.
略|lüè|a|hơi, sơ qua; bỏ bớt||他的个子略高一些。|Vóc anh ấy hơi cao hơn một chút.
略微|lüèwēi|f|hơi, một chút||今天比昨天略微暖和一点儿。|Hôm nay ấm hơn hôm qua một chút.
没准儿|méizhǔnr|v|biết đâu, chưa biết chừng||没准儿明天就能见到他。|Biết đâu mai là gặp được anh ấy.
猛然|měngrán|f|bỗng nhiên, đột ngột||他猛然想起今天要考试。|Anh ấy chợt nhớ hôm nay phải thi.
免不了|miǎnbuliǎo|v|không tránh khỏi||出门在外，免不了遇到困难。|Đi xa nhà, không tránh khỏi gặp khó khăn.
莫非|mòfēi|f|lẽ nào, phải chăng||他没来，莫非是生病了？|Anh ấy không đến, phải chăng ốm rồi?
难怪|nánguài|v|thảo nào, chẳng trách||下雪了，难怪这么冷。|Tuyết rơi rồi, thảo nào lạnh thế.
碰巧|pèngqiǎo|f|tình cờ||我碰巧在车站遇见了他。|Tôi tình cờ gặp anh ấy ở bến xe.
偏偏|piānpiān|f|cứ, lại cứ; đúng lúc||我想出门，偏偏下起了雨。|Tôi muốn ra ngoài thì trời lại đổ mưa.
频频|pínpín|f|liên tục, luôn||老师听了频频点头。|Thầy nghe xong gật đầu liên tục.
颇|pō|f|khá, rất||这位作家在国内颇有名气。|Nhà văn này khá có tiếng trong nước.
起码|qǐmǎ|a|ít nhất, tối thiểu||从这儿到机场起码要一小时。|Từ đây ra sân bay ít nhất mất một tiếng.
恰巧|qiàqiǎo|f|vừa hay, tình cờ||我出门时恰巧遇到了他。|Tôi ra ngoài vừa hay gặp anh ấy.
亲身|qīnshēn|a|bản thân, tự mình (trải qua)||这是我亲身经历的事。|Đây là chuyện chính tôi trải qua.
亲手|qīnshǒu|f|tự tay||这是我亲手做的蛋糕。|Đây là bánh tôi tự tay làm.
亲眼|qīnyǎn|f|tận mắt||我亲眼看见他拿走了钱包。|Tôi tận mắt thấy anh ta lấy cái ví.
任意|rènyì|f|tùy ý||你可以任意选择一本书。|Bạn có thể tùy ý chọn một cuốn sách.
日趋|rìqū|f|ngày càng||两国关系日趋紧张。|Quan hệ hai nước ngày càng căng thẳng.
如实|rúshí|f|đúng sự thật||请如实回答我的问题。|Hãy trả lời câu hỏi của tôi đúng sự thật.
擅自|shànzì|f|tự ý||员工不能擅自离开岗位。|Nhân viên không được tự ý rời vị trí.
尚|shàng|f|còn, vẫn; chuộng||事故的原因尚不清楚。|Nguyên nhân tai nạn còn chưa rõ.
尚未|shàngwèi|f|vẫn chưa||比赛尚未结束。|Trận đấu vẫn chưa kết thúc.
稍稍|shāoshāo|f|hơi, chút xíu||请把声音稍稍调低一点儿。|Hãy vặn nhỏ tiếng một chút.
少不了|shǎobuliǎo|v|không thể thiếu||过年少不了吃饺子。|Tết không thể thiếu sủi cảo.
时而|shí'ér|f|lúc thì||天气时而晴朗，时而下雨。|Trời lúc thì nắng, lúc thì mưa.
时时|shíshí|f|luôn luôn||父亲的话我时时记在心里。|Lời cha tôi luôn ghi nhớ trong lòng.
势必|shìbì|f|tất sẽ||这样下去势必影响健康。|Cứ thế này tất sẽ ảnh hưởng sức khỏe.
顺势|shùnshì|f|thuận thế||他顺势坐到了我旁边。|Anh ấy thuận thế ngồi xuống cạnh tôi.
顺手|shùnshǒu|a|tiện tay; thuận lợi||出去时请顺手关灯。|Ra ngoài tiện tay tắt đèn nhé.
说不上|shuōbushàng|v|chưa thể nói là, không nói rõ được||这部电影说不上好，也说不上坏。|Phim này không hẳn hay cũng không hẳn dở.
丝毫|sīháo|a|mảy may||他丝毫没有后悔。|Anh ấy không mảy may hối hận.
私下|sīxià|d|riêng tư, ngầm||他们私下已经和解了。|Họ đã hòa giải riêng với nhau.
私自|sīzì|f|tự ý, lén||他私自打开了别人的信。|Anh ta tự ý mở thư người khác.
伺机|sìjī|v|rình cơ hội||老虎躲在草丛中伺机而动。|Con hổ nấp trong bụi cỏ rình thời cơ.
随机|suíjī|f|ngẫu nhiên|🎲|电脑会随机选出十道题。|Máy tính sẽ chọn ngẫu nhiên mười câu.
随即|suíjí|f|ngay sau đó||他接到电话，随即离开了。|Anh ấy nghe điện thoại rồi đi ngay.
随身|suíshēn|a|mang theo người|🎒|请随身携带贵重物品。|Hãy mang đồ quý giá bên người.
所谓|suǒwèi|a|cái gọi là||所谓朋友，就是互相帮助的人。|Gọi là bạn chính là người giúp đỡ nhau.
索性|suǒxìng|f|dứt khoát, thôi thì||雨太大，索性不去了。|Mưa to quá, thôi khỏi đi luôn.
通通|tōngtōng|f|tất tần tật||把旧东西通通扔掉吧。|Vứt hết đồ cũ đi.
统统|tǒngtǒng|f|tất cả, hết thảy||把错的答案统统改过来。|Hãy sửa hết các đáp án sai.
万万|wànwàn|f|tuyệt đối (không)||我万万没想到会遇见你。|Tôi tuyệt đối không ngờ gặp bạn.
微微|wēiwēi|a|khẽ, hơi||她微微一笑，没有回答。|Cô ấy khẽ cười, không trả lời.
唯|wéi|f|chỉ, duy||全班唯他一人没来。|Cả lớp chỉ mình cậu ấy không đến.
唯独|wéidú|f|chỉ riêng||大家都到了，唯独他没来。|Mọi người đều đến, chỉ riêng anh ấy không.
唯有|wéiyǒu|c|chỉ có||唯有努力，才能成功。|Chỉ có nỗ lực mới thành công.
未免|wèimiǎn|f|có phần (quá)||这样说未免太过分了。|Nói thế có phần quá đáng.
无比|wúbǐ|v|vô cùng||站在这里，我感到无比自豪。|Đứng ở đây, tôi thấy vô cùng tự hào.
无不|wúbù|f|không ai không, đều||看了演出，观众无不感动。|Xem buổi diễn, khán giả ai cũng xúc động.
无从|wúcóng|f|không biết từ đâu||问题太多，我无从说起。|Nhiều vấn đề quá, tôi không biết nói từ đâu.
无非|wúfēi|f|chẳng qua là||他来找我，无非是想借钱。|Anh ta tìm tôi chẳng qua là muốn vay tiền.
无故|wúgù|f|vô cớ||员工不能无故不上班。|Nhân viên không được vô cớ nghỉ làm.
无论如何|wúlùn-rúhé|e|dù thế nào||你无论如何都要来。|Dù thế nào bạn cũng phải đến.
无条件|wútiáojiàn|v|vô điều kiện||父母的爱是无条件的。|Tình yêu cha mẹ là vô điều kiện.
无须|wúxū|f|không cần||这件事你无须担心。|Việc này bạn không cần lo.
无意|wúyì|v|vô ý, không định||他无意中听到了这个秘密。|Anh ấy vô tình nghe được bí mật này.
务必|wùbì|f|nhất thiết phải||请务必准时参加会议。|Nhất thiết phải dự họp đúng giờ.
相继|xiāngjì|f|lần lượt||父母相继去世，他非常难过。|Bố mẹ lần lượt qua đời, anh ấy rất đau buồn.
向来|xiànglái|f|từ trước đến nay||他向来说到做到。|Anh ấy xưa nay nói là làm.
幸好|xìnghǎo|f|may mà||幸好我带了伞。|May mà tôi mang ô.
幸亏|xìngkuī|f|may nhờ||幸亏你提醒我，不然就忘了。|May nhờ bạn nhắc, không thì tôi quên.
休想|xiūxiǎng|v|đừng hòng||你休想骗我！|Đừng hòng lừa tôi!
须|xū|v|phải, cần||参加者须提前报名。|Người tham gia phải đăng ký trước.
徐徐|xúxú|a|từ từ, chầm chậm||大幕徐徐拉开，演出开始了。|Màn từ từ kéo ra, buổi diễn bắt đầu.
一并|yíbìng|f|cùng một lượt||这几个问题明天一并解决。|Mấy vấn đề này mai giải quyết một lượt.
一概|yígài|f|nhất loạt||没有票的人一概不能进。|Ai không có vé nhất loạt không được vào.
一举|yìjǔ|d|một lần là (thành)||中国队一举夺得冠军。|Đội Trung Quốc một lần giành luôn chức vô địch.
一连|yìlián|f|liên tiếp||雨一连下了三天。|Mưa liên tiếp ba ngày.
一齐|yìqí|f|đồng loạt||大家一齐鼓掌。|Mọi người đồng loạt vỗ tay.
一手|yìshǒu|d|một tay (tự mình); tài nghệ||这家公司是他一手创办的。|Công ty này một tay ông sáng lập.
一头|yìtóu|d|một mạch, đâm đầu; một đầu||他一头扎进书里，忘了吃饭。|Anh ấy vùi đầu vào sách quên cả ăn.
一味|yíwèi|f|một mực||不要一味责怪孩子。|Đừng một mực trách con.
依次|yīcì|f|lần lượt theo thứ tự||请大家依次上车。|Mời mọi người lần lượt lên xe.
矣|yǐ|u|rồi (trợ từ văn ngôn)||古文中常用“矣”字结尾。|Văn ngôn hay dùng chữ "hĩ" ở cuối câu.
亦|yì|f|cũng (văn viết)||他是我的老师，亦是我的朋友。|Ông là thầy tôi, cũng là bạn tôi.
毅然|yìrán|f|dứt khoát, kiên quyết||他毅然放弃了城里的工作。|Anh ấy dứt khoát bỏ công việc trên thành phố.
尤为|yóuwéi|f|đặc biệt là, càng||在冬天，这一点尤为重要。|Vào mùa đông điểm này càng quan trọng.
有待|yǒudài|v|còn cần, còn chờ||这个问题有待解决。|Vấn đề này còn chờ giải quyết.
有望|yǒuwàng|v|có triển vọng||今年有望完成全部工程。|Năm nay có hy vọng xong toàn bộ công trình.
愈|yù|f|càng; khỏi (bệnh)||山愈高，空气愈稀薄。|Núi càng cao, không khí càng loãng.
愈加|yùjiā|f|càng thêm||经过这件事，他愈加成熟了。|Qua chuyện này anh ấy càng thêm chín chắn.
越发|yuèfā|f|càng thêm||孩子长大了，越发懂事了。|Con lớn rồi, càng thêm hiểu chuyện.
暂|zàn|f|tạm, tạm thời||由于下雨，比赛暂停。|Do trời mưa, trận đấu tạm dừng.
暂且|zànqiě|f|tạm thời, hẵng||这件事暂且放一放。|Việc này tạm gác lại đã.
照办|zhàobàn|v|làm theo||领导怎么说，我们就照办。|Lãnh đạo nói sao, chúng tôi làm vậy.
照常|zhàocháng|f|như thường lệ||国庆节商店照常营业。|Quốc khánh cửa hàng mở cửa như thường.
照例|zhàolì|f|theo lệ||星期天他照例去看奶奶。|Chủ nhật anh ấy theo lệ đi thăm bà.
照样|zhàoyàng|f|vẫn như thường||没有你，我照样能行。|Không có bạn tôi vẫn làm được.
真是|zhēnshi|v|thật là||你真是，怎么又忘了！|Bạn thật là, sao lại quên nữa!
争相|zhēngxiāng|f|đua nhau||媒体争相报道这个消息。|Truyền thông đua nhau đưa tin này.
直至|zhízhì|v|cho đến tận||他一直工作直至深夜。|Anh ấy làm việc đến tận khuya.
只管|zhǐguǎn|f|cứ việc||有什么困难，你只管说。|Có khó khăn gì bạn cứ nói.
终究|zhōngjiū|f|rốt cuộc, cuối cùng vẫn||谎话终究会被识破。|Lời dối rốt cuộc cũng bị vạch trần.
骤然|zhòurán|f|đột ngột||气温骤然下降了十度。|Nhiệt độ đột ngột giảm mười độ.
逐年|zhúnián|f|từng năm||这里的游客逐年增加。|Khách du lịch ở đây tăng từng năm.
逐一|zhúyī|f|từng cái một||老师逐一检查了作业。|Cô giáo kiểm tra từng bài tập một.
注定|zhùdìng|v|định sẵn||骄傲的人注定会失败。|Kẻ kiêu ngạo định sẵn sẽ thất bại.
专程|zhuānchéng|f|đặc biệt đi (vì việc gì)||他专程从北京来看我。|Anh ấy từ Bắc Kinh đặc biệt đến thăm tôi.
酌情|zhuóqíng|v|tùy tình hình||老板会酌情增加工资。|Sếp sẽ tùy tình hình tăng lương.
着实|zhuóshí|f|quả thực||这件事着实让我吃惊。|Việc này quả thực làm tôi ngạc nhiên.
兹|zī|r|nay (văn bản)||兹定于五月一日举行婚礼。|Nay định ngày 1 tháng 5 cử hành hôn lễ.
自发|zìfā|a|tự phát||市民自发组织起来帮助灾区。|Người dân tự phát tổ chức giúp vùng thiên tai.
自行|zìxíng|f|tự mình, tự động||午饭请自行解决。|Bữa trưa xin tự lo.
# Liên từ và hư từ
罢了|bàle|u|mà thôi||我不过是开玩笑罢了。|Tôi chỉ đùa thôi mà.
本着|běnzhe|p|trên tinh thần, dựa theo||本着公平的原则，我们重新投票。|Trên nguyên tắc công bằng, chúng tôi bỏ phiếu lại.
别看|biékàn|c|đừng tưởng, tuy||别看他年纪小，懂得可多了。|Đừng tưởng cậu ấy nhỏ tuổi, hiểu biết nhiều lắm.
别说|biéshuō|c|đừng nói là||别说汉字，他连拼音都不会。|Đừng nói chữ Hán, đến pinyin anh ấy còn không biết.
除外|chúwài|v|ngoại trừ||博物馆每天开放，星期一除外。|Bảo tàng mở cửa hằng ngày, trừ thứ hai.
反之|fǎnzhī|c|ngược lại||多练就会进步，反之就会退步。|Luyện nhiều sẽ tiến bộ, ngược lại sẽ thụt lùi.
非但|fēidàn|c|không những||他非但不帮忙，还批评我们。|Anh ta chẳng những không giúp mà còn phê bình chúng tôi.
固然|gùrán|c|cố nhiên, tuy||钱固然重要，但健康更重要。|Tiền cố nhiên quan trọng nhưng sức khỏe quan trọng hơn.
故|gù|f|do đó; cũ; cố ý||因天气原因，故取消比赛。|Vì lý do thời tiết nên hủy trận đấu.
好比|hǎobǐ|v|ví như||人生好比一次旅行。|Đời người ví như một chuyến đi.
何况|hékuàng|c|huống hồ||大人都怕，何况是孩子。|Người lớn còn sợ, huống hồ trẻ con.
基于|jīyú|p|dựa trên||这部电影基于真实的故事。|Bộ phim này dựa trên câu chuyện có thật.
继而|jì'ér|c|tiếp đó||他先是惊讶，继而大笑起来。|Anh ấy thoạt tiên ngạc nhiên, tiếp đó cười phá lên.
暨|jì|c|và, đồng thời là (trang trọng)||今天举行开学典礼暨表彰大会。|Hôm nay tổ chức lễ khai giảng và tuyên dương.
加之|jiāzhī|c|thêm vào đó||路远，加之下雨，我们迟到了。|Đường xa, lại thêm trời mưa, chúng tôi đến muộn.
假定|jiǎdìng|v|giả định||假定你是经理，你会怎么做？|Giả định bạn là giám đốc, bạn sẽ làm gì?
假使|jiǎshǐ|c|giả sử||假使明天下雨，比赛就取消。|Giả sử mai mưa thì trận đấu sẽ hủy.
鉴于|jiànyú|p|xét thấy||鉴于天气不好，活动改在室内举行。|Xét thời tiết xấu, hoạt động chuyển vào trong nhà.
况且|kuàngqiě|c|vả lại||天黑了，况且又下雨，明天再去吧。|Trời tối rồi, vả lại còn mưa, mai hẵng đi.
连同|liántóng|c|cùng với, kèm theo||请把表格连同照片一起交上来。|Hãy nộp mẫu đơn kèm theo ảnh.
免得|miǎnde|c|để khỏi||多穿一点儿，免得感冒。|Mặc thêm vào để khỏi cảm.
乃|nǎi|f|là; bèn (văn viết)||失败乃成功之母。|Thất bại là mẹ thành công.
乃至|nǎizhì|c|thậm chí, cho đến||这件事影响了全国乃至全世界。|Việc này ảnh hưởng cả nước, thậm chí cả thế giới.
宁可|nìngkě|f|thà||我宁可走路，也不坐他的车。|Tôi thà đi bộ còn hơn đi xe anh ta.
宁愿|nìngyuàn|f|thà, thà rằng||他宁愿自己吃苦，也要帮别人。|Anh ấy thà mình khổ cũng phải giúp người khác.
譬如|pìrú|v|ví dụ như||我喜欢运动，譬如游泳和跑步。|Tôi thích thể thao, ví dụ bơi và chạy.
且|qiě|c|và, vả lại; tạm||这个房间大且明亮。|Căn phòng này rộng và sáng.
情愿|qíngyuàn|v|cam lòng; thà||这是他自己情愿的。|Đây là do anh ấy tự nguyện.
若|ruò|c|nếu, dường như||若有问题，请随时联系我。|Nếu có vấn đề, cứ liên hệ tôi bất cứ lúc nào.
若是|ruòshì|c|nếu như||你若是累了，就休息吧。|Nếu bạn mệt thì nghỉ đi.
尚且|shàngqiě|c|còn, hãy còn||大人尚且做不到，何况孩子？|Người lớn còn không làm được, huống chi trẻ con?
虽说|suīshuō|c|tuy nói rằng||虽说是春天，天还很冷。|Tuy là mùa xuân nhưng trời vẫn lạnh.
倘若|tǎngruò|c|nếu như, giả sử||倘若你不来，我会很失望。|Nếu bạn không đến, tôi sẽ rất thất vọng.
一经|yìjīng|f|một khi||录取名单一经公布，不能更改。|Danh sách trúng tuyển một khi công bố thì không thể đổi.
依|yī|v|theo, dựa vào||依我看，这个办法不行。|Theo tôi thấy, cách này không được.
依照|yīzhào|v|căn cứ theo||依照法律，他应该赔钱。|Theo luật, anh ta phải bồi thường.
以至于|yǐzhìyú|c|đến nỗi||他太累了，以至于坐着就睡着了。|Anh ấy mệt đến nỗi ngồi là ngủ.
以致|yǐzhì|c|dẫn đến (hậu quả xấu)||他不听劝告，以致出了事故。|Anh ấy không nghe khuyên nên dẫn đến tai nạn.
与否|yǔ fǒu|e|hay không||成功与否要看你自己。|Thành công hay không là ở bạn.
致使|zhìshǐ|v|khiến cho||大雪致使航班取消。|Tuyết lớn khiến chuyến bay bị hủy.
纵然|zòngrán|c|dù cho||纵然失败，他也不后悔。|Dù thất bại, anh ấy cũng không hối hận.
# Thành ngữ về con người
饱经沧桑|bǎojīng-cāngsāng|e|từng trải bể dâu||他那张饱经沧桑的脸上露出了笑容。|Gương mặt từng trải bể dâu của ông nở nụ cười.
彬彬有礼|bīnbīn-yǒulǐ|e|lịch thiệp, nho nhã||他对每个人都彬彬有礼。|Anh ấy lịch thiệp với tất cả mọi người.
不知所措|bùzhī-suǒcuò|e|lúng túng, không biết làm sao||突然的提问让他不知所措。|Câu hỏi bất ngờ khiến anh ấy lúng túng.
成家立业|chéngjiā-lìyè|e|thành gia lập nghiệp||儿女都已经成家立业了。|Con cái đều đã thành gia lập nghiệp.
愁眉苦脸|chóuméi-kǔliǎn|e|mặt mày ủ dột|😟|他整天愁眉苦脸的。|Anh ấy suốt ngày mặt mày ủ dột.
出口成章|chūkǒu-chéngzhāng|e|xuất khẩu thành chương||他很有才华，出口成章。|Anh ấy rất tài hoa, mở miệng là thành văn.
垂头丧气|chuítóu-sàngqì|e|ủ rũ, cúi đầu nản chí|😞|输了比赛，队员们垂头丧气。|Thua trận, các cầu thủ ủ rũ.
从容不迫|cóngróng-búpò|e|ung dung bình thản||面对记者，他从容不迫。|Trước phóng viên, ông vẫn ung dung bình thản.
粗心大意|cūxīn-dàyì|e|cẩu thả, lơ đễnh||考试时千万不要粗心大意。|Đi thi tuyệt đối đừng cẩu thả.
大大咧咧|dàdaliēliē|a|xuề xòa, vô tư||她性格大大咧咧的。|Tính cô ấy xuề xòa vô tư.
大公无私|dàgōng-wúsī|e|chí công vô tư||他是一位大公无私的干部。|Ông là một cán bộ chí công vô tư.
当之无愧|dāngzhīwúkuì|e|hoàn toàn xứng đáng||他是当之无愧的英雄。|Ông là anh hùng hoàn toàn xứng đáng.
得意扬扬|déyì-yángyáng|e|dương dương tự đắc||他得意扬扬地拿出了成绩单。|Cậu ấy dương dương tự đắc lấy bảng điểm ra.
德才兼备|décái-jiānbèi|e|tài đức vẹn toàn||公司需要德才兼备的人。|Công ty cần người tài đức vẹn toàn.
丢三落四|diūsān-làsì|e|hay quên trước quên sau||爷爷年纪大了，总是丢三落四。|Ông có tuổi rồi, cứ quên trước quên sau.
废寝忘食|fèiqǐn-wàngshí|e|quên ăn quên ngủ||他废寝忘食地做研究。|Anh ấy nghiên cứu quên ăn quên ngủ.
改邪归正|gǎixié-guīzhèng|e|cải tà quy chính||他终于改邪归正，找了一份工作。|Cuối cùng anh ta cải tà quy chính, tìm được việc làm.
孤陋寡闻|gūlòu-guǎwén|e|kiến thức hạn hẹp||我孤陋寡闻，没听说过这件事。|Tôi hiểu biết hạn hẹp, chưa nghe chuyện này.
光明磊落|guāngmíng-lěiluò|e|quang minh lỗi lạc||他做事一向光明磊落。|Ông làm việc xưa nay quang minh lỗi lạc.
汗马功劳|hànmǎ-gōngláo|e|công lao hãn mã||他为公司立下了汗马功劳。|Ông đã lập công lao to lớn cho công ty.
鹤立鸡群|hèlìjīqún|e|hạc giữa bầy gà||他个子高，站在人群中鹤立鸡群。|Anh ấy cao, đứng giữa đám đông nổi bật hẳn lên.
见多识广|jiànduō-shíguǎng|e|hiểu biết rộng||爷爷去过很多国家，见多识广。|Ông từng đi nhiều nước, hiểu biết rộng.
见利忘义|jiànlì-wàngyì|e|thấy lợi quên nghĩa||见利忘义的人没有真朋友。|Kẻ thấy lợi quên nghĩa không có bạn thật.
见义勇为|jiànyì-yǒngwéi|e|thấy việc nghĩa dũng cảm làm||他见义勇为，受到了表扬。|Anh ấy dũng cảm làm việc nghĩa nên được khen.
脚踏实地|jiǎotàshídì|e|làm việc thực tế, vững vàng||做事要脚踏实地。|Làm việc phải thực tế vững vàng.
惊慌失措|jīnghuāng-shīcuò|e|hoảng hốt cuống cuồng||地震时千万不要惊慌失措。|Khi động đất tuyệt đối đừng cuống cuồng.
兢兢业业|jīngjīngyèyè|a|cần mẫn tận tụy||他几十年来工作兢兢业业。|Mấy chục năm nay ông làm việc cần mẫn tận tụy.
精疲力竭|jīngpí-lìjié|e|kiệt sức||跑完马拉松，他精疲力竭。|Chạy xong marathon, anh ấy kiệt sức.
井底之蛙|jǐngdǐzhīwā|e|ếch ngồi đáy giếng|🐸|不出去看看，就会成为井底之蛙。|Không ra ngoài xem thì sẽ thành ếch ngồi đáy giếng.
救死扶伤|jiùsǐ-fúshāng|e|cứu người chữa bệnh||救死扶伤是医生的责任。|Cứu chữa người bệnh là trách nhiệm của bác sĩ.
理直气壮|lǐzhí-qìzhuàng|e|cây ngay không sợ chết đứng, đầy lý lẽ||他理直气壮地回答了问题。|Anh ấy trả lời đầy lý lẽ, đàng hoàng.
眉开眼笑|méikāi-yǎnxiào|e|mặt mày hớn hở|😄|奶奶看见孙子就眉开眼笑。|Bà thấy cháu là mặt mày hớn hở.
面红耳赤|miànhóng-ěrchì|e|mặt đỏ tía tai|😳|两人争得面红耳赤。|Hai người cãi nhau đỏ mặt tía tai.
默默无闻|mòmò-wúwén|e|vô danh thầm lặng||他一生默默无闻地工作。|Ông cả đời làm việc thầm lặng.
目瞪口呆|mùdèng-kǒudāi|e|trố mắt há mồm|😲|大家被眼前的情景吓得目瞪口呆。|Mọi người sợ đến trố mắt há mồm trước cảnh ấy.
目中无人|mùzhōng-wúrén|e|không coi ai ra gì||他有了钱就目中无人。|Có tiền là anh ta không coi ai ra gì.
恼羞成怒|nǎoxiū-chéngnù|e|thẹn quá hóa giận||被人说中了，他恼羞成怒。|Bị nói trúng, hắn thẹn quá hóa giận.
弄虚作假|nòngxū-zuòjiǎ|e|gian dối, làm giả||考试不许弄虚作假。|Thi cử không được gian dối.
勤工俭学|qíngōng-jiǎnxué|e|vừa học vừa làm||他靠勤工俭学读完了大学。|Anh ấy vừa học vừa làm mà học xong đại học.
热泪盈眶|rèlèi-yíngkuàng|e|nước mắt lưng tròng|🥹|见到亲人，他激动得热泪盈眶。|Gặp người thân, ông xúc động nước mắt lưng tròng.
容光焕发|róngguāng-huànfā|e|mặt mày rạng rỡ||新娘今天容光焕发。|Cô dâu hôm nay mặt mày rạng rỡ.
盛气凌人|shèngqì-língrén|e|vênh váo lấn át||他说话总是盛气凌人。|Anh ta nói năng lúc nào cũng vênh váo lấn át.
受宠若惊|shòuchǒng-ruòjīng|e|được ưu ái mà ngỡ ngàng||他的热情让我受宠若惊。|Sự nhiệt tình của anh ấy khiến tôi ngỡ ngàng.
损人利己|sǔnrén-lìjǐ|e|hại người lợi mình||他从不做损人利己的事。|Anh ấy không bao giờ hại người lợi mình.
土生土长|tǔshēng-tǔzhǎng|e|sinh ra và lớn lên tại chỗ||他是土生土长的北京人。|Anh ấy là người Bắc Kinh gốc.
脱颖而出|tuōyǐng'érchū|e|nổi bật hẳn lên||她在比赛中脱颖而出。|Cô ấy nổi bật hẳn trong cuộc thi.
无动于衷|wúdòngyúzhōng|e|dửng dưng||看到孩子哭，他却无动于衷。|Thấy con khóc mà anh ta dửng dưng.
无精打采|wújīng-dǎcǎi|e|ủ rũ, uể oải|😩|他今天无精打采的。|Hôm nay anh ấy ủ rũ quá.
无所事事|wúsuǒshìshì|e|ăn không ngồi rồi||他整天无所事事。|Anh ta suốt ngày ăn không ngồi rồi.
无所作为|wúsuǒzuòwéi|e|chẳng làm nên trò trống gì||年轻人不能无所作为。|Người trẻ không thể sống mà chẳng làm nên gì.
喜出望外|xǐchūwàngwài|e|mừng ngoài mong đợi||收到礼物，她喜出望外。|Nhận được quà, cô ấy mừng ngoài mong đợi.
小心翼翼|xiǎoxīn-yìyì|e|rón rén cẩn thận||他小心翼翼地打开盒子。|Anh ấy cẩn thận mở chiếc hộp.
心安理得|xīn'ān-lǐdé|e|lương tâm thanh thản||你怎么能心安理得地花别人的钱？|Sao anh có thể thản nhiên tiêu tiền người khác?
心急如焚|xīnjí-rúfén|e|lòng như lửa đốt||孩子不见了，父母心急如焚。|Con lạc mất, bố mẹ lòng như lửa đốt.
心灵手巧|xīnlíng-shǒuqiǎo|e|khéo tay hay làm||姐姐心灵手巧，会做很多手工。|Chị khéo tay, biết làm nhiều đồ thủ công.
兴高采烈|xìnggāo-cǎiliè|e|hớn hở phấn khởi||孩子们兴高采烈地去郊游。|Bọn trẻ hớn hở đi dã ngoại.
胸有成竹|xiōngyǒuchéngzhú|e|tính sẵn trong lòng||他胸有成竹地走进了考场。|Cậu ấy đầy tự tin bước vào phòng thi.
一技之长|yíjìzhīcháng|e|một nghề trong tay||年轻人应该有一技之长。|Người trẻ nên có một nghề trong tay.
一毛不拔|yìmáo-bùbá|e|vắt cổ chày ra nước||他很有钱，却一毛不拔。|Ông ta giàu mà vắt cổ chày ra nước.
一声不吭|yìshēng-bùkēng|e|không nói một lời||他一声不吭地走了。|Anh ấy bỏ đi không nói một lời.
一事无成|yíshì-wúchéng|e|chẳng làm nên việc gì||他不想一辈子一事无成。|Anh ấy không muốn cả đời chẳng làm nên gì.
一丝不苟|yìsī-bùgǒu|e|cẩn thận tỉ mỉ||她工作一丝不苟。|Cô ấy làm việc cẩn thận tỉ mỉ.
一言不发|yìyán-bùfā|e|không thốt một lời||他坐在那里一言不发。|Anh ấy ngồi đó không thốt một lời.
晕头转向|yūntóu-zhuànxiàng|e|chóng mặt quay cuồng|😵‍💫|我忙得晕头转向。|Tôi bận tối mắt tối mũi.
朝三暮四|zhāosān-mùsì|e|sớm nắng chiều mưa||他对感情朝三暮四。|Anh ta tình cảm sớm nắng chiều mưa.
知足常乐|zhīzú-chánglè|e|biết đủ thì vui||爷爷总说，知足常乐。|Ông luôn nói biết đủ thì thường vui.
自强不息|zìqiáng-bùxī|e|không ngừng vươn lên||他虽然残疾，却自强不息。|Anh ấy tuy khuyết tật vẫn không ngừng vươn lên.
自以为是|zìyǐwéishì|e|tự cho mình là đúng||他总是自以为是，不听劝。|Anh ta luôn tự cho mình đúng, không nghe khuyên.
足智多谋|zúzhì-duōmóu|e|túc trí đa mưu||他是一位足智多谋的将军。|Ông là vị tướng túc trí đa mưu.
罪魁祸首|zuìkuí-huòshǒu|e|đầu sỏ, thủ phạm chính||污染河水的罪魁祸首是那家工厂。|Thủ phạm chính làm ô nhiễm sông là nhà máy đó.
# Thành ngữ về tình thế
悲欢离合|bēihuān-líhé|e|buồn vui tan hợp||这部小说写尽了人间的悲欢离合。|Cuốn tiểu thuyết viết hết buồn vui tan hợp của nhân gian.
必不可少|bìbùkěshǎo|e|không thể thiếu||空气和水是生命必不可少的。|Không khí và nước không thể thiếu cho sự sống.
冰山一角|bīngshān-yìjiǎo|e|phần nổi của tảng băng|🧊|我们看到的只是冰山一角。|Những gì ta thấy chỉ là phần nổi của tảng băng.
不得而知|bùdé'érzhī|e|không thể biết được||他为什么离开，我们不得而知。|Vì sao anh ấy ra đi, chúng tôi không thể biết.
不可或缺|bùkě-huòquē|e|không thể thiếu||手机已成为生活中不可或缺的工具。|Điện thoại đã thành công cụ không thể thiếu trong cuộc sống.
不相上下|bùxiāng-shàngxià|e|ngang ngửa||他们两人的水平不相上下。|Trình độ hai người họ ngang ngửa.
不言而喻|bùyán'éryù|e|không nói cũng hiểu||健康的重要性不言而喻。|Tầm quan trọng của sức khỏe không nói cũng hiểu.
不翼而飞|búyì'érfēi|e|không cánh mà bay||我桌子上的钱包不翼而飞了。|Cái ví trên bàn tôi không cánh mà bay.
称心如意|chènxīn-rúyì|e|vừa lòng đẹp ý||她找到了一份称心如意的工作。|Cô ấy tìm được công việc vừa lòng đẹp ý.
措手不及|cuòshǒu-bùjí|e|trở tay không kịp||这场大雨让人措手不及。|Trận mưa lớn này khiến người ta trở tay không kịp.
错综复杂|cuòzōng-fùzá|e|rắc rối phức tạp||这个案件错综复杂。|Vụ án này rắc rối phức tạp.
大有可为|dàyǒu-kěwéi|e|rất có triển vọng||这个行业大有可为。|Ngành này rất có triển vọng.
当务之急|dāngwùzhījí|e|việc cấp bách trước mắt||当务之急是救人。|Việc cấp bách trước mắt là cứu người.
得不偿失|débùchángshī|e|lợi bất cập hại||为了钱失去健康，得不偿失。|Vì tiền mà mất sức khỏe, lợi bất cập hại.
得天独厚|détiāndúhòu|e|được thiên nhiên ưu đãi||这里的自然条件得天独厚。|Điều kiện tự nhiên ở đây được trời ưu đãi.
峰回路转|fēnghuí-lùzhuǎn|e|quanh co chuyển biến bất ngờ||谈判峰回路转，最后成功了。|Đàm phán chuyển biến bất ngờ, cuối cùng thành công.
格格不入|gégé-búrù|e|lạc lõng, không hợp||他觉得自己跟大家格格不入。|Anh ấy thấy mình lạc lõng giữa mọi người.
供不应求|gōngbúyìngqiú|e|cung không đủ cầu||新产品供不应求。|Sản phẩm mới cung không đủ cầu.
顾名思义|gùmíng-sīyì|e|đúng như tên gọi||顾名思义，素食店不卖肉。|Đúng như tên gọi, quán chay không bán thịt.
归根到底|guīgēn-dàodǐ|e|xét đến cùng||归根到底，这是钱的问题。|Xét đến cùng, đây là vấn đề tiền.
后顾之忧|hòugùzhīyōu|e|nỗi lo phía sau||公司解决了员工的后顾之忧。|Công ty đã giải quyết nỗi lo cho nhân viên.
化险为夷|huàxiǎnwéiyí|e|biến nguy thành an||船长冷静指挥，大家化险为夷。|Thuyền trưởng bình tĩnh chỉ huy, mọi người thoát nạn.
皆大欢喜|jiēdàhuānxǐ|e|mọi người đều vui||比赛打成平局，皆大欢喜。|Trận đấu hòa, ai nấy đều vui.
锦上添花|jǐnshàng-tiānhuā|e|thêm hoa trên gấm||美妙的音乐让晚会锦上添花。|Âm nhạc tuyệt vời khiến đêm hội thêm phần đặc sắc.
可乘之机|kěchéngzhījī|e|cơ hội để lợi dụng||别给小偷可乘之机。|Đừng để kẻ trộm có cơ hội.
可想而知|kěxiǎng'érzhī|e|có thể hình dung được||他有多难过可想而知。|Anh ấy buồn thế nào thì có thể hình dung.
刻不容缓|kèbùrónghuǎn|e|không thể chậm trễ||保护环境刻不容缓。|Bảo vệ môi trường không thể chậm trễ.
苦尽甘来|kǔjìn-gānlái|e|khổ tận cam lai||辛苦了十年，他终于苦尽甘来。|Vất vả mười năm, cuối cùng anh ấy cũng hết khổ.
来龙去脉|láilóng-qùmài|e|đầu đuôi ngọn ngành||请说说这件事的来龙去脉。|Hãy kể đầu đuôi ngọn ngành việc này.
来之不易|láizhī-búyì|e|không dễ mà có||这个机会来之不易。|Cơ hội này không dễ mà có.
理所当然|lǐsuǒdāngrán|e|đương nhiên||孩子理所当然应该孝顺父母。|Con cái đương nhiên phải hiếu thảo với cha mẹ.
力不从心|lìbùcóngxīn|e|lực bất tòng tâm||年纪大了，做事常常力不从心。|Có tuổi rồi, làm gì cũng lực bất tòng tâm.
美中不足|měizhōng-bùzú|e|điều đáng tiếc duy nhất||房子很好，美中不足的是太远。|Nhà rất tốt, tiếc mỗi cái là xa quá.
难能可贵|nánnéng-kěguì|e|quý hóa hiếm có||他这么小就会照顾人，难能可贵。|Bé vậy đã biết chăm người khác, thật quý.
鹏程万里|péngchéng-wànlǐ|e|tiền đồ rộng mở||祝你毕业后鹏程万里！|Chúc bạn tốt nghiệp xong tiền đồ rộng mở!
萍水相逢|píngshuǐ-xiāngféng|e|bèo nước gặp nhau||我们萍水相逢，却成了好朋友。|Chúng tôi bèo nước gặp nhau mà thành bạn tốt.
岂有此理|qǐyǒucǐlǐ|e|lẽ nào lại thế, thật vô lý||打了人还骂人，真是岂有此理！|Đánh người còn chửi người, thật quá đáng!
恰到好处|qiàdào-hǎochù|e|vừa khéo||汤的咸淡恰到好处。|Canh mặn nhạt vừa khéo.
恰如其分|qiàrú-qífèn|e|đúng mức||他对这部作品的评价恰如其分。|Đánh giá của anh ấy về tác phẩm này rất đúng mức.
千钧一发|qiānjūn-yífà|e|ngàn cân treo sợi tóc||在千钧一发的时刻，他拉住了孩子。|Lúc ngàn cân treo sợi tóc, anh ấy kéo được đứa bé.
轻而易举|qīng'éryìjǔ|e|dễ như trở bàn tay||他轻而易举地赢了比赛。|Anh ấy thắng trận dễ như trở bàn tay.
倾家荡产|qīngjiā-dàngchǎn|e|khuynh gia bại sản||他因为赌博倾家荡产。|Ông ta khuynh gia bại sản vì cờ bạc.
取而代之|qǔ'érdàizhī|e|thay thế vào||老房子拆了，取而代之的是公园。|Nhà cũ bị dỡ, thay vào đó là công viên.
任重道远|rènzhòng-dàoyuǎn|e|trách nhiệm nặng nề, đường còn xa||保护环境任重道远。|Bảo vệ môi trường là chặng đường dài gian nan.
如愿以偿|rúyuànyǐcháng|e|được toại nguyện||他如愿以偿地当上了医生。|Anh ấy toại nguyện trở thành bác sĩ.
身不由己|shēnbùyóujǐ|e|thân bất do kỷ||我也不想加班，但身不由己。|Tôi cũng không muốn tăng ca nhưng chẳng đặng đừng.
束手无策|shùshǒu-wúcè|e|bó tay không cách||医生对这种病束手无策。|Bác sĩ bó tay với bệnh này.
水滴石穿|shuǐdī-shíchuān|e|nước chảy đá mòn||只要坚持，水滴石穿。|Chỉ cần kiên trì, nước chảy đá mòn.
水落石出|shuǐluò-shíchū|e|ra ngô ra khoai||事情终于水落石出了。|Sự việc cuối cùng cũng sáng tỏ.
水涨船高|shuǐzhǎng-chuángāo|e|nước lên thuyền lên||物价上涨，工资也水涨船高。|Giá cả tăng, lương cũng tăng theo.
顺理成章|shùnlǐ-chéngzhāng|e|hợp lẽ tự nhiên||他当队长是顺理成章的事。|Anh ấy làm đội trưởng là chuyện đương nhiên.
似是而非|sìshì-érfēi|e|tưởng đúng mà sai||这种说法似是而非。|Cách nói này nghe đúng mà sai.
天经地义|tiānjīng-dìyì|e|lẽ đương nhiên||欠债还钱，天经地义。|Nợ thì phải trả, lẽ đương nhiên.
万无一失|wànwú-yìshī|e|chắc chắn không sơ suất||为了万无一失，再检查一遍吧。|Để chắc chắn, hãy kiểm tra lại lần nữa.
无关紧要|wúguān-jǐnyào|e|không quan trọng||这些都是无关紧要的小事。|Đây đều là chuyện nhỏ không quan trọng.
无话可说|wúhuà-kěshuō|e|không còn gì để nói||证据摆在面前，他无话可说。|Chứng cứ trước mặt, anh ta hết nói được gì.
无济于事|wújìyúshì|e|chẳng ích gì||现在哭也无济于事。|Bây giờ khóc cũng chẳng ích gì.
无家可归|wújiā-kěguī|e|không nhà để về||地震使许多人无家可归。|Động đất khiến nhiều người mất nhà cửa.
无可厚非|wúkěhòufēi|e|không thể trách||他这么做也无可厚非。|Anh ấy làm vậy cũng không thể trách.
无可奈何|wúkěnàihé|e|không biết làm sao||他无可奈何地摇了摇头。|Anh ấy bất lực lắc đầu.
无能为力|wúnéngwéilì|e|không làm gì được||医生也无能为力了。|Bác sĩ cũng không làm gì được nữa.
息息相关|xīxī-xiāngguān|e|gắn bó mật thiết||环境与我们的生活息息相关。|Môi trường gắn bó mật thiết với cuộc sống.
显而易见|xiǎn'éryìjiàn|e|hiển nhiên||吸烟的坏处显而易见。|Tác hại của hút thuốc là hiển nhiên.
相辅相成|xiāngfǔ-xiāngchéng|e|bổ trợ lẫn nhau||学习和休息相辅相成。|Học và nghỉ bổ trợ lẫn nhau.
小菜一碟|xiǎocài-yìdié|e|chuyện vặt, dễ ợt||这道题对他来说小菜一碟。|Bài này với anh ấy dễ ợt.
心想事成|xīnxiǎng-shìchéng|e|cầu được ước thấy||祝你新的一年心想事成！|Chúc bạn năm mới cầu được ước thấy!
雪上加霜|xuěshàng-jiāshuāng|e|họa vô đơn chí||他刚失业又生病，真是雪上加霜。|Anh ấy vừa mất việc lại ốm, đúng là họa vô đơn chí.
一筹莫展|yìchóu-mòzhǎn|e|không có cách nào||面对困难，大家一筹莫展。|Trước khó khăn, mọi người đều bó tay.
一举两得|yìjǔ-liǎngdé|e|một công đôi việc||走路上班既锻炼又省钱，一举两得。|Đi bộ đi làm vừa rèn luyện vừa tiết kiệm, một công đôi việc.
因人而异|yīnrén'éryì|e|tùy từng người||学习方法因人而异。|Cách học tùy từng người.
优胜劣汰|yōushèng-liètài|e|ưu thắng liệt thải||市场竞争的规律是优胜劣汰。|Quy luật cạnh tranh thị trường là ưu thắng liệt thải.
约定俗成|yuēdìng-súchéng|e|ước định mà thành thói quen||很多词的用法是约定俗成的。|Cách dùng nhiều từ là do quen dùng mà thành.
在所难免|zàisuǒnánmiǎn|e|khó tránh khỏi||刚开始工作，出错在所难免。|Mới đi làm, sai sót là khó tránh.
重中之重|zhòngzhōngzhīzhòng|e|quan trọng nhất trong những việc quan trọng||安全是工作的重中之重。|An toàn là việc quan trọng nhất.
诸如此类|zhūrú-cǐlèi|e|những thứ tương tự||诸如此类的问题还有很多。|Những vấn đề tương tự còn rất nhiều.
自然而然|zìrán'érrán|e|tự nhiên mà thành||多听多说，自然而然就会了。|Nghe nhiều nói nhiều tự nhiên sẽ biết.
自相矛盾|zìxiāng-máodùn|e|tự mâu thuẫn||你的话前后自相矛盾。|Lời bạn trước sau tự mâu thuẫn.
总而言之|zǒng'éryánzhī|e|tóm lại||总而言之，健康最重要。|Tóm lại, sức khỏe là quan trọng nhất.
走投无路|zǒutóu-wúlù|e|cùng đường||他走投无路，只好回家。|Cùng đường, anh ấy đành về nhà.
# Thành ngữ về hành động
爱不释手|àibúshìshǒu|e|thích đến mức không rời tay||这本小说让我爱不释手。|Cuốn tiểu thuyết này khiến tôi không rời tay được.
半途而废|bàntú'érfèi|e|bỏ dở giữa chừng||学外语最怕半途而废。|Học ngoại ngữ sợ nhất là bỏ dở giữa chừng.
半信半疑|bànxìn-bànyí|e|nửa tin nửa ngờ||听了他的解释，我还是半信半疑。|Nghe anh ấy giải thích, tôi vẫn nửa tin nửa ngờ.
不耻下问|bùchǐ-xiàwèn|e|không ngại hỏi người dưới||他虽然是专家，却不耻下问。|Dù là chuyên gia, ông vẫn không ngại hỏi người dưới.
不辞而别|bùcí'érbié|e|ra đi không từ biệt||他昨天不辞而别，大家都很担心。|Hôm qua anh ấy bỏ đi không từ biệt, ai cũng lo.
不假思索|bùjiǎ-sīsuǒ|e|không cần nghĩ ngợi||他不假思索地回答了问题。|Anh ấy trả lời ngay không cần nghĩ.
不了了之|bùliǎo-liǎozhī|e|bỏ lửng, không giải quyết gì||这件事最后不了了之。|Chuyện này cuối cùng bị bỏ lửng.
不厌其烦|búyàn-qífán|e|không quản phiền hà||老师不厌其烦地给我们讲解。|Thầy không quản phiền hà giảng giải cho chúng tôi.
不以为然|bùyǐwéirán|e|không cho là đúng, xem thường||听了我的话，他一脸不以为然。|Nghe tôi nói, mặt anh ấy tỏ vẻ không tán thành.
不由自主|bùyóuzìzhǔ|e|không tự chủ được||音乐一响，他不由自主地跳起来。|Nhạc vang lên, anh ấy không tự chủ được mà nhảy múa.
不约而同|bùyuē'értóng|e|không hẹn mà cùng||大家不约而同地笑了起来。|Mọi người không hẹn mà cùng bật cười.
持之以恒|chízhī-yǐhéng|e|kiên trì bền bỉ||锻炼身体需要持之以恒。|Rèn luyện thân thể cần kiên trì bền bỉ.
大惊小怪|dàjīng-xiǎoguài|e|chuyện bé xé ra to||这很正常，别大惊小怪。|Chuyện này bình thường, đừng làm quá lên.
当机立断|dāngjī-lìduàn|e|quyết đoán ngay||情况紧急，队长当机立断。|Tình hình khẩn cấp, đội trưởng quyết đoán ngay.
得心应手|déxīn-yìngshǒu|e|thành thạo, thuận tay||这份工作他做得得心应手。|Công việc này anh ấy làm rất thuận tay.
颠倒黑白|diāndǎo-hēibái|e|đổi trắng thay đen||你这是颠倒黑白！|Anh đang đổi trắng thay đen!
东奔西走|dōngbēn-xīzǒu|e|chạy ngược chạy xuôi||他为了找工作东奔西走。|Anh ấy chạy ngược chạy xuôi tìm việc.
东张西望|dōngzhāng-xīwàng|e|ngó đông ngó tây|👀|考试时不要东张西望。|Khi thi đừng ngó đông ngó tây.
断章取义|duànzhāng-qǔyì|e|cắt câu lấy nghĩa||记者断章取义，误解了他的话。|Phóng viên cắt câu lấy nghĩa, hiểu sai lời ông.
对牛弹琴|duìniú-tánqín|e|đàn gảy tai trâu||跟他讲艺术，简直是对牛弹琴。|Nói nghệ thuật với anh ta đúng là đàn gảy tai trâu.
对症下药|duìzhèng-xiàyào|e|bốc thuốc đúng bệnh||解决问题要对症下药。|Giải quyết vấn đề phải đúng bệnh bốc thuốc.
发扬光大|fāyáng-guāngdà|e|phát huy rạng rỡ||年轻人要把传统文化发扬光大。|Người trẻ phải phát huy rạng rỡ văn hóa truyền thống.
翻来覆去|fānlái-fùqù|e|trằn trọc; lặp đi lặp lại||他翻来覆去睡不着。|Anh ấy trằn trọc không ngủ được.
风餐露宿|fēngcān-lùsù|e|màn trời chiếu đất||探险队员们一路风餐露宿。|Đội thám hiểm suốt đường màn trời chiếu đất.
风雨无阻|fēngyǔ-wúzǔ|e|bất kể mưa gió||他每天跑步，风雨无阻。|Ngày nào anh ấy cũng chạy bộ, bất kể mưa gió.
各抒己见|gèshū-jǐjiàn|e|ai nấy bày tỏ ý kiến||会上大家各抒己见。|Trong cuộc họp ai cũng nêu ý kiến riêng.
顾全大局|gùquán-dàjú|e|vì đại cục||他顾全大局，放弃了个人利益。|Anh ấy vì đại cục, bỏ lợi ích cá nhân.
刮目相看|guāmù-xiāngkàn|e|nhìn bằng con mắt khác||他的进步让人刮目相看。|Tiến bộ của cậu ấy khiến người ta nhìn bằng con mắt khác.
胡思乱想|húsī-luànxiǎng|e|nghĩ ngợi lung tung||早一点儿睡觉吧，别胡思乱想了。|Ngủ sớm đi, đừng nghĩ linh tinh nữa.
画龙点睛|huàlóng-diǎnjīng|e|vẽ rồng điểm mắt||文章的最后一句起到了画龙点睛的作用。|Câu cuối bài văn có tác dụng vẽ rồng điểm mắt.
画蛇添足|huàshé-tiānzú|e|vẽ rắn thêm chân||这一段是多余的，有点儿画蛇添足。|Đoạn này thừa, hơi giống vẽ rắn thêm chân.
恍然大悟|huǎngrán-dàwù|e|chợt vỡ lẽ|💡|听了他的解释，我恍然大悟。|Nghe anh ấy giải thích, tôi chợt vỡ lẽ.
急功近利|jígōng-jìnlì|e|ham lợi trước mắt||做教育不能急功近利。|Làm giáo dục không được ham lợi trước mắt.
急于求成|jíyú-qiúchéng|e|nóng vội muốn thành công||学语言不能急于求成。|Học ngôn ngữ không thể nóng vội.
急中生智|jízhōng-shēngzhì|e|cái khó ló cái khôn||他急中生智，想出了办法。|Lúc nguy cấp anh ấy lóe lên cách giải quyết.
集思广益|jísī-guǎngyì|e|tập hợp trí tuệ mọi người||开会就是为了集思广益。|Họp là để tập hợp ý kiến mọi người.
交头接耳|jiāotóu-jiē'ěr|e|ghé tai thì thầm||考试时不许交头接耳。|Khi thi không được ghé tai nói chuyện.
节衣缩食|jiéyī-suōshí|e|thắt lưng buộc bụng||父母节衣缩食供他上大学。|Bố mẹ thắt lưng buộc bụng nuôi anh ấy học đại học.
竭尽全力|jiéjìn-quánlì|e|dốc hết sức||医生竭尽全力抢救病人。|Bác sĩ dốc hết sức cứu bệnh nhân.
精打细算|jīngdǎ-xìsuàn|e|tính toán chi li||妈妈过日子精打细算。|Mẹ chi tiêu tính toán chi li.
精益求精|jīngyìqiújīng|e|đã tốt càng muốn tốt hơn||他对技术精益求精。|Ông luôn trau chuốt kỹ thuật tốt hơn nữa.
敬而远之|jìng'éryuǎnzhī|e|kính nhi viễn chi||他脾气太坏，大家对他敬而远之。|Tính anh ta xấu quá, ai cũng giữ khoảng cách.
居安思危|jū'ān-sīwēi|e|lúc yên nghĩ đến lúc nguy||我们要懂得居安思危。|Chúng ta phải biết lo xa khi bình yên.
举棋不定|jǔqí-búdìng|e|do dự không quyết||选哪所大学，他举棋不定。|Chọn đại học nào, cậu ấy còn do dự.
举一反三|jǔyī-fǎnsān|e|học một biết ba||学习要学会举一反三。|Học phải biết học một suy ra ba.
聚精会神|jùjīng-huìshén|e|tập trung tinh thần||同学们聚精会神地听课。|Các bạn chăm chú nghe giảng.
侃侃而谈|kǎnkǎn'értán|e|nói năng đĩnh đạc||面对记者，她侃侃而谈。|Trước phóng viên, cô ấy nói năng đĩnh đạc.
刻舟求剑|kèzhōu-qiújiàn|e|khắc thuyền tìm gươm, máy móc||情况变了，不能刻舟求剑。|Tình hình thay đổi rồi, không thể máy móc theo cách cũ.
夸夸其谈|kuākuā-qítán|e|khua môi múa mép||他只会夸夸其谈，不会做事。|Anh ta chỉ giỏi khua môi múa mép, không biết làm.
狼吞虎咽|lángtūn-hǔyàn|e|ăn ngấu nghiến||他饿坏了，狼吞虎咽地吃起来。|Anh ấy đói quá, ăn ngấu nghiến.
乐此不疲|lècǐ-bùpí|e|làm mãi không chán||他每天练字，乐此不疲。|Ngày nào ông cũng luyện chữ mà không chán.
礼尚往来|lǐshàngwǎnglái|e|có đi có lại||中国人讲究礼尚往来。|Người Trung Quốc coi trọng có đi có lại.
力所能及|lìsuǒnéngjí|e|trong khả năng||孩子可以做些力所能及的家务。|Trẻ có thể làm việc nhà vừa sức.
恋恋不舍|liànliàn-bùshě|e|lưu luyến không rời||孩子恋恋不舍地离开了乐园。|Đứa bé lưu luyến rời công viên.
灵机一动|língjī-yídòng|e|chợt nảy ý hay||他灵机一动，想出了好主意。|Anh ấy chợt nảy ra ý hay.
埋头苦干|máitóu-kǔgàn|e|vùi đầu làm việc||他从不多说，只是埋头苦干。|Anh ấy không nói nhiều, chỉ vùi đầu làm.
面面俱到|miànmiàn-jùdào|e|chu toàn mọi mặt||一篇文章不可能面面俱到。|Một bài viết không thể nói đủ mọi mặt.
目不转睛|mùbùzhuǎnjīng|e|nhìn không chớp mắt||他目不转睛地盯着屏幕。|Anh ấy nhìn chằm chằm màn hình không chớp mắt.
南辕北辙|nányuán-běizhé|e|hành động trái mục đích||这样做跟你的目标南辕北辙。|Làm thế trái hẳn mục tiêu của bạn.
念念不忘|niànniàn-búwàng|e|nhớ mãi không quên||他对家乡的小吃念念不忘。|Anh ấy nhớ mãi món ăn vặt quê nhà.
迫不及待|pòbùjídài|e|nóng lòng không chờ nổi||孩子迫不及待地打开了礼物。|Đứa bé nóng lòng mở quà.
七嘴八舌|qīzuǐ-bāshé|e|mồm năm miệng mười||大家七嘴八舌地讨论起来。|Mọi người mồm năm miệng mười bàn tán.
齐心协力|qíxīn-xiélì|e|đồng tâm hiệp lực||大家齐心协力完成了任务。|Mọi người đồng tâm hiệp lực hoàn thành nhiệm vụ.
千方百计|qiānfāng-bǎijì|e|trăm phương nghìn kế||他千方百计地找到了那本书。|Anh ấy tìm đủ mọi cách mới có cuốn sách đó.
前赴后继|qiánfù-hòujì|e|lớp trước ngã lớp sau tiến||战士们前赴后继，勇敢作战。|Các chiến sĩ lớp lớp xông lên, dũng cảm chiến đấu.
潜移默化|qiányí-mòhuà|e|ảnh hưởng ngấm dần||父母的言行潜移默化地影响着孩子。|Lời nói việc làm của cha mẹ ngấm dần vào con.
锲而不舍|qiè'érbùshě|e|kiên trì không bỏ||他锲而不舍地寻找真相。|Anh ấy kiên trì tìm sự thật.
情不自禁|qíngbúzìjīn|e|không kìm được lòng||听到音乐，她情不自禁地跳起舞来。|Nghe nhạc, cô ấy không kìm được mà nhảy múa.
求同存异|qiútóng-cúnyì|e|cầu đồng tồn dị||谈判双方应该求同存异。|Hai bên đàm phán nên cầu đồng tồn dị.
全力以赴|quánlìyǐfù|e|dốc toàn lực||这次比赛我会全力以赴。|Trận này tôi sẽ dốc toàn lực.
全心全意|quánxīn-quányì|e|hết lòng hết dạ||他全心全意为病人服务。|Ông hết lòng phục vụ bệnh nhân.
三番五次|sānfān-wǔcì|e|năm lần bảy lượt||他三番五次来找我帮忙。|Anh ấy năm lần bảy lượt đến nhờ tôi giúp.
实事求是|shíshì-qiúshì|e|thực sự cầu thị||写报告要实事求是。|Viết báo cáo phải đúng sự thật.
守株待兔|shǒuzhū-dàitù|e|ôm cây đợi thỏ|🐇|机会要自己找，不能守株待兔。|Cơ hội phải tự tìm, không thể ôm cây đợi thỏ.
顺其自然|shùnqízìrán|e|thuận theo tự nhiên||感情的事要顺其自然。|Chuyện tình cảm cứ để tự nhiên.
思前想后|sīqián-xiǎnghòu|e|nghĩ trước nghĩ sau||他思前想后，决定辞职。|Nghĩ trước nghĩ sau, anh ấy quyết định từ chức.
肆无忌惮|sìwú-jìdàn|e|ngang nhiên không kiêng nể||他们肆无忌惮地破坏环境。|Họ ngang nhiên phá hoại môi trường.
随心所欲|suíxīnsuǒyù|e|muốn gì làm nấy||自由不等于随心所欲。|Tự do không có nghĩa là muốn gì làm nấy.
所作所为|suǒzuò-suǒwéi|e|những việc đã làm||他的所作所为让人失望。|Những việc anh ta làm khiến người ta thất vọng.
讨价还价|tǎojià-huánjià|e|mặc cả||妈妈很会讨价还价。|Mẹ rất giỏi mặc cả.
提心吊胆|tíxīn-diàodǎn|e|nơm nớp lo sợ||他整天提心吊胆地过日子。|Ông sống nơm nớp lo sợ cả ngày.
同舟共济|tóngzhōu-gòngjì|e|cùng hội cùng thuyền||困难时期，大家要同舟共济。|Lúc khó khăn mọi người phải cùng nhau vượt qua.
吞吞吐吐|tūntūntǔtǔ|a|ấp a ấp úng||你想说什么就说，别吞吞吐吐。|Muốn nói gì thì nói, đừng ấp a ấp úng.
脱口而出|tuōkǒu'érchū|e|buột miệng nói ra||他还没想好，答案就脱口而出了。|Chưa kịp nghĩ kỹ, câu trả lời đã buột ra khỏi miệng.
亡羊补牢|wángyáng-bǔláo|e|mất bò mới lo làm chuồng, sửa vẫn chưa muộn||现在改正，亡羊补牢还不晚。|Bây giờ sửa, muộn còn hơn không.
相提并论|xiāngtí-bìnglùn|e|đánh đồng||这两件事不能相提并论。|Hai việc này không thể đánh đồng.
想方设法|xiǎngfāng-shèfǎ|e|tìm đủ mọi cách||他想方设法帮我找工作。|Anh ấy tìm đủ cách giúp tôi kiếm việc.
心甘情愿|xīngān-qíngyuàn|e|cam tâm tình nguyện||他心甘情愿为她付出一切。|Anh ấy cam tâm tình nguyện hy sinh tất cả vì cô.
袖手旁观|xiùshǒu-pángguān|e|khoanh tay đứng nhìn||朋友有难，我不能袖手旁观。|Bạn gặp nạn, tôi không thể khoanh tay đứng nhìn.
循序渐进|xúnxù-jiànjìn|e|tuần tự từng bước||学习要循序渐进。|Học phải tuần tự từng bước.
揠苗助长|yàmiáo-zhùzhǎng|e|nhổ mạ cho mau lớn, dục tốc bất đạt||教育孩子不能揠苗助长。|Dạy con không được nóng vội nhổ mạ cho mau lớn.
掩耳盗铃|yǎn'ěr-dàolíng|e|bịt tai trộm chuông, tự lừa mình||这种做法简直是掩耳盗铃。|Cách làm này đúng là tự lừa mình.
夜以继日|yèyǐjìrì|e|ngày đêm không nghỉ||工人们夜以继日地修路。|Công nhân ngày đêm sửa đường.
一概而论|yígài'érlùn|e|vơ đũa cả nắm||每个人情况不同，不能一概而论。|Mỗi người mỗi khác, không thể vơ đũa cả nắm.
一鼓作气|yìgǔ-zuòqì|e|một mạch, thừa thắng xông lên||他们一鼓作气爬上了山顶。|Họ một mạch leo lên đỉnh núi.
一举一动|yìjǔ-yídòng|e|nhất cử nhất động||孩子模仿父母的一举一动。|Con bắt chước nhất cử nhất động của cha mẹ.
一心一意|yìxīn-yíyì|e|một lòng một dạ||他一心一意地照顾妻子。|Anh ấy một lòng một dạ chăm vợ.
一言一行|yìyán-yìxíng|e|từng lời nói việc làm||老师的一言一行影响着学生。|Từng lời nói việc làm của thầy ảnh hưởng học trò.
一针见血|yìzhēn-jiànxiě|e|nói trúng tim đen||他的批评一针见血。|Lời phê bình của anh ấy trúng tim đen.
依依不舍|yīyī-bùshě|e|bịn rịn không nỡ rời||同学们依依不舍地道别。|Các bạn bịn rịn chia tay.
以身作则|yǐshēn-zuòzé|e|lấy mình làm gương||父母应该以身作则。|Cha mẹ phải lấy mình làm gương.
异口同声|yìkǒu-tóngshēng|e|đồng thanh||大家异口同声地说：“好！”|Mọi người đồng thanh nói: "Được!"
异想天开|yìxiǎng-tiānkāi|e|nghĩ viển vông||不努力就想成功，真是异想天开。|Không cố mà muốn thành công, thật viển vông.
因地制宜|yīndì-zhìyí|e|tùy nơi mà làm cho hợp||发展农业要因地制宜。|Phát triển nông nghiệp phải tùy vùng.
引经据典|yǐnjīng-jùdiǎn|e|trích dẫn kinh điển||他讲话总爱引经据典。|Ông nói chuyện hay trích dẫn kinh điển.
勇往直前|yǒngwǎng-zhíqián|e|dũng cảm tiến lên||不管多难，我们都要勇往直前。|Dù khó đến đâu, ta cũng phải dũng cảm tiến lên.
犹豫不决|yóuyù-bùjué|e|do dự không quyết||机会来了，不要犹豫不决。|Cơ hội đến rồi, đừng do dự.
有的放矢|yǒudì-fàngshǐ|e|bắn tên có đích, nhắm đúng mục tiêu||批评要有的放矢。|Phê bình phải nhắm đúng chỗ.
愚公移山|yúgōng-yíshān|e|Ngu Công dời núi, bền chí ắt thành||我们要有愚公移山的精神。|Ta phải có tinh thần Ngu Công dời núi.
与时俱进|yǔshí-jùjìn|e|tiến cùng thời đại||教育方法也要与时俱进。|Phương pháp giáo dục cũng phải tiến cùng thời đại.
运筹帷幄|yùnchóu-wéiwò|e|bày mưu tính kế||将军运筹帷幄，取得了胜利。|Tướng quân bày mưu tính kế, giành thắng lợi.
再接再厉|zàijiē-zàilì|e|tiếp tục cố gắng||希望你们再接再厉，取得更大进步。|Mong các em tiếp tục cố gắng, tiến bộ hơn nữa.
赞不绝口|zànbùjuékǒu|e|khen không ngớt|👏|客人对她做的菜赞不绝口。|Khách khen món cô ấy nấu không ngớt.
斩钉截铁|zhǎndīng-jiétiě|e|chắc như đinh đóng cột||他斩钉截铁地说：“不行！”|Anh ấy dứt khoát nói: "Không được!"
针锋相对|zhēnfēng-xiāngduì|e|đối chọi gay gắt||双方在会上针锋相对。|Hai bên đối chọi gay gắt trong cuộc họp.
争分夺秒|zhēngfēn-duómiǎo|e|tranh thủ từng giây||医生争分夺秒地抢救病人。|Bác sĩ tranh thủ từng giây cứu bệnh nhân.
争先恐后|zhēngxiān-kǒnghòu|e|tranh nhau||孩子们争先恐后地回答问题。|Bọn trẻ tranh nhau trả lời.
纸上谈兵|zhǐshàng-tánbīng|e|bàn việc binh trên giấy||没有经验，只能是纸上谈兵。|Không có kinh nghiệm thì chỉ là lý thuyết suông.
指手画脚|zhǐshǒu-huàjiǎo|e|khoa tay múa chân, chỉ trỏ ra lệnh||别总对别人指手画脚。|Đừng cứ chỉ tay năm ngón người khác.
自力更生|zìlì-gēngshēng|e|tự lực cánh sinh||他们自力更生，建起了新家园。|Họ tự lực cánh sinh, xây nên quê hương mới.
左顾右盼|zuǒgù-yòupàn|e|ngó trái ngó phải||过马路时别左顾右盼地玩手机。|Qua đường đừng vừa ngó nghiêng vừa nghịch điện thoại.
# Thành ngữ tả cảnh và mức độ
包罗万象|bāoluó-wànxiàng|e|bao la vạn tượng, đủ mọi thứ||这本书的内容包罗万象。|Nội dung quyển sách này bao quát mọi thứ.
暴风骤雨|bàofēng-zhòuyǔ|e|mưa to gió lớn||昨天晚上下了一场暴风骤雨。|Tối qua có một trận mưa to gió lớn.
比比皆是|bǐbǐ-jiēshì|e|đâu đâu cũng có||这种现象如今比比皆是。|Hiện tượng này ngày nay đâu đâu cũng có.
变幻莫测|biànhuàn-mòcè|e|biến ảo khôn lường||山里的天气变幻莫测。|Thời tiết trên núi biến ảo khôn lường.
别具匠心|biéjù-jiàngxīn|e|độc đáo tinh tế, có dụng công riêng||这座园林的设计别具匠心。|Thiết kế khu vườn này rất độc đáo tinh tế.
冰天雪地|bīngtiān-xuědì|e|trời băng đất tuyết|❄️|他们在冰天雪地里工作。|Họ làm việc giữa trời băng đất tuyết.
博大精深|bódà-jīngshēn|e|uyên bác, sâu rộng||中国的茶文化博大精深。|Văn hóa trà Trung Quốc vô cùng sâu rộng.
不可思议|bùkě-sīyì|e|không thể tin nổi|😲|他三天就学会了，真是不可思议。|Anh ấy ba ngày đã học xong, thật không thể tin nổi.
不亦乐乎|búyìlèhū|e|(vui, bận) hết cỡ||孩子们玩得不亦乐乎。|Bọn trẻ chơi vui hết cỡ.
不折不扣|bùzhé-búkòu|e|trọn vẹn, đích thực||他是个不折不扣的球迷。|Anh ấy là một fan bóng đá đích thực.
不知不觉|bùzhī-bùjué|e|không hay không biết||不知不觉，我来中国已经三年了。|Thấm thoắt tôi đến Trung Quốc đã ba năm.
层出不穷|céngchū-bùqióng|e|xuất hiện không ngừng||网上的新词层出不穷。|Từ mới trên mạng xuất hiện không ngừng.
成群结队|chéngqún-jiéduì|e|kéo đàn kéo lũ||孩子们成群结队地去上学。|Bọn trẻ từng tốp từng đoàn đi học.
出人意料|chūrényìliào|e|ngoài dự đoán||比赛结果出人意料。|Kết quả trận đấu ngoài dự đoán.
触目惊心|chùmù-jīngxīn|e|kinh tâm động phách, nhìn mà giật mình||污染的情况触目惊心。|Tình trạng ô nhiễm nhìn mà giật mình.
川流不息|chuānliú-bùxī|e|nườm nượp không ngớt||街上的车辆川流不息。|Xe cộ trên phố nườm nượp không ngớt.
此起彼伏|cǐqǐ-bǐfú|e|lúc lên lúc xuống, nối tiếp nhau||操场上的笑声此起彼伏。|Tiếng cười trên sân nối tiếp nhau không dứt.
大街小巷|dàjiē-xiǎoxiàng|e|khắp phố lớn ngõ nhỏ||这首歌传遍了大街小巷。|Bài hát này lan khắp phố lớn ngõ nhỏ.
大名鼎鼎|dàmíng-dǐngdǐng|e|lừng lẫy tiếng tăm||他就是大名鼎鼎的作家李先生。|Ông chính là nhà văn lừng danh họ Lý.
大同小异|dàtóng-xiǎoyì|e|na ná nhau||这两种手机大同小异。|Hai loại điện thoại này na ná nhau.
迭起|diéqǐ|v|dâng lên liên tiếp||晚会高潮迭起，十分精彩。|Đêm hội cao trào liên tiếp, vô cùng đặc sắc.
独一无二|dúyī-wú'èr|e|độc nhất vô nhị||每个人都是独一无二的。|Mỗi người đều là độc nhất vô nhị.
耳目一新|ěrmù-yìxīn|e|mới mẻ lạ mắt||这次演出让观众耳目一新。|Buổi diễn này khiến khán giả thấy mới mẻ.
耳熟能详|ěrshú-néngxiáng|e|quen thuộc nằm lòng||这是一个耳熟能详的故事。|Đây là câu chuyện ai cũng thuộc.
翻天覆地|fāntiān-fùdì|e|long trời lở đất||家乡发生了翻天覆地的变化。|Quê hương thay đổi long trời lở đất.
沸沸扬扬|fèifèiyángyáng|e|xôn xao bàn tán||这件事在公司传得沸沸扬扬。|Chuyện này đồn xôn xao khắp công ty.
风吹雨打|fēngchuī-yǔdǎ|e|mưa dập gió vùi||这棵树经过多年风吹雨打，依然挺立。|Cây này qua bao năm mưa gió vẫn đứng thẳng.
风和日丽|fēnghé-rìlì|e|gió mát trời trong|🌤️|今天风和日丽，适合出游。|Hôm nay gió mát trời trong, hợp đi chơi.
风土人情|fēngtǔ-rénqíng|e|phong thổ nhân tình||我想了解当地的风土人情。|Tôi muốn tìm hiểu phong tục con người nơi này.
凤毛麟角|fèngmáo-línjiǎo|e|hiếm như lá mùa thu||这样的人才如凤毛麟角。|Nhân tài như vậy hiếm như lá mùa thu.
根深蒂固|gēnshēn-dìgù|e|ăn sâu bén rễ||这种观念在他心里根深蒂固。|Quan niệm này ăn sâu trong lòng ông.
古今中外|gǔjīn-zhōngwài|e|xưa nay trong ngoài nước||他读过许多古今中外的名著。|Ông đã đọc nhiều danh tác đông tây kim cổ.
骇人听闻|hàiréntīngwén|e|nghe mà rợn người||这起案件骇人听闻。|Vụ án này nghe mà rợn người.
哄堂大笑|hōngtáng-dàxiào|e|cả phòng cười ầm|🤣|他的笑话让大家哄堂大笑。|Chuyện cười của anh ấy làm cả phòng cười ầm.
忽冷忽热|hūlěng-hūrè|e|lúc nóng lúc lạnh||最近天气忽冷忽热，很容易感冒。|Dạo này trời lúc nóng lúc lạnh, rất dễ cảm.
欢声笑语|huānshēng-xiàoyǔ|e|tiếng cười nói rộn ràng||教室里充满了欢声笑语。|Lớp học rộn ràng tiếng cười nói.
焕然一新|huànrán-yìxīn|e|mới mẻ hẳn lên||装修以后，屋子焕然一新。|Sửa xong, căn nhà mới hẳn ra.
绘声绘色|huìshēng-huìsè|e|sinh động như thật||爷爷绘声绘色地讲着故事。|Ông kể chuyện sinh động như thật.
或多或少|huòduō-huòshǎo|e|ít nhiều||每个人或多或少都有压力。|Ai ít nhiều cũng có áp lực.
记忆犹新|jìyì-yóuxīn|e|còn nhớ như in||那次见面我记忆犹新。|Lần gặp đó tôi còn nhớ như in.
家喻户晓|jiāyù-hùxiǎo|e|nhà nhà đều biết||这个故事家喻户晓。|Câu chuyện này nhà nhà đều biết.
见仁见智|jiànrén-jiànzhì|e|mỗi người một cách nhìn||这个问题见仁见智，没有标准答案。|Vấn đề này mỗi người một ý, không có đáp án chuẩn.
接二连三|jiē'èr-liánsān|e|hết cái này đến cái khác||公司接二连三地出问题。|Công ty liên tiếp gặp chuyện.
截然不同|jiérán-bùtóng|e|hoàn toàn khác nhau||姐妹俩的性格截然不同。|Tính cách hai chị em hoàn toàn khác nhau.
津津有味|jīnjīn-yǒuwèi|e|say sưa, ngon lành||孩子们听得津津有味。|Bọn trẻ nghe say sưa.
经久不息|jīngjiǔ-bùxī|e|kéo dài không dứt||台下掌声经久不息。|Dưới khán đài tiếng vỗ tay kéo dài không dứt.
惊天动地|jīngtiān-dòngdì|e|kinh thiên động địa||他想做一番惊天动地的大事。|Anh ấy muốn làm việc lớn kinh thiên động địa.
惊心动魄|jīngxīn-dòngpò|e|kinh tâm động phách||他讲述了那次惊心动魄的经历。|Anh ấy kể lại trải nghiệm kinh hoàng đó.
精彩纷呈|jīngcǎi-fēnchéng|e|muôn màu đặc sắc||今天晚上的节目精彩纷呈。|Chương trình tối nay muôn màu đặc sắc.
居高不下|jūgāo bú xià|e|cao mãi không giảm||大城市的房价居高不下。|Giá nhà ở thành phố lớn cao mãi không giảm.
举世瞩目|jǔshì-zhǔmù|e|cả thế giới chú ý||中国取得了举世瞩目的成就。|Trung Quốc đạt thành tựu cả thế giới chú ý.
举足轻重|jǔzú-qīngzhòng|e|có vai trò quyết định||他在公司里举足轻重。|Ông có vai trò quyết định trong công ty.
开天辟地|kāitiān-pìdì|e|khai thiên lập địa||这是开天辟地头一回。|Đây là lần đầu tiên từ khi khai thiên lập địa.
扣人心弦|kòurénxīnxián|e|hồi hộp, cuốn hút||这场比赛扣人心弦。|Trận đấu này hồi hộp nghẹt thở.
哭笑不得|kūxiào-bùdé|e|dở khóc dở cười||孩子的回答让我哭笑不得。|Câu trả lời của đứa bé khiến tôi dở khóc dở cười.
寥寥无几|liáoliáo-wújǐ|e|lác đác chẳng mấy||雨天来的客人寥寥无几。|Ngày mưa khách đến lác đác chẳng mấy.
乱七八糟|luànqībāzāo|e|lộn xộn lung tung||他的房间乱七八糟的。|Phòng cậu ấy lộn xộn lung tung.
络绎不绝|luòyì-bùjué|e|nườm nượp không dứt||来参观的人络绎不绝。|Người đến tham quan nườm nượp không dứt.
没完没了|méiwán-méiliǎo|e|không dứt||他没完没了地说自己的事。|Anh ta nói mãi không dứt chuyện của mình.
梦寐以求|mèngmèiyǐqiú|e|hằng mơ ước||他得到了梦寐以求的工作。|Anh ấy có được công việc hằng mơ ước.
面目全非|miànmù-quánfēi|e|khác hẳn, không nhận ra||地震后，小镇变得面目全非。|Sau động đất, thị trấn không còn nhận ra.
名副其实|míngfùqíshí|e|danh xứng với thực||他是名副其实的冠军。|Anh ấy là nhà vô địch danh xứng với thực.
莫名其妙|mòmíngqímiào|e|khó hiểu, vô duyên vô cớ||他莫名其妙地发起火来。|Anh ta tự nhiên nổi nóng vô cớ.
耐人寻味|nàirénxúnwèi|e|đáng suy ngẫm||电影的结尾耐人寻味。|Đoạn kết phim đáng suy ngẫm.
难以置信|nányǐ-zhìxìn|e|khó tin||这个结果让人难以置信。|Kết quả này thật khó tin.
扑面而来|pūmiàn'érlái|e|ập vào mặt||打开窗，花香扑面而来。|Mở cửa sổ, hương hoa ập vào mặt.
千变万化|qiānbiàn-wànhuà|e|thiên biến vạn hóa||天上的云千变万化。|Mây trên trời thiên biến vạn hóa.
千军万马|qiānjūn-wànmǎ|e|thiên quân vạn mã||千军万马奔向战场。|Thiên binh vạn mã lao ra chiến trường.
千姿百态|qiānzī-bǎitài|e|muôn hình muôn vẻ||这里的石头千姿百态。|Đá ở đây muôn hình muôn vẻ.
前所未有|qiánsuǒwèiyǒu|e|chưa từng có||这是前所未有的机会。|Đây là cơ hội chưa từng có.
前无古人|qiánwúgǔrén|e|xưa chưa từng có||他的成就可以说前无古人。|Thành tựu của ông có thể nói xưa chưa ai có.
琴棋书画|qín-qí-shū-huà|e|cầm kỳ thi họa||她从小学习琴棋书画。|Cô ấy từ nhỏ học cầm kỳ thi họa.
日复一日|rìfùyírì|e|ngày này qua ngày khác||他日复一日地练习钢琴。|Anh ấy luyện piano ngày này qua ngày khác.
日新月异|rìxīn-yuèyì|e|đổi mới từng ngày||科技的发展日新月异。|Khoa học công nghệ đổi mới từng ngày.
如痴如醉|rúchī-rúzuì|e|say sưa ngây ngất||观众听得如痴如醉。|Khán giả nghe say sưa ngây ngất.
深情厚谊|shēnqíng-hòuyì|e|tình sâu nghĩa nặng||我们不会忘记你们的深情厚谊。|Chúng tôi sẽ không quên tình sâu nghĩa nặng của các bạn.
深入人心|shēnrù-rénxīn|e|đi sâu vào lòng người||环保的观念已经深入人心。|Quan niệm bảo vệ môi trường đã đi sâu vào lòng người.
时好时坏|shíhǎo-shíhuài|e|lúc tốt lúc xấu||他的病情时好时坏。|Bệnh tình ông lúc đỡ lúc nặng.
史无前例|shǐwúqiánlì|e|chưa từng có trong lịch sử||这是一次史无前例的改革。|Đây là cuộc cải cách chưa từng có trong lịch sử.
势不可当|shìbùkědāng|e|thế không gì cản nổi||他们一路取胜，势不可当。|Họ thắng liên tục, không gì cản nổi.
受益匪浅|shòuyì-fěiqiǎn|e|được lợi không nhỏ||听了您的课，我受益匪浅。|Nghe bài giảng của thầy, tôi học được rất nhiều.
数一数二|shǔyī-shǔ'èr|e|nhất nhì||他的成绩在班里数一数二。|Thành tích cậu ấy nhất nhì lớp.
司空见惯|sīkōng-jiànguàn|e|quen thấy như cơm bữa||这种事在大城市司空见惯。|Chuyện này ở thành phố lớn thấy như cơm bữa.
四面八方|sìmiàn-bāfāng|e|bốn phương tám hướng||人们从四面八方赶来。|Người ta từ khắp nơi đổ về.
四通八达|sìtōng-bādá|e|thông suốt mọi ngả||这里的公路四通八达。|Đường sá ở đây thông suốt mọi ngả.
似曾相识|sìcéng-xiāngshí|e|ngờ ngợ đã từng quen||这个地方给我似曾相识的感觉。|Nơi này cho tôi cảm giác ngờ ngợ từng quen.
素不相识|sùbùxiāngshí|e|chưa từng quen biết||一个素不相识的人帮助了我。|Một người chưa từng quen đã giúp tôi.
随处可见|suíchù kě jiàn|e|đâu cũng thấy||在这座城市，自行车随处可见。|Ở thành phố này đâu cũng thấy xe đạp.
随时随地|suíshí-suídì|e|mọi lúc mọi nơi||有了手机，随时随地都能学习。|Có điện thoại, có thể học mọi lúc mọi nơi.
滔滔不绝|tāotāo-bùjué|e|thao thao bất tuyệt||他滔滔不绝地讲了两个小时。|Anh ấy thao thao bất tuyệt hai tiếng liền.
天长地久|tiāncháng-dìjiǔ|e|thiên trường địa cửu||祝你们的爱情天长地久。|Chúc tình yêu của hai bạn bền lâu.
天伦之乐|tiānlúnzhīlè|e|niềm vui sum vầy gia đình||退休后，他享受着天伦之乐。|Về hưu, ông tận hưởng niềm vui bên con cháu.
头头是道|tóutóu-shìdào|e|đâu ra đấy, rành mạch||他说起理论来头头是道。|Nói lý thuyết thì anh ấy nói đâu ra đấy.
突如其来|tūrú-qílái|e|bất thình lình||突如其来的大雨打乱了计划。|Cơn mưa lớn bất ngờ làm đảo lộn kế hoạch.
微不足道|wēibùzúdào|e|nhỏ nhặt không đáng kể||我做的事情微不足道。|Việc tôi làm chẳng đáng kể gì.
无边无际|wúbiān-wújì|e|vô biên vô tận||大海无边无际。|Biển cả mênh mông vô tận.
无价之宝|wújiàzhībǎo|e|vật vô giá|💎|这幅画是无价之宝。|Bức tranh này là vật vô giá.
无微不至|wúwēi-búzhì|e|chu đáo từng li||护士对病人的照顾无微不至。|Y tá chăm bệnh nhân chu đáo từng li.
无忧无虑|wúyōu-wúlǜ|e|vô lo vô nghĩ||童年是无忧无虑的。|Tuổi thơ vô lo vô nghĩ.
五湖四海|wǔhú-sìhǎi|e|năm châu bốn bể||同学们来自五湖四海。|Các bạn đến từ khắp mọi miền.
五花八门|wǔhuā-bāmén|e|đủ loại đủ kiểu||商店里的商品五花八门。|Hàng trong tiệm đủ loại đủ kiểu.
物美价廉|wùměi-jiàlián|e|ngon bổ rẻ||这家店的东西物美价廉。|Đồ tiệm này vừa tốt vừa rẻ.
熙熙攘攘|xīxī-rǎngrǎng|a|tấp nập||街上熙熙攘攘，非常热闹。|Phố xá tấp nập, vô cùng náo nhiệt.
喜怒哀乐|xǐ-nù-āi-lè|e|hỉ nộ ái ố||音乐能表达人的喜怒哀乐。|Âm nhạc có thể diễn tả vui buồn giận hờn.
喜闻乐见|xǐwén-lèjiàn|e|được ưa thích||这是老百姓喜闻乐见的节目。|Đây là tiết mục người dân ưa thích.
鲜为人知|xiǎnwéirénzhī|e|ít người biết||这是一段鲜为人知的历史。|Đây là đoạn lịch sử ít người biết.
欣欣向荣|xīnxīn-xiàngróng|e|phồn vinh tươi tốt||春天的农村欣欣向荣。|Nông thôn mùa xuân tràn đầy sức sống.
形形色色|xíngxíngsèsè|a|muôn hình muôn vẻ||街上有形形色色的人。|Trên phố có đủ hạng người.
形影不离|xíngyǐng-bùlí|e|như hình với bóng|👭|她们俩形影不离。|Hai cô ấy như hình với bóng.
鸦雀无声|yāquè-wúshēng|e|im phăng phắc|🤫|老师一进来，教室里鸦雀无声。|Thầy vừa vào, lớp im phăng phắc.
摇摇欲坠|yáoyáo-yùzhuì|e|lung lay sắp đổ||那座老房子摇摇欲坠。|Ngôi nhà cũ đó lung lay sắp đổ.
一成不变|yìchéng-búbiàn|e|bất di bất dịch||没有什么事是一成不变的。|Không có gì là bất biến.
一动不动|yídòng-búdòng|e|không nhúc nhích||士兵们站在雨里一动不动。|Binh sĩ đứng dưới mưa không nhúc nhích.
一干二净|yìgān-èrjìng|e|sạch sành sanh||他把饭吃得一干二净。|Anh ấy ăn cơm sạch sành sanh.
一目了然|yímù-liǎorán|e|nhìn là hiểu ngay||这张表格让数据一目了然。|Bảng này khiến số liệu nhìn là hiểu.
一如既往|yìrú-jìwǎng|e|trước sau như một||我们会一如既往地支持你。|Chúng tôi sẽ ủng hộ bạn như trước nay.
一塌糊涂|yìtāhútú|e|rối tinh rối mù, bét nhè||我的房间乱得一塌糊涂。|Phòng tôi bừa bộn kinh khủng.
一无所有|yìwúsuǒyǒu|e|không có gì trong tay||他刚来城里时一无所有。|Mới lên thành phố anh ấy tay trắng.
一无所知|yìwúsuǒzhī|e|chẳng biết gì||对这件事，我一无所知。|Về việc này tôi chẳng biết gì.
一应俱全|yìyīng-jùquán|e|đầy đủ mọi thứ||厨房里的工具一应俱全。|Dụng cụ trong bếp đầy đủ mọi thứ.
怡然自得|yírán-zìdé|e|ung dung tự tại||老人坐在树下，怡然自得。|Cụ già ngồi dưới gốc cây, ung dung tự tại.
意想不到|yìxiǎng-búdào|e|không ngờ tới||我得到了意想不到的收获。|Tôi có được thu hoạch không ngờ tới.
引人入胜|yǐnrén-rùshèng|e|hấp dẫn cuốn hút||这部小说引人入胜。|Cuốn tiểu thuyết này cuốn hút người đọc.
引人注目|yǐnrén-zhùmù|e|thu hút sự chú ý||她的表现十分引人注目。|Biểu hiện của cô ấy rất đáng chú ý.
应有尽有|yīngyǒu-jìnyǒu|e|cái gì cũng có||超市里的商品应有尽有。|Hàng trong siêu thị cái gì cũng có.
有声有色|yǒushēng-yǒusè|e|sinh động, đặc sắc||他把故事讲得有声有色。|Anh ấy kể chuyện rất sinh động.
有条不紊|yǒutiáo-bùwěn|e|đâu ra đấy, ngăn nắp||大家有条不紊地工作着。|Mọi người làm việc đâu ra đấy.
有朝一日|yǒuzhāo-yírì|e|một ngày nào đó||有朝一日，我要去看大海。|Một ngày nào đó tôi sẽ đi ngắm biển.
与日俱增|yǔrì-jùzēng|e|tăng lên từng ngày||他对家乡的思念与日俱增。|Nỗi nhớ quê của anh ấy tăng từng ngày.
与众不同|yǔzhòng-bùtóng|e|khác biệt||她的打扮总是与众不同。|Cách ăn mặc của cô ấy luôn khác biệt.
愈演愈烈|yùyǎn-yùliè|e|ngày càng quyết liệt||两国的冲突愈演愈烈。|Xung đột hai nước ngày càng quyết liệt.
原汁原味|yuánzhī-yuánwèi|e|nguyên bản, đậm chất gốc||这里能吃到原汁原味的北京菜。|Ở đây có thể ăn món Bắc Kinh nguyên bản.
源源不断|yuányuán-búduàn|e|cuồn cuộn không dứt||物资源源不断地运到灾区。|Vật tư liên tục được chở đến vùng thiên tai.
源远流长|yuányuǎn-liúcháng|e|nguồn xa dòng dài, lâu đời||中国的历史源远流长。|Lịch sử Trung Quốc lâu đời.
远近闻名|yuǎnjìn-wénmíng|e|nổi tiếng gần xa||这家饭馆远近闻名。|Quán ăn này nổi tiếng gần xa.
杂乱无章|záluàn-wúzhāng|e|lộn xộn không trật tự||桌子上的文件杂乱无章。|Tài liệu trên bàn lộn xộn.
张灯结彩|zhāngdēng-jiécǎi|e|chăng đèn kết hoa|🏮|新年时，大街上张灯结彩。|Dịp Tết phố lớn chăng đèn kết hoa.
朝气蓬勃|zhāoqì-péngbó|e|tràn đầy sức sống||校园里到处是朝气蓬勃的年轻人。|Trong trường đâu cũng là người trẻ tràn đầy sức sống.
朝夕相处|zhāoxī-xiāngchǔ|e|sớm tối bên nhau||他们朝夕相处，感情很深。|Họ sớm tối bên nhau, tình cảm rất sâu.
众志成城|zhòngzhì-chéngchéng|e|đồng lòng thành sức mạnh||全国人民众志成城，战胜了灾难。|Cả nước đồng lòng vượt qua thiên tai.
自始至终|zìshǐ-zhìzhōng|e|từ đầu chí cuối||他自始至终没有说话。|Từ đầu chí cuối anh ấy không nói gì.
足不出户|zúbùchūhù|e|không bước chân ra khỏi nhà||有了网络，足不出户也能购物。|Có mạng, không ra khỏi nhà cũng mua được đồ.
`

// Taught here before HSK 3.0 and not in the levels above. Learners may still have to review them, so a line may only move to a level.
export const FORMER = `
北京|Běijīng|d|Bắc Kinh|🏯|我住在北京。|Tôi sống ở Bắc Kinh.
唱歌|chànggē|v|hát|🎤|她喜欢唱歌。|Cô ấy thích hát.
打篮球|dǎ lánqiú|v|chơi bóng rổ|🏀|他每天下午打篮球。|Chiều nào anh ấy cũng chơi bóng rổ.
第一|dì yī|m|thứ nhất, đầu tiên|🥇|这是我第一次来中国。|Đây là lần đầu tiên tôi đến Trung Quốc.
服务员|fúwùyuán|d|nhân viên phục vụ|🧑‍🍳|服务员，我要一杯茶。|Phục vụ ơi, cho tôi một cốc trà.
公共汽车|gōnggòng qìchē|d|xe buýt|🚌|我坐公共汽车上班。|Tôi đi làm bằng xe buýt.
火车站|huǒchēzhàn|d|ga tàu hỏa|🚉|火车站离这儿远吗？|Ga tàu cách đây xa không?
面条|miàntiáo|d|mì sợi|🍜|我中午吃面条。|Buổi trưa tôi ăn mì.
踢足球|tī zúqiú|v|đá bóng|⚽|我们下午去踢足球吧。|Chiều nay chúng ta đi đá bóng đi.
羊肉|yángròu|d|thịt cừu, thịt dê|🍖|我不吃羊肉。|Tôi không ăn thịt cừu.
`
