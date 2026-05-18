import { useState } from 'react'
import { Users, MapPin, Calendar, Clock, Trophy, MessageCircle } from 'lucide-react'

const FindOpponentPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false)

  const matches = [
    {
      id: 1,
      teamName: 'FC Warriors',
      level: 'Trung bình',
      players: '5/5',
      field: 'Sân Bóng Thành Phố',
      location: 'Quận 1, TP.HCM',
      date: '2024-05-20',
      time: '18:00 - 20:00',
      note: 'Tìm đội cùng trình độ, chơi fair play'
    },
    {
      id: 2,
      teamName: 'Green Team',
      level: 'Khá',
      players: '7/7',
      field: 'Sân Bóng Riverside',
      location: 'Quận 2, TP.HCM',
      date: '2024-05-22',
      time: '16:00 - 18:00',
      note: 'Đội bóng nghiệp dư, tìm trận giao hữu'
    },
    {
      id: 3,
      teamName: 'Thunder FC',
      level: 'Yếu',
      players: '5/5',
      field: 'Sân Bóng Green Park',
      location: 'Quận 3, TP.HCM',
      date: '2024-05-21',
      time: '19:00 - 21:00',
      note: 'Mới chơi, tìm đội cùng trình độ'
    }
  ]

  return (
    <div className="find-opponent-page" style={styles.page}>
      <div className="container">
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Tìm Đối Thủ Ghép Kèo</h1>
            <p style={styles.subtitle}>Kết nối với các đội bóng cùng trình độ</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            <Users size={20} />
            Tạo Lời Mời
          </button>
        </div>

        <div className="grid grid-cols-3">
          {matches.map((match) => (
            <div key={match.id} className="card fade-in" style={styles.matchCard}>
              <div style={styles.matchHeader}>
                <div style={styles.teamIcon}>⚽</div>
                <div>
                  <h3 style={styles.teamName}>{match.teamName}</h3>
                  <span className="badge badge-info">{match.level}</span>
                </div>
              </div>

              <div style={styles.matchDetails}>
                <div style={styles.detail}>
                  <Users size={16} />
                  <span>{match.players} người</span>
                </div>
                <div style={styles.detail}>
                  <MapPin size={16} />
                  <span>{match.field}</span>
                </div>
                <div style={styles.detail}>
                  <Calendar size={16} />
                  <span>{new Date(match.date).toLocaleDateString('vi-VN')}</span>
                </div>
                <div style={styles.detail}>
                  <Clock size={16} />
                  <span>{match.time}</span>
                </div>
              </div>

              <div style={styles.note}>
                <strong>Ghi chú:</strong> {match.note}
              </div>

              <div style={styles.matchActions}>
                <button className="btn btn-outline" style={styles.actionBtn}>
                  <MessageCircle size={18} />
                  Nhắn Tin
                </button>
                <button className="btn btn-primary">
                  Chấp Nhận
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Match Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Tạo Lời Mời Ghép Kèo</h2>
              <button onClick={() => setShowCreateModal(false)} style={styles.closeBtn}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Tên đội</label>
                <input type="text" className="form-input" placeholder="Nhập tên đội của bạn" />
              </div>
              <div className="form-group">
                <label className="form-label">Trình độ</label>
                <select className="form-select">
                  <option>Yếu</option>
                  <option>Trung bình</option>
                  <option>Khá</option>
                  <option>Giỏi</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Số người</label>
                <input type="number" className="form-input" placeholder="5, 7, 11..." />
              </div>
              <div className="form-group">
                <label className="form-label">Sân đã đặt</label>
                <select className="form-select">
                  <option>Chọn sân</option>
                  <option>Sân Bóng Thành Phố - 20/05/2024 18:00</option>
                  <option>Sân Bóng Riverside - 22/05/2024 16:00</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Ghi chú</label>
                <textarea className="form-textarea" placeholder="Mô tả về đội bóng, yêu cầu..."></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowCreateModal(false)}>
                Hủy
              </button>
              <button className="btn btn-primary">
                Tạo Lời Mời
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    padding: '2rem 0',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-dark)',
  },
  subtitle: {
    color: 'var(--text-gray)',
    marginTop: '0.5rem',
  },
  matchCard: {
    padding: '1.5rem',
  },
  matchHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  teamIcon: {
    fontSize: '2.5rem',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, var(--light-green), #d1fae5)',
    borderRadius: '12px',
  },
  teamName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    marginBottom: '0.5rem',
  },
  matchDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-gray)',
    fontSize: '0.9rem',
  },
  note: {
    padding: '1rem',
    backgroundColor: 'var(--bg-gray)',
    borderRadius: '8px',
    fontSize: '0.9rem',
    marginBottom: '1rem',
  },
  matchActions: {
    display: 'flex',
    gap: '0.5rem',
  },
  actionBtn: {
    flex: 1,
  },
  closeBtn: {
    border: 'none',
    background: 'transparent',
    fontSize: '2rem',
    cursor: 'pointer',
    color: 'var(--text-gray)',
  },
}

export default FindOpponentPage
