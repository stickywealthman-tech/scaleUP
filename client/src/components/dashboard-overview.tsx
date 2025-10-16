import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderKanban, CheckSquare, MessageSquare, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Project, Task, Message, TeamMember } from "@shared/schema";

export default function DashboardOverview() {
  const { data: projects, isLoading: loadingProjects } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: tasks, isLoading: loadingTasks } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: messages, isLoading: loadingMessages } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  const { data: teamMembers, isLoading: loadingTeam } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  const stats = [
    {
      title: "Active Projects",
      value: loadingProjects ? "..." : projects?.length || 0,
      icon: FolderKanban,
      color: "text-primary",
    },
    {
      title: "Total Tasks",
      value: loadingTasks ? "..." : tasks?.length || 0,
      icon: CheckSquare,
      color: "text-chart-2",
    },
    {
      title: "Team Messages",
      value: loadingMessages ? "..." : messages?.length || 0,
      icon: MessageSquare,
      color: "text-chart-3",
    },
    {
      title: "Team Members",
      value: loadingTeam ? "..." : teamMembers?.length || 0,
      icon: Users,
      color: "text-chart-4",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your workspace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground" data-testid={`text-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Recent Projects</CardTitle>
          </CardHeader>
          <CardContent>
            {loadingProjects ? (
              <p className="text-muted-foreground text-sm">Loading projects...</p>
            ) : projects && projects.length > 0 ? (
              <div className="space-y-3">
                {projects.slice(0, 3).map((project) => (
                  <div key={project.id} className="flex items-center justify-between gap-3 p-3 rounded-md bg-accent/50">
                    <div>
                      <p className="font-medium text-foreground">{project.name}</p>
                      <p className="text-sm text-muted-foreground">{project.progress}% complete</p>
                    </div>
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No projects yet. Create your first project!</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {loadingMessages ? (
              <p className="text-muted-foreground text-sm">Loading activity...</p>
            ) : messages && messages.length > 0 ? (
              <div className="space-y-3">
                {messages.slice(0, 3).map((message) => (
                  <div key={message.id} className="flex gap-3 p-3 rounded-md bg-accent/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{message.userName}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No recent activity. Start collaborating with your team!</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
