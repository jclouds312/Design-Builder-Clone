import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FolderKanban,
  Wand2,
  Download,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Image,
  Layers,
} from "lucide-react";
import { Link } from "wouter";

const stats = [
  { label: "Total Projects", value: "12", icon: FolderKanban, change: "+2 this week" },
  { label: "Assets Generated", value: "156", icon: Image, change: "+24 this week" },
  { label: "Figma Frames", value: "48", icon: Layers, change: "+8 this week" },
  { label: "Exports", value: "23", icon: Download, change: "+5 this week" },
];

const recentProjects = [
  { id: "1", name: "E-commerce Dashboard", status: "active", assets: 24, updated: "2 hours ago" },
  { id: "2", name: "Mobile App UI Kit", status: "draft", assets: 12, updated: "Yesterday" },
  { id: "3", name: "Landing Page Template", status: "active", assets: 8, updated: "3 days ago" },
];

const quickActions = [
  { label: "New Project", icon: FolderKanban, href: "/projects", color: "bg-blue-500/10 text-blue-500" },
  { label: "Generate Asset", icon: Wand2, href: "/generator", color: "bg-purple-500/10 text-purple-500" },
  { label: "Export Design", icon: Download, href: "/export", color: "bg-green-500/10 text-green-500" },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's an overview of your work.</p>
        </div>
        <Link href="/projects">
          <Button className="gap-2" data-testid="button-new-project">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>Your recently updated projects</CardDescription>
            </div>
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-all-projects">
                View all
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-lg border hover-elevate cursor-pointer"
                  data-testid={`project-${project.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                      <FolderKanban className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium">{project.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {project.assets} assets · Updated {project.updated}
                      </p>
                    </div>
                  </div>
                  <Badge variant={project.status === "active" ? "default" : "secondary"}>
                    {project.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Jump into common tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action) => (
                <Link key={action.label} href={action.href}>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3"
                    data-testid={`quick-action-${action.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    <div className={`h-8 w-8 rounded-md flex items-center justify-center ${action.color}`}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    {action.label}
                  </Button>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
              <CardDescription>Your monthly AI generation quota</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-sm">AI Generations</span>
                  <span className="text-sm font-medium">156 / 500</span>
                </div>
                <Progress value={31} />
              </div>
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-sm">Storage</span>
                  <span className="text-sm font-medium">2.4 GB / 10 GB</span>
                </div>
                <Progress value={24} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
