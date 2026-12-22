
export default function PostCard({ post, username, onLike, onDelete }) {
    return (
        <article className="post-card card">
            <div className="post-header">
                <div className="post-avatar">
                    {(post.username || 'U').charAt(0).toUpperCase()}
                </div>

                <div className="post-user-info">
                    <strong>{post.username}</strong>
                    <span className="muted small">{post.created_at}</span>
                </div>
            </div>

            <div className="post-content">
                <p>{post.content}</p>
            </div>

            <div className="post-actions">
                <button type="button" onClick={() => onLike(post.id)}>
                    {Number(post.liked) === 1 ? '♥ Liked' : '♡ Like'}
                    {' '}({post.likes_count})
                </button>

                {post.username === username && (
                    <button
                        type="button"
                        onClick={() => onDelete(post.id)}
                    >
                        Delete
                    </button>
                )}
            </div>
        </article>
    );
}
