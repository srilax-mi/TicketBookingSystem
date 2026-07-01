import axios from "axios";

const API = "http://localhost:5000/api/wallet";

const getToken = () => localStorage.getItem("token");

export const getWallet = async () => {
  const res = await axios.get(`${API}/balance`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return res.data;
};

export const addMoney = async (amount) => {
  const res = await axios.post(
    `${API}/add`,
    {
      amount: Number(amount),
    },
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );

  return res.data;
};