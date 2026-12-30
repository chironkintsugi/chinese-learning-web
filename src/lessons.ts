// Sample lesson library. To attach a real video, append its youtubeId (the 11 characters after "v=") to the lesson's row:
//   [3, 4, '丢狗', '🐶', 'Lesson title', 'xxxxxxxxxxx'],
export type Lesson = {
  id: string
  hsk: number
  minutes: number
  hanzi: string
  emoji: string
  title: string
  youtubeId?: string
  hue: number
  /** Only of lessons that staff have published, see src/library.ts. */
  version?: number
  source?: string
  sourceUrl?: string
}
export type Category = { slug: string; title: string; hanzi?: string; lessons: Lesson[] }

type Row = [hsk: number, minutes: number, hanzi: string, emoji: string, title: string, youtubeId?: string]

const category = (slug: string, hue: number, title: string, hanzi: string | undefined, rows: Row[]): Category => ({
  slug,
  title,
  hanzi,
  lessons: rows.map(([hsk, minutes, zh, emoji, name, youtubeId], i) => ({
    id: `${slug}-${i + 1}`, hsk, minutes, hanzi: zh, emoji, title: name, youtubeId, hue: (hue + i * 22) % 360,
  })),
})

export const CATEGORIES: Category[] = [
  category('animation', 150, 'Hoạt hình', '动画', [
    [5, 3, '小狮子', '🦁', '小狮子学唱歌：谁在森林里大声叫？'],
    [5, 3, '你笑什么', '🐵', '猴子和乌龟：你到底在笑什么？'],
    [4, 2, '搬家', '🐧', '小企鹅搬家记：新家在哪儿？'],
    [5, 4, '狂飙鸡', '🐔', '公鸡不想早起，农场里乱成一团'],
    [5, 4, '青蛙', '🐸', '青蛙王子找朋友（上集）'],
  ]),
  category('listening', 200, 'Luyện nghe', '听力', [
    [2, 4, '小狗不见了', '🐶', '[HSK 1-2] Chú chó nhỏ biến mất rồi! | Nghe chậm'],
    [3, 10, '帮助别人', '🤝', 'Niềm vui khi giúp đỡ người khác | Tiếng Trung chậm'],
    [3, 8, '我的周末', '🛋️', 'Cuối tuần của tôi | Tiếng Trung chậm'],
    [3, 3, '好朋友', '👭', '[HSK 2-3] Người bạn thân của tôi | Học qua câu chuyện'],
    [3, 7, '暑假', '🏖️', 'Kỳ nghỉ hè ở nhà bà | Tiếng Trung chậm'],
  ]),
  category('technology', 230, 'Công nghệ - Khoa học máy tính', '科技', [
    [6, 9, '提问的技巧', '🤫', '怎么向AI提问，才能得到更好的答案？'],
    [6, 11, '原理是啥', '👀', '聊天机器人是怎么工作的？'],
    [5, 5, '密码安全', '🔐', '你的密码安全吗？三个简单的习惯'],
    [6, 7, '芯片', '💾', '一块芯片是怎样做成的？'],
    [6, 8, '大语言模型', '🤯', '究竟什么是大语言模型？'],
  ]),
  category('education', 45, 'Giáo dục', '教育', [
    [4, 2, '寄信', '✉️', 'Hành trình của một lá thư (一封信的旅行)'],
    [3, 3, '什么声音', '🥁', '这是什么声音？ (Đây là tiếng gì?)'],
    [4, 3, '去钓鱼', '🎣', 'Chuyến câu cá cùng ông (和爷爷去钓鱼)'],
    [4, 3, '生日习俗', '🎂', 'Phong tục sinh nhật khắp thế giới (生日习俗)'],
    [5, 4, '四大发明', '🧭', 'Bốn phát minh lớn của Trung Quốc (四大发明)'],
  ]),
  category('idioms', 20, 'Truyện thành ngữ', '成语故事', [
    [3, 5, '画蛇添足', '🐍', 'HSK 2-3｜画蛇添足｜Vẽ rắn thêm chân'],
    [2, 3, '狐假虎威', '🦊', 'HSK 1-2｜狐假虎威｜Cáo mượn oai hùm'],
    [3, 3, '井底之蛙', '🐸', 'HSK 2-3｜井底之蛙｜Ếch ngồi đáy giếng'],
    [3, 3, '掩耳盗铃', '🔔', 'HSK 2-3｜掩耳盗铃｜Bịt tai trộm chuông'],
    [3, 4, '守株待兔', '🐰', 'HSK 2-3｜守株待兔｜Ôm cây đợi thỏ'],
  ]),
  category('family', 95, 'Gia đình', '家庭', [
    [3, 3, '一起做饭', '🍳', '一起做饭 | Cả nhà cùng nấu ăn'],
    [2, 4, '沙滩', '🏰', '沙滩上的城堡 | Lâu đài cát trên bãi biển'],
    [3, 4, '雪人', '⛄', '可爱的雪人 | Người tuyết đáng yêu'],
    [4, 4, '新来的狗', '🐕', '家里来了一只狗 | Nhà có thêm một chú chó'],
    [3, 4, '下雨天', '🌧️', '下雨天在家 | Ngày mưa ở nhà'],
  ]),
  category('daily-life', 320, 'Giao tiếp đời sống', '生活交际', [
    [2, 3, '认识你', '👋', 'Rất vui được gặp bạn (很高兴认识你)'],
    [3, 2, '朋友的朋友', '🧑‍🤝‍🧑', 'Bạn của bạn tôi (朋友的朋友)'],
    [2, 1, '最近忙吗', '⏰', 'Dạo này bận không? (最近忙吗？)'],
    [2, 1, '太甜了', '🧋', 'Ngọt quá! (太甜了！)'],
    [1, 1, '看电影', '🎬', 'Đi xem phim nhé? (去看电影吧？)'],
  ]),
  category('interviews', 210, 'Phỏng vấn', '面试', [
    [3, 7, '自我介绍', '👔', 'Giới thiệu bản thân khi phỏng vấn (自我介绍)'],
    [4, 1, '录用通知', '☎️', 'Nhận cuộc gọi báo trúng tuyển (录用通知)'],
    [3, 1, '再见', '🏢', 'Hẹn gặp lại anh chị (希望再见到您)'],
    [4, 1, '工作内容', '📋', 'Hỏi về nội dung công việc (工作内容)'],
    [4, 1, '为什么', '🤔', 'Vì sao bạn muốn làm ở đây? (为什么来这里？)'],
  ]),
  category('little-monk', 35, 'Tiểu hòa thượng', '小和尚', [
    [5, 1, '珍惜', '🌸', '小和尚问师父：什么是珍惜？'],
    [4, 1, '分享', '🍵', '一杯茶，两个人分着喝更香'],
    [5, 1, '喜欢', '🌳', '喜欢一朵花，就给它浇水'],
    [3, 8, '心宽', '🌾', '心宽了，路就宽了'],
    [3, 1, '选择', '🌅', '两条路，小和尚该选哪一条？'],
  ]),
  category('podcast', 350, 'Podcast', undefined, [
    [5, 6, '那一年', '☂️', '[Radio] Năm ấy, chúng ta từng rất trẻ | 那一年'],
    [6, 7, '人品', '🕯️', '[Podcast] 比起外表，我更在意什么？'],
    [6, 6, '婚姻', '🏡', '[Podcast] 两个人一起生活，最重要的是什么？'],
    [6, 6, '会好的', '🌿', '[Radio] Rồi mọi chuyện sẽ ổn thôi | 都会好的'],
    [5, 6, '快乐', '☕', '[Podcast] 简单的快乐从哪里来？'],
  ]),
  category('shopping', 285, 'Mua sắm', '购物', [
    [3, 6, '逛商场', '🛍️', 'Một ngày đi trung tâm thương mại (逛商场)'],
    [3, 1, '附近的商店', '🏪', 'Gần đây có cửa hàng nào không? (附近的商店)'],
    [3, 1, '好看吗', '👗', 'Trông mình thế nào? (我穿好看吗？)'],
    [3, 1, '尺码', '📏', 'Hỏi về kích cỡ (有大一号的吗？)'],
    [3, 1, '打折', '🏷️', 'Mặc cả và giảm giá (可以便宜一点吗？)'],
  ]),
  category('journey-to-the-west', 40, 'Tây Du Ký', '西游记', [
    [4, 7, '石猴出世', '🪨', '西游记 1：石猴出世 | Khỉ đá ra đời'],
    [4, 6, '龙宫借宝', '🐉', '西游记 2：龙宫借宝 | Mượn báu vật Long Cung'],
    [4, 6, '大闹天宫', '☁️', '西游记 3：大闹天宫 | Đại náo Thiên Cung'],
    [4, 7, '五行山', '⛰️', '西游记 4：五行山下 | Dưới Ngũ Hành Sơn'],
    [4, 6, '火焰山', '🔥', '西游记 5：三借芭蕉扇 | Ba lần mượn quạt Ba Tiêu'],
  ]),
  category('science', 5, 'Khoa học - Khám phá', '探索', [
    [5, 8, '古罗马', '🏛️', '古罗马人的一天是怎么过的？'],
    [5, 5, '手机电池', '🔋', '为什么手机电池越用越不耐用？'],
    [5, 5, '小行星', '☄️', '恐龙是怎么消失的？'],
    [5, 7, '丝绸之路', '🐫', '丝绸之路上都卖些什么？'],
    [5, 4, '概率', '🎲', '什么是概率？用骰子来说明'],
  ]),
]

/** Lessons that staff publish and those of the learner's own videos are added while the app runs, see src/custom.ts. */
export const LESSONS = CATEGORIES.flatMap((c) => c.lessons)
export const NEW_LESSONS = CATEGORIES.slice(0, 9).map((c) => c.lessons[0]).reverse()
