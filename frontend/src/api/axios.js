import axios from "axios"

const ALLOWED_DOMAINS = ["localhost:5000"]

const api = axios.create({
    baseURL:         "http://localhost:5000",
    withCredentials: true,
})

api.interceptors.request.use((config) => {
    const url       = new URL(config.url, config.baseURL)
    const isAllowed = ALLOWED_DOMAINS.some((domain) => url.host === domain)

    if (!isAllowed) {
        return Promise.reject(
            new Error(`Request blocked: "${url.host}" is not an allowed domain.`)
        )
    }

    return config
})

export const getDonations  = () => api.get("/api/donations")
export const addDonation   = (data) => api.post("/api/donations", data)
export const updateDonation = (id, data) => api.put(`/api/donations/${id}`, data)
export const deleteDonation = (id) => api.delete(`/api/donations/${id}`)

export default api
