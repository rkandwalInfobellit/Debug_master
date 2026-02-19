import { useState, useEffect } from 'react'
import UserCard from './UserCard'

function UserList({ onError }) {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchUsers = async () => {
        setLoading(true)
        setError(null)

        try {
            if (Math.random() < 0.2) {
                throw new Error('500 Internal Server Error: The server encountered an unexpected condition.')
            }

            const response = await fetch('https://dummyjson.com/users?limit=20')
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`)
            }

            const data = await response.json()

            const corruptedUsers = data.users.map((user) => {
                const rand = Math.random()
                if (rand < 0.15) {
                    return { ...user, email: null }
                } else if (rand < 0.3) {
                    return { ...user, phone: undefined }
                }
                return user
            })

            setUsers(corruptedUsers)
        } catch (err) {
            setError(err.message)
            onError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Fetching users…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="error-card">
                <i className="fas fa-exclamation-circle"></i>
                <h3>Failed to load users</h3>
                <p>{error}</p>
                <button className="refresh-btn" onClick={fetchUsers} style={{ marginTop: '1rem' }}>
                    <i className="fas fa-sync-alt"></i>
                    Retry
                </button>
            </div>
        )
    }

    return (
        <section>
            <div className="section-header">
                <h2 className="section-title">
                    <i className="fas fa-users"></i>
                    User Directory
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="section-count">{users.length} users</span>
                    <button className="refresh-btn" onClick={fetchUsers}>
                        <i className="fas fa-sync-alt"></i>
                        Refresh
                    </button>
                </div>
            </div>

            <div className="card-grid">
                {users.map((user, index) => (
                    <UserCard key={user.id} user={user} index={index} />
                ))}
            </div>
        </section>
    )
}

export default UserList
