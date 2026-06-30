import API from "./axios";


export const getArticles = async () => {
  const res = await API.get("/articles");
  return res.data?.data;
};


export const createArticle = async (articleData) => {
  const res = await API.post("/articles", articleData);
  return res.data;
};


export const updateArticle = async ({ id, articleData }) => {
    console.log("inside article function")
  const res = await API.put(`/articles/${id}`, articleData);
  return res.data;
};

export const getArticleById = async (id) => {
  const { data } = await API.put(`/articles/${id}`);
  return data;
};


export const deleteArticle = async (id) => {
  const res = await API.delete(`/articles/${id}`);
  return res.data;
};