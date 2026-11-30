import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import cls from './RegistrationForm.module.css';

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues: { email: '' },
  });
  const onSubmit = (data) => {
    toast.success('Регистрация успешна!');
    console.log(data);
  };
  const onError = (errors) => {
    toast.error('Проверьте правильность заполнения формы!');
  };
  return (
    <div className={cls.page}>
      <form className={cls.form} onSubmit={handleSubmit(onSubmit, onError)}>
        <div className={cls.email__form}>
          <label className={cls.name__input} htmlFor="email">
            Email
          </label>
          <input
            className={cls.input__form}
            id="email"
            type="email"
            placeholder="Enter email"
            aria-invalid={!!errors.email}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
          />
          {errors.email && (
            <span className={cls.error}>{errors.email.message}</span>
          )}
        </div>

        <div className={cls.pass__form}>
          <label className={cls.name__input} htmlFor="password">
            Password
          </label>
          <input
            className={cls.input__form}
            id="password"
            type="password"
            placeholder="Enter password"
            aria-invalid={!!errors.password}
            {...register('password', {
              required: 'Pass is required',
              validate: (value) => value.length >= 6 || 'Minimum 6 characters',
            })}
          />
          {errors.password && (
            <span className={cls.error}>{errors.password.message}</span>
          )}
        </div>

        <div className={cls.conifirmPass__form}>
          <label className={cls.name__input} htmlFor="confirmPassword">
            Confirm password
          </label>
          <input
            className={cls.input__form}
            id="confirmPassword"
            type="password"
            placeholder="Confirm password"
            aria-invalid={!!errors.confirmPassword}
            {...register('confirmPassword', {
              required: 'Confirm is required',
              validate: (value) =>
                value === getValues('password') || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && (
            <span className={cls.error}>{errors.confirmPassword.message}</span>
          )}
        </div>

        <button className={cls.submit__btn} type="submit">
          Auth
        </button>
      </form>
    </div>
  );
}
