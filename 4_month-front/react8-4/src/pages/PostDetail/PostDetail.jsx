import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'antd';

export default function PostDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const post = location.state?.post;

  if (!post) {
    return (
      <div>
        <h2>Пост не найден</h2>
        <Button onClick={() => navigate(-1)}>Назад</Button>
      </div>
    );
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Button onClick={() => navigate(-1)}>Назад</Button>
    </div>
  );
}
