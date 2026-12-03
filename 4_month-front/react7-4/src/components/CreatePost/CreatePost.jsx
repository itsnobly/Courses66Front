import { useState } from 'react';
import { toast } from 'react-toastify';
import { api } from '../../helper/utils';
import { Input, Button } from 'antd';
import cls from './CreatePost.module.css';
const { TextArea } = Input;

export default function CreatePost({ add }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const createPost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      toast.warn('заполните поля');
      return;
    }
    try {
      setLoading(true);

      const { data } = await api.post('/posts/add', { title, body, userId: 1 });
      add({ ...data, id: Date.now() });
      setTitle('');
      setBody('');
      toast.success('Пост создан');
    } catch (e) {
      console.log(e);
      toast.error('Ошибка создания');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <form className={cls.form} onSubmit={createPost}>
        <Input
          type="text"
          name="title"
          placeholder="название поста "
          id=""
          value={title}
          onChange={(e) => setTitle(e.target.value)}></Input>
        <TextArea
          name=""
          placeholder="описание"
          id=""
          value={body}
          onChange={(e) => setBody(e.target.value)}></TextArea>

        <Button type="primary" htmlType="submit" loading={loading}>
          Создать
        </Button>
      </form>
    </div>
  );
}
