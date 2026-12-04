import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const FEATURES = [
  {
    id: 'vite',
    tag: 'Build Tool',
    title: 'Vite 8 & HMR tức thì',
    description:
      'Khởi động máy chủ phát triển nhanh chóng và cập nhật giao diện gần như ngay lập tức khi chỉnh sửa mã nguồn.',
    accent: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 2 4.5 13.5h6.5L10 22l9.5-12H13l0-8Z"
        />
      </svg>
    ),
  },
  {
    id: 'react',
    tag: 'UI Library',
    title: 'React 19 Component',
    description:
      'Xây dựng giao diện theo từng thành phần độc lập, dễ tái sử dụng và quản lý trạng thái rõ ràng bằng Hooks.',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4.2" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'eslint',
    tag: 'Code Quality',
    title: 'Chuẩn hóa với ESLint 10',
    description:
      'Tích hợp Flat Config cùng bộ quy tắc React Hooks & Fast Refresh giúp phát hiện lỗi sớm và giữ mã nguồn sạch.',
    accent: 'emerald',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3 4.5 6.5v5.5c0 4.6 3.1 8.1 7.5 9.5 4.4-1.4 7.5-4.9 7.5-9.5V6.5L12 3Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.2 2 2 4-4.2" />
      </svg>
    ),
  },
]

const STEP_OPTIONS = [1, 5, 10]
const ICONS_PATH = `${import.meta.env.BASE_URL}icons.svg`

function App() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const counterStatus =
    count > 0 ? 'Giá trị dương' : count < 0 ? 'Giá trị âm' : 'Trạng thái ban đầu'

  return (
    <div className="page">
      <div className="bg-glow" aria-hidden="true" />

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#overview" className="brand">
            <span className="brand-mark">
              <img src={reactLogo} alt="" className="brand-logo" />
            </span>
            <span className="brand-text">
              Hello React
              <small>ITC · Ứng dụng Web</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Điều hướng chính">
            <a href="#overview">Tổng quan</a>
            <a href="#features">Công nghệ</a>
            <a href="#resources">Tài liệu</a>
          </nav>

          <div className="nav-actions">
            <span className="student-pill" title="Thông tin sinh viên">
              <span className="student-index">14</span>
              <span>Nguyễn Khánh</span>
            </span>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
              }
              title={theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="overview" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="status-dot" aria-hidden="true" />
                <span>14 - Nguyễn Khánh · Dự án React khởi đầu</span>
              </div>

              <h1 className="hero-title">
                Xây dựng giao diện web{' '}
                <span className="gradient-text">hiện đại &amp; tinh gọn</span>
              </h1>

              <p className="hero-description">
                Không gian thực hành <strong>React 19</strong> kết hợp cùng{' '}
                <strong>Vite 8</strong> và <strong>ESLint 10</strong>. Chỉnh sửa tệp{' '}
                <code>src/App.jsx</code> và lưu lại để xem thay đổi tức thì với Hot Module
                Replacement.
              </p>

              <div className="hero-cta">
                <a href="#features" className="btn btn-primary">
                  Khám phá kiến trúc
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 10h11m0 0-4-4m4 4-4 4"
                    />
                  </svg>
                </a>
                <a
                  href="https://react.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Tài liệu React
                </a>
              </div>

              <dl className="metrics-strip">
                <div>
                  <dt>Framework</dt>
                  <dd>React 19.3</dd>
                </div>
                <div>
                  <dt>Bundler</dt>
                  <dd>Vite 8.4</dd>
                </div>
                <div>
                  <dt>Linter</dt>
                  <dd>ESLint 10</dd>
                </div>
              </dl>
            </div>

            <div className="playground-wrapper">
              <div className="playground-card">
                <div className="window-bar">
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="window-title">React State Playground</span>
                  <div className="window-logos">
                    <img src={reactLogo} alt="React" />
                    <img src={viteLogo} alt="Vite" />
                  </div>
                </div>

                <div className="playground-body">
                  <div className="counter-header">
                    <span className="counter-label">Bộ đếm trạng thái</span>
                    <span
                      className={`counter-status ${
                        count > 0 ? 'positive' : count < 0 ? 'negative' : 'neutral'
                      }`}
                    >
                      {counterStatus}
                    </span>
                  </div>

                  <div className="counter-display" aria-live="polite">
                    {count}
                  </div>

                  <div className="step-picker">
                    <span className="step-label">Bước nhảy:</span>
                    <div className="step-options" role="group" aria-label="Chọn bước nhảy">
                      {STEP_OPTIONS.map((value) => (
                        <button
                          key={value}
                          type="button"
                          className={`step-chip ${step === value ? 'active' : ''}`}
                          onClick={() => setStep(value)}
                        >
                          ±{value}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="counter-controls">
                    <button
                      type="button"
                      className="control-btn"
                      onClick={() => setCount((c) => c - step)}
                    >
                      − Giảm {step}
                    </button>
                    <button
                      type="button"
                      className="control-btn control-primary"
                      onClick={() => setCount((c) => c + step)}
                    >
                      + Tăng {step}
                    </button>
                    <button
                      type="button"
                      className="control-btn control-ghost"
                      onClick={() => setCount(0)}
                      disabled={count === 0}
                    >
                      Đặt lại
                    </button>
                  </div>

                  <div className="code-snippet">
                    <span className="code-prompt">&gt;</span>
                    <code>
                      const [count, setCount] = useState({count})
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">Nền tảng công nghệ</span>
              <h2>Sẵn sàng cho phát triển ứng dụng web chuyên nghiệp</h2>
              <p>
                Cấu trúc gọn gàng, tối ưu hiệu năng phát triển và dễ dàng mở rộng khi xây
                dựng các bài thực hành lớn hơn.
              </p>
            </div>

            <div className="features-grid">
              {FEATURES.map((feature) => (
                <article key={feature.id} className="feature-card">
                  <div className="feature-top">
                    <div className={`feature-icon accent-${feature.accent}`}>
                      {feature.icon}
                    </div>
                    <span className="feature-tag">{feature.tag}</span>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="section section-muted">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">Tài nguyên &amp; Cộng đồng</span>
              <h2>Tài liệu tham khảo nhanh</h2>
            </div>

            <div className="resources-grid">
              <div className="resource-panel">
                <div className="panel-header">
                  <svg className="panel-icon" role="presentation" aria-hidden="true">
                    <use href={`${ICONS_PATH}#documentation-icon`}></use>
                  </svg>
                  <div>
                    <h3>Tài liệu chính thức</h3>
                    <p>Hướng dẫn đầy đủ cho React và Vite</p>
                  </div>
                </div>
                <div className="resource-links">
                  <a
                    href="https://vite.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <img src={viteLogo} alt="" className="resource-img" />
                    <span>Khám phá Vite</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <a
                    href="https://react.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <img src={reactLogo} alt="" className="resource-img" />
                    <span>Học React</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              <div className="resource-panel">
                <div className="panel-header">
                  <svg className="panel-icon" role="presentation" aria-hidden="true">
                    <use href={`${ICONS_PATH}#social-icon`}></use>
                  </svg>
                  <div>
                    <h3>Kết nối cộng đồng</h3>
                    <p>Theo dõi cập nhật mới nhất từ hệ sinh thái Vite</p>
                  </div>
                </div>
                <div className="resource-links social-grid">
                  <a
                    href="https://github.com/vitejs/vite"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <svg className="social-svg" role="presentation" aria-hidden="true">
                      <use href={`${ICONS_PATH}#github-icon`}></use>
                    </svg>
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://chat.vite.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <svg className="social-svg" role="presentation" aria-hidden="true">
                      <use href={`${ICONS_PATH}#discord-icon`}></use>
                    </svg>
                    <span>Discord</span>
                  </a>
                  <a
                    href="https://x.com/vite_js"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <svg className="social-svg" role="presentation" aria-hidden="true">
                      <use href={`${ICONS_PATH}#x-icon`}></use>
                    </svg>
                    <span>X.com</span>
                  </a>
                  <a
                    href="https://bsky.app/profile/vite.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <svg className="social-svg" role="presentation" aria-hidden="true">
                      <use href={`${ICONS_PATH}#bluesky-icon`}></use>
                    </svg>
                    <span>Bluesky</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-author">
            <strong>14 - Nguyễn Khánh</strong> · Môn Ứng dụng Web (ITC)
          </p>
          <p className="footer-stack">React 19 · Vite 8 · ESLint 10</p>
        </div>
      </footer>
    </div>
  )
}

export default App
