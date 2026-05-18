import { Link } from 'react-router-dom'
import { Search, Calendar, Users, Trophy, Star, Clock, MapPin, TrendingUp } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: <Calendar size={32} />,
      title: 'Đặt Sân Nhanh',
      description: 'Đặt sân chỉ trong vài phút với giao diện thân thiện'
    },
    {
      icon: <Users size={32} />,
      title: 'Tìm Đối Thủ',
      description: 'Kết nối với các đội bóng cùng trình độ'
    },
    {
      icon: <Trophy size={32} />,
      title: 'Tổ Chức Giải',
      description: 'Thuê sân và tổ chức giải đấu chuyên nghiệp'
    },
    {
      icon: <Star size={32} />,
      title: 'Ưu Đãi Hấp Dẫn',
      description: 'Nhiều chương trình khuyến mãi và voucher'
    }
  ]

  const popularFields = [
    {
      id: 1,
      name: 'Sân Bóng Thành Phố',
      image: '🏟️',
      location: 'Quận 1, TP.HCM',
      price: '300.000đ',
      rating: 4.8,
      reviews: 156,
      type: 'Sân 5 người'
    },
    {
      id: 2,
      name: 'Sân Bóng Riverside',
      image: '⚽',
      location: 'Quận 2, TP.HCM',
      price: '400.000đ',
      rating: 4.9,
      reviews: 203,
      type: 'Sân 7 người'
    },
    {
      id: 3,
      name: 'Sân Bóng Green Park',
      image: '🌳',
      location: 'Quận 3, TP.HCM',
      price: '350.000đ',
      rating: 4.7,
      reviews: 128,
      type: 'Sân 5 người'
    },
    {
      id: 4,
      name: 'Sân Bóng Champions',
      image: '🏆',
      location: 'Quận 7, TP.HCM',
      price: '500.000đ',
      rating: 5.0,
      reviews: 89,
      type: 'Sân 11 người'
    }
  ]

  const stats = [
    { number: '500+', label: 'Sân Bóng' },
    { number: '10,000+', label: 'Khách Hàng' },
    { number: '50,000+', label: 'Lượt Đặt' },
    { number: '4.9/5', label: 'Đánh Giá' }
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container">
          <div style={styles.heroContent} className="fade-in">
            <h1 style={styles.heroTitle}>
              Đặt Sân Bóng Đá
              <span style={styles.heroTitleHighlight}> Nhanh Chóng & Tiện Lợi</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Hệ thống đặt sân bóng đá hàng đầu với hơn 500+ sân trên toàn quốc
            </p>

            {/* Search Bar */}
            <div style={styles.searchBar}>
              <div style={styles.searchInput}>
                <MapPin size={20} style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Tìm sân theo khu vực..."
                  style={styles.input}
                />
              </div>
              <div style={styles.searchInput}>
                <Calendar size={20} style={styles.searchIcon} />
                <input
                  type="date"
                  style={styles.input}
                />
              </div>
              <div style={styles.searchInput}>
                <Clock size={20} style={styles.searchIcon} />
                <select style={styles.input}>
                  <option>Chọn giờ</option>
                  <option>06:00 - 08:00</option>
                  <option>08:00 - 10:00</option>
                  <option>10:00 - 12:00</option>
                  <option>14:00 - 16:00</option>
                  <option>16:00 - 18:00</option>
                  <option>18:00 - 20:00</option>
                  <option>20:00 - 22:00</option>
                </select>
              </div>
              <button className="btn btn-primary" style={styles.searchButton}>
                <Search size={20} />
                Tìm Sân
              </button>
            </div>

            {/* Quick Actions */}
            <div style={styles.quickActions}>
              <Link to="/find-opponent" className="btn btn-secondary">
                <Users size={20} />
                Tìm Đối Thủ
              </Link>
              <Link to="/tournaments" className="btn btn-secondary">
                <Trophy size={20} />
                Giải Đấu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <div className="container">
          <div style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} style={styles.statCard} className="fade-in">
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.section}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Tại Sao Chọn Chúng Tôi?</h2>
          <div className="grid grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="card fade-in" style={styles.featureCard}>
                <div style={styles.featureIcon}>{feature.icon}</div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Fields Section */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Sân Bóng Phổ Biến</h2>
            <Link to="/fields" className="btn btn-outline">
              Xem Tất Cả
            </Link>
          </div>
          <div className="grid grid-cols-4">
            {popularFields.map((field) => (
              <Link
                key={field.id}
                to={`/fields/${field.id}`}
                className="card fade-in"
                style={styles.fieldCard}
              >
                <div style={styles.fieldImage}>{field.image}</div>
                <div style={styles.fieldContent}>
                  <div style={styles.fieldHeader}>
                    <h3 style={styles.fieldName}>{field.name}</h3>
                    <span className="badge badge-success">{field.type}</span>
                  </div>
                  <div style={styles.fieldLocation}>
                    <MapPin size={16} />
                    {field.location}
                  </div>
                  <div style={styles.fieldFooter}>
                    <div style={styles.fieldRating}>
                      <Star size={16} fill="var(--primary-green)" color="var(--primary-green)" />
                      <span>{field.rating}</span>
                      <span style={styles.fieldReviews}>({field.reviews})</span>
                    </div>
                    <div style={styles.fieldPrice}>{field.price}/giờ</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div className="container">
          <div style={styles.ctaContent}>
            <h2 style={styles.ctaTitle}>Sẵn Sàng Đá Bóng?</h2>
            <p style={styles.ctaSubtitle}>
              Đăng ký ngay để nhận ưu đãi 20% cho lần đặt sân đầu tiên
            </p>
            <Link to="/register" className="btn btn-primary" style={styles.ctaButton}>
              Đăng Ký Ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, var(--primary-green) 0%, var(--grass-green) 100%)',
    padding: '4rem 0',
    color: 'white',
  },
  heroContent: {
    textAlign: 'center',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    marginBottom: '1rem',
    lineHeight: '1.2',
  },
  heroTitleHighlight: {
    display: 'block',
    color: '#fef3c7',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
    opacity: 0.95,
  },
  searchBar: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr 1.5fr auto',
    gap: '1rem',
    backgroundColor: 'white',
    padding: '1rem',
    borderRadius: '12px',
    boxShadow: 'var(--shadow-lg)',
    marginBottom: '2rem',
  },
  searchInput: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem',
    borderRight: '1px solid var(--border-gray)',
  },
  searchIcon: {
    color: 'var(--primary-green)',
  },
  input: {
    border: 'none',
    outline: 'none',
    width: '100%',
    fontSize: '1rem',
    color: 'var(--text-dark)',
  },
  searchButton: {
    whiteSpace: 'nowrap',
  },
  quickActions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  statsSection: {
    padding: '3rem 0',
    backgroundColor: 'white',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2rem',
  },
  statCard: {
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: 'var(--primary-green)',
    marginBottom: '0.5rem',
  },
  statLabel: {
    fontSize: '1rem',
    color: 'var(--text-gray)',
    fontWeight: '500',
  },
  section: {
    padding: '4rem 0',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  featureCard: {
    textAlign: 'center',
  },
  featureIcon: {
    color: 'var(--primary-green)',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: 'var(--text-dark)',
  },
  featureDescription: {
    color: 'var(--text-gray)',
  },
  fieldCard: {
    textDecoration: 'none',
    color: 'inherit',
    overflow: 'hidden',
  },
  fieldImage: {
    fontSize: '4rem',
    textAlign: 'center',
    padding: '2rem',
    background: 'linear-gradient(135deg, var(--light-green), #d1fae5)',
  },
  fieldContent: {
    padding: '1rem',
  },
  fieldHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.5rem',
    gap: '0.5rem',
  },
  fieldName: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  fieldLocation: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-gray)',
    fontSize: '0.875rem',
    marginBottom: '1rem',
  },
  fieldFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldRating: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  fieldReviews: {
    color: 'var(--text-gray)',
    fontWeight: '400',
  },
  fieldPrice: {
    fontSize: '1.125rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, var(--primary-green) 0%, var(--grass-green) 100%)',
    padding: '4rem 0',
    color: 'white',
  },
  ctaContent: {
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  ctaSubtitle: {
    fontSize: '1.125rem',
    marginBottom: '2rem',
    opacity: 0.95,
  },
  ctaButton: {
    fontSize: '1.125rem',
    padding: '1rem 2rem',
    backgroundColor: 'white',
    color: 'var(--primary-green)',
  },
}

export default HomePage
