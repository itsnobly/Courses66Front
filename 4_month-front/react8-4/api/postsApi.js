import { api } from '../src/helper/utils';
export const getPosts = async () => {
  try {
    const response = await api.get('/posts');
    return response.data;
  } catch (e) {
    console.log(e);
  }
};
