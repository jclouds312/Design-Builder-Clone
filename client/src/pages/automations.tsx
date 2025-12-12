import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download, ExternalLink, Workflow, ArrowRight } from "lucide-react";
import { MOCK_TEMPLATES } from "@/lib/mock-data";

export default function Automations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(MOCK_TEMPLATES.map(t => t.category)))];

  const filteredTemplates = MOCK_TEMPLATES.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            Automation Templates
          </h1>
          <p className="text-muted-foreground">
            Accelerate your workflow with pre-built n8n automations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search templates..." 
              className="pl-9 w-[200px] md:w-[300px] glass-card bg-background/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="glass-card hover-elevate gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="whitespace-nowrap rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="glass-card hover-elevate group flex flex-col h-full border-t-4 border-t-primary/20 hover:border-t-primary transition-colors">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                  {template.category}
                </Badge>
                <div className="p-2 rounded-full bg-background/50 text-muted-foreground group-hover:text-primary transition-colors">
                  <Workflow className="h-4 w-4" />
                </div>
              </div>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                {template.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {template.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex flex-wrap gap-1.5 mt-2">
                {template.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground border">
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t bg-background/30 p-4 pt-4 flex justify-between items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5" />
                <span>{template.downloads} installs</span>
              </div>
              <Button size="sm" variant="ghost" className="gap-1 h-8 px-2 hover:bg-primary/10 hover:text-primary">
                View Details <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-muted mb-4">
            <Search className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium">No templates found</h3>
          <p className="text-muted-foreground mt-1">
            Try adjusting your search or category filter
          </p>
        </div>
      )}
    </div>
  );
}
