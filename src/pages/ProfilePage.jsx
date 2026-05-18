import { User, Mail, Phone, MapPin, Calendar, Edit } from 'lucide-react'

const ProfilePage = () => {
  return (
    <div className="profile-page" style={styles.page}>
      <div className="container">
        <h1 style={styles.title}>Thông Tin Cá Nhân</h1>
        <div className="card" style={styles.card}>
          <div style={styles.avatar}>👤</div>
          <h2 style={styles.name}>Nguyễn Văn A</h2>
          <div style={styles.info}>
            <div style={styles.infoItem}>
              <Mail size={18} />
              <span>nguyenvana@email.com</span>
            </div>
            <div style={styles.infoItem}>
              <Phone size={18} />
              <span>0901234567</span>
            </div>
            <div style={styles.infoItem}>
              <MapPin size={18} />
              <span>TP. Hồ Chí Minh</span>
            </div>
            <div style={styles.infoItem}>
              <Calendar size={18} />
              <span>Tham gia: 01/01/2024</span>
            </div>
          </div>
          <button className="btn btn-primary">
            <Edit size={18} />
            Chỉnh Sửa Thông Tin
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { padding: '2rem 0', minHeight: '100vh' },
  title: { fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' },
  card: { maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '2rem' },
  avatar: { fontSize: '5rem', marginBottom: '1rem' },
  name: { fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem' },
  info: { display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' },
  infoItem: { display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' },
}

export default ProfilePage
