import { Link } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'

const LoginPage = () => {
  return (
    <div className="login-page" style={styles.page}>
      <div className="container">
        <div className="card" style={styles.card}>
          <div style={styles.logo}>⚽</div>
          <h1 style={styles.title}>Đăng Nhập</h1>
          <p style={styles.subtitle}>Chào mừng bạn trở lại!</p>
          
          <form style={styles.form}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={styles.inputGroup}>
                <Mail size={20} />
                <input type="email" className="form-input" placeholder="email@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Mật khẩu</label>
              <div style={styles.inputGroup}>
                <Lock size={20} />
                <input type="password" className="form-input" placeholder="••••••••" />
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
              Đăng Nhập
            </button>
          </form>
          
          <p style={styles.footer}>
            Chưa có tài khoản? <Link to="/register" style={styles.link}>Đăng ký ngay</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { padding: '4rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' },
  card: { maxWidth: '400px', margin: '0 auto', padding: '2rem', textAlign: 'center' },
  logo: { fontSize: '4rem', marginBottom: '1rem' },
  title: { fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' },
  subtitle: { color: 'var(--text-gray)', marginBottom: '2rem' },
  form: { textAlign: 'left' },
  inputGroup: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', border: '1px solid var(--border-gray)', borderRadius: '8px' },
  submitBtn: { width: '100%', marginTop: '1rem' },
  footer: { marginTop: '1.5rem', color: 'var(--text-gray)' },
  link: { color: 'var(--primary-green)', fontWeight: '600', textDecoration: 'none' },
}

export default LoginPage
