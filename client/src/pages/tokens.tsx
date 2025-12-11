import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Palette,
  Type,
  Maximize2,
  Copy,
  Download,
  RefreshCw,
  Check,
} from "lucide-react";

const colorTokens = [
  { name: "Primary", variable: "--primary", value: "217 91% 60%", hex: "#4F8EF7" },
  { name: "Secondary", variable: "--secondary", value: "0 0% 90%", hex: "#E6E6E6" },
  { name: "Accent", variable: "--accent", value: "217 15% 92%", hex: "#E8EBF0" },
  { name: "Background", variable: "--background", value: "0 0% 100%", hex: "#FFFFFF" },
  { name: "Foreground", variable: "--foreground", value: "0 0% 10%", hex: "#1A1A1A" },
  { name: "Muted", variable: "--muted", value: "0 0% 92%", hex: "#EBEBEB" },
  { name: "Destructive", variable: "--destructive", value: "0 84% 45%", hex: "#D32F2F" },
  { name: "Card", variable: "--card", value: "0 0% 98%", hex: "#FAFAFA" },
];

const typographyTokens = [
  { name: "Display", size: "48px", lineHeight: "56px", weight: "700" },
  { name: "H1", size: "32px", lineHeight: "40px", weight: "600" },
  { name: "H2", size: "24px", lineHeight: "32px", weight: "600" },
  { name: "H3", size: "18px", lineHeight: "24px", weight: "600" },
  { name: "Body Large", size: "16px", lineHeight: "24px", weight: "400" },
  { name: "Body", size: "14px", lineHeight: "20px", weight: "400" },
  { name: "Body Small", size: "12px", lineHeight: "16px", weight: "400" },
  { name: "Label", size: "11px", lineHeight: "16px", weight: "500" },
];

const spacingTokens = [
  { name: "0", value: "0px" },
  { name: "1", value: "4px" },
  { name: "2", value: "8px" },
  { name: "3", value: "12px" },
  { name: "4", value: "16px" },
  { name: "6", value: "24px" },
  { name: "8", value: "32px" },
  { name: "12", value: "48px" },
  { name: "16", value: "64px" },
  { name: "24", value: "96px" },
];

const radiusTokens = [
  { name: "sm", value: "3px" },
  { name: "md", value: "6px" },
  { name: "lg", value: "9px" },
  { name: "full", value: "9999px" },
];

export default function Tokens() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToClipboard = (value: string, name: string) => {
    navigator.clipboard.writeText(value);
    setCopiedToken(name);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const exportTokens = () => {
    const tokens = {
      colors: Object.fromEntries(colorTokens.map((t) => [t.name.toLowerCase(), t.hex])),
      typography: {
        fontFamily: { sans: "Inter", serif: "Georgia", mono: "JetBrains Mono" },
        fontSize: Object.fromEntries(typographyTokens.map((t) => [t.name.toLowerCase().replace(/\s/g, "-"), t.size])),
      },
      spacing: Object.fromEntries(spacingTokens.map((t) => [t.name, t.value])),
      borderRadius: Object.fromEntries(radiusTokens.map((t) => [t.name, t.value])),
    };
    const blob = new Blob([JSON.stringify(tokens, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "design-tokens.json";
    a.click();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold">Design Tokens</h1>
          <p className="text-muted-foreground">Manage and export your design system tokens</p>
        </div>
        <Button onClick={exportTokens} className="gap-2" data-testid="button-export-tokens">
          <Download className="h-4 w-4" />
          Export JSON
        </Button>
      </div>

      <Tabs defaultValue="colors" className="space-y-6">
        <TabsList>
          <TabsTrigger value="colors" className="gap-2" data-testid="tab-colors">
            <Palette className="h-4 w-4" /> Colors
          </TabsTrigger>
          <TabsTrigger value="typography" className="gap-2" data-testid="tab-typography">
            <Type className="h-4 w-4" /> Typography
          </TabsTrigger>
          <TabsTrigger value="spacing" className="gap-2" data-testid="tab-spacing">
            <Maximize2 className="h-4 w-4" /> Spacing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="colors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Color Palette</CardTitle>
              <CardDescription>Core colors based on 8px grid system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {colorTokens.map((token) => (
                  <div
                    key={token.name}
                    className="p-4 rounded-lg border space-y-3 hover-elevate cursor-pointer"
                    onClick={() => copyToClipboard(token.hex, token.name)}
                    data-testid={`token-color-${token.name.toLowerCase()}`}
                  >
                    <div
                      className="h-16 rounded-md"
                      style={{ backgroundColor: token.hex }}
                    />
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-sm">{token.name}</h3>
                        <p className="text-xs text-muted-foreground font-mono">{token.hex}</p>
                      </div>
                      {copiedToken === token.name ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Typography Scale</CardTitle>
              <CardDescription>Font sizes, line heights, and weights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {typographyTokens.map((token) => (
                  <div
                    key={token.name}
                    className="flex items-center justify-between gap-4 p-4 rounded-lg border"
                    data-testid={`token-type-${token.name.toLowerCase()}`}
                  >
                    <div
                      className="flex-1"
                      style={{
                        fontSize: token.size,
                        lineHeight: token.lineHeight,
                        fontWeight: parseInt(token.weight),
                      }}
                    >
                      {token.name}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <Badge variant="outline">{token.size}</Badge>
                      <Badge variant="outline">{token.lineHeight}</Badge>
                      <Badge variant="outline">{token.weight}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Font Families</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-sans text-lg">Inter</p>
                  <p className="text-sm text-muted-foreground">Sans-serif (Primary)</p>
                </div>
                <Badge variant="secondary">--font-sans</Badge>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-serif text-lg">Georgia</p>
                  <p className="text-sm text-muted-foreground">Serif</p>
                </div>
                <Badge variant="secondary">--font-serif</Badge>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-mono text-lg">JetBrains Mono</p>
                  <p className="text-sm text-muted-foreground">Monospace (Code)</p>
                </div>
                <Badge variant="secondary">--font-mono</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="spacing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Spacing Scale</CardTitle>
                <CardDescription>Based on 8px grid system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {spacingTokens.map((token) => (
                    <div
                      key={token.name}
                      className="flex items-center gap-4"
                      data-testid={`token-spacing-${token.name}`}
                    >
                      <Badge variant="outline" className="w-12 justify-center">
                        {token.name}
                      </Badge>
                      <div
                        className="h-4 bg-primary rounded"
                        style={{ width: token.value }}
                      />
                      <span className="text-sm text-muted-foreground font-mono">
                        {token.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Border Radius</CardTitle>
                <CardDescription>Corner radius tokens</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {radiusTokens.map((token) => (
                    <div
                      key={token.name}
                      className="flex items-center gap-4"
                      data-testid={`token-radius-${token.name}`}
                    >
                      <Badge variant="outline" className="w-12 justify-center">
                        {token.name}
                      </Badge>
                      <div
                        className="h-12 w-12 bg-primary"
                        style={{ borderRadius: token.value }}
                      />
                      <span className="text-sm text-muted-foreground font-mono">
                        {token.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
