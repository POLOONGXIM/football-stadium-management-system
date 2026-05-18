import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, MapPin, Star, Heart } from 'lucide-react'

const FieldsPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    district: '',
    type: '',
    priceRange: '',
    rating: ''
  })

  const fields = [
    {
      id: 1,
      name: 'Sân Bóng Thành Phố',
      image: '🏟️',
      location: 'Quận 1, TP.HCM',
      address: '123 Đường Lê Lợi',
      price: 300000,
      rating: 4.8,
      reviews: 156,
      type: 'Sân 5 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Bãi đỗ xe'],
      isFavorite: false
    },
    {
      id: 2,
      name: 'Sân Bóng Riverside',
      image: '⚽',
      location: 'Quận 2, TP.HCM',
      address: '456 Đường Nguyễn Văn Hưởng',
      price: 400000,
      rating: 4.9,
      reviews: 203,
      type: 'Sân 7 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Căn tin', 'Wifi'],
      isFavorite: true
    },
    {
      id: 3,
      name: 'Sân Bóng Green Park',
      image: '🌳',
      location: 'Quận 3, TP.HCM',
      address: '789 Đường Võ Văn Tần',
      price: 350000,
      rating: 4.7,
      reviews: 128,
      type: 'Sân 5 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ'],
      isFavorite: false
    },
    {
      id: 4,
      name: 'Sân Bóng Champions',
      image: '🏆',
      location: 'Quận 7, TP.HCM',
      address: '321 Đường Nguyễn Hữu Thọ',
      price: 500000,
      rating: 5.0,
      reviews: 89,
      type: 'Sân 11 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Bãi đỗ xe', 'Căn tin', 'Wifi', 'Khán đài'],
      isFavorite: false
    },
    {
      id: 5,
      name: 'Sân Bóng Victory',
      image: '⚡',
      location: 'Quận 10, TP.HCM',
      address: '555 Đường 3 Tháng 2',
      price: 320000,
      rating: 4.6,
      reviews: 94,
      type: 'Sân 5 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Bãi đỗ xe'],
      isFavorite: false
    },
    {
      id: 6,
      name: 'Sân Bóng Star',
      image: '⭐',
      location: 'Quận Bình Thạnh, TP.HCM',
      address: '888 Đường Xô Viết Nghệ Tĩnh',
      price: 380000,
      rating: 4.8,
      reviews: 167,
      type: 'Sân 7 người',
      amenities: ['Đèn chiếu sáng', 'Phòng thay đồ', 'Căn tin', 'Wifi'],
      isFavorite: true
    }
  ]

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value })
  }

  return (
    <div className="fields-page" style={styles.page}>
      <div className="container">
        {/* Page Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Tìm Sân Bóng</h1>
          <p style={styles.subtitle}>Khám phá hơn 500+ sân bóng chất lượng cao</p>
        </div>

        <div style={styles.content}>
          {/* Sidebar Filters */}
          <aside style={styles.sidebar}>
            <div className="card" style={styles.filterCard}>
              <div style={styles.filterHeader}>
                <Filter size={20} />
                <h3 style={styles.filterTitle}>Bộ Lọc</h3>
              </div>

              <div style={styles.filterSection}>
                <label style={styles.filterLabel}>Khu vực</label>
                <select
                  className="form-select"
                  value={filters.district}
                  onChange={(e) => handleFilterChange('district', e.target.value)}
                >
                  <option value="">Tất cả quận</option>
                  <option value="q1">Quận 1</option>
                  <option value="q2">Quận 2</option>
                  <option value="q3">Quận 3</option>
                  <option value="q7">Quận 7</option>
                  <option value="q10">Quận 10</option>
                  <option value="bt">Bình Thạnh</option>
                </select>
              </div>

              <div style={styles.filterSection}>
                <label style={styles.filterLabel}>Loại sân</label>
                <select
                  className="form-select"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">Tất cả loại</option>
                  <option value="5">Sân 5 người</option>
                  <option value="7">Sân 7 người</option>
                  <option value="11">Sân 11 người</option>
                </select>
              </div>

              <div style={styles.filterSection}>
                <label style={styles.filterLabel}>Giá thuê</label>
                <select
                  className="form-select"
                  value={filters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                >
                  <option value="">Tất cả mức giá</option>
                  <option value="0-300">Dưới 300k</option>
                  <option value="300-400">300k - 400k</option>
                  <option value="400-500">400k - 500k</option>
                  <option value="500+">Trên 500k</option>
                </select>
              </div>

              <div style={styles.filterSection}>
                <label style={styles.filterLabel}>Đánh giá</label>
                <select
                  className="form-select"
                  value={filters.rating}
                  onChange={(e) => handleFilterChange('rating', e.target.value)}
                >
                  <option value="">Tất cả</option>
                  <option value="5">5 sao</option>
                  <option value="4">4 sao trở lên</option>
                  <option value="3">3 sao trở lên</option>
                </select>
              </div>

              <button className="btn btn-primary" style={styles.applyButton}>
                Áp Dụng Bộ Lọc
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main style={styles.main}>
            {/* Search Bar */}
            <div style={styles.searchBar}>
              <div style={styles.searchInputWrapper}>
                <Search size={20} style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Tìm kiếm theo tên sân, địa chỉ..."
                  style={styles.searchInput}
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
              <select className="form-select" style={styles.sortSelect}>
                <option>Sắp xếp: Phổ biến nhất</option>
                <option>Giá: Thấp đến cao</option>
                <option>Giá: Cao đến thấp</option>
                <option>Đánh giá cao nhất</option>
              </select>
            </div>

            {/* Results Count */}
            <div style={styles.resultsInfo}>
              Tìm thấy <strong>{fields.length}</strong> sân bóng
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-2" style={styles.fieldsGrid}>
              {fields.map((field) => (
                <div key={field.id} className="card fade-in" style={styles.fieldCard}>
                  <div style={styles.fieldImageContainer}>
                    <div style={styles.fieldImage}>{field.image}</div>
                    <button style={styles.favoriteButton}>
                      <Heart
                        size={20}
                        fill={field.isFavorite ? 'var(--primary-green)' : 'none'}
                        color={field.isFavorite ? 'var(--primary-green)' : 'white'}
                      />
                    </button>
                  </div>

                  <div style={styles.fieldContent}>
                    <div style={styles.fieldHeader}>
                      <h3 style={styles.fieldName}>{field.name}</h3>
                      <span className="badge badge-success">{field.type}</span>
                    </div>

                    <div style={styles.fieldLocation}>
                      <MapPin size={16} />
                      <span>{field.address}, {field.location}</span>
                    </div>

                    <div style={styles.amenities}>
                      {field.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} style={styles.amenity}>
                          {amenity}
                        </span>
                      ))}
                      {field.amenities.length > 3 && (
                        <span style={styles.amenity}>+{field.amenities.length - 3}</span>
                      )}
                    </div>

                    <div style={styles.fieldFooter}>
                      <div>
                        <div style={styles.fieldRating}>
                          <Star size={16} fill="var(--primary-green)" color="var(--primary-green)" />
                          <span>{field.rating}</span>
                          <span style={styles.fieldReviews}>({field.reviews} đánh giá)</span>
                        </div>
                        <div style={styles.fieldPrice}>
                          {field.price.toLocaleString('vi-VN')}đ<span style={styles.priceUnit}>/giờ</span>
                        </div>
                      </div>
                      <div style={styles.fieldActions}>
                        <Link to={`/fields/${field.id}`} className="btn btn-outline" style={styles.detailButton}>
                          Chi Tiết
                        </Link>
                        <Link to={`/booking/${field.id}`} className="btn btn-primary">
                          Đặt Sân
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div style={styles.pagination}>
              <button className="btn btn-outline">Trước</button>
              <button className="btn btn-primary">1</button>
              <button className="btn btn-outline">2</button>
              <button className="btn btn-outline">3</button>
              <button className="btn btn-outline">Sau</button>
            </div>
          </main>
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
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: 'var(--text-gray)',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '2rem',
  },
  sidebar: {
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
  },
  filterCard: {
    padding: '1.5rem',
  },
  filterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid var(--border-gray)',
  },
  filterTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  filterSection: {
    marginBottom: '1.5rem',
  },
  filterLabel: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    fontSize: '0.9rem',
  },
  applyButton: {
    width: '100%',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  searchBar: {
    display: 'flex',
    gap: '1rem',
  },
  searchInputWrapper: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    backgroundColor: 'white',
    border: '1px solid var(--border-gray)',
    borderRadius: '8px',
  },
  searchIcon: {
    color: 'var(--text-gray)',
  },
  searchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '1rem',
  },
  sortSelect: {
    width: '220px',
  },
  resultsInfo: {
    color: 'var(--text-gray)',
    fontSize: '0.95rem',
  },
  fieldsGrid: {
    gap: '1.5rem',
  },
  fieldCard: {
    padding: 0,
    overflow: 'hidden',
  },
  fieldImageContainer: {
    position: 'relative',
  },
  fieldImage: {
    fontSize: '5rem',
    textAlign: 'center',
    padding: '2rem',
    background: 'linear-gradient(135deg, var(--light-green), #d1fae5)',
  },
  favoriteButton: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(4px)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  fieldContent: {
    padding: '1.5rem',
  },
  fieldHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.75rem',
    gap: '0.5rem',
  },
  fieldName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  fieldLocation: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    color: 'var(--text-gray)',
    fontSize: '0.9rem',
    marginBottom: '1rem',
  },
  amenities: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  amenity: {
    padding: '0.25rem 0.75rem',
    backgroundColor: 'var(--bg-gray)',
    borderRadius: '4px',
    fontSize: '0.8rem',
    color: 'var(--text-gray)',
  },
  fieldFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: '1rem',
    borderTop: '1px solid var(--border-gray)',
  },
  fieldRating: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  fieldReviews: {
    color: 'var(--text-gray)',
    fontWeight: '400',
  },
  fieldPrice: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  priceUnit: {
    fontSize: '0.9rem',
    fontWeight: '400',
    color: 'var(--text-gray)',
  },
  fieldActions: {
    display: 'flex',
    gap: '0.5rem',
  },
  detailButton: {
    padding: '0.5rem 1rem',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '2rem',
  },
}

export default FieldsPage
