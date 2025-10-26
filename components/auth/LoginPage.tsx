import React, { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/form/Input';
import { DatabaseIcon } from '../icons/DatabaseIcon';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setError('');
      onLogin();
    } else {
      setError('Неверное имя пользователя или пароль.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-slate-800/50 rounded-lg shadow-2xl ring-1 ring-slate-700">
        <div className="flex flex-col items-center">
          <DatabaseIcon className="h-12 w-12 text-cyan-400" />
          <h1 className="mt-4 text-2xl font-bold text-slate-100">
            Вход в Портал ИТ-проектов
          </h1>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input
            id="username"
            label="Имя пользователя"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="admin"
          />
          <Input
            id="password"
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="admin"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <Button type="submit" className="w-full">
              Войти
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
