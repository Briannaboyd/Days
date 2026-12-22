
import { useState } from "react";

export default function PostComposer({ username, onPost }) {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!content.trim()) {
            setError("Your post cannot be empty.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            await onPost(content);
            setContent("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="composer card">
            <div className="avatar">
                {username.charAt(0).toUpperCase()}
            </div>

            <form className="post-form" onSubmit={handleSubmit}>
                <textarea
                    value={content}
                    onChange={event => setContent(event.target.value)}
                    maxLength="280"
                    rows="4"
                    placeholder="What's on your mind?"
                    required
                />

                {error && <p className="error">{error}</p>}

                <div className="composer-bottom">
                    <span className="muted small">
                        {content.length}/280 characters
                    </span>

                    <button
                        className="primary-button post-button"
                        type="submit"
                        disabled={loading || !content.trim()}
                    >
                        {loading ? "Posting..." : "Post"}
                    </button>
                </div>
            </form>
        </section>
    );
}
