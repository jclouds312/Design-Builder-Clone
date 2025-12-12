import dashboardImg from '@assets/generated_images/modern_dashboard_ui_mockup.png';
import ecommerceImg from '@assets/generated_images/e-commerce_product_card_mockup.png';
import mobileImg from '@assets/generated_images/mobile_app_onboarding_mockup.png';

export const MOCK_USERS = [
  {
    id: "1",
    email: "john474nvallejo@gmail.com",
    password: "pasword",
    username: "Admin John",
    role: "admin",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
  },
  {
    id: "2",
    email: "vents",
    password: "password2026",
    username: "Client Vents",
    role: "client",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vents"
  }
];

export const MOCK_PROJECTS = [
  { id: "1", name: "E-Commerce Platform", description: "Online store redesign", userId: "1", createdAt: new Date().toISOString() },
  { id: "2", name: "SaaS Dashboard", description: "Analytics dashboard for enterprise", userId: "1", createdAt: new Date().toISOString() },
  { id: "3", name: "Mobile App", description: "Fitness tracking application", userId: "2", createdAt: new Date().toISOString() }
];

export const MOCK_ASSETS = [
  { id: "1", projectId: "2", name: "Dashboard Overview", url: dashboardImg, type: "image", style: "modern", createdAt: new Date().toISOString() },
  { id: "2", projectId: "1", name: "Product Card", url: ecommerceImg, type: "image", style: "minimal", createdAt: new Date().toISOString() },
  { id: "3", projectId: "3", name: "Onboarding Flow", url: mobileImg, type: "image", style: "playful", createdAt: new Date().toISOString() }
];

export const MOCK_FRAMES = [
  { id: "1", projectId: "1", name: "Home Page", pageName: "Design System", createdAt: new Date().toISOString() },
  { id: "2", projectId: "1", name: "Checkout", pageName: "Flows", createdAt: new Date().toISOString() },
  { id: "3", projectId: "2", name: "Analytics View", pageName: "Dashboard", createdAt: new Date().toISOString() }
];

export const MOCK_TEMPLATES = [
  { id: "1", title: "AI Research & RAG", category: "AI & LLMs", description: "Automated research using RAG and LLMs to analyze data sources.", downloads: 1250, tags: ["AI", "Research", "Automation"] },
  { id: "2", title: "Social Media Scheduler", category: "Marketing", description: "Cross-platform social media posting schedule with approval workflow.", downloads: 890, tags: ["Social", "Marketing", "Twitter", "LinkedIn"] },
  { id: "3", title: "Customer Support Triaging", category: "Support", description: "Auto-classify support tickets and route to correct departments.", downloads: 2100, tags: ["Support", "Zendesk", "Slack"] },
  { id: "4", title: "Daily Standup Reporter", category: "Productivity", description: "Collects team updates and posts a summary to Slack/Teams.", downloads: 650, tags: ["Productivity", "Agile", "Slack"] },
  { id: "5", title: "Lead Qualification Bot", category: "Sales", description: "Qualifies inbound leads based on criteria and enriches data.", downloads: 1540, tags: ["Sales", "CRM", "HubSpot"] },
  { id: "6", title: "Invoice Processing", category: "Finance", description: "Extract data from PDF invoices and sync to accounting software.", downloads: 3200, tags: ["Finance", "OCR", "QuickBooks"] },
  { id: "7", title: "DevOps Deployment Alert", category: "DevOps", description: "Notifications for deployment status and error monitoring.", downloads: 980, tags: ["DevOps", "CI/CD", "Monitoring"] },
  { id: "8", title: "Employee Onboarding", category: "HR", description: "Automated sequence for new hires: emails, accounts, and training.", downloads: 1120, tags: ["HR", "Onboarding", "Google Workspace"] }
];
