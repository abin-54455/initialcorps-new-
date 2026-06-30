import API from "./axios";

// Get All Orders
export const getOrders = async () => {
  const res = await API.get("/orders");
  return res.data?.data;
};

// Create Order
export const createOrder = async (orderData) => {
  const res = await API.post("/orders", orderData);
  return res.data;
};

// Update Order
export const updateOrder = async ({ id, orderData }) => {
  const res = await API.put(`/orders/${id}`, orderData);
  return res.data;
};

export const getOrderStats = async () => {
  const res = await API.get("/orders/stats");
  return res.data.data
};

// Get Order By Id
export const getOrderById = async (id) => {
  const res = await API.get(`/orders/${id}`);
  return res.data?.data;
};

// Delete Order
export const deleteOrder = async (id) => {
  const res = await API.delete(`/orders/${id}`);
  return res.data;
};

// Update Order Status
export const updateOrderStatus = async ({ id, status }) => {
  const res = await API.put(`/orders/${id}/status`, {
    status,
  });
  return res.data;
};