import { BarChart3, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react'

const AdminDashboard = () => {
  const stats = [
    { icon: <DollarSign size={32} />, label: 'Doanh Thu Tháng', value: '150,000,000đ', change: '+12%' },
    { icon: <Calendar size={32} />, label: 'Lượt Đặt', value: '1,234', change: '+8%' },
    { icon: <Users size={32} />, label: 'Khách Hàng', value: '567', change: '+15%' },
    { icon: <BarChart3 size={32} />, label: 'Tỷ Lệ Lấp Đầy', value: '85%', change: '+5%' },
  ]

  return (
    <div className="admin-dashboard" style={styles.page}>
      <div className="container">
        <h1 style={styles.title}>Quản Trị Hệ Thống</h1>
        <div className="grid grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="card" style={styles.statCard}>
              <div style={styles.statIcon}>{stat.icon}</div>
              <div style={styles.statLabel}>{stat.label}</div>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statChange}>
                <TrendingUp size={16} />
                {stat.change}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { padding: '2rem 0', minHeight: '100vh' },
  title: { fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' },
  statCard: { textAlign: 'center', padding: '2rem' },
  statIcon: { color: 'var(--primary-green)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' },
  statLabel: { color: 'var(--text-gray)', marginBottom: '0.5rem' },
  statValue: { fontSize: '2rem', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '0.5rem' },
  statChange: { color: 'var(--primary-green)', display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'center' },
}

export default AdminDashboard
