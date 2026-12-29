import { Component, type ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

/** Shown instead of an empty window when drawing a page fails. Leaves the saved data alone. */
export default class ErrorScreen extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="mid crash">
        <div className="nothing" role="alert">
          <span className="nothing-icon"><TriangleAlert size={28} /></span>
          <h1>Có lỗi xảy ra</h1>
          <p>Trang này không hiển thị được. Dữ liệu học của bạn vẫn còn nguyên trên máy. Hãy tải lại, hoặc về trang chủ nếu lỗi lặp lại.</p>
          <div className="row wrap center-row">
            <button className="btn outline tall" onClick={() => location.reload()}>Tải lại trang</button>
            {/* Not a Link: only a fresh start clears the error */}
            <a className="btn outline tall" href="/">Về trang chủ</a>
          </div>
        </div>
      </main>
    )
  }
}
