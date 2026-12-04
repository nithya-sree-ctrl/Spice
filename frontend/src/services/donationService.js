import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

const config = { withCredentials: true }

const getDonations = async () => {
    const response = await axios.get(API_URL, config)
    return response.data
}

const addDonation = async (formData) => {
    const response = await axios.post(API_URL, formData, config)
    return response.data
}

const updateDonation = async (id, formData) => {
    const response = await axios.put(`${API_URL}/${id}`, formData, config)
    return response.data
}

const deleteDonation = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, config)
    return response.data
}

export { getDonations, addDonation, updateDonation, deleteDonation }
