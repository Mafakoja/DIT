import React, { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/form/Input';
import { DatabaseIcon } from '../icons/DatabaseIcon';
import { GoogleIcon } from '../icons/GoogleIcon';
import { loginUser, addUser } from '../../services/mockApi';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Common state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Register-specific state
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = await loginUser(email, password);
      if (user) {
        onLogin();
      } else {
        setError('Неверный email или пароль.');
      }
    } catch (err) {
      setError('Произошла ошибка при входе.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Пароли не совпадают.');
      return;
    }
    setError('');
    try {
      // New users are registered with 'Пользователь' role by default
      await addUser({ name, email, password, role: 'Пользователь' });
      // Automatically log in after successful registration
      const user = await loginUser(email, password);
      if (user) {
        onLogin();
      } else {
        // This case should ideally not happen if registration was successful
        setError('Не удалось войти после регистрации. Пожалуйста, попробуйте войти вручную.');
        toggleForm(); // Switch to login form
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Произошла ошибка при регистрации.');
      }
    }
  };

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setEmail('');
    setPassword('');
    setName('');
    setConfirmPassword('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-2xl ring-1 ring-slate-700">
        <div className="flex flex-col items-center">
          <DatabaseIcon className="h-12 w-12 text-cyan-400" />
          <h1 className="mt-4 text-2xl font-bold text-slate-100">
            {isRegistering ? 'Регистрация' : 'Вход в Портал ИТ-проектов'}
          </h1>
        </div>
        
        <div>
            <Button variant="secondary" className="w-full" onClick={() => alert('Вход через Google пока не реализован.')}>
                <GoogleIcon className="w-5 h-5 mr-3" />
                Войти через Google
            </Button>
        </div>

        <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-600"></div>
            <span className="flex-shrink mx-4 text-slate-500 text-sm">Или продолжите с email</span>
            <div className="flex-grow border-t border-slate-600"></div>
        </div>

        {isRegistering ? (
          <form className="space-y-4" onSubmit={handleRegisterSubmit}>
            <Input id="name" label="Имя" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input id="password" label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Input id="confirmPassword" label="Подтвердите пароль" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            {error && <p className="text-sm text-red-500 text-center">{error}</p>}
            <div>
              <Button type="submit" className="w-full">Зарегистрироваться</Button>
            </div>
          </form>
        ) : (
          <form className="space-y-6" onSubmit={handleLoginSubmit}>
            <Input id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="admin@company.com" />
            <Input id="password" label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            {error && <p className="text-sm text-red-500 text-center">{error}</p>}
            <div>
              <Button type="submit" className="w-full">
                Войти
              </Button>
            </div>
          </form>
        )}
        
         <div className="text-center">
          <button onClick={toggleForm} className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded">
            {isRegistering ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
