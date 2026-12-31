export function getAuthErrorMessage(error, mode = "login") {
    const status = error?.status ?? 0;

    if (mode === "login" && status === 401) {
        return "Email or password is incorrect."
    }

    if (mode === "register" && status === 409) {
        return "This email already exists. Try another one."
    }

    if (typeof error?.message === "string" && error.message.trim()) {
        return error.message.trim();
    }

    return mode === "login"
        ? "Could not sign you in. Please try again."
        : "Could not create an account. Please try again.";
}