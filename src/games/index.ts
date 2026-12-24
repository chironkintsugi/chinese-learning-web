import type { ComponentType } from 'react'
import type { Word } from '../vocab'
import Drag from './Drag'
import Match from './Match'
import Quiz from './Quiz'
import Shooter from './Shooter'

export type Result = { score: number; summary: string; missed: Word[] }
export type GameProps = { words: Word[]; onEnd: (r: Result) => void }

export type Game = { id: string; title: string; text: string; featured?: boolean; how: string[]; Play: ComponentType<GameProps> }

export const GAMES: Game[] = [
  {
    id: 'word-shooter', title: 'Bắn từ', text: 'Bắn thiên thạch mang nghĩa đúng trước khi hết giờ', featured: true, Play: Shooter,
    how: ['Xem từ tiếng Trung ở cạnh tàu.', 'Nhấn vào thiên thạch mang nghĩa đúng, hoặc bấm phím 1–4.', 'Bắn sai hoặc để thiên thạch rơi xuống sẽ mất một mạng. Bạn có 3 mạng và 60 giây.', 'Bắn đúng liên tiếp được cộng thêm điểm, thiên thạch rơi nhanh dần.'],
  },
  {
    id: 'quiz', title: 'Trắc nghiệm', text: 'Chọn đáp án đúng trong 4 lựa chọn trước khi hết giờ', Play: Quiz,
    how: ['Mỗi lượt có 10 câu, mỗi câu 10 giây.', 'Chọn đáp án bằng chuột hoặc phím 1–4.', 'Trả lời càng nhanh càng nhiều điểm.'],
  },
  {
    id: 'matching', title: 'Nối từ', text: 'Nối từ tiếng Trung với nghĩa tiếng Việt nhanh nhất có thể', Play: Match,
    how: ['Nhấn một từ bên trái rồi nhấn nghĩa của nó bên phải (hoặc ngược lại).', 'Nối đủ 6 cặp để hoàn thành.', 'Mỗi giây trừ 2 điểm, mỗi lần nối sai trừ 10 điểm.'],
  },
  {
    id: 'drag-and-drop', title: 'Kéo & Thả', text: 'Kéo từng từ vào nghĩa hoặc chỗ trống trong câu', Play: Drag,
    how: ['Vòng 1: kéo từ vào đúng nghĩa. Vòng 2: kéo từ vào chỗ trống trong câu.', 'Không kéo được thì nhấn vào từ rồi nhấn vào ô cần đặt.', 'Mỗi từ đúng 10 điểm, mỗi lần đặt sai trừ 3 điểm.'],
  },
]
