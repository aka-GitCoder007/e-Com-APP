import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Lock, LogIn } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { STORE_CONFIG } from '../../data/storeConfig';
import StoreLogo from '../../components/common/StoreLogo';

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (!res.ok) {
      setError(res.error);
    } else {
      setError('');
    }
  };

  const fillDemoCredentials = () => {
    setUsername(STORE_CONFIG.demoAdmin.username);
    setPassword(STORE_CONFIG.demoAdmin.password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <StoreLogo size="md" />
          </Link>
          <h1 className="mt-6 font-serif text-3xl font-medium text-[#242321]">
            Store Owner Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-[#242321]/65">
            Sign in to manage your products, availability, and orders.
          </p>
        </div>

        <div className="bg-white border border-[#E8DED0] rounded-sm p-6 sm:p-8 shadow-sm">
          <div className="mb-5 p-3.5 bg-[#F8F5F0] border border-[#E8DED0] rounded-sm flex items-start gap-2.5 text-xs text-[#242321]/80">
            <Info className="w-4 h-4 text-[#9A8065] shrink-0 mt-0.5" />
            <div>
              <strong>Demonstration Login:</strong> This is a browser-local demo authentication, not production-grade security.
              <div className="mt-1.5 font-mono text-[11px] text-[#242321]">
                Email: {STORE_CONFIG.demoAdmin.username}
                <br />
                Password: {STORE_CONFIG.demoAdmin.password}
              </div>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="mt-2 text-[#9A8065] hover:text-[#242321] font-semibold underline cursor-pointer"
              >
                Auto-fill demo credentials
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5"
              >
                Username or Email
              </label>
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="owner@atelierlumiere.in"
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                <Lock className="w-4 h-4 text-[#242321]/35 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 font-medium bg-red-50 border border-red-200 rounded-sm p-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#242321] text-white hover:bg-[#9A8065] py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Login to Dashboard
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#242321]/70 hover:text-[#242321]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

