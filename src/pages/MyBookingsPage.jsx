import { useState } from 'react'
import { Calendar, Clock, MapPin, X, Download, MessageCircle } from 'lucide-react'

const MyBookingsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')

  const bookings = {
    upcoming: [
      {
        id: 1,
        field: 'Sân Bóng Thành Phố',
        type: 'Sân 5 người',
        date: '2024-05-20',
        time: '18:00 - 20:00',
        location: '123 Đường Lê Lợi, Quận 1',
        price: 400000,
        status: 'confirmed',
        qrCode: '🎫'
      },
      {
        id: 2,
        field: 'Sân Bóng Riverside',
        type: 'Sân 7 người',
        date: '2024-05-22',
        time: '16:00 - 18:00',
        location: '456 Đường Nguyễn Văn Hưởng, Quận 2',
        price: 400000,
        status: 'confirmed',
        qrCode: '🎫'
      }
    ],
    completed: [
      {
        id: 3,
        field: 'Sân Bóng Green Park',
        type: 'Sân 5 người',
        date: '2024-05-10',
        time: '18:00 - 20:00',
        location: '789 Đường Võ Văn Tần, Quận 3',
        price: 350000,
        status: 'completed',
        rated: false
      }
    ],
    cancelled: [
      {
        id: 4,
        field: 'Sân Bóng Champions',
        type: 'Sân 11 người',
        date: '2024-05-15',
        time: '14:00 - 16:00',
        location: '321 Đường Nguyễn Hữu Thọ, Quận 7',
        price: 500000,
        status: 'cancelled',
        refundStatus: 'processed'
      }
    ]
  }

  const handleCancelBooking = (bookingId) => {
    if (confirm('Bạn có chắc muốn hủy lịch đặt này?')) {
      alert('Đã gửi yêu cầu hủy. Tiền sẽ được hoàn lại trong 3-5 ngày làm việc.')
    }
  }

  const handleRateField = (bookingId) => {
    alert('Mở form đánh giá sân')
  }

  return (
    <div className="my-bookings-page" style={styles.page}>
      <div className="container">
        <h1 style={styles.title}>Lịch Đặt Sân Của Tôi</h1>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{...styles.tab, ...(activeTab === 'upcoming' && styles.tabActive)}}
            onClick={() => setActiveTab('upcoming')}
          >
            Sắp Tới ({bookings.upcoming.length})
          </button>
          <button
            style={{...styles.tab, ...(activeTab === 'completed' && styles.tabActive)}}
            onClick={() => setActiveTab('completed')}
          >
            Đã Hoàn Thành ({bookings.completed.length})
          </button>
          <button
            style={{...styles.tab, ...(activeTab === 'cancelled' && styles.tabActive)}}
            onClick={() => setActiveTab('cancelled')}
          >
            Đã Hủy ({bookings.cancelled.length})
          </button>
        </div>

        {/* Bookings List */}
        <div style={styles.bookingsList}>
          {bookings[activeTab].map((booking) => (
            <div key={booking.id} className="card fade-in" style={styles.bookingCard}>
              <div style={styles.bookingHeader}>
                <div>
                  <h3 style={styles.fieldName}>{booking.field}</h3>
                  <span className={`badge badge-${
                    booking.status === 'confirmed' ? 'success' :
                    booking.status === 'completed' ? 'info' : 'danger'
                  }`}>
                    {booking.status === 'confirmed' ? 'Đã xác nhận' :
                     booking.status === 'completed' ? 'Đã hoàn thành' : 'Đã hủy'}
                  </span>
                </div>
                {booking.qrCode && (
                  <div style={styles.qrCode}>{booking.qrCode}</div>
                )}
              </div>

              <div style={styles.bookingDetails}>
                <div style={styles.detail}>
                  <Calendar size={18} color="var(--primary-green)" />
                  <span>{new Date(booking.date).toLocaleDateString('vi-VN')}</span>
                </div>
                <div style={styles.detail}>
                  <Clock size={18} color="var(--primary-green)" />
                  <span>{booking.time}</span>
                </div>
                <div style={styles.detail}>
                  <MapPin size={18} color="var(--primary-green)" />
                  <span>{booking.location}</span>
                </div>
              </div>

              <div style={styles.bookingFooter}>
                <div style={styles.price}>
                  {booking.price.toLocaleString('vi-VN')}đ
                </div>
                <div style={styles.actions}>
                  {booking.status === 'confirmed' && (
                    <>
                      <button className="btn btn-outline" style={styles.actionBtn}>
                        <Download size={18} />
                        Tải Vé
                      </button>
                      <button className="btn btn-outline" style={styles.actionBtn}>
                        <MessageCircle size={18} />
                        Liên Hệ
                      </button>
                      <button
                        className="btn btn-outline"
                        style={{...styles.actionBtn, color: '#ef4444', borderColor: '#ef4444'}}
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        <X size={18} />
                        Hủy
                      </button>
                    </>
                  )}
                  {booking.status === 'completed' && !booking.rated && (
                    <button
                      className="btn btn-primary"
                      onClick={() => handleRateField(booking.id)}
                    >
                      Đánh Giá Sân
                    </button>
                  )}
                  {booking.status === 'cancelled' && booking.refundStatus === 'processed' && (
                    <span style={styles.refundStatus}>
                      ✓ Đã hoàn tiền
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {bookings[activeTab].length === 0 && (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>📅</div>
              <h3 style={styles.emptyTitle}>Chưa có lịch đặt nào</h3>
              <p style={styles.emptyText}>
                {activeTab === 'upcoming' && 'Bạn chưa có lịch đặt sân nào sắp tới'}
                {activeTab === 'completed' && 'Bạn chưa hoàn thành lịch đặt nào'}
                {activeTab === 'cancelled' && 'Bạn chưa hủy lịch đặt nào'}
              </p>
            </div>
          )}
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
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
    marginBottom: '2rem',
  },
  tabs: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    borderBottom: '2px solid var(--border-gray)',
  },
  tab: {
    padding: '1rem 2rem',
    border: 'none',
    background: 'transparent',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-gray)',
    cursor: 'pointer',
    borderBottom: '3px solid transparent',
    transition: 'all 0.3s ease',
    marginBottom: '-2px',
  },
  tabActive: {
    color: 'var(--primary-green)',
    borderBottomColor: 'var(--primary-green)',
  },
  bookingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  bookingCard: {
    padding: '1.5rem',
  },
  bookingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
  },
  fieldName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  qrCode: {
    fontSize: '3rem',
  },
  bookingDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1.5rem',
    paddingBottom: '1.5rem',
    borderBottom: '1px solid var(--border-gray)',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--text-dark)',
  },
  bookingFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  actionBtn: {
    padding: '0.5rem 1rem',
  },
  refundStatus: {
    color: 'var(--primary-green)',
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    padding: '4rem 2rem',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  emptyTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  emptyText: {
    color: 'var(--text-gray)',
  },
}

export default MyBookingsPage
