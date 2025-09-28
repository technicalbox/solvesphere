import Link from 'next/link';
import { UserAuthForm } from '@/components/auth/user-auth-form';
import { Logo } from '@/components/icons';

export default function SignInPage() {
  return (
    <div className="container grid h-screen w-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
         <div className="absolute inset-0 bg-gradient-to-br from-background to-primary/50" />
         <div className="relative z-20 flex items-center text-lg font-medium">
            <Logo className="mr-2 h-6 w-6" />
            SolveSphere
         </div>
         <div className='relative z-20 mt-auto'>
            <blockquote className='space-y-2'>
                <p className='text-lg'>
                    &ldquo;This platform transformed our community engagement. We're solving problems faster than ever before.&rdquo;
                </p>
                <footer className='text-sm'>A Happy Mayor</footer>
            </blockquote>
         </div>
      </div>
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome to SolveSphere
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in to start solving problems with the community.
            </p>
          </div>
          <UserAuthForm />
          <p className="px-8 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link
              href="/sign-up"
              className="hover:text-primary underline underline-offset-4"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
