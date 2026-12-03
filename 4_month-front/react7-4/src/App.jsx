import { useEffect, useState } from 'react';
import PostList from './components/PostList/PostList';
import CreatePost from './components/CreatePost/CreatePost';
import { api } from './helper/utils';
import { ToastContainer, toast } from 'react-toastify';
import { Input, Spin } from 'antd';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [load, setLoad] = useState(false);
  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };
  const getPosts = async () => {
    try {
      setLoad(true);
      const { data } = await api.get('/posts');
      setPosts(data?.posts);
    } catch (e) {
      console.log(e);
      toast.error('Ошибка');
    } finally {
      setLoad(false);
    }
  };
  const deletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    toast.info('Успешно удален');
  };
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );
  useEffect(() => {
    getPosts();
  }, []);
  return (
    <div>
      <ToastContainer />
      <Input
        style={{ maxWidth: 500, display: 'block', margin: '0 auto' }}
        placeholder="найти заголовок"
        value={search}
        onChange={(e) => setSearch(e.target.value)}></Input>
      <CreatePost add={addPost} />

      {load ? (
        <div style={{ textAlign: 'center' }}>
          <Spin />
        </div>
      ) : (
        <PostList posts={filteredPosts} onDelete={deletePost} />
      )}
    </div>
  );
}
