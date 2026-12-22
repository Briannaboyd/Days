
import { useEffect, useState } from "react";

import Weather from "./components/Weather";
import PostComposer from "./components/PostComposer";
import PostCard from "./components/PostCard";
import UserSearch from "./components/UserSearch";
import TrendingTopics from "./components/TrendingTopics";

import {
    getSession,
    getFeed,
    createPost,
    toggleLike,
    deletePost
} from "./services/api";

import "./App.css";

const LOGIN_URL = "https://loki.trentu.ca/~briannaboyd/Loki/3430/assn/assn1/login.php";
const LOGOUT_URL = "https://loki.trentu.ca/~briannaboyd/Loki/3430/assn/assn1/logout.php";

export default function App() {
    const [username, setUsername] = useState("");
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function initialize() {
            try {
                const session = await getSession();

                if (!session.username || session.status === "error") {
                    window.location.href = LOGIN_URL;
                    return;
                }

                setUsername(session.username);

                const feed = await getFeed();
                setPosts(feed.posts || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        initialize();
    }, []);

    async function refreshFeed() {
        const data = await getFeed();
        setPosts(data.posts || []);
    }

    async function handleCreatePost(content) {
        try {
            await createPost(content);
            await refreshFeed();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleLike(postId) {
        try {
            await toggleLike(postId);
            await refreshFeed();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(postId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmed) return;

        try {
            await deletePost(postId);
            await refreshFeed();
        } catch (err) {
            setError(err.message);
        }
    }

    function handleLogout() {
        window.location.href = LOGOUT_URL;
    }

    if (loading) {
        return (
            <div className="loading-screen">
                <h2>days.</h2>
                <p>Loading your feed...</p>
            </div>
        );
    }

    return (
        <>
            <header className="topbar">
                <a className="brand" href="index.html">
                    days<span>.</span>
                </a>

                <div className="topbar-right">
                    <span className="welcome">
                        Welcome, {username}
                    </span>

                    <button
                        className="logout-link"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </div>
            </header>

            <main className="main-layout">
                <div className="feed-column">
                    <Weather />

                    <section className="feed-heading">
                        <p className="eyebrow">YOUR COMMUNITY</p>
                        <h1>What's happening?</h1>
                        <p className="muted">
                            Share a thought about your day with everyone.
                        </p>
                    </section>

                    <PostComposer
                        username={username}
                        onPost={handleCreatePost}
                    />

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <UserSearch />

                    <div className="feed-title">
                        <h2>Latest posts</h2>
                        <span className="muted small">
                            {posts.length} posts
                        </span>
                    </div>

                    {posts.length === 0 ? (
                        <div className="empty-state card">
                            <h3>It's quiet here!</h3>
                            <p className="muted">
                                Be the first to share something.
                            </p>
                        </div>
                    ) : (
                        posts.map(post => (
                            <PostCard
                                key={post.id}
                                post={post}
                                username={username}
                                onLike={handleLike}
                                onDelete={handleDelete}
                            />
                        ))
                    )}

                    <footer className="page-footer">
                        A little space to share your thoughts.
                    </footer>
                </div>

                <aside className="sidebar">
                    <TrendingTopics />

                    <div className="sidebar-message card">
                        <h3>Make today count.</h3>
                        <p className="muted">
                            A little space to connect, share and discover.
                        </p>
                        <span>♡</span>
                    </div>
                </aside>
            </main>
        </>
    );
}
