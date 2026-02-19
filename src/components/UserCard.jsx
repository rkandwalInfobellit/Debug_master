function UserCard({ user, index }) {
    const displayEmail = user.email.toLowerCase()

    return (
        <div
            className="card"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            <div className="user-card-header">
                <img
                    className="user-avatar"
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    loading="lazy"
                />
                <div>
                    <p className="user-name">{user.firstName} {user.lastName}</p>
                    <p className="user-username">@{user.username}</p>
                </div>
            </div>

            <div className="user-details">
                <div className="user-detail-row">
                    <i className="fas fa-envelope"></i>
                    <span>{displayEmail}</span>
                </div>
                <div className="user-detail-row">
                    <i className="fas fa-phone"></i>
                    <span>{user.phone}</span>
                </div>
                <div className="user-detail-row">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{user.address?.city}, {user.address?.state}</span>
                </div>
            </div>

            {user.company && (
                <div className="user-company">
                    <i className="fas fa-building"></i>
                    <span>{user.company.name} — {user.company.title}</span>
                </div>
            )}
        </div>
    )
}

export default UserCard
