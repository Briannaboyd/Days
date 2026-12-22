
import { useState } from "react";
import { getUserPosts } from "../services/api";

export default function UserSearch() {
    const [username, setUsername] = useState("");
    const [posts, setPosts] = useState([]);
    const [searchedUser, setSearchedUser] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSearch(event) {
        event.preventDefault();

        if (!username.trim()) return;

        try {
            setLoading(true);
            setError("");
            setPosts([]);
            setSearchedUser("");

            const data = await getUserPosts(username.trim());

            setPosts(data.posts);
            setSearchedUser(username.trim());
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="user-search card">
            <h2>Find a user's posts</h2>

            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={username}
                    onChange={event => setUsername(event.target.value)}
                    placeholder="Enter username"
                    maxLength="50"
                    required
                />

                <button className="primary-button" disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>

            {error && <p className="error">{error}</p>}

            {searchedUser && (
                <div className="search-results">
                    <h3>Posts by {searchedUser}</h3>

                    {posts.length === 0 ? (
                        <p className="muted">
                            {searchedUser} has no posts yet.
                        </p>
                    ) : (
                        posts.map((post, index) => (
                            <article className="post-card card" key={index}>
                                <p className="post-content">
                                    {post.content}
                                </p>

                                <span className="muted small">
                                    {post.created_at}
                                </span>
                            </article>
                        ))
                    )}
                </div>
            )}
        </section>
    );
}
