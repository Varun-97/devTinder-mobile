export const ENDPOINTS = {
    AUTH: {
        LOGIN: '/login',
        SIGNUP: '/signup',
        LOGOUT: '/logout',
    },
    USER: {
        PROFILE: '/profile/view',
        UPDATE: '/profile/update',
        FEED: '/feed',
        PROFILE_EDIT: 'profile/edit'
    },
    CONNECTION: {
        ACCEPT: "/request/send/accepted/",
        IGNORE: "/request/send/ignored/",
        INTRESTED: "/request/send/interested/",
        CONNECTIONS: "/user/connections",
        CONNECTION_REQUESTS_RECEIVED: "/user/requests/received",
        REVIEW_ACCEPTED: "/request/review/accepted/",
        REVIEW_REJECTED: "/request/review/rejected/",
    }
};