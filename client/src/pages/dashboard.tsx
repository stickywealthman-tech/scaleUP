import { Route, Switch, useLocation } from "wouter";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import DashboardOverview from "@/components/dashboard-overview";
import ProjectsSection from "@/components/projects-section";
import TasksSection from "@/components/tasks-section";
import ChatroomSection from "@/components/chatroom-section";
import FilesSection from "@/components/files-section";
import TeamSection from "@/components/team-section";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    setLocation("/");
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b border-border bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <Button variant="ghost" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </header>
          <main className="flex-1 overflow-auto bg-background p-6">
            <Switch>
              <Route path="/dashboard" component={DashboardOverview} />
              <Route path="/dashboard/projects" component={ProjectsSection} />
              <Route path="/dashboard/tasks" component={TasksSection} />
              <Route path="/dashboard/chatroom" component={ChatroomSection} />
              <Route path="/dashboard/files" component={FilesSection} />
              <Route path="/dashboard/team" component={TeamSection} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
