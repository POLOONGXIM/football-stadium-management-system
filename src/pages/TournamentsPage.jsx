import { Link } from 'react-router-dom'
import { Trophy, Users, Calendar, MapPin, DollarSign } from 'lucide-react'

const TournamentsPage = () => {
  const tournaments = [
    {
      id: 1,
      name: 'Giải Bóng Đá Mùa Hè 2024',
      image: '🏆',
      organizer: 'Sân Bóng Thành Phố',
      teams: '8/16',
      startDate: '2024-06-01',
      endDate: '2024-06-30',
      location: 'Quận 1, TP.HCM',
      prize: '10,000,000đ',
      fee: '2,000,000đ',
      status: 'Đang đăng ký'
    },
    {
      id: 2,
      name: 'Champions League Amateur',
      image: '⚽',
      organizer: 'Sân Bóng Riverside',
      teams: '12/16',
      startDate: '2024-07-01',
      endDate: '2024-07-31',
      location: 'Quận 2, TP.HCM',
      prize: '15,000,000đ',
      fee: '3,000,000đ',
      status: 'Đang đăng ký'
    },
    {
      id: 3,
      name: 'Giải Giao Hữu Cuối Tuần',
      image: '🎯',
      organizer: 'Sân Bóng Green Park',
      teams: '16/16',
      startDate: '2024-05-25',
      endDate: '2024-05-26',
      location: 'Quận 3, TP.HCM',
      prize: '5,000,000đ',
      fee: '1,000,000đ',
      status: 'Đã đủ đội'
    }
  ]

  return (
    <div className="tournaments-page" style={styles.page}>
      <div className="container">
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Giải Đấu</h1>
            <p style={styles.subtitle}>Tham gia các giải đấu chuyên nghiệp</p>
          </div>
          <button className="btn btn-primary">
            <Trophy size={20} />
            Tạo Giải Đấu
          </button>
        </div>

        <div className="grid grid-cols-3">
          {tournaments.map((tournament) => (
            <div key={tournament.id} className="card fade-in" style={styles.tournamentCard}>
              <div style={styles.tournamentImage}>{tournament.image}</div>
              
              <div style={styles.tournamentContent}>
                <span className={`badge ${
                  tournament.status === 'Đang đăng ký' ? 'badge-success' : 'badge-warning'
                }`}>
                  {tournament.status}
                </span>
                
                <h3 style={styles.tournamentName}>{tournament.name}</h3>
                
                <div style={styles.tournamentDetails}>
                  <div style={styles.detail}>
                    <Users size={16} />
                    <span>{tournament.teams} đội</span>
                  </div>
                  <div style={styles.detail}>
                    <Calendar size={16} />
                    <span>
                      {new Date(tournament.startDate).toLocaleDateString('vi-VN')} - 
                      {new Date(tournament.endDate).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <div style={styles.detail}>
                    <MapPin size={16} />
                    <span>{tournament.location}</span>
                  </div>
                  <div style={styles.detail}>
                    <Trophy size={16} />
                    <span>Giải thưởng: {tournament.prize}</span>
                  </div>
                  <div style={styles.detail}>
                    <DollarSign size={16} />
                    <span>Lệ phí: {tournament.fee}</span>
                  </div>
                </div>

                <button 
                  className="btn btn-primary" 
                  style={styles.registerBtn}
                  disabled={tournament.status === 'Đã đủ đội'}
                >
                  {tournament.status === 'Đã đủ đội' ? 'Đã Đủ Đội' : 'Đăng Ký Ngay'}
                </button>
              </div>
            </div>
          ))}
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
  tournamentCard: {
    padding: 0,
    overflow: 'hidden',
  },
  tournamentImage: {
    fontSize: '5rem',
    textAlign: 'center',
    padding: '2rem',
    background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
  },
  tournamentContent: {
    padding: '1.5rem',
  },
  tournamentName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-dark)',
    margin: '1rem 0',
  },
  tournamentDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-gray)',
    fontSize: '0.9rem',
  },
  registerBtn: {
    width: '100%',
  },
}

export default TournamentsPage
