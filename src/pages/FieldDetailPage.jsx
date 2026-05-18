import { Link, useParams } from 'react-router-dom'
import { MapPin, Star, Clock, DollarSign, Wifi, Car, Coffee, Users } from 'lucide-react'

const FieldDetailPage = () => {
  const { id } = useParams()

  const field = {
    id,
    name: 'Sân Bóng Thành Phố',
    type: 'Sân 5 người',
    rating: 4.8,
    reviews: 156,
    price: 300000,
    location: 'Quận 1, TP.HCM',
    address: '123 Đường Lê Lợi, Phường Bến Nghé',
    phone: '0901234567',
    images: ['🏟️', '⚽', '🌟', '🎯'],
    description: 'Sân bóng đá chất lượng cao với cỏ nhân tạo thế hệ mới, hệ thống đèn chiếu sáng hiện đại, phòng thay đồ sạch sẽ và đầy đủ tiện nghi.',
    amenities: [
      { icon: <Wifi size={20} />, name: 'Wifi miễn phí' },
      { icon: <Car size={20} />, name: 'Bãi đỗ xe' },
      { icon: <Coffee size={20} />, name: 'Căn tin' },
      { icon: <Users size={20} />, name: 'Phòng thay đồ' },
    ],
    openHours: '06:00 - 23:00',
    priceList: [
      { time: '06:00 - 12:00', price: 250000 },
      { time: '12:00 - 17:00', price: 300000 },
      { time: '17:00 - 23:00', price: 400000 },
    ]
  }

  const reviews = [
    { id: 1, user: 'Nguyễn Văn A', rating: 5, comment: 'Sân đẹp, cỏ tốt, giá hợp lý', date: '2024-05-10' },
    { id: 2, user: 'Trần Văn B', rating: 4, comment: 'Sân ok, nhưng bãi đỗ xe hơi nhỏ', date: '2024-05-08' },
    { id: 3, user: 'Lê Thị C', rating: 5, comment: 'Rất hài lòng, sẽ quay lại', date: '2024-05-05' },
  ]

  return (
    <div className="field-detail-page" style={styles.page}>
      <div className="container">
        {/* Images Gallery */}
        <div style={styles.gallery}>
          {field.images.map((img, index) => (
            <div key={index} style={styles.galleryItem}>{img}</div>
          ))}
        </div>

        <div style={styles.content}>
          {/* Main Info */}
          <div style={styles.main}>
            <div className="card" style={styles.section}>
              <div style={styles.header}>
                <div>
                  <h1 style={styles.title}>{field.name}</h1>
                  <span className="badge badge-success">{field.type}</span>
                </div>
                <div style={styles.rating}>
                  <Star size={24} fill="var(--primary-green)" color="var(--primary-green)" />
                  <span style={styles.ratingValue}>{field.rating}</span>
                  <span style={styles.reviewCount}>({field.reviews} đánh giá)</span>
                </div>
              </div>

              <div style={styles.location}>
                <MapPin size={20} />
                <span>{field.address}</span>
              </div>

              <p style={styles.description}>{field.description}</p>

              <div style={styles.amenities}>
                <h3 style={styles.sectionTitle}>Tiện Nghi</h3>
                <div style={styles.amenitiesGrid}>
                  {field.amenities.map((amenity, index) => (
                    <div key={index} style={styles.amenity}>
                      {amenity.icon}
                      <span>{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price List */}
            <div className="card" style={styles.section}>
              <h3 style={styles.sectionTitle}>Bảng Giá</h3>
              <div style={styles.priceList}>
                {field.priceList.map((item, index) => (
                  <div key={index} style={styles.priceItem}>
                    <span>{item.time}</span>
                    <span style={styles.price}>{item.price.toLocaleString('vi-VN')}đ/giờ</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="card" style={styles.section}>
              <h3 style={styles.sectionTitle}>Đánh Giá ({reviews.length})</h3>
              <div style={styles.reviews}>
                {reviews.map((review) => (
                  <div key={review.id} style={styles.review}>
                    <div style={styles.reviewHeader}>
                      <div>
                        <div style={styles.reviewUser}>{review.user}</div>
                        <div style={styles.reviewDate}>
                          {new Date(review.date).toLocaleDateString('vi-VN')}
                        </div>
                      </div>
                      <div style={styles.reviewRating}>
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={16} fill="var(--primary-green)" color="var(--primary-green)" />
                        ))}
                      </div>
                    </div>
                    <p style={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <aside style={styles.sidebar}>
            <div className="card" style={styles.bookingCard}>
              <div style={styles.priceDisplay}>
                <span style={styles.priceLabel}>Giá từ</span>
                <span style={styles.priceValue}>{field.price.toLocaleString('vi-VN')}đ</span>
                <span style={styles.priceUnit}>/giờ</span>
              </div>

              <Link to={`/booking/${field.id}`} className="btn btn-primary" style={styles.bookBtn}>
                Đặt Sân Ngay
              </Link>

              <div style={styles.contactInfo}>
                <div style={styles.infoItem}>
                  <Clock size={18} />
                  <div>
                    <div style={styles.infoLabel}>Giờ mở cửa</div>
                    <div style={styles.infoValue}>{field.openHours}</div>
                  </div>
                </div>
                <div style={styles.infoItem}>
                  <MapPin size={18} />
                  <div>
                    <div style={styles.infoLabel}>Địa chỉ</div>
                    <div style={styles.infoValue}>{field.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    padding: '2rem 0',
    minHeight: '100vh',
  },
  gallery: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
    marginBottom: '2rem',
  },
  galleryItem: {
    fontSize: '5rem',
    textAlign: 'center',
    padding: '2rem',
    background: 'linear-gradient(135deg, var(--light-green), #d1fae5)',
    borderRadius: '12px',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '2rem',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  section: {
    padding: '1.5rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  ratingValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
  },
  reviewCount: {
    color: 'var(--text-gray)',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-gray)',
    marginBottom: '1rem',
  },
  description: {
    color: 'var(--text-dark)',
    lineHeight: '1.6',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '1rem',
  },
  amenities: {
    paddingTop: '1.5rem',
    borderTop: '1px solid var(--border-gray)',
  },
  amenitiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem',
  },
  amenity: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--text-dark)',
  },
  priceList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  priceItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'var(--bg-gray)',
    borderRadius: '8px',
  },
  price: {
    fontWeight: '700',
    color: 'var(--primary-green)',
    fontSize: '1.125rem',
  },
  reviews: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  review: {
    paddingBottom: '1.5rem',
    borderBottom: '1px solid var(--border-gray)',
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
  },
  reviewUser: {
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  reviewDate: {
    fontSize: '0.875rem',
    color: 'var(--text-gray)',
  },
  reviewRating: {
    display: 'flex',
    gap: '0.25rem',
  },
  reviewComment: {
    color: 'var(--text-dark)',
  },
  sidebar: {
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
  },
  bookingCard: {
    padding: '1.5rem',
  },
  priceDisplay: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  priceLabel: {
    display: 'block',
    color: 'var(--text-gray)',
    marginBottom: '0.5rem',
  },
  priceValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  priceUnit: {
    color: 'var(--text-gray)',
  },
  bookBtn: {
    width: '100%',
    marginBottom: '1.5rem',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid var(--border-gray)',
  },
  infoItem: {
    display: 'flex',
    gap: '0.75rem',
    color: 'var(--primary-green)',
  },
  infoLabel: {
    fontSize: '0.875rem',
    color: 'var(--text-gray)',
  },
  infoValue: {
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
}

export default FieldDetailPage
