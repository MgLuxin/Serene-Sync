export function getUserProfile(userId) {
    return fetch(`/api/users/${userId}`)
        .then(response => response.json())