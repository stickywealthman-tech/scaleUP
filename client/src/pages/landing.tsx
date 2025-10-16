import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud } from "lucide-react";

export default function Landing() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setLocation("/dashboard");
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-sky-50">
      {/* Animated Clouds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-32 h-16 opacity-30 animate-float-cloud">
          <Cloud className="w-full h-full text-primary" />
        </div>
        <div className="absolute top-40 left-0 w-24 h-12 opacity-20 animate-float-cloud-slow" style={{ animationDelay: "5s" }}>
          <Cloud className="w-full h-full text-primary" />
        </div>
        <div className="absolute top-60 left-0 w-28 h-14 opacity-25 animate-float-cloud" style={{ animationDelay: "10s" }}>
          <Cloud className="w-full h-full text-primary" />
        </div>
        <div className="absolute top-32 left-0 w-20 h-10 opacity-15 animate-float-cloud-slow" style={{ animationDelay: "15s" }}>
          <Cloud className="w-full h-full text-primary" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-4 tracking-tight">
            ScaleUp <span className="text-primary">HQ</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Project management made simple. Organize projects, manage tasks, and collaborate with your team in one beautiful workspace.
          </p>
        </div>

        <Card className="w-full max-w-md shadow-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="text-2xl font-heading">Sign In</CardTitle>
            <CardDescription>
              Enter any email and password to access your workspace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  data-testid="input-password"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-signin">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-sm text-muted-foreground mt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Demo Mode: Use any credentials to explore ScaleUp HQ
        </p>
      </div>
    </div>
  );
}
