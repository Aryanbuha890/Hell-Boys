import { Link, Outlet, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Bell, Globe, LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const roleColors: Record<string, string> = {
  public: "bg-green-50 text-green-700 border-green-200",
  official: "bg-blue-50 text-blue-700 border-blue-200"
};

const roleLabels: Record<string, string> = {
  public: "Public",
  official: "Govt Official"
};

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("public");

  useEffect(() => {
    const r = localStorage.getItem("tf_role");
    if (!r) {
      navigate("/auth/login");
    } else {
      setRole(r);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("tf_role");
    localStorage.removeItem("tf_user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <Link to="/" className="text-lg font-bold tracking-tight">
            <span className="text-terra-green">TERRA</span>
            <span className="text-terra-blue">FORGE</span>
          </Link>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className={`text-xs font-medium border ${roleColors[role] || ""}`}>
              {roleLabels[role] || role}
            </Badge>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Globe className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>हिन्दी</DropdownMenuItem>
                <DropdownMenuItem>ਪੰਜਾਬੀ</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="h-8 w-8 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer border border-border">
                  <AvatarFallback className="bg-secondary text-xs font-medium">DU</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="p-4 md:p-6 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
