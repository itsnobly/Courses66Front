import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div>
      <div>
        <h2>404</h2>
        <Button type="primary" onClick={() => navigate(-1)}>
          Назад
        </Button>
      </div>
    </div>
  );
}
