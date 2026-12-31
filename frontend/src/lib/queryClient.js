import { QueryClient } from "@tanstack/react-query";

export const STALE_TIME = {
    long: 5 * 60 * 1000, // user profiles, connections (5 min)
    short: 30 * 1000, // feed, search (30s)
};

export const queryKeys = {
    users: {
        all: ["users"],
        detail: (userId) => ["users", userId],
    },
    connections: {
        all: ["connections"],
        list: (userId) => ["connections", userId, "pending"],
    },
    posts: {
        all: ["posts"],
        detail: (postId) => ["posts", postId],
        byUser: (userId) => ["posts", "user", userId],
        comments: (postId) => ["posts", postId, "comments"],
    },
    feed: {
        all: ["feed"],
        list: (userId, page) => ["feed", userId, page],
    },
    search: {
        all: ["search"],
        query: (tab, term) => ["search", tab, term],
    },
};

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: STALE_TIME.short,
            refetchOnWindowFocus: false,
            retry(failureCount, error) {
                const status = error?.status ?? 0;
                // Never retry client errors (4xx)
                if (status >= 400 && status < 500)
                    return false;
                // Retry once on 5xx / network errors
                return failureCount < 1;
            },
        },
        mutations: {
            retry: false,
        },
    },
});