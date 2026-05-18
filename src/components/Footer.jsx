import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.grid}>
          {/* Company Info */}
          <div style={styles.section}>
            <div style={styles.logo}>
              <div style={styles.logoIcon}>⚽</div>
              <div style={styles.logoText}>Football Booking</div>
            </div>
            <p style={styles.description}>
              Hệ thống đặt sân bóng đá hàng đầu Việt Nam. 
              Đặt sân nhanh chóng, thanh toán tiện lợi, trải nghiệm tuyệt vời.
            </p>
            <div style={styles.social}>
              <a href="#" style={styles.socialLink}>
                <Facebook size={20} />
              </a>
              <a href="#" style={styles.socialLink}>
                <Instagram size={20} />
              </a>
              <a href="#" style={styles.socialLink}>
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={styles.section}>
            <h3 style={styles.heading}>Liên Kết Nhanh</h3>
            <ul style={styles.list}>
              <li><Link to="/fields" style={styles.link}>Đặt Sân</Link></li>
              <li><Link to="/find-opponent" style={styles.link}>Tìm Đối Thủ</Link></li>
              <li><Link to="/tournaments" style={styles.link}>Giải Đấu</Link></li>
              <li><Link to="/my-bookings" style={styles.link}>Lịch Đặt Sân</Link></li>
              <li><Link to="/promotions" style={styles.link}>Khuyến Mãi</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div style={styles.section}>
            <h3 style={styles.heading}>Hỗ Trợ</h3>
            <ul style={styles.list}>
              <li><Link to="/help" style={styles.link}>Trung Tâm Trợ Giúp</Link></li>
              <li><Link to="/terms" style={styles.link}>Điều Khoản Sử Dụng</Link></li>
              <li><Link to="/privacy" style={styles.link}>Chính Sách Bảo Mật</Link></li>
              <li><Link to="/refund" style={styles.link}>Chính Sách Hoàn Tiền</Link></li>
              <li><Link to="/contact" style={styles.link}>Liên Hệ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div style={styles.section}>
            <h3 style={styles.heading}>Liên Hệ</h3>
            <ul style={styles.contactList}>
              <li style={styles.contactItem}>
                <MapPin size={18} style={styles.contactIcon} />
                <span>123 Đường ABC, Quận 1, TP.HCM</span>
              </li>
              <li style={styles.contactItem}>
                <Phone size={18} style={styles.contactIcon} />
                <span>1900 1234</span>
              </li>
              <li style={styles.contactItem}>
                <Mail size={18} style={styles.contactIcon} />
                <span>support@footballbooking.vn</span>
              </li>
            </ul>
            <div style={styles.workingHours}>
              <strong>Giờ làm việc:</strong>
              <p>Thứ 2 - Chủ Nhật: 6:00 - 23:00</p>
            </div>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © 2024 Football Booking System. All rights reserved.
          </p>
          <div style={styles.payment}>
            <span style={styles.paymentText}>Phương thức thanh toán:</span>
            <div style={styles.paymentIcons}>
              <span style={styles.paymentIcon}>💳</span>
              <span style={styles.paymentIcon}>🏦</span>
              <span style={styles.paymentIcon}>📱</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: 'var(--text-dark)',
    color: 'white',
    marginTop: '4rem',
  },
  container: {
    padding: '3rem 1rem 1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    fontSize: '1.5rem',
    background: 'linear-gradient(135deg, var(--primary-green), var(--grass-green))',
    borderRadius: '8px',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'white',
  },
  description: {
    color: '#9ca3af',
    lineHeight: '1.6',
    fontSize: '0.9rem',
  },
  social: {
    display: 'flex',
    gap: '1rem',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  heading: {
    fontSize: '1.125rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: 'white',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  link: {
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    fontSize: '0.9rem',
  },
  contactList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    color: '#9ca3af',
    fontSize: '0.9rem',
  },
  contactIcon: {
    color: 'var(--primary-green)',
    flexShrink: 0,
    marginTop: '0.125rem',
  },
  workingHours: {
    marginTop: '0.5rem',
    padding: '1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    fontSize: '0.9rem',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copyright: {
    color: '#9ca3af',
    fontSize: '0.875rem',
  },
  payment: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  paymentText: {
    color: '#9ca3af',
    fontSize: '0.875rem',
  },
  paymentIcons: {
    display: 'flex',
    gap: '0.5rem',
  },
  paymentIcon: {
    fontSize: '1.5rem',
  },
}

export default Footer
