import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

const getDonations = async () => {
  const response = await axios.get(API_URL)
  return response.data
}

const addDonation = async (donation) => {
  const response = await axios.post(API_URL, donation)
  return response.data
}

const updateDonation = async (id, donation) => {
  const response = await axios.put(`${API_URL}/${id}`, donation)
  return response.data
}

const deleteDonation = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`)
  return response.data
}

export { getDonations, addDonation, updateDonation, deleteDonation }
