import { http } from "@/lib/http";

export async function loginRequest(credentials) {
    const { data } = await http.post("/api/v1/auth/login", credentials);
    return data;
}

export async function registerRequest(payload) {
    const { data } = await http.post("/api/v1/auth/register", payload);
    return data;
}