import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  FileJson,
  CheckCircle2,
  Loader2,
  FolderKanban,
  Package,
} from "lucide-react";
import { SiBubble, SiFlutter } from "react-icons/si";

const platforms = [
  { id: "bubble", name: "Bubble", icon: SiBubble, description: "Visual programming platform" },
  { id: "flutterflow", name: "FlutterFlow", icon: SiFlutter, description: "Flutter app builder" },
  { id: "weweb", name: "WeWeb", icon: Package, description: "No-code frontend builder" },
  { id: "appsmith", name: "AppSmith", icon: FileJson, description: "Internal tool builder" },
];

const mockProjects = [
  { id: "1", name: "E-commerce Dashboard" },
  { id: "2", name: "Mobile App UI Kit" },
  { id: "3", name: "Landing Page Template" },
];

const exportHistory = [
  { id: "1", project: "E-commerce Dashboard", platform: "Bubble", date: "2024-01-15", status: "completed" },
  { id: "2", project: "Mobile App UI Kit", platform: "FlutterFlow", date: "2024-01-14", status: "completed" },
  { id: "3", project: "Landing Page", platform: "WeWeb", date: "2024-01-12", status: "completed" },
];

export default function Export() {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((p) => p !== platformId)
        : [...prev, platformId]
    );
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">NoCode Export</h1>
        <p className="text-muted-foreground">Export your designs to popular no-code platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Export Configuration</CardTitle>
              <CardDescription>Select project and target platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Select Project</Label>
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger data-testid="select-project">
                    <SelectValue placeholder="Choose a project to export" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProjects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Target Platforms</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {platforms.map((platform) => (
                    <div
                      key={platform.id}
                      className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedPlatforms.includes(platform.id)
                          ? "border-primary bg-primary/5"
                          : "hover-elevate"
                      }`}
                      onClick={() => togglePlatform(platform.id)}
                      data-testid={`platform-${platform.id}`}
                    >
                      <Checkbox
                        checked={selectedPlatforms.includes(platform.id)}
                        onCheckedChange={() => togglePlatform(platform.id)}
                      />
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <platform.icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium">{platform.name}</h3>
                        <p className="text-sm text-muted-foreground">{platform.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {isExporting && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Exporting...</span>
                    <span>{exportProgress}%</span>
                  </div>
                  <Progress value={exportProgress} />
                </div>
              )}

              <Button
                onClick={handleExport}
                disabled={!selectedProject || selectedPlatforms.length === 0 || isExporting}
                className="w-full gap-2"
                data-testid="button-export"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Export to {selectedPlatforms.length || 0} Platform(s)
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What's Included</CardTitle>
              <CardDescription>Each export contains the following</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: FileJson, label: "Component JSON", desc: "Platform-specific components" },
                  { icon: FolderKanban, label: "Design Tokens", desc: "Colors, typography, spacing" },
                  { icon: Package, label: "Asset Bundle", desc: "Images and icons" },
                  { icon: CheckCircle2, label: "Documentation", desc: "Setup instructions" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <item.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">{item.label}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Export History</CardTitle>
            <CardDescription>Your recent exports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {exportHistory.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-lg border space-y-2"
                data-testid={`export-history-${item.id}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium text-sm truncate">{item.project}</h3>
                  <Badge variant="secondary" className="shrink-0">
                    <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                    {item.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.platform}</span>
                  <span>{item.date}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full gap-1">
                  <Download className="h-3 w-3" />
                  Download Again
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
