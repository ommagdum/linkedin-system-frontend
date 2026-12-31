export const ROUTES = {
    //Public: 
    login: "/login",
    register: "/register",

    //Protected: 
    feed: "/feed",
    search: "/search",
    network: "/network",
    profile: "/u/:userId",
    postDetails: "/posts/:postId",

    // Dev-only
    specimen: "/specimen",
};

export function profilePath(userId) {
    return `/u/${userId}`;
}

export function postPath(postId) {
    return `/posts/${postId}`;
}

export function loginWithNext(pathname, search = "") {
    const target = `${pathname}${search}`;
    if (!target || target === "/" || target === ROUTES.login) {
        return ROUTES.login;
    }
    return `${ROUTES.login}?next=${encodeURIComponent(target)}`;
}