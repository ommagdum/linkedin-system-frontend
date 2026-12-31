const ACCESS_TOKEN_KEY = "ember_access_token"
const USER_KEY = "ember_user"

export function getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAccessToken(token) {
    if (token) {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
    }
}

export function clearSession() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(USER_KEY)
}

export function getStoredUser() {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveSession({ accessToken, userId, email, firstName, lastName }) {
    if (accessToken) {
        localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    }

    const user = { userId, email, firstName, lastName };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return { accessToken, ...user };
}

export function readSession() {
    const accessToken = getAccessToken();
    const user = getStoredUser();
    if (!accessToken || !user?.userId) return null;
    return { accessToken, ...user };
}