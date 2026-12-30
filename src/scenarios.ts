/** Hint word with its meaning. */
export type Hint = [hanzi: string, vi: string]
/** One turn: the partner says `say`, the learner replies. sample is a model answer. */
export type Turn = { say: string; vi: string; hints: Hint[]; sample: string }
export type Scenario = {
  id: string; title: string; context: string; hsk: number; emoji: string; hue: number
  partner: string; role: string; turns: Turn[]
  /** The partner's closing line. */
  close: [say: string, vi: string]
  custom?: boolean
  /** Of own scenarios; missing in old data. */
  updatedAt?: number
}

// Partner lines are written to make sense however the learner answers.
export const SCENARIOS: Scenario[] = [
  {
    id: 'greetings', title: 'Chào hỏi và làm quen bạn mới', hsk: 1, emoji: '👋', hue: 25,
    context: 'Bạn gặp một người bạn mới tên Lâm. Hãy chào hỏi và làm quen. Lâm rất thân thiện và thích trò chuyện.',
    partner: '小林', role: 'một người bạn mới quen, thân thiện và vui vẻ',
    turns: [
      { say: '你好！我叫小林。你叫什么名字？', vi: 'Chào bạn! Mình là Tiểu Lâm. Bạn tên là gì?', hints: [['你好', 'xin chào'], ['我叫', 'tôi tên là'], ['很高兴', 'rất vui']], sample: '你好！我叫阿明，很高兴认识你。' },
      { say: '认识你很高兴！你是学生吗？', vi: 'Rất vui được quen bạn! Bạn là học sinh à?', hints: [['我是', 'tôi là'], ['学生', 'học sinh'], ['工作', 'làm việc']], sample: '是，我是学生。你呢？' },
      { say: '我在学校学习汉语。你喜欢汉语吗？', vi: 'Mình học tiếng Trung ở trường. Bạn có thích tiếng Trung không?', hints: [['喜欢', 'thích'], ['汉语', 'tiếng Trung'], ['一点儿', 'một chút']], sample: '我很喜欢汉语，我会说一点儿。' },
      { say: '太好了！明天我们一起喝茶，好吗？', vi: 'Tuyệt quá! Ngày mai chúng mình cùng đi uống trà nhé?', hints: [['好的', 'được, vâng'], ['明天', 'ngày mai'], ['再见', 'tạm biệt']], sample: '好的，明天见！' },
    ],
    close: ['好，那我们再见！', 'Được, vậy tạm biệt nhé!'],
  },
  {
    id: 'name-and-nationality', title: 'Giới thiệu tên và quốc tịch', hsk: 1, emoji: '🌏', hue: 200,
    context: 'Bạn nói chuyện với một sinh viên Trung Quốc tên Vương. Hãy giới thiệu tên và cho biết bạn đến từ đâu.',
    partner: '小王', role: 'một sinh viên Trung Quốc, tò mò về bạn bè quốc tế',
    turns: [
      { say: '你好，我是小王。请问，你是哪国人？', vi: 'Chào bạn, mình là Tiểu Vương. Cho mình hỏi, bạn là người nước nào?', hints: [['我是', 'tôi là'], ['越南人', 'người Việt Nam'], ['你呢', 'còn bạn thì sao']], sample: '我是越南人，你呢？' },
      { say: '我是中国人。你现在住在哪儿？', vi: 'Mình là người Trung Quốc. Bây giờ bạn sống ở đâu?', hints: [['我住在', 'tôi sống ở'], ['河内', 'Hà Nội'], ['现在', 'bây giờ']], sample: '我现在住在河内。' },
      { say: '你家有几个人？', vi: 'Nhà bạn có mấy người?', hints: [['我家有', 'nhà tôi có'], ['爸爸', 'bố'], ['妈妈', 'mẹ']], sample: '我家有四个人，爸爸、妈妈、姐姐和我。' },
      { say: '真好！你想去中国吗？', vi: 'Hay quá! Bạn có muốn đi Trung Quốc không?', hints: [['我想去', 'tôi muốn đi'], ['中国', 'Trung Quốc'], ['北京', 'Bắc Kinh']], sample: '我很想去中国，我想去北京。' },
    ],
    close: ['欢迎你来中国！', 'Chào mừng bạn đến Trung Quốc!'],
  },
  {
    id: 'coffee-shop', title: 'Gọi đồ uống ở quán cà phê', hsk: 1, emoji: '🧋', hue: 150,
    context: 'Bạn vào một quán nhỏ và muốn gọi nước. Nhân viên tên Tiểu Mỹ sẽ giúp bạn chọn đồ uống.',
    partner: '小美', role: 'nhân viên quán, vui tính và nhiệt tình',
    turns: [
      { say: '你好！你想喝什么？', vi: 'Xin chào! Bạn muốn uống gì?', hints: [['我想喝', 'tôi muốn uống'], ['茶', 'trà'], ['咖啡', 'cà phê']], sample: '你好，我想喝咖啡。' },
      { say: '好的。你要大杯还是小杯？', vi: 'Vâng. Bạn lấy cốc to hay cốc nhỏ?', hints: [['大杯', 'cốc to'], ['小杯', 'cốc nhỏ'], ['一杯', 'một cốc']], sample: '我要一杯大杯的。' },
      { say: '热的还是冷的？', vi: 'Nóng hay lạnh ạ?', hints: [['热的', 'nóng'], ['冷的', 'lạnh'], ['谢谢', 'cảm ơn']], sample: '冷的，谢谢。' },
      { say: '没问题，一共十五块钱。', vi: 'Không vấn đề gì, tổng cộng mười lăm tệ.', hints: [['给你', 'đưa bạn, gửi bạn'], ['钱', 'tiền'], ['谢谢', 'cảm ơn']], sample: '好的，给你钱。谢谢！' },
    ],
    close: ['谢谢，请等一下！', 'Cảm ơn, bạn chờ một chút nhé!'],
  },
  {
    id: 'restaurant', title: 'Gọi món ở nhà hàng', hsk: 1, emoji: '🍜', hue: 5,
    context: 'Bạn đang ở một nhà hàng nhỏ và muốn gọi cơm trưa. Người phục vụ sẽ giúp bạn chọn món.',
    partner: '小李', role: 'phục vụ bàn, chu đáo và lịch sự',
    turns: [
      { say: '您好，请坐。您几个人？', vi: 'Xin chào, mời ngồi. Anh/chị đi mấy người?', hints: [['一个人', 'một người'], ['两个人', 'hai người'], ['我们', 'chúng tôi']], sample: '我们两个人。' },
      { say: '您想吃什么菜？', vi: 'Anh/chị muốn ăn món gì?', hints: [['我想吃', 'tôi muốn ăn'], ['米饭', 'cơm'], ['鱼', 'cá']], sample: '我想吃米饭和鱼。' },
      { say: '好的。要喝点儿什么吗？', vi: 'Vâng. Anh/chị có uống gì không ạ?', hints: [['一杯', 'một cốc'], ['水', 'nước'], ['不要', 'không cần']], sample: '我要一杯水。' },
      { say: '菜来了！味道怎么样？', vi: 'Món ăn tới rồi đây! Mùi vị thế nào ạ?', hints: [['很好吃', 'rất ngon'], ['谢谢', 'cảm ơn'], ['多少钱', 'bao nhiêu tiền']], sample: '很好吃，谢谢！一共多少钱？' },
    ],
    close: ['谢谢！欢迎再来！', 'Cảm ơn! Mời anh/chị lại đến!'],
  },
  {
    id: 'fruit-market', title: 'Mua trái cây ở chợ', hsk: 1, emoji: '🍎', hue: 95,
    context: 'Bạn đi chợ mua trái cây. Cô bán hàng rất vui vẻ, hãy hỏi giá và mua thứ bạn thích.',
    partner: '王阿姨', role: 'cô bán trái cây, xởi lởi',
    turns: [
      { say: '你好！你想买什么水果？', vi: 'Chào cháu! Cháu muốn mua quả gì?', hints: [['我想买', 'tôi muốn mua'], ['苹果', 'táo'], ['西瓜', 'dưa hấu']], sample: '你好，我想买苹果。' },
      { say: '今天的水果都很好。你要几个？', vi: 'Hoa quả hôm nay đều ngon. Cháu lấy mấy quả?', hints: [['我要', 'tôi lấy'], ['五个', 'năm quả'], ['多少钱', 'bao nhiêu tiền']], sample: '我要五个，多少钱？' },
      { say: '一共二十块。', vi: 'Tất cả hai mươi tệ.', hints: [['太贵了', 'đắt quá'], ['便宜', 'rẻ'], ['一点儿', 'một chút']], sample: '太贵了，便宜一点儿吧。' },
      { say: '好吧，十八块。还要别的吗？', vi: 'Thôi được, mười tám tệ. Cháu có lấy gì nữa không?', hints: [['不要了', 'không lấy nữa'], ['谢谢', 'cảm ơn'], ['再见', 'tạm biệt']], sample: '不要了，谢谢您，再见！' },
    ],
    close: ['谢谢你！下次再来！', 'Cảm ơn cháu! Lần sau lại đến nhé!'],
  },
  {
    id: 'classroom', title: 'Ngày đầu tiên ở lớp học', hsk: 1, emoji: '🏫', hue: 170,
    context: 'Hôm nay là buổi học tiếng Trung đầu tiên. Cô giáo Trương hỏi thăm và làm quen với bạn.',
    partner: '张老师', role: 'giáo viên tiếng Trung, dịu dàng và kiên nhẫn',
    turns: [
      { say: '同学你好！你怎么来学校的？', vi: 'Chào em! Em đến trường bằng gì?', hints: [['老师好', 'chào thầy/cô'], ['坐', 'đi bằng'], ['出租车', 'taxi']], sample: '老师好！我坐出租车来的。' },
      { say: '你为什么想学汉语？', vi: 'Vì sao em muốn học tiếng Trung?', hints: [['我喜欢', 'tôi thích'], ['中国', 'Trung Quốc'], ['电影', 'phim']], sample: '我喜欢中国电影。' },
      { say: '很好！你每天学习几个小时？', vi: 'Rất tốt! Mỗi ngày em học mấy tiếng?', hints: [['每天', 'mỗi ngày'], ['小时', 'tiếng đồng hồ'], ['学习', 'học']], sample: '我每天学习一个小时。' },
      { say: '你有问题吗？', vi: 'Em có câu hỏi nào không?', hints: [['这个字', 'chữ này'], ['怎么读', 'đọc thế nào'], ['没有', 'không có']], sample: '老师，这个字怎么读？' },
    ],
    close: ['好，我们现在开始上课！', 'Được rồi, bây giờ chúng ta bắt đầu học!'],
  },
  {
    id: 'asking-directions', title: 'Hỏi đường đến ga tàu', hsk: 2, emoji: '🚉', hue: 230,
    context: 'Bạn bị lạc và cần đến ga tàu hỏa. Hãy hỏi đường một chú đang đi bộ gần đó.',
    partner: '老张', role: 'người dân địa phương, tốt bụng',
    turns: [
      { say: '你好，需要帮助吗？', vi: 'Chào cháu, cần giúp gì không?', hints: [['请问', 'xin hỏi'], ['火车站', 'ga tàu hỏa'], ['怎么走', 'đi thế nào']], sample: '您好，请问火车站怎么走？' },
      { say: '火车站离这儿不太远。你想走路还是坐车？', vi: 'Ga tàu cách đây không xa lắm. Cháu muốn đi bộ hay đi xe?', hints: [['走路', 'đi bộ'], ['公共汽车', 'xe buýt'], ['多长时间', 'bao lâu']], sample: '我想走路，要多长时间？' },
      { say: '大概十分钟。往前走，到红绿灯往右走就到了。', vi: 'Khoảng mười phút. Cứ đi thẳng, đến đèn giao thông rẽ phải là tới.', hints: [['往前走', 'đi thẳng'], ['往右走', 'rẽ phải'], ['对吗', 'đúng không']], sample: '先往前走，再往右走，对吗？' },
      { say: '对！你要坐几点的火车？', vi: 'Đúng rồi! Cháu đi chuyến tàu mấy giờ?', hints: [['点', 'giờ'], ['火车', 'tàu hỏa'], ['谢谢您', 'cảm ơn chú']], sample: '我坐三点的火车，谢谢您！' },
    ],
    close: ['不客气，路上小心！', 'Không có gì, đi đường cẩn thận nhé!'],
  },
  {
    id: 'clothes-shopping', title: 'Mua quần áo ở cửa hàng', hsk: 2, emoji: '👗', hue: 320,
    context: 'Bạn muốn mua một bộ quần áo mới. Nhân viên cửa hàng sẽ tư vấn màu sắc và kích cỡ.',
    partner: '小陈', role: 'nhân viên bán hàng, nhiệt tình',
    turns: [
      { say: '欢迎光临！您想买什么衣服？', vi: 'Kính chào quý khách! Anh/chị muốn mua đồ gì?', hints: [['我想买', 'tôi muốn mua'], ['一件', 'một chiếc'], ['衣服', 'quần áo']], sample: '我想买一件新衣服。' },
      { say: '您喜欢什么颜色？', vi: 'Anh/chị thích màu gì?', hints: [['白色', 'màu trắng'], ['黑色', 'màu đen'], ['红色', 'màu đỏ']], sample: '我喜欢白色。' },
      { say: '这件怎么样？您可以试一下。', vi: 'Chiếc này thế nào ạ? Anh/chị có thể thử.', hints: [['太大了', 'to quá'], ['小一点儿', 'nhỏ hơn một chút'], ['很好看', 'rất đẹp']], sample: '很好看，但是太大了，有小一点儿的吗？' },
      { say: '有，这件小一点儿，三百块。', vi: 'Có ạ, chiếc này nhỏ hơn, ba trăm tệ.', hints: [['便宜', 'rẻ'], ['我要', 'tôi lấy'], ['这件', 'chiếc này']], sample: '可以便宜一点儿吗？我要这件。' },
    ],
    close: ['好的，我给您便宜二十块。谢谢！', 'Vâng, tôi bớt cho anh/chị hai mươi tệ. Cảm ơn!'],
  },
  {
    id: 'doctor-visit', title: 'Đi khám bệnh', hsk: 2, emoji: '🩺', hue: 185,
    context: 'Bạn thấy không khỏe nên đến bệnh viện. Hãy mô tả tình trạng của mình cho bác sĩ.',
    partner: '李医生', role: 'bác sĩ, điềm đạm và ân cần',
    turns: [
      { say: '请坐。你哪儿不舒服？', vi: 'Mời ngồi. Bạn khó chịu ở đâu?', hints: [['我生病了', 'tôi bị ốm rồi'], ['头疼', 'đau đầu'], ['很累', 'rất mệt']], sample: '医生，我头疼，也很累。' },
      { say: '什么时候开始的？', vi: 'Bắt đầu từ khi nào?', hints: [['昨天', 'hôm qua'], ['晚上', 'buổi tối'], ['开始', 'bắt đầu']], sample: '昨天晚上开始的。' },
      { say: '你吃药了吗？', vi: 'Bạn đã uống thuốc chưa?', hints: [['还没', 'vẫn chưa'], ['吃药', 'uống thuốc'], ['已经', 'đã']], sample: '还没吃药。' },
      { say: '没关系，多喝水，多休息，一天吃三次药。', vi: 'Không sao, uống nhiều nước, nghỉ ngơi nhiều, một ngày uống thuốc ba lần.', hints: [['好的', 'vâng'], ['可以', 'có thể, được'], ['上班', 'đi làm']], sample: '好的，我明天可以上班吗？' },
    ],
    close: ['先在家休息两天吧。', 'Trước hết hãy ở nhà nghỉ hai ngày nhé.'],
  },
  {
    id: 'hotel', title: 'Nhận phòng khách sạn', hsk: 3, emoji: '🏨', hue: 260,
    context: 'Bạn vừa đến Thượng Hải và cần nhận phòng. Hãy trao đổi với lễ tân về phòng và bữa sáng.',
    partner: '前台小周', role: 'lễ tân khách sạn, chuyên nghiệp',
    turns: [
      { say: '晚上好，欢迎光临。请问您预订房间了吗？', vi: 'Chào buổi tối, kính chào quý khách. Anh/chị đã đặt phòng chưa ạ?', hints: [['预订', 'đặt trước'], ['房间', 'phòng'], ['我姓', 'tôi họ']], sample: '我预订了一个房间，我姓阮。' },
      { say: '找到了。请给我看一下您的护照。您住几天？', vi: 'Tìm thấy rồi ạ. Cho tôi xem hộ chiếu. Anh/chị ở mấy ngày?', hints: [['护照', 'hộ chiếu'], ['住', 'ở'], ['两天', 'hai ngày']], sample: '这是我的护照，我住两天。' },
      { say: '您对房间有什么要求吗？', vi: 'Anh/chị có yêu cầu gì về phòng không?', hints: [['安静', 'yên tĩnh'], ['希望', 'hy vọng'], ['楼', 'tầng']], sample: '我希望房间安静一点儿。' },
      { say: '没问题，您的房间在八楼。还有什么可以帮您的？', vi: 'Không vấn đề gì, phòng của anh/chị ở tầng tám. Tôi còn giúp gì được nữa không ạ?', hints: [['早饭', 'bữa sáng'], ['几点', 'mấy giờ'], ['电梯', 'thang máy']], sample: '请问早饭几点开始？' },
    ],
    close: ['早饭七点开始，在二楼。祝您休息好！', 'Bữa sáng bắt đầu lúc bảy giờ, ở tầng hai. Chúc anh/chị nghỉ ngơi thoải mái!'],
  },
  {
    id: 'weekend-plans', title: 'Rủ bạn đi chơi cuối tuần', hsk: 3, emoji: '⛰️', hue: 130,
    context: 'Bạn và đồng nghiệp bàn kế hoạch cho cuối tuần. Hãy thống nhất địa điểm và giờ hẹn.',
    partner: '小赵', role: 'đồng nghiệp, thích hoạt động ngoài trời',
    turns: [
      { say: '周末你打算做什么？', vi: 'Cuối tuần bạn định làm gì?', hints: [['我打算', 'tôi dự định'], ['周末', 'cuối tuần'], ['还没决定', 'vẫn chưa quyết định']], sample: '我还没决定，你有什么打算？' },
      { say: '我想去爬山，你对爬山感兴趣吗？', vi: 'Mình muốn đi leo núi, bạn có hứng thú không?', hints: [['感兴趣', 'có hứng thú'], ['爬山', 'leo núi'], ['一起', 'cùng nhau']], sample: '我对爬山很感兴趣，我们一起去吧。' },
      { say: '太好了！我们几点见面比较好？', vi: 'Hay quá! Mấy giờ gặp nhau thì tiện?', hints: [['早上', 'buổi sáng'], ['见面', 'gặp mặt'], ['地铁站', 'ga tàu điện ngầm']], sample: '早上八点在地铁站见面，怎么样？' },
      { say: '可以。我们需要带什么？', vi: 'Được. Chúng ta cần mang gì nhỉ?', hints: [['带', 'mang theo'], ['水', 'nước'], ['帽子', 'mũ']], sample: '我们带水、水果和帽子吧。' },
    ],
    close: ['好，那周六早上见！', 'Được, vậy sáng thứ Bảy gặp nhé!'],
  },
  {
    id: 'job-interview', title: 'Phỏng vấn xin việc', hsk: 4, emoji: '💼', hue: 280,
    context: 'Bạn tham gia phỏng vấn tại một công ty Trung Quốc. Hãy giới thiệu bản thân và kinh nghiệm.',
    partner: '陈经理', role: 'quản lý nhân sự, nghiêm túc nhưng cởi mở',
    turns: [
      { say: '你好，请先简单介绍一下自己。', vi: 'Chào bạn, trước hết hãy giới thiệu ngắn gọn về bản thân.', hints: [['我叫', 'tôi tên là'], ['毕业', 'tốt nghiệp'], ['专业', 'chuyên ngành']], sample: '您好，我叫阿明，去年大学毕业，我的专业是经济。' },
      { say: '你为什么想来我们公司工作？', vi: 'Vì sao bạn muốn làm việc ở công ty chúng tôi?', hints: [['公司', 'công ty'], ['机会', 'cơ hội'], ['发展', 'phát triển']], sample: '因为贵公司发展很快，我觉得机会很多。' },
      { say: '你有什么工作经验？', vi: 'Bạn có kinh nghiệm làm việc gì?', hints: [['经验', 'kinh nghiệm'], ['负责', 'phụ trách'], ['一年', 'một năm']], sample: '我有一年的工作经验，负责和客户联系。' },
      { say: '你觉得自己最大的优点是什么？', vi: 'Bạn thấy ưu điểm lớn nhất của mình là gì?', hints: [['优点', 'ưu điểm'], ['认真', 'nghiêm túc'], ['努力', 'nỗ lực']], sample: '我的优点是工作认真，也很努力。' },
    ],
    close: ['谢谢你今天过来，我们会尽快通知你结果。', 'Cảm ơn bạn đã đến hôm nay, chúng tôi sẽ sớm báo kết quả.'],
  },
  {
    id: 'renting-a-home', title: 'Thương lượng thuê nhà', hsk: 5, emoji: '🏘️', hue: 45,
    context: 'Bạn đang xem một căn hộ cho thuê. Hãy hỏi về điều kiện và thương lượng giá với chủ nhà.',
    partner: '房东刘女士', role: 'chủ nhà, thẳng thắn và thực tế',
    turns: [
      { say: '这套公寓交通方便，周围设施也齐全。你觉得怎么样？', vi: 'Căn hộ này đi lại thuận tiện, tiện ích xung quanh cũng đầy đủ. Bạn thấy sao?', hints: [['满意', 'hài lòng'], ['交通', 'giao thông'], ['房租', 'tiền thuê nhà']], sample: '我很满意，请问房租是多少？' },
      { say: '每个月四千五，要押一付三。', vi: 'Mỗi tháng 4.500 tệ, đặt cọc một tháng và trả trước ba tháng.', hints: [['能不能', 'có thể … không'], ['优惠', 'ưu đãi'], ['长期', 'dài hạn']], sample: '如果我长期租，能不能优惠一点儿？' },
      { say: '那要看你打算租多久。', vi: 'Còn phải xem bạn định thuê bao lâu.', hints: [['至少', 'ít nhất'], ['两年', 'hai năm'], ['合同', 'hợp đồng']], sample: '我至少租两年，可以马上签合同。' },
      { say: '可以考虑。你还有别的要求吗？', vi: 'Có thể cân nhắc. Bạn còn yêu cầu nào khác không?', hints: [['空调', 'điều hòa'], ['维修', 'sửa chữa'], ['包括', 'bao gồm']], sample: '空调有点儿旧，维修费包括在房租里吗？' },
    ],
    close: ['这些我们都可以写进合同里。', 'Những điều này chúng ta đều có thể ghi vào hợp đồng.'],
  },
  {
    id: 'social-media', title: 'Bàn về mạng xã hội', hsk: 6, emoji: '📱', hue: 210,
    context: 'Trong một buổi tọa đàm, người dẫn chương trình hỏi quan điểm của bạn về ảnh hưởng của mạng xã hội.',
    partner: '主持人小杨', role: 'người dẫn chương trình, sắc sảo',
    turns: [
      { say: '您认为社交媒体对年轻人的影响是利大于弊吗？', vi: 'Theo anh/chị, ảnh hưởng của mạng xã hội với giới trẻ có phải lợi nhiều hơn hại?', hints: [['在我看来', 'theo tôi thấy'], ['利大于弊', 'lợi nhiều hơn hại'], ['信息', 'thông tin']], sample: '在我看来，总体上是利大于弊，因为获取信息更方便了。' },
      { say: '可是有人觉得它让人越来越孤独，您怎么看？', vi: 'Nhưng có người cho rằng nó khiến con người ngày càng cô đơn, anh/chị nghĩ sao?', hints: [['沉迷', 'chìm đắm'], ['现实', 'thực tế'], ['沟通', 'giao tiếp']], sample: '如果沉迷其中，忽视现实中的沟通，确实会感到孤独。' },
      { say: '那么，家长和学校应该承担什么责任？', vi: 'Vậy phụ huynh và nhà trường nên có trách nhiệm gì?', hints: [['引导', 'định hướng'], ['培养', 'bồi dưỡng'], ['责任', 'trách nhiệm']], sample: '他们有责任引导孩子，培养良好的上网习惯。' },
      { say: '最后，请您用一句话总结您的观点。', vi: 'Cuối cùng, xin tóm tắt quan điểm bằng một câu.', hints: [['总之', 'tóm lại'], ['合理', 'hợp lý'], ['关键', 'then chốt']], sample: '总之，关键在于合理使用。' },
    ],
    close: ['非常感谢您的精彩分享！', 'Rất cảm ơn những chia sẻ thú vị của anh/chị!'],
  },
  {
    id: 'cultural-preservation', title: 'Tranh luận: bảo tồn và phát triển', hsk: 7, emoji: '🏯', hue: 15,
    context: 'Bạn dự một hội thảo về di sản. Một học giả tranh luận cùng bạn về bảo tồn phố cổ và phát triển du lịch.',
    partner: '孙教授', role: 'học giả về di sản văn hóa, uyên bác',
    turns: [
      { say: '许多古镇过度商业化，失去了原有的风貌。您对此有何见解？', vi: 'Nhiều cổ trấn bị thương mại hóa quá mức, mất đi diện mạo vốn có. Anh/chị có kiến giải gì?', hints: [['商业化', 'thương mại hóa'], ['千篇一律', 'rập khuôn'], ['文化内涵', 'nội hàm văn hóa']], sample: '过度商业化使古镇变得千篇一律，丧失了文化内涵。' },
      { say: '但是没有旅游收入，保护资金又从何而来？', vi: 'Nhưng không có nguồn thu du lịch thì kinh phí bảo tồn lấy từ đâu?', hints: [['资金', 'nguồn vốn'], ['政府', 'chính phủ'], ['兼顾', 'chú ý cả hai mặt']], sample: '政府可以设立专项资金，兼顾保护与开发。' },
      { say: '当地居民的利益又该如何保障呢？', vi: 'Vậy lợi ích của cư dân địa phương nên được bảo đảm thế nào?', hints: [['居民', 'cư dân'], ['参与', 'tham gia'], ['权益', 'quyền lợi']], sample: '应当让居民参与决策，切实维护他们的权益。' },
      { say: '您认为有哪些值得借鉴的做法？', vi: 'Anh/chị thấy có cách làm nào đáng học hỏi?', hints: [['借鉴', 'học hỏi, tham khảo'], ['可持续', 'bền vững'], ['限制', 'hạn chế']], sample: '可以借鉴限制游客数量的做法，实现可持续发展。' },
    ],
    close: ['您的观点很有启发性，值得深入探讨。', 'Quan điểm của anh/chị rất gợi mở, đáng để bàn sâu hơn.'],
  },
]

export const hskLabel = (n: number) => (n >= 7 ? 'HSK7-9' : `HSK${n}`)
/** The same for lessons, whose cards write it with a space. */
export const hskText = (n: number) => (n >= 7 ? 'HSK 7-9' : `HSK ${n}`)
