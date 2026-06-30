import API from "./axios"

export const getServices = async () => {
    const res = await API.get("/services")
    return res.data?.data
}

export const createService = async (serviceData) => {
    const { data } = await API.post("/services", serviceData);
    return data;
};

export const updateService = async ({ id, serviceData }) => {
  const { data } = await API.put(`/services/${id}`, serviceData);
  return data;
};

export const getServiceById = async (id) => {
  const { data } = await API.put(`/services/${id}`);
  return data;
};

export const deleteService = async (id) => {
  const { data } = await API.delete(`/services/${id}`);
  return data;
};