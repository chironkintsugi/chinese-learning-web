import { Erased, SyncResponse, type ApiError, type AskReset, type CheckReset, type ChangePassword, type Confirming, type ConfirmEmail, type ConfirmReset, type DeleteAccount, type LessonSentences, type Library, type Login, type PasswordReset, type Reading, type ReadingPage, type ReadingTopics, type Register, type Registration, type ResendCode, type Session, type SyncRequest } from '@schinese/shared'

/** A failed request. code comes from the server, or is 'unreachable' when it gave no usable answer. */
export class ApiFailure extends Error {
  constructor(readonly code: string, readonly fields: string[] = []) {
    super(code)
  }
}

/** What to tell the learner about the code of a failure. */
export function explain(code: string, fields: string[] = []) {
  switch (code) {
    case 'invalid_credentials': return 'Email hoặc mật khẩu không đúng.'
    case 'email_taken': return 'Email này đã có tài khoản. Hãy đăng nhập.'
    case 'no_account': return 'Chưa có tài khoản nào dùng email này. Hãy kiểm tra lại hoặc tạo tài khoản.'
    case 'wrong_code': return 'Mã chưa đúng. Hãy kiểm tra lại.'
    case 'code_expired': return 'Mã đã hết hạn hoặc bị nhập sai quá nhiều lần. Hãy lấy mã mới.'
    case 'registration_over': return 'Lượt đăng ký này đã quá 24 giờ. Hãy nhập lại thông tin.'
    case 'mail_failed': return 'Chưa gửi được email. Hãy kiểm tra địa chỉ hoặc thử lại sau.'
    case 'too_many_requests': return 'Bạn đã thử quá nhiều lần. Hãy đợi một lúc rồi thử lại.'
    case 'invalid_input':
      if (fields.includes('code')) return 'Mã chưa đúng. Hãy kiểm tra lại.'
      if (fields.includes('avatar')) return 'Không dùng được ảnh này. Hãy chọn ảnh khác.'
      if (fields.includes('emoji')) return 'Hãy nhập đúng một biểu tượng cảm xúc.'
      if (fields.includes('nameVi') || fields.includes('nameZh')) return 'Tên chủ đề cần từ 1 đến 40 ký tự.'
      if (fields.includes('words')) return 'Mỗi từ chỉ gồm chữ Hán, chữ Latinh hoặc chữ số, dài tối đa 10 ký tự; mỗi lần thêm tối đa 500 từ.'
      if (fields.includes('url')) return 'Link cần bắt đầu bằng http:// hoặc https://.'
      if (fields.includes('sourceUrl')) return 'Link của nguồn cần bắt đầu bằng http:// hoặc https://.'
      if (fields.some((f) => f.startsWith('sentences'))) return 'Bài có quá nhiều câu, hoặc có câu hay bản dịch quá dài. Hãy tách nhỏ hơn.'
      if (fields.includes('first') || fields.includes('last')) return 'Tên và họ chỉ được dài tối đa 40 ký tự.'
      return fields.includes('email') ? 'Email chưa đúng. Hãy kiểm tra lại.' : 'Mật khẩu cần từ 10 đến 200 ký tự.'
    case 'other_account':
    case 'unauthorized': return 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.'
    case 'wrong_password': return 'Mật khẩu hiện tại không đúng.'
    case 'confirmation_needed': return 'Đã quá 10 phút từ lần xác nhận với Google. Hãy xác nhận lại.'
    case 'password_needed': return 'Hãy nhập lại mật khẩu để tiếp tục.'
    case 'password_missing': return 'Tài khoản của bạn chưa có mật khẩu. Hãy đặt mật khẩu trong trang Hồ sơ rồi thử lại.'
    case 'unknown_email': return 'Chưa có tài khoản nào dùng email này. Người đó cần tự tạo tài khoản trước.'
    case 'already_member': return 'Người này đã có trong đội ngũ.'
    case 'no_member': return 'Người này không còn trong đội ngũ.'
    case 'last_admin': return 'Đội ngũ cần ít nhất một quản trị viên.'
    case 'no_lesson':
    case 'no_article': return 'Bài này vừa bị xóa. Hãy tải lại trang để giữ phần bạn viết thành bài mới.'
    case 'not_author': return 'Chỉ người viết và quản trị viên sửa được bài này.'
    case 'lesson_waiting': return 'Bài đang chờ duyệt. Hãy tải lại trang, rút bài lại rồi sửa.'
    case 'lesson_incomplete': return 'Bài còn thiếu thông tin nên chưa xuất bản được.'
    case 'lesson_published': return 'Bài đã xuất bản nên không xóa được. Hãy ẩn bài.'
    case 'sentences_fixed': return 'Bài đã xuất bản nên không thêm, bớt hay đổi thứ tự câu được. Muốn vậy, hãy tạo bản sao.'
    case 'lesson_changed':
    case 'article_changed': return 'Bài vừa được lưu ở nơi khác. Hãy bấm Lưu lần nữa để chọn bản cần giữ.'
    case 'topic_merged': return 'Chủ đề được chọn vừa được gộp vào chủ đề khác. Hãy tải lại trang rồi chọn lại.'
    case 'topic_has_merged': return 'Có chủ đề khác đang gộp vào chủ đề này. Hãy tải lại trang và tách chúng ra trước.'
    case 'article_waiting': return 'Bài đang chờ duyệt. Hãy tải lại trang, rút bài lại rồi sửa.'
    case 'article_incomplete': return 'Bài còn thiếu thông tin nên chưa xuất bản được.'
    case 'ai_off': return 'Máy chủ chưa bật AI.'
    case 'ai_budget': return 'Ngân sách AI của tháng này không còn đủ. Quản trị viên đổi được ở trang Bộ phân loại.'
    case 'ai_refused': return 'AI từ chối đọc nội dung này.'
    case 'ai_failed': return 'AI chưa trả lời được. Hãy thử lại sau.'
    case 'article_not_waiting': return 'Bài không còn chờ duyệt. Hãy tải lại trang để xem.'
    case 'article_visible': return 'Người học đã có bản này rồi. Hãy tải lại trang để xem.'
    case 'article_unpublished': return 'Người học chưa có bài này. Hãy tải lại trang để xem.'
    case 'article_published': return 'Người học đang đọc bài này. Hãy đưa bài vào lưu trữ trước khi xóa.'
    case 'no_import': return 'Lượt tải này không còn bài nào. Hãy tải lại trang để xem.'
    case 'page_address': return 'Không lấy được từ địa chỉ này. Chỉ dùng được link của trang công khai trên mạng.'
    case 'page_unreachable': return 'Trang này không trả lời. Hãy kiểm tra link hoặc thử lại sau.'
    case 'page_refused': return 'Trang này không tồn tại hoặc không cho lấy nội dung. Hãy chép nội dung vào file Word hoặc .txt.'
    case 'page_not_html': return 'Link này không phải trang web. Nếu là file, hãy tải về máy rồi chọn file đó.'
    case 'page_too_large': return 'Trang này quá lớn. Hãy chép nội dung vào file Word hoặc .txt.'
    case 'no_version': return 'Bản này không còn. Hãy tải lại trang để xem.'
    case 'last_sign_in_method': return 'Đây là cách đăng nhập duy nhất của bạn nên chưa thể hủy liên kết.'
    case 'google_email_taken': return 'Tài khoản có email này đang liên kết với một tài khoản Google khác. Hãy đăng nhập bằng tài khoản Google đó hoặc bằng mật khẩu.'
    case 'google_in_use': return 'Tài khoản Google này đang thuộc về một tài khoản khác. Hãy chọn tài khoản Google khác.'
    case 'google_already_linked': return 'Bạn đã liên kết một tài khoản Google khác. Hãy hủy liên kết đó trước.'
    case 'google_wrong_account': return 'Đó không phải tài khoản Google đang liên kết. Hãy chọn đúng tài khoản.'
    case 'google_unverified': return 'Google chưa xác minh email này. Hãy xác minh với Google hoặc dùng tài khoản khác.'
    case 'google_cancelled': return 'Bạn đã hủy ở trang Google. Hãy thử lại khi sẵn sàng.'
    case 'google_expired': return 'Lượt kết nối với Google đã hết hạn. Hãy thử lại.'
    case 'google_unavailable': return 'Máy chủ này chưa bật đăng nhập bằng Google.'
    default: return code.startsWith('google_') ? 'Không kết nối được với Google. Hãy thử lại sau.' : 'Không kết nối được máy chủ. Hãy thử lại sau.'
  }
}
export const explainFailure = (e: unknown) => (e instanceof ApiFailure ? explain(e.code, e.fields) : explain('unreachable'))

/** After this long a server that accepts requests but never answers counts as unreachable. Slow connections need time for large syncs. */
const TIMEOUT = 60_000

/** Functions for the admin area stand in src/admin/api.ts, so that learners do not load them. */
export async function call<T>(method: string, path: string, body?: unknown, keepalive = false): Promise<T> {
  let res: Response
  let data: unknown
  try {
    res = await fetch(`/api${path}`, {
      method, keepalive, signal: AbortSignal.timeout(TIMEOUT),
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (res.status === 204) return undefined as T
    data = await res.json()
  } catch {
    throw new ApiFailure('unreachable')
  }
  if (res.ok) return data as T
  const error = (data as Partial<ApiError> | null)?.error
  throw new ApiFailure(error?.code ?? 'unreachable', Object.keys(error?.fields ?? {}))
}

export const getSession = () => call<Session>('GET', '/session')
export const postLogin = (body: Login) => call<Session>('POST', '/auth/login', body)
export const postRegister = (body: Register) => call<Registration>('POST', '/auth/register', body)
export const postResend = (body: ResendCode) => call<void>('POST', '/auth/register/resend', body)
export const postConfirm = (body: ConfirmEmail) => call<Session>('POST', '/auth/register/confirm', body)
export const postReset = (body: AskReset) => call<PasswordReset>('POST', '/auth/password/reset', body)
export const postCheckReset = (body: CheckReset) => call<void>('POST', '/auth/password/reset/check', body)
export const postConfirmReset = (body: ConfirmReset) => call<Session>('POST', '/auth/password/reset/confirm', body)
export const postLogout = () => call<void>('POST', '/auth/logout')
export const postPassword = (body: ChangePassword) => call<void>('POST', '/me/password', body)
export const postLogoutAll = () => call<void>('POST', '/me/logout-all')
export const deleteMe = (body: DeleteAccount) => call<void>('DELETE', '/me', body)
export const deleteGoogle = () => call<void>('DELETE', '/me/identities/google')
/** The lessons that staff have published, without their sentences. */
export const getLibrary = () => call<Library>('GET', '/lessons')
export const getSentences = (id: string, version: number) => call<LessonSentences>('GET', `/lessons/${id}?v=${version}`)
/** Articles that staff have published, without their text. */
export function getReadings(filter: { topic: string | null; level: number | null; read: 'yes' | 'no' | null; q: string; cursor?: string }) {
  const p = new URLSearchParams()
  for (const [key, value] of Object.entries(filter)) if (value) p.set(key, String(value))
  return call<ReadingPage>('GET', `/articles${p.size ? `?${p}` : ''}`)
}
export const getReadingTopics = () => call<ReadingTopics>('GET', '/articles/topics')
export const getReading = (id: string) => call<Reading>('GET', `/articles/${id}`)
/** The answer goes into saved data, so it is checked first. */
export async function postSync(body: SyncRequest) {
  // Lets the request finish when the tab is closed; browsers allow that only up to 64 KB
  const small = JSON.stringify(body).length < 20_000
  const answer = SyncResponse.safeParse(await call<unknown>('POST', '/sync', body, small))
  if (!answer.success) throw new ApiFailure('unreachable')
  return answer.data
}
export async function deleteData(userId: string) {
  const answer = Erased.safeParse(await call<unknown>('DELETE', '/me/data', { userId }))
  if (!answer.success) throw new ApiFailure('unreachable')
  return answer.data
}
/** Pages to visit, not to fetch: the server sends the browser on to Google. */
export const GOOGLE_SIGN_IN = '/api/auth/google'
export const GOOGLE_LINK = '/api/auth/google?link=1'
/** For an account without a password; comes back to /profile?confirmed=<what>. */
export const googleConfirm = (what: Confirming) => `/api/auth/google?confirm=${what}`
