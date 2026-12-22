
const API = "https://loki.trentu.ca/~briannaboyd/Loki/3430/assn/assn1/api";

async function request(url, options = {}) {
    const response = await fetch(url, {
        credentials: "include",
        ...options
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || data.error || "Something went wrong.");
    }

    return data;
}

export function getSession() {
    return request(`${API}/getSession.php`);
}

export function getFeed() {
    return request(`${API}/getFeed.php`);
}

export function createPost(content) {
    return request(`${API}/createPost.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ content })
    });
}

export function toggleLike(postId) {
    return request(`${API}/toggleLike.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ post_id: postId })
    });
}

export function deletePost(postId) {
    return request(`${API}/deletePost.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ post_id: postId })
    });
}

export function getUserPosts(username) {
    return request(`${API}/getUserPosts.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username })
    });
}

export function getTrending() {
    return request(`${API}/getTrending.php`);
}

export function getWeather(latitude, longitude) {
    let url = `${API}/getWeather.php`;

    if (latitude !== null && longitude !== null) {
        url += `?lat=${latitude}&lon=${longitude}`;
    }

    return request(url);
}
