import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
 
export function LoginForm({ className, ...props }) {
  const [email, setEmail] = useState("akshay.gavade@neutrinotechlabs.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
 
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check hardcoded credentials
    if (email === "akshay.gavade@neutrinotechlabs.com" && password === "Pass@123") {
      // Set authentication state in localStorage
      localStorage.setItem("isLoggedIn", "true");
      
      // Force a page reload to update authentication state
      window.location.href = "/";
    } else {
      setError("Invalid email or password");
    }
  };
 
  return (
    <div className={cn("flex flex-col w-full", className)} {...props}>
      <Card className="w-full shadow-lg">
        <CardHeader className="space-y-2 sm:space-y-4 pb-4 sm:pb-6 px-4 sm:px-6">
          {/* POL Logo */}
          <div className="flex flex-col items-center mb-1 sm:mb-2">
            <img
              src="/hello.png"
              alt="Neutrino Logo"
              className="w-40 sm:w-60 md:w-85 mb-4"
            />
            {/* <CardTitle className="text-5xl sm:text-4xl font-bold tracking-tight text-center">
              OBSERVABILITY
            </CardTitle> */}
          </div>
          {/* <CardDescription className="text-center text-sm sm:text-base">
            AI Observability for Zero-Guesswork Engineering
          </CardDescription> */}
        </CardHeader>
        <CardContent className="px-4 sm:px-6 md:px-8">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-3 sm:gap-4">
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-md text-xs sm:text-sm">
                  {error}
                </div>
              )}
              <div className="grid gap-2 sm:gap-3">
                <Label htmlFor="email" className="text-sm sm:text-base">Email</Label>
                <input
                  className="pl-3 pr-3 py-2 sm:py-3 bg-white border border-gray-300 rounded-md text-xs sm:text-sm
                  placeholder-gray-500 text-gray-700 w-full
                  focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                  id="email"
                  type="email"
                  placeholder="yourname@neutrinotechlabs.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2 sm:gap-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm sm:text-base">Password</Label>
                  <a
                    href="#"
                    className="text-xs sm:text-sm text-blue-600 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <input
                  className="pl-3 pr-3 py-2 sm:py-3 bg-white border border-gray-300 rounded-md text-xs sm:text-sm
                  placeholder-gray-500 text-gray-700 w-full
                  focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-3 md:py-4 lg:py-5 mt-2 text-sm sm:text-base font-medium">
                Login
              </Button>
              <div className="text-center text-xs sm:text-sm mt-2">
                Don't have an account?{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Sign up
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
     
      {/* Disclaimer section */}
      <div className="mt-3 sm:mt-4 text-[10px] sm:text-xs text-black font-medium text-center px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-md backdrop-blur-sm">
        <p className="text-xs sm:text-sm font-semibold">© 2025 Neutrino Tech Systems. All rights reserved.</p>
        <p className="mt-1 sm:mt-2">By accessing this system, you agree to our <span className="text-blue-300 hover:underline cursor-pointer">Terms of Service</span> and <span className="text-blue-300 hover:underline cursor-pointer">Privacy Policy</span>. Unauthorized access is prohibited.</p>
        <p className="mt-1 sm:mt-2">For assistance, please contact <a href="mailto:support@neutrinotechlabs.com" className="text-blue-300 hover:underline">support@neutrinotechlabs.com</a></p>
      </div>
    </div>
  );
}
