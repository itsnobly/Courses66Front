import PostCard from '../PostCard/PostCard';
import cls from './PostList.module.css';
export default function PostList({ posts, onDelete }) {
  return (
    <div className={cls.list}>
      {posts.map((i) => {
        return <PostCard key={i.id} {...i} onDelete={onDelete} />;
      })}
    </div>
  );
}
