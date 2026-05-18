import { Link } from 'react-router-dom'
import { Mail, Lock, User, Phone } from 'lucide-react'

const RegisterPage = () => {
  return (
    <div className="register-page" style={styles.page}>
      <div className="container">
        <div className="card" style={styles.card}>
          <div style={styles.logo}>⚽</div>
          <h1 style={styles.title}>Đăng Ký</h1>
          <p style={styles.subtitle}>Tạo tài khoản mới</p>
          
          <form style={styles.form}>
            <div className="form-group">
              <label className="form-label">Họ và tên</label>
              <div style={styles.inputGroup}>
                <User size={20} />
                <input type="text" className="form-input" placeholder="Nguyễn Văn A" />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={styles.inputGroup}>
                <Mail size={20} />
                <input type="email" className="form-input" placeholder="email@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Số điện thoại</label>
              <div style={styles.inputGroup}>
                <Phone size={20} />
                <input type="tel" className="form-input" placeholder="0901234567" />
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
              Đăng Ký
            </button>
          </form>
          
          <p style={styles.footer}>
            Đã có tài khoản? <Link to="/login" style={styles.link}>Đăng nhập</Link>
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

export default RegisterPage
