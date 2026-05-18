import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, User, Calendar, Trophy, Users, Bell, Heart, LogOut } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(true) // Mock login state
  const [notifications, setNotifications] = useState(3) // Mock notifications
  const navigate = useNavigate()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const handleLogout = () => {
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          <div style={styles.logoIcon}>⚽</div>
          <div>
            <div style={styles.logoText}>Football Booking</div>
            <div style={styles.logoSubtext}>Đặt sân nhanh chóng</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav style={styles.desktopNav}>
          <Link to="/fields" style={styles.navLink}>
            <Calendar size={18} />
            Đặt Sân
          </Link>
          <Link to="/find-opponent" style={styles.navLink}>
            <Users size={18} />
            Tìm Đối Thủ
          </Link>
          <Link to="/tournaments" style={styles.navLink}>
            <Trophy size={18} />
            Giải Đấu
          </Link>
          <Link to="/my-bookings" style={styles.navLink}>
            <Calendar size={18} />
            Lịch Của Tôi
          </Link>
        </nav>

        {/* User Actions */}
        <div style={styles.userActions}>
          {isLoggedIn ? (
            <>
              <Link to="/favorites" style={styles.iconButton}>
                <Heart size={20} />
              </Link>
              <Link to="/notifications" style={styles.iconButton}>
                <Bell size={20} />
                {notifications > 0 && (
                  <span style={styles.badge}>{notifications}</span>
                )}
              </Link>
              <div style={styles.userMenu}>
                <Link to="/profile" style={styles.userButton}>
                  <User size={20} />
                  <span style={styles.userName}>Nguyễn Văn A</span>
                </Link>
                <button onClick={handleLogout} style={styles.logoutButton}>
                  <LogOut size={18} />
                </button>
              </div>
            </>
          ) : (
            <div style={styles.authButtons}>
              <Link to="/login" className="btn btn-outline">
                Đăng Nhập
              </Link>
              <Link to="/register" className="btn btn-primary">
                Đăng Ký
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button style={styles.menuButton} onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav style={styles.mobileNav} className="slide-in">
          <Link to="/fields" style={styles.mobileNavLink} onClick={toggleMenu}>
            <Calendar size={20} />
            Đặt Sân
          </Link>
          <Link to="/find-opponent" style={styles.mobileNavLink} onClick={toggleMenu}>
            <Users size={20} />
            Tìm Đối Thủ
          </Link>
          <Link to="/tournaments" style={styles.mobileNavLink} onClick={toggleMenu}>
            <Trophy size={20} />
            Giải Đấu
          </Link>
          <Link to="/my-bookings" style={styles.mobileNavLink} onClick={toggleMenu}>
            <Calendar size={20} />
            Lịch Của Tôi
          </Link>
          {!isLoggedIn && (
            <>
              <Link to="/login" style={styles.mobileNavLink} onClick={toggleMenu}>
                Đăng Nhập
              </Link>
              <Link to="/register" style={styles.mobileNavLink} onClick={toggleMenu}>
                Đăng Ký
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}

const styles = {
  header: {
    backgroundColor: 'var(--white)',
    boxShadow: 'var(--shadow)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem',
    gap: '2rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: 'var(--text-dark)',
  },
  logoIcon: {
    fontSize: '2rem',
    background: 'linear-gradient(135deg, var(--primary-green), var(--grass-green))',
    borderRadius: '12px',
    width: '50px',
    height: '50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  logoSubtext: {
    fontSize: '0.75rem',
    color: 'var(--text-gray)',
  },
  desktopNav: {
    display: 'flex',
    gap: '2rem',
    flex: 1,
    justifyContent: 'center',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    color: 'var(--text-dark)',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  },
  userActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconButton: {
    position: 'relative',
    padding: '0.5rem',
    borderRadius: '8px',
    border: 'none',
    background: 'transparent',
    color: 'var(--text-dark)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: '0',
    right: '0',
    backgroundColor: '#ef4444',
    color: 'white',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '0.125rem 0.375rem',
    minWidth: '18px',
    textAlign: 'center',
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  userButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: '1px solid var(--border-gray)',
    background: 'white',
    color: 'var(--text-dark)',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  userName: {
    fontWeight: '500',
  },
  logoutButton: {
    padding: '0.5rem',
    borderRadius: '8px',
    border: 'none',
    background: 'transparent',
    color: 'var(--text-gray)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  authButtons: {
    display: 'flex',
    gap: '0.5rem',
  },
  menuButton: {
    display: 'none',
    padding: '0.5rem',
    border: 'none',
    background: 'transparent',
    color: 'var(--text-dark)',
    cursor: 'pointer',
  },
  mobileNav: {
    display: 'none',
    flexDirection: 'column',
    padding: '1rem',
    borderTop: '1px solid var(--border-gray)',
    backgroundColor: 'white',
  },
  mobileNavLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    textDecoration: 'none',
    color: 'var(--text-dark)',
    fontWeight: '500',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  },
}

// Media query styles (add to index.css)
const mediaStyles = `
  @media (max-width: 768px) {
    header nav[style*="desktopNav"] {
      display: none !important;
    }
    header button[style*="menuButton"] {
      display: block !important;
    }
    header nav[style*="mobileNav"] {
      display: flex !important;
    }
    header div[style*="userName"] {
      display: none !important;
    }
    header div[style*="authButtons"] a span {
      display: none !important;
    }
  }
`

export default Header
