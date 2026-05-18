import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Clock, CreditCard, Tag, Plus, Minus, Check } from 'lucide-react'

const BookingPage = () => {
  const { fieldId } = useParams()
  const navigate = useNavigate()

  const [bookingData, setBookingData] = useState({
    date: '',
    timeSlots: [],
    services: [],
    voucher: '',
    paymentMethod: 'online'
  })

  const field = {
    id: fieldId,
    name: 'Sân Bóng Thành Phố',
    type: 'Sân 5 người',
    price: 300000,
    image: '🏟️'
  }

  const timeSlots = [
    { time: '06:00 - 08:00', available: true, price: 250000 },
    { time: '08:00 - 10:00', available: true, price: 250000 },
    { time: '10:00 - 12:00', available: false, price: 300000 },
    { time: '14:00 - 16:00', available: true, price: 300000 },
    { time: '16:00 - 18:00', available: true, price: 350000 },
    { time: '18:00 - 20:00', available: true, price: 400000 },
    { time: '20:00 - 22:00', available: true, price: 400000 },
  ]

  const additionalServices = [
    { id: 'water', name: 'Nước uống', price: 20000, quantity: 0 },
    { id: 'bib', name: 'Áo bib', price: 50000, quantity: 0 },
    { id: 'ball', name: 'Bóng đá', price: 100000, quantity: 0 },
    { id: 'referee', name: 'Trọng tài', price: 200000, quantity: 0 },
    { id: 'shoes', name: 'Thuê giày', price: 50000, quantity: 0 },
  ]

  const [services, setServices] = useState(additionalServices)

  const handleTimeSlotToggle = (time) => {
    setBookingData(prev => ({
      ...prev,
      timeSlots: prev.timeSlots.includes(time)
        ? prev.timeSlots.filter(t => t !== time)
        : [...prev.timeSlots, time]
    }))
  }

  const handleServiceQuantity = (serviceId, change) => {
    setServices(prev => prev.map(service =>
      service.id === serviceId
        ? { ...service, quantity: Math.max(0, service.quantity + change) }
        : service
    ))
  }

  const calculateTotal = () => {
    const slotsTotal = bookingData.timeSlots.reduce((sum, time) => {
      const slot = timeSlots.find(s => s.time === time)
      return sum + (slot?.price || 0)
    }, 0)

    const servicesTotal = services.reduce((sum, service) =>
      sum + (service.price * service.quantity), 0
    )

    return slotsTotal + servicesTotal
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Process booking
    alert('Đặt sân thành công! Chuyển đến trang thanh toán...')
    navigate('/my-bookings')
  }

  return (
    <div className="booking-page" style={styles.page}>
      <div className="container">
        <h1 style={styles.title}>Đặt Sân</h1>

        <div style={styles.content}>
          {/* Booking Form */}
          <div style={styles.main}>
            <form onSubmit={handleSubmit}>
              {/* Field Info */}
              <div className="card" style={styles.section}>
                <div style={styles.fieldInfo}>
                  <div style={styles.fieldImage}>{field.image}</div>
                  <div>
                    <h2 style={styles.fieldName}>{field.name}</h2>
                    <span className="badge badge-success">{field.type}</span>
                  </div>
                </div>
              </div>

              {/* Date Selection */}
              <div className="card" style={styles.section}>
                <div style={styles.sectionHeader}>
                  <Calendar size={24} color="var(--primary-green)" />
                  <h3 style={styles.sectionTitle}>Chọn Ngày</h3>
                </div>
                <input
                  type="date"
                  className="form-input"
                  required
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Time Slots */}
              <div className="card" style={styles.section}>
                <div style={styles.sectionHeader}>
                  <Clock size={24} color="var(--primary-green)" />
                  <h3 style={styles.sectionTitle}>Chọn Khung Giờ</h3>
                </div>
                <div style={styles.timeSlots}>
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => handleTimeSlotToggle(slot.time)}
                      style={{
                        ...styles.timeSlot,
                        ...(bookingData.timeSlots.includes(slot.time) && styles.timeSlotSelected),
                        ...(!slot.available && styles.timeSlotDisabled)
                      }}
                    >
                      <div style={styles.timeSlotTime}>{slot.time}</div>
                      <div style={styles.timeSlotPrice}>
                        {slot.available ? `${slot.price.toLocaleString('vi-VN')}đ` : 'Đã đặt'}
                      </div>
                      {bookingData.timeSlots.includes(slot.time) && (
                        <Check size={20} style={styles.checkIcon} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Services */}
              <div className="card" style={styles.section}>
                <div style={styles.sectionHeader}>
                  <Plus size={24} color="var(--primary-green)" />
                  <h3 style={styles.sectionTitle}>Dịch Vụ Đi Kèm</h3>
                </div>
                <div style={styles.services}>
                  {services.map((service) => (
                    <div key={service.id} style={styles.service}>
                      <div style={styles.serviceInfo}>
                        <div style={styles.serviceName}>{service.name}</div>
                        <div style={styles.servicePrice}>
                          {service.price.toLocaleString('vi-VN')}đ
                        </div>
                      </div>
                      <div style={styles.serviceQuantity}>
                        <button
                          type="button"
                          onClick={() => handleServiceQuantity(service.id, -1)}
                          style={styles.quantityButton}
                          disabled={service.quantity === 0}
                        >
                          <Minus size={16} />
                        </button>
                        <span style={styles.quantity}>{service.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleServiceQuantity(service.id, 1)}
                          style={styles.quantityButton}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Voucher */}
              <div className="card" style={styles.section}>
                <div style={styles.sectionHeader}>
                  <Tag size={24} color="var(--primary-green)" />
                  <h3 style={styles.sectionTitle}>Mã Giảm Giá</h3>
                </div>
                <div style={styles.voucherInput}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Nhập mã giảm giá"
                    value={bookingData.voucher}
                    onChange={(e) => setBookingData({ ...bookingData, voucher: e.target.value })}
                  />
                  <button type="button" className="btn btn-primary">
                    Áp Dụng
                  </button>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card" style={styles.section}>
                <div style={styles.sectionHeader}>
                  <CreditCard size={24} color="var(--primary-green)" />
                  <h3 style={styles.sectionTitle}>Phương Thức Thanh Toán</h3>
                </div>
                <div style={styles.paymentMethods}>
                  <label style={styles.paymentMethod}>
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={bookingData.paymentMethod === 'online'}
                      onChange={(e) => setBookingData({ ...bookingData, paymentMethod: e.target.value })}
                    />
                    <div style={styles.paymentInfo}>
                      <div style={styles.paymentName}>Thanh toán online</div>
                      <div style={styles.paymentDesc}>Thẻ ATM, Visa, MasterCard, Momo, ZaloPay</div>
                    </div>
                  </label>
                  <label style={styles.paymentMethod}>
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={bookingData.paymentMethod === 'cash'}
                      onChange={(e) => setBookingData({ ...bookingData, paymentMethod: e.target.value })}
                    />
                    <div style={styles.paymentInfo}>
                      <div style={styles.paymentName}>Thanh toán tại sân</div>
                      <div style={styles.paymentDesc}>Thanh toán bằng tiền mặt khi đến sân</div>
                    </div>
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Summary Sidebar */}
          <aside style={styles.sidebar}>
            <div className="card" style={styles.summary}>
              <h3 style={styles.summaryTitle}>Tóm Tắt Đặt Sân</h3>

              <div style={styles.summarySection}>
                <div style={styles.summaryLabel}>Ngày đặt:</div>
                <div style={styles.summaryValue}>
                  {bookingData.date || 'Chưa chọn'}
                </div>
              </div>

              <div style={styles.summarySection}>
                <div style={styles.summaryLabel}>Khung giờ:</div>
                <div style={styles.summaryValue}>
                  {bookingData.timeSlots.length > 0
                    ? bookingData.timeSlots.join(', ')
                    : 'Chưa chọn'}
                </div>
              </div>

              {services.some(s => s.quantity > 0) && (
                <div style={styles.summarySection}>
                  <div style={styles.summaryLabel}>Dịch vụ:</div>
                  <div style={styles.summaryServices}>
                    {services.filter(s => s.quantity > 0).map(service => (
                      <div key={service.id} style={styles.summaryService}>
                        {service.name} x{service.quantity}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={styles.summaryDivider} />

              <div style={styles.summaryTotal}>
                <div style={styles.totalLabel}>Tổng cộng:</div>
                <div style={styles.totalValue}>
                  {calculateTotal().toLocaleString('vi-VN')}đ
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={styles.submitButton}
                onClick={handleSubmit}
                disabled={!bookingData.date || bookingData.timeSlots.length === 0}
              >
                Xác Nhận Đặt Sân
              </button>

              <div style={styles.note}>
                <strong>Lưu ý:</strong> Vui lòng đến sân trước 15 phút để check-in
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
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
    marginBottom: '2rem',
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
  fieldInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  fieldImage: {
    fontSize: '3rem',
    width: '80px',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, var(--light-green), #d1fae5)',
    borderRadius: '12px',
  },
  fieldName: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  timeSlots: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '1rem',
  },
  timeSlot: {
    position: 'relative',
    padding: '1rem',
    border: '2px solid var(--border-gray)',
    borderRadius: '8px',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center',
  },
  timeSlotSelected: {
    borderColor: 'var(--primary-green)',
    backgroundColor: 'var(--light-green)',
  },
  timeSlotDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    backgroundColor: 'var(--bg-gray)',
  },
  timeSlotTime: {
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  timeSlotPrice: {
    fontSize: '0.9rem',
    color: 'var(--primary-green)',
    fontWeight: '600',
  },
  checkIcon: {
    position: 'absolute',
    top: '0.5rem',
    right: '0.5rem',
    color: 'var(--primary-green)',
  },
  services: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  service: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'var(--bg-gray)',
    borderRadius: '8px',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.25rem',
  },
  servicePrice: {
    color: 'var(--text-gray)',
    fontSize: '0.9rem',
  },
  serviceQuantity: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  quantityButton: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1px solid var(--border-gray)',
    backgroundColor: 'white',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  quantity: {
    fontWeight: '600',
    minWidth: '30px',
    textAlign: 'center',
  },
  voucherInput: {
    display: 'flex',
    gap: '1rem',
  },
  paymentMethods: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  paymentMethod: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    padding: '1rem',
    border: '2px solid var(--border-gray)',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.25rem',
  },
  paymentDesc: {
    fontSize: '0.875rem',
    color: 'var(--text-gray)',
  },
  sidebar: {
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
  },
  summary: {
    padding: '1.5rem',
  },
  summaryTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '1.5rem',
  },
  summarySection: {
    marginBottom: '1rem',
  },
  summaryLabel: {
    fontSize: '0.9rem',
    color: 'var(--text-gray)',
    marginBottom: '0.25rem',
  },
  summaryValue: {
    fontWeight: '500',
    color: 'var(--text-dark)',
  },
  summaryServices: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  summaryService: {
    fontSize: '0.9rem',
    color: 'var(--text-dark)',
  },
  summaryDivider: {
    height: '1px',
    backgroundColor: 'var(--border-gray)',
    margin: '1.5rem 0',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  totalLabel: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
  },
  totalValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--primary-green)',
  },
  submitButton: {
    width: '100%',
    marginBottom: '1rem',
  },
  note: {
    padding: '1rem',
    backgroundColor: 'var(--light-green)',
    borderRadius: '8px',
    fontSize: '0.875rem',
    color: 'var(--dark-green)',
  },
}

export default BookingPage
