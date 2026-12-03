import cls from './PostCard.module.css';
import { Flex, Button } from 'antd';
export default function PostCard({ id, title, body, onDelete }) {
  return (
    <Flex gap="medium" vertical className={cls.card}>
      <h3 className={cls.post__title}>{title}</h3>
      <p className={cls.post__desc}>{body}</p>
      <div className={cls.tags}>
        <Button type="primary" danger ghost onClick={() => onDelete(id)}>
          Удалить
        </Button>
      </div>
    </Flex>
  );
}
