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
