import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BarChart3, LogOut, Home, LayoutDashboard, TrendingUp, FileText } from "lucide-react";

interface NavbarProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export default function Navbar({ isAuthenticated = false, onLogout }: NavbarProps) {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3" data-testid="link-home">
              <BarChart3 className="h-6 w-6 text-primary" />
              <span className="font-semibold text-lg">Supplier Selection System</span>
            </a>
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1">
                <Link href="/dashboard">
                  <a data-testid="link-dashboard">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={location === "/dashboard" ? "bg-accent" : ""}
                    >
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Dashboard
                    </Button>
                  </a>
                </Link>
                <Link href="/analytics">
                  <a data-testid="link-analytics">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={location === "/analytics" ? "bg-accent" : ""}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </a>
                </Link>
                <Link href="/report">
                  <a data-testid="link-report">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={location === "/report" ? "bg-accent" : ""}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Report
                    </Button>
                  </a>
                </Link>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <a data-testid="link-login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </a>
              </Link>
              <Link href="/register">
                <a data-testid="link-register">
                  <Button variant="default" size="sm">
                    Register
                  </Button>
                </a>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
