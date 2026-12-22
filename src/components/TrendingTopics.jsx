
import { useEffect, useState } from "react";
import { getTrending } from "../services/api";

export default function TrendingTopics() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTopics() {
            try {
                const data = await getTrending();
                setTopics(data.trending);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadTopics();
    }, []);

    return (
        <section className="trending-card card">
            <h2>Trending topics</h2>
            <p className="muted small">
                Popular hashtags in the community
            </p>

            {loading && <p className="muted">Loading topics...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && topics.length === 0 && (
                <p className="muted">
                    No trending topics yet. Try adding a hashtag to a post!
                </p>
            )}

            {topics.map((topic, index) => (
                <div className="trending-item" key={topic.tag}>
                    <div>
                        <strong>{index + 1}. {topic.tag}</strong>
                        <p className="muted small">
                            {topic.count} posts
                        </p>
                    </div>

                    <span>↗</span>
                </div>
            ))}
        </section>
    );
}
