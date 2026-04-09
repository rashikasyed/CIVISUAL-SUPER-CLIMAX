import { useState, useEffect } from 'react';
import { AuthClient } from '@dfinity/auth-client';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Fingerprint, Lock, Globe, Mail, Laptop, User as UserIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Role, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

type LoginStep = 'ii-login' | 'provider-selection' | 'google-accounts' | 'email-input' | 'name-input' | 'role-selection';

export function Login({ onLogin }: LoginProps) {
  const [step, setStep] = useState<LoginStep>('ii-login');
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [authClient, setAuthClient] = useState<AuthClient | null>(null);

  const roles: Role[] = ['Engineer', 'Govt Authority', 'Client', 'Student', 'Worker'];

  useEffect(() => {
    AuthClient.create().then(client => {
      setAuthClient(client);
    });
  }, []);

  const handleIILogin = async () => {
    if (!authClient) return;
    
    setIsLoading(true);
    
    try {
      await new Promise<void>((resolve, reject) => {
        authClient.login({
          identityProvider: 'https://identity.ic0.app',
          onSuccess: () => resolve(),
          onError: (err) => reject(err),
          windowOpenerFeatures: `left=${window.screen.width / 2 - 200},top=${window.screen.height / 2 - 300},toolbar=0,location=0,menubar=0,width=400,height=600`,
        });
      });

      // After successful II login, we move to name input to personalize the profile
      setStep('name-input');
    } catch (error) {
      console.error('Login failed:', error);
      // Fallback to provider selection if II fails (e.g. in iframe)
      setStep('provider-selection');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProviderSelect = (provider: 'google' | 'microsoft' | 'apple' | 'email') => {
    setIsLoading(true);
    setTimeout(() => {
      if (provider === 'google') {
        setStep('google-accounts');
      } else if (provider === 'email') {
        setStep('email-input');
      } else {
        setStep('name-input');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleAccountSelect = (accName: string, accEmail: string) => {
    setIsLoading(true);
    setName(accName);
    setEmail(accEmail);
    setSelectedEmail(accEmail);
    setTimeout(() => {
      setStep('role-selection');
      setIsLoading(false);
    }, 1000);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setStep('name-input');
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) setStep('role-selection');
  };

  const handleRoleSelect = (role: Role) => {
    setIsLoading(true);
    setTimeout(() => {
      const newUser: User = {
        id: authClient?.getIdentity().getPrincipal().toText() || Math.random().toString(36).substr(2, 9),
        name: name || 'Anonymous User',
        email: email || selectedEmail || 'no-email@civisual.com',
        role: role,
      };
      onLogin(newUser);
      setIsLoading(false);
    }, 1000);
  };

  const renderStep = () => {
    switch (step) {
      case 'ii-login':
        return (
          <motion.div
            key="ii-login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-md"
          >
            <Card className="overflow-hidden border-none bg-white p-0 shadow-2xl">
              <div className="bg-[#1A202C] p-8 text-center text-white">
                <h1 className="text-2xl font-bold tracking-tight">Internet Identity</h1>
                <p className="mt-1 text-sm text-white/60">Secure authentication for Civisual</p>
              </div>
              
              <div className="p-8">
                <div className="mb-8 space-y-4">
                  <div className="flex items-center gap-4 rounded-xl bg-[#F4F7F9] p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF6B00] shadow-sm">
                      <Fingerprint className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Biometric Auth</p>
                      <p className="text-xs text-[#1A202C]/40">Use your device's secure enclave</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-xl bg-[#F4F7F9] p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF6B00] shadow-sm">
                      <Lock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">End-to-End Encryption</p>
                      <p className="text-xs text-[#1A202C]/40">Your keys never leave your device</p>
                    </div>
                  </div>
                </div>

                <Button 
                  size="lg" 
                  className="w-full h-14 gap-3 text-lg shadow-lg shadow-[#FF6B00]/20"
                  onClick={handleIILogin}
                  disabled={isLoading || !authClient}
                >
                  {isLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Globe className="h-5 w-5" />
                      Continue with Internet Identity
                    </>
                  )}
                </Button>
                
                <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-widest text-[#1A202C]/20">
                  Internet Computer Protocol
                </p>
              </div>
            </Card>
          </motion.div>
        );

      case 'provider-selection':
        return (
          <motion.div
            key="provider-selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <Card className="p-8 shadow-2xl border-none bg-white">
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-[#1A202C]">Choose Provider</h2>
                <p className="text-sm text-[#1A202C]/40">Select a secure identity provider</p>
              </div>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full h-14 justify-start gap-4 hover:border-[#FF6B00] hover:bg-[#FF6B00]/5"
                  onClick={() => handleProviderSelect('google')}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="font-bold">Google Account</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full h-14 justify-start gap-4 hover:border-[#FF6B00] hover:bg-[#FF6B00]/5"
                  onClick={() => handleProviderSelect('microsoft')}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Laptop className="h-4 w-4" />
                  </div>
                  <span className="font-bold">Microsoft Account</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full h-14 justify-start gap-4 hover:border-[#FF6B00] hover:bg-[#FF6B00]/5"
                  onClick={() => handleProviderSelect('email')}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-[#FF6B00]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="font-bold">Email Address</span>
                </Button>
              </div>
            </Card>
          </motion.div>
        );

      case 'google-accounts':
        return (
          <motion.div
            key="google-accounts"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md"
          >
            <Card className="p-8 shadow-2xl border-none bg-white">
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <Mail className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">Choose an account</h2>
                <p className="text-sm text-[#1A202C]/40">to continue to Civisual</p>
              </div>
              <div className="space-y-2">
                {[
                  { name: 'Rashika Safreen', email: 'rashikasafreen177@gmail.com' },
                  { name: 'Civisual Admin', email: 'admin@civisual.com' },
                ].map((account) => (
                  <button
                    key={account.email}
                    className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-[#F4F7F9] transition-colors text-left border border-transparent hover:border-[#E2E8F0]"
                    onClick={() => handleAccountSelect(account.name, account.email)}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-white font-bold">
                      {account.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{account.name}</p>
                      <p className="text-xs text-[#1A202C]/40">{account.email}</p>
                    </div>
                  </button>
                ))}
                <button 
                  className="w-full p-4 text-sm font-medium text-[#FF6B00] hover:bg-orange-50 rounded-xl transition-colors text-left"
                  onClick={() => setStep('email-input')}
                >
                  Use another account
                </button>
              </div>
            </Card>
          </motion.div>
        );

      case 'email-input':
        return (
          <motion.div
            key="email-input"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md"
          >
            <Card className="p-8 shadow-2xl border-none bg-white">
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-[#FF6B00]">
                  <Mail className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">Enter your email</h2>
                <p className="text-sm text-[#1A202C]/40">We'll use this for your identity</p>
              </div>
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-[#E2E8F0] p-4 text-sm focus:border-[#FF6B00] focus:outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit" className="w-full h-12">Continue</Button>
              </form>
            </Card>
          </motion.div>
        );

      case 'name-input':
        return (
          <motion.div
            key="name-input"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md"
          >
            <Card className="p-8 shadow-2xl border-none bg-white">
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-[#FF6B00]">
                  <UserIcon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">What's your name?</h2>
                <p className="text-sm text-[#1A202C]/40">To personalize your experience</p>
              </div>
              <form onSubmit={handleNameSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#E2E8F0] p-4 text-sm focus:border-[#FF6B00] focus:outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Button type="submit" className="w-full h-12">Continue</Button>
              </form>
            </Card>
          </motion.div>
        );

      case 'role-selection':
        return (
          <motion.div
            key="role-selection"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md"
          >
            <Card className="p-8 shadow-2xl border-none bg-white">
              <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-[#1A202C]">Identity Verified</h1>
                <p className="mt-1 text-sm text-[#1A202C]/40">
                  Welcome, {name || email || selectedEmail}
                </p>
              </div>

              <div className="space-y-3">
                {roles.map((role) => (
                  <Button
                    key={role}
                    variant="outline"
                    className="w-full h-14 justify-between group hover:border-[#FF6B00] hover:bg-[#FF6B00]/5 hover:text-[#FF6B00] transition-all"
                    onClick={() => handleRoleSelect(role)}
                    disabled={isLoading}
                  >
                    <span className="font-bold">{role}</span>
                    <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                  </Button>
                ))}
              </div>
            </Card>
          </motion.div>
        );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7F9] p-4">
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  );
}
