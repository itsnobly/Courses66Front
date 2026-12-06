import cls from './Posts.module.css';
import { getPosts } from '../../../api/postsApi';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Spin } from 'antd';

export default function PostsList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const posts = async () => {
      try {
        const result = await getPosts();
        setData(result.posts);
      } finally {
        setLoading(false);
      }
    };

    posts();
  }, []);

  if (loading) return <Spin />;
  return (
    <div className={cls.posts}>
      {data.map((post) => (
        <div
          key={post.id}
          onClick={() => navigate(`/posts/${post.id}`, { state: { post } })}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
