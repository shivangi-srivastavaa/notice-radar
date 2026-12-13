import { useState, useEffect } from 'react'
import AIAnalyzer from './AIAnalyzer'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [editingNotice, setEditingNotice] = useState(null)

  const [editForm, setEditForm] = useState({
    title: '',
    category: 'General',
    date: '',
    priority: 'Normal',
    description: ''
  })
  const [activePage, setActivePage] = useState('Dashboard')

  const [notices, setNotices] = useState(() => {
    const savedNotices = localStorage.getItem('noticeRadarNotices')

    return savedNotices ? JSON.parse(savedNotices) : [
      {
        title: 'End Semester Examination Form',
        category: 'Exams',
        date: '2026-12-15',
        priority: 'Urgent',
        description: 'Students must complete the examination form before the deadline.'
      },
      {
        title: 'Campus Placement Registration',
        category: 'Placements',
        date: '2026-12-18',
        priority: 'Important',
        description: 'Eligible students can register for upcoming placement drives.'
      },
      {
        title: 'Annual College Fest',
        category: 'Events',
        date: '2026-12-22',
        priority: 'Normal',
        description: 'Registration is open for cultural and technical events.'
      }
    ]
  })
  const [showNotifications, setShowNotifications] = useState(false)

const notificationCount = notices.filter(
  notice =>
    notice.priority === 'Urgent' ||
    notice.priority === 'Important'
).length

  useEffect(() => {
    localStorage.setItem('noticeRadarNotices', JSON.stringify(notices))
  }, [notices])

  const [form, setForm] = useState({
    title: '',
    category: 'Academics',
    date: '',
    priority: 'Normal',
    description: ''
  })

  const today = new Date().toISOString().split('T')[0]

  const upcomingNotices = notices
    .filter(notice => notice.date && notice.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))

  const importantNotices = notices.filter(
    notice => notice.priority === 'Urgent' ||
      notice.priority === 'Important'
  )

  const filteredNotices = notices.filter(notice =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  )
  function startEdit(notice) {
    setEditingNotice(notice)
    setEditForm({ ...notice })
  }

  function saveEdit(e) {
    e.preventDefault()

    setNotices(previous =>
      previous.map(notice =>
        notice === editingNotice ? editForm : notice
      )
    )

    setEditingNotice(null)
    alert('Notice updated successfully!')
  }

  function handleSubmit(e) {
    e.preventDefault()

    setNotices(previous => [form, ...previous])

    setForm({
      title: '',
      category: 'Academics',
      date: '',
      priority: 'Normal',
      description: ''
    })

    setShowForm(false)
    alert('Notice added successfully!')
  }

  function handleAnalyzedNotice(analyzedNotice) {
    const newNotice = {
      title: analyzedNotice.title || 'College Notice',
      category: analyzedNotice.category || 'General',
      date: analyzedNotice.date || '',
      priority: analyzedNotice.priority || 'Normal',
      description: analyzedNotice.description || analyzedNotice.summary || ''
    }

    setNotices(previous => [newNotice, ...previous])
  }

  function renderNoticeList(list) {
  return (
    <>
      {list.map((notice, index) => (
        <div className="notice-card" key={index}>
          <div>
            <span className="category">{notice.category}</span>

            <h3>{notice.title}</h3>
            <p>{notice.description}</p>

            <small>
              📅 Deadline: {notice.date || 'Not specified'}
            </small>

            <div style={{ marginTop: '15px' }}>
              <button
                onClick={() => startEdit(notice)}
                style={{
                  background: '#4f46e5',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this notice?')) {
                    setNotices(previous =>
                      previous.filter(item => item !== notice)
                    )
                  }
                }}
                style={{
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          <span className={`priority ${notice.priority.toLowerCase()}`}>
            {notice.priority}
          </span>
        </div>
      ))}

      {list.length === 0 && <p>No notices found.</p>}
    </>
  )
}

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>📡 Notice Radar</h2>
        <p className="menu-title">MENU</p>

        {['Dashboard', 'All Notices', 'Deadlines', 'Important Notices'].map(page => (
          <p
            key={page}
            className={activePage === page ? 'active' : ''}
            onClick={() => {
              setActivePage(page)
              setSearch('')
            }}
            style={{ cursor: 'pointer' }}
          >
            {page === 'Dashboard' && '🏠 '}
            {page === 'All Notices' && '📢 '}
            {page === 'Deadlines' && '📅 '}
            {page === 'Important Notices' && '⭐ '}
            {page}
          </p>
        ))}
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header>
          <div>
            <h1>
              {activePage === 'Dashboard'
                ? 'Student Dashboard'
                : activePage}
            </h1>

            <p>Welcome! Stay updated with your college notices.</p>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>

  {/* Notification Bell */}
  <div style={{ position: 'relative' }}>
    <button
      onClick={() => setShowNotifications(!showNotifications)}
      style={{
        background: 'white',
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '12px',
        fontSize: '20px',
        cursor: 'pointer'
      }}
    >
      🔔
      {notificationCount > 0 && (
        <span style={{
          background: 'red',
          color: 'white',
          borderRadius: '50%',
          padding: '3px 6px',
          fontSize: '11px',
          position: 'absolute',
          top: '-6px',
          right: '-6px'
        }}>
          {notificationCount}
        </span>
      )}
    </button>

    {showNotifications && (
      <div style={{
        position: 'absolute',
        right: 0,
        top: '50px',
        width: '280px',
        background: 'white',
        padding: '15px',
        borderRadius: '12px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.15)',
        zIndex: 1000
      }}>
        <h3>Notifications</h3>

        {notices.filter(n =>
  n.priority === 'Urgent' || n.priority === 'Important'
).map((notice, index) => (
  <p
    key={index}
    onClick={() => {
      setActivePage('All Notices')
      setShowNotifications(false)
      setSearch(notice.title)
    }}
    style={{
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '6px',
      transition: 'background 0.2s'
    }}
    onMouseEnter={e => e.currentTarget.style.background = '#eef2ff'}
    onMouseLeave={e => e.currentTarget.style.background = 'white'}
  >
    <strong>{notice.priority}:</strong> {notice.title}
  </p>
))}

        {notificationCount === 0 && <p>No new notifications.</p>}
      </div>
    )}
  </div>

  {/* Upload Button */}
  <button
    className="upload-btn"
    onClick={() => setShowForm(true)}
  >
    + Upload Notice
  </button>

</div>
        </header>

        {/* DASHBOARD PAGE */}
        {activePage === 'Dashboard' && (
          <>
            <section className="stats">
              <div className="stat-card">
                <h3>Total Notices</h3>
                <h1>{notices.length}</h1>
              </div>

              <div className="stat-card">
                <h3>Upcoming Deadlines</h3>
                <h1>{upcomingNotices.length}</h1>
              </div>

              <div className="stat-card">
                <h3>Urgent Notices</h3>
                <h1>
                  {notices.filter(n => n.priority === 'Urgent').length}
                </h1>
              </div>
            </section>

            <section className="notices-section">
              <h2>Recent Notices</h2>
              {renderNoticeList(notices.slice(0, 5))}
            </section>

            <section className="notices-section">
              <h2>🤖 AI Notice Analyzer</h2>
              <AIAnalyzer onAddNotice={handleAnalyzedNotice} />
            </section>
          </>
        )}

        {/* ALL NOTICES PAGE */}
        {activePage === 'All Notices' && (
          <section className="notices-section">
            <h2>📢 All College Notices</h2>

            <input
              type="text"
              placeholder="Search notices..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {renderNoticeList(filteredNotices)}
          </section>
        )}

        {/* DEADLINES PAGE */}
        {activePage === 'Deadlines' && (
          <section className="notices-section">
            <h2>📅 Upcoming Deadlines</h2>
            <p>Notices with today's or future deadlines.</p>
            {renderNoticeList(upcomingNotices)}
          </section>
        )}

        {/* IMPORTANT NOTICES PAGE */}
        {activePage === 'Important Notices' && (
          <section className="notices-section">
            <h2>⭐ Important Notices</h2>
            <p>Urgent and important college announcements.</p>
            {renderNoticeList(importantNotices)}
          </section>
        )}
        {/* EDIT NOTICE FORM */}
{editingNotice && (
  <div className="modal">
    <form className="upload-form" onSubmit={saveEdit}>
      <h2>Edit Notice</h2>

      <label>Notice Title</label>
      <input
        value={editForm.title}
        onChange={e => setEditForm({
          ...editForm,
          title: e.target.value
        })}
      />

      <label>Category</label>
      <select
        value={editForm.category}
        onChange={e => setEditForm({
          ...editForm,
          category: e.target.value
        })}
      >
        <option>Academics</option>
        <option>Placements</option>
        <option>Exams</option>
        <option>Events</option>
        <option>General</option>
      </select>

      <label>Deadline</label>
      <input
        type="date"
        value={editForm.date || ''}
        onChange={e => setEditForm({
          ...editForm,
          date: e.target.value
        })}
      />

      <label>Priority</label>
      <select
        value={editForm.priority}
        onChange={e => setEditForm({
          ...editForm,
          priority: e.target.value
        })}
      >
        <option>Normal</option>
        <option>Important</option>
        <option>Urgent</option>
      </select>

      <label>Description</label>
      <textarea
        value={editForm.description}
        onChange={e => setEditForm({
          ...editForm,
          description: e.target.value
        })}
      />

      <div className="form-buttons">
        <button type="submit" className="upload-btn">
          Save Changes
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={() => setEditingNotice(null)}
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
)}

        {/* UPLOAD NOTICE FORM */}
        {showForm && (
          <div className="modal">
            <form className="upload-form" onSubmit={handleSubmit}>
              <h2>Upload a New Notice</h2>

              <label>Notice Title</label>
              <input
                required
                type="text"
                placeholder="Enter notice title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              >
                <option>Academics</option>
                <option>Placements</option>
                <option>Exams</option>
                <option>Events</option>
                <option>General</option>
              </select>

              <label>Deadline</label>
              <input
                required
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
              />

              <label>Priority</label>
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
              >
                <option>Normal</option>
                <option>Important</option>
                <option>Urgent</option>
              </select>

              <label>Description</label>
              <textarea
                required
                placeholder="Enter notice details"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />

              <div className="form-buttons">
                <button type="submit" className="upload-btn">
                  Add Notice
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  )
}

export default App