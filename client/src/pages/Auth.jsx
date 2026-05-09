import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { useApp } from '../context/AppContext'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function Auth({ mode = 'login' }) {
  const isSignup = mode === 'signup'
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const { login } = useApp()
  const navigate = useNavigate()

  const onSubmit = async (values) => {
    try {
      const { data } = await api.post(`/auth/${isSignup ? 'signup' : 'login'}`, values)
      login(data)
      toast.success(isSignup ? 'Account created' : 'Welcome back')
      navigate('/home')
    } catch (error) {
      const fallbackUser = { name: values.name || 'Abuhozaifa Khan', email: values.email, username: values.email?.split('@')[0] || 'abuhozaifa' }
      if (import.meta.env.DEV) {
        login({ user: fallbackUser, token: 'demo-token' })
        toast.success('Demo session started because the API is not connected yet')
        navigate('/home')
        return
      }
      toast.error(error.response?.data?.message || 'Authentication failed')
    }
  }

  return (
    <main className="page mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md p-6">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 text-black">
            <Sparkles />
          </div>
          <h1 className="text-3xl font-semibold text-white">{isSignup ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm text-slate-400">Build, improve, export, and publish your career profile.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {isSignup && (
            <div>
              <Input placeholder="Enter your full name" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="mt-1 text-xs text-rose-300">{errors.name.message}</p>}
            </div>
          )}
          <div>
            <Input type="email" placeholder="you@careercraft.ai" {...register('email', { required: 'Email is required' })} />
            {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email.message}</p>}
          </div>
          <div>
            <Input type="password" placeholder="Create a secure password" {...register('password', { required: 'Password is required', minLength: 6 })} />
            {errors.password && <p className="mt-1 text-xs text-rose-300">Password must be at least 6 characters.</p>}
          </div>
          {!isSignup && <Link to="/forgot-password" className="block text-right text-sm text-cyan-200">Forgot password?</Link>}
          <Button className="w-full" variant="gradient" disabled={isSubmitting}>{isSubmitting ? 'Please wait...' : isSignup ? 'Sign up' : 'Login'}</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          {isSignup ? 'Already have an account?' : 'New here?'}{' '}
          <Link className="text-cyan-200" to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Login' : 'Create account'}</Link>
        </p>
      </Card>
    </main>
  )
}

export function ForgotPassword() {
  return (
    <main className="page mx-auto grid min-h-[calc(100vh-4rem)] max-w-xl place-items-center px-4 py-12">
      <Card className="w-full p-6">
        <h1 className="text-3xl font-semibold text-white">Reset password</h1>
        <p className="mt-2 text-sm text-slate-400">Enter your email and the backend can be connected to your preferred email provider.</p>
        <div className="mt-6 space-y-4">
          <Input type="email" placeholder="you@careercraft.ai" />
          <Button variant="gradient" className="w-full" onClick={() => toast.success('Password reset UI is ready to connect')}>Send reset link</Button>
        </div>
      </Card>
    </main>
  )
}
