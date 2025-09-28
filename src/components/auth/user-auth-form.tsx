"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Icons } from "../icons";
import { useAuth } from "@/hooks/use-auth";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
    isSignUp?: boolean;
}

export function UserAuthForm({ className, isSignUp = false, ...props }: UserAuthFormProps) {
  const router = useRouter();
  const { signInWithGoogle, signUpWithEmail, signInWithEmail } = useAuth();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isGitHubLoading, setIsGitHubLoading] = React.useState<boolean>(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [username, setUsername] = React.useState('');

  async function onSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setIsLoading(true);

    try {
      if (isSignUp) {
        await signUpWithEmail(email, password, username);
        toast({
          title: "Account Created",
          description: "Welcome! You've been successfully signed up.",
        });
        router.push("/dashboard");
      } else {
        await signInWithEmail(email, password);
        toast({
          title: "Signed In",
          description: "Welcome back!",
        });
        router.push("/dashboard");
      }
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  async function handleGoogleSignIn() {
    setIsGitHubLoading(true);
    try {
      await signInWithGoogle();
      toast({
        title: "Signed In with Google",
        description: "Welcome!",
      });
      router.push("/dashboard");
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Google Sign-In Error",
        description: error.message || "Could not sign in with Google.",
      });
    } finally {
      setIsGitHubLoading(false);
    }
  }


  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <Button
        variant="outline"
        type="button"
        disabled={isLoading || isGitHubLoading}
        onClick={handleGoogleSignIn}
      >
        {isGitHubLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Icons.gitHub className="mr-2 h-4 w-4" />
        )}{" "}
        Google
      </Button>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      <form onSubmit={onSubmit}>
        <div className="grid gap-4">
            {isSignUp && (
                <div className="grid gap-1">
                    <Label htmlFor="username">
                    Username
                    </Label>
                    <Input
                    id="username"
                    placeholder="solvesphere_user"
                    type="text"
                    autoCorrect="off"
                    disabled={isLoading || isGitHubLoading}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
            )}
            <div className="grid gap-1">
                <Label htmlFor="email">
                Email
                </Label>
                <Input
                id="email"
                placeholder="name@example.com"
                type="email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                disabled={isLoading || isGitHubLoading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div className="grid gap-1">
                <Label htmlFor="password">
                Password
                </Label>
                <Input
                id="password"
                placeholder="••••••••"
                type="password"
                disabled={isLoading || isGitHubLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <Button disabled={isLoading}>
                {isLoading && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isSignUp ? "Sign Up with Email" : "Sign In with Email"}
            </Button>
        </div>
      </form>
    </div>
  );
}
