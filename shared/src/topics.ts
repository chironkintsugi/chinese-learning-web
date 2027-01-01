import { z } from 'zod'

/**
 * Topics of the reading passages, in the order of the lists. Articles are saved with the slug, so it never changes.
 * They have nothing to do with the topics of the lesson library. color is a hue from 0 to 359. hint tells the AI what
 * belongs here; admins read and change it, so it is in their language.
 */
export const TOPICS = [
  { slug: 'food', nameVi: 'Ẩm thực', nameZh: '饮食', emoji: '🍜', color: 24,
    hint: 'Món ăn, đồ uống, nấu nướng, quán ăn, thói quen ăn uống.' },
  { slug: 'family', nameVi: 'Gia đình', nameZh: '家庭', emoji: '👪', color: 330,
    hint: 'Người thân và quan hệ trong nhà: cha mẹ, con cái, ông bà, hôn nhân. Không phải bài chỉ nhắc tới một người thân.' },
  { slug: 'health', nameVi: 'Sức khỏe', nameZh: '健康', emoji: '🩺', color: 0,
    hint: 'Cơ thể, bệnh tật, khám chữa bệnh, tập luyện để khỏe, giấc ngủ, sức khỏe tinh thần.' },
  { slug: 'education', nameVi: 'Giáo dục', nameZh: '教育', emoji: '🎓', color: 220,
    hint: 'Trường lớp, thầy cô, học sinh, thi cử, cách học. Học ngoại ngữ thì thuộc chủ đề ngôn ngữ.' },
  { slug: 'work', nameVi: 'Công việc', nameZh: '职场', emoji: '💼', color: 205,
    hint: 'Nghề nghiệp, tìm việc, đồng nghiệp, công sở, nghỉ hưu.' },
  { slug: 'business', nameVi: 'Kinh doanh', nameZh: '商业', emoji: '📈', color: 45,
    hint: 'Công ty, thị trường, tiền tệ, đầu tư, khởi nghiệp, buôn bán nhìn từ phía người bán.' },
  { slug: 'shopping', nameVi: 'Mua sắm', nameZh: '购物', emoji: '🛍️', color: 310,
    hint: 'Mua hàng, giá cả, cửa hàng, mua trên mạng, đổi trả, nhìn từ phía người mua.' },
  { slug: 'travel', nameVi: 'Du lịch', nameZh: '旅游', emoji: '🧳', color: 190,
    hint: 'Đi chơi xa, điểm tham quan, khách sạn, vé tàu xe và máy bay cho chuyến đi.' },
  { slug: 'nature', nameVi: 'Thiên nhiên', nameZh: '自然', emoji: '🌿', color: 120,
    hint: 'Động vật, cây cỏ, núi sông, thời tiết, mùa trong năm.' },
  { slug: 'environment', nameVi: 'Môi trường', nameZh: '环保', emoji: '♻️', color: 150,
    hint: 'Ô nhiễm, rác, tiết kiệm năng lượng, bảo vệ thiên nhiên, biến đổi khí hậu.' },
  { slug: 'technology', nameVi: 'Công nghệ', nameZh: '科技', emoji: '💻', color: 235,
    hint: 'Máy tính, điện thoại, internet, phần mềm, trí tuệ nhân tạo, robot và cách dùng chúng.' },
  { slug: 'science', nameVi: 'Khoa học', nameZh: '科学', emoji: '🔬', color: 260,
    hint: 'Nghiên cứu, thí nghiệm, vũ trụ, vật lý, sinh học, giải thích hiện tượng.' },
  { slug: 'sports', nameVi: 'Thể thao', nameZh: '体育', emoji: '⚽', color: 90,
    hint: 'Môn thể thao, trận đấu, vận động viên, đội bóng.' },
  { slug: 'entertainment', nameVi: 'Giải trí', nameZh: '娱乐', emoji: '🎬', color: 285,
    hint: 'Phim, âm nhạc, trò chơi, chương trình giải trí, người nổi tiếng, sở thích lúc rảnh.' },
  { slug: 'culture', nameVi: 'Văn hóa', nameZh: '文化', emoji: '🏮', color: 10,
    hint: 'Lễ tết, phong tục, nghệ thuật truyền thống, văn học, lễ nghi.' },
  { slug: 'history', nameVi: 'Lịch sử', nameZh: '历史', emoji: '📜', color: 35,
    hint: 'Triều đại, nhân vật và sự kiện trong quá khứ, di tích, khảo cổ.' },
  { slug: 'language', nameVi: 'Ngôn ngữ', nameZh: '语言', emoji: '🗣️', color: 175,
    hint: 'Học ngoại ngữ, chữ viết, phát âm, phương ngữ, dịch, nguồn gốc của từ.' },
  { slug: 'media', nameVi: 'Truyền thông', nameZh: '媒体', emoji: '📰', color: 245,
    hint: 'Báo chí, tin tức, truyền hình, mạng xã hội như một kênh thông tin, quảng cáo.' },
  { slug: 'society', nameVi: 'Xã hội', nameZh: '社会', emoji: '🤝', color: 270,
    hint: 'Chuyện chung của cộng đồng: luật, chính sách, dân số, tình nguyện, người già và người yếu thế, khác biệt giữa các thế hệ.' },
  { slug: 'city', nameVi: 'Đô thị', nameZh: '城市', emoji: '🏙️', color: 200,
    hint: 'Đời sống và hạ tầng đô thị: giao thông trong thành phố, khu dân cư, nhà ở, quy hoạch.' },
  { slug: 'emotions', nameVi: 'Cảm xúc', nameZh: '情感', emoji: '💞', color: 345,
    hint: 'Tình yêu, tình bạn, vui buồn, cô đơn, cách hiểu và nói ra cảm xúc.' },
  { slug: 'daily-life', nameVi: 'Đời sống hằng ngày', nameZh: '日常生活', emoji: '🏠', color: 60,
    hint: 'Sinh hoạt thường ngày không nghiêng về chủ đề nào khác: thức dậy, dọn nhà, hẹn giờ, việc vặt.' },
] as const
export const TopicSlug = z.enum(TOPICS.map((t) => t.slug))
export type TopicSlug = z.infer<typeof TopicSlug>

const TopicName = z.string().trim().min(1).max(40).regex(/^[^\p{Cc}\p{Cs}]+$/u)
/** One emoji, also a flag or one that is put together from several. */
const Emoji = z.string().trim().max(40)
  .regex(/^(\p{Regional_Indicator}{2}|\p{Extended_Pictographic}[\uFE0F\p{Emoji_Modifier}]?(\u200D\p{Extended_Pictographic}[\uFE0F\p{Emoji_Modifier}]?)*)$/u)
const Color = z.number().int().min(0).max(359)
const Hint = z.string().trim().max(300).regex(/^[^\p{Cc}\p{Cs}]*$/u)

/** What admins changed about a topic; null is as the app ships it. */
export const TopicChange = z.object({
  slug: TopicSlug,
  nameVi: TopicName.nullable(),
  nameZh: TopicName.nullable(),
  emoji: Emoji.nullable(),
  color: Color.nullable(),
  /** What the AI is told about it. */
  hint: Hint.nullable(),
  /** Place in the list, counted from 0. */
  position: z.number().int().nullable(),
  /** Not offered and not suggested any more. */
  hidden: z.boolean(),
  /** This topic is no longer used: its words speak for the other one. */
  mergedInto: TopicSlug.nullable(),
})
export type TopicChange = z.infer<typeof TopicChange>

/** Letters are written large, because classify() does not tell AI from ai. */
export const TopicWord = z.string().trim().toUpperCase().regex(/^[\p{Script=Han}A-Z\d]{1,10}$/u)
/** 1 is an ordinary word; 0 takes it away from the topic. */
const Weight = z.number().min(0).max(5)
export const WordChange = z.object({ slug: TopicSlug, word: TopicWord, weight: Weight })
export type WordChange = z.infer<typeof WordChange>

/** The numbers of classify(). */
export const Classifier = z.object({
  /** A word in the title counts like so many in the text. */
  title: z.number().min(0).max(5),
  /** Repeating a word adds this part of what the time before added. */
  repeat: z.number().min(0).max(0.9),
  /** What a word is still worth to each of its topics when there are two; with three, this part of that. */
  shared: z.number().min(0.1).max(1),
  /** How far topics whose words any text uses, such as family, are held back, see COMMON: 0 is not at all. */
  balance: z.number().min(0).max(1),
  /** A topic is certain when so many different words speak for it … */
  minWords: z.number().int().min(1).max(20),
  /** … and it has so many times the points of the second one. */
  lead: z.number().min(1).max(5),
})
export type Classifier = z.infer<typeof Classifier>
export const CLASSIFIER: Classifier = { title: 2, repeat: 0.5, shared: 0.7, balance: 0.5, minWords: 3, lead: 2 }

/** Everything that admins changed about topics, words and numbers. The rest ships with the app. */
export const TopicChanges = z.object({ topics: z.array(TopicChange), words: z.array(WordChange), classifier: Classifier.partial() })
export type TopicChanges = z.infer<typeof TopicChanges>

export type Topic = Omit<TopicChange, 'position' | 'nameVi' | 'nameZh' | 'emoji' | 'color' | 'hint'> & { nameVi: string; nameZh: string; emoji: string; color: number; hint: string }

/** All topics as admins named and ordered them, also hidden and merged ones. */
export function allTopics(changes: TopicChange[]): Topic[] {
  return TOPICS.map((t, i) => {
    const c = changes.find((c) => c.slug === t.slug)
    return {
      position: c?.position ?? i,
      topic: {
        slug: t.slug, nameVi: c?.nameVi ?? t.nameVi, nameZh: c?.nameZh ?? t.nameZh, emoji: c?.emoji ?? t.emoji, color: c?.color ?? t.color, hint: c?.hint ?? t.hint,
        hidden: c?.hidden ?? false, mergedInto: c?.mergedInto ?? null,
      },
    }
  }).sort((a, b) => a.position - b.position).map((x) => x.topic)
}

/** Only what is to change. mergedInto: null takes a merged topic out again; an empty hint brings back the one of the app. */
export const ChangeTopic = z.object({ nameVi: TopicName, nameZh: TopicName, emoji: Emoji, color: Color, hint: Hint, hidden: z.boolean(), mergedInto: TopicSlug.nullable() }).partial()
export type ChangeTopic = z.infer<typeof ChangeTopic>
/** Every topic once, the first one first. */
export const OrderTopics = z.object({ order: z.array(TopicSlug).length(TOPICS.length).refine((all) => new Set(all).size === all.length) })
export type OrderTopics = z.infer<typeof OrderTopics>
/** weight null: as the app ships it. A word that the app does not ship is then gone. */
export const ChangeWords = z.object({
  words: z.array(z.object({ word: TopicWord, weight: Weight.nullable() })).min(1).max(500).refine((all) => new Set(all.map((w) => w.word)).size === all.length),
})
export type ChangeWords = z.infer<typeof ChangeWords>
