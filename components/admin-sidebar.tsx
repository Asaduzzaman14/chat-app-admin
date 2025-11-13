"use client";

import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Ban,
  Bell,
  CreditCard,
  DollarSign,
  Edit,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Lock,
  LogOut,
  Phone,
  Plus,
  Settings,
  Share2,
  Shield,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import type * as React from "react";

const adminMenuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    badge: null,
    href: "/admin",
  },
  { icon: Shield, label: "AC verify", badge: null, href: "/admin/verify" },
  { icon: TrendingUp, label: "Boost", badge: null, href: "/admin/boost" },
  { icon: Plus, label: "Add post", badge: 1, href: "/admin/add-post" },
  { icon: FileText, label: "All post", badge: null, href: "/admin/all-posts" },
  {
    icon: Share2,
    label: "Add Social Media",
    badge: null,
    href: "/admin/add-social",
  },
  { icon: Edit, label: "Edit", badge: 1, href: "/admin/edit" },
  {
    icon: DollarSign,
    label: "Currency Exchange rate",
    badge: null,
    href: "/admin/currency",
  },
  { icon: CreditCard, label: "Admin fees", badge: null, href: "/admin/fees" },
  { icon: FileText, label: "All Deals", badge: 39, href: "/admin/deals" },
  {
    icon: Users,
    label: "Personal Deals",
    badge: null,
    href: "/admin/personal-deals",
  },
  {
    icon: FileText,
    label: "Deals Complete",
    badge: 19,
    href: "/admin/deals-complete",
  },
  {
    icon: CreditCard,
    label: "Payment Methods",
    badge: null,
    href: "/admin/payments",
  },
  {
    icon: Bell,
    label: "Notifications",
    badge: 4,
    href: "/admin/notifications",
  },
  {
    icon: Phone,
    label: "Phone Notifications",
    badge: null,
    href: "/admin/phone-notifications",
  },
  {
    icon: Lock,
    label: "Allow Permission",
    badge: null,
    href: "/admin/permissions",
  },
  { icon: Users, label: "All users", badge: null, href: "/admin/users" },
  {
    icon: UserCheck,
    label: "Active users",
    badge: 195,
    href: "/admin/active-users",
  },
  { icon: Ban, label: "Block ID", badge: null, href: "/admin/block-users" },
  {
    icon: HelpCircle,
    label: "Help Center",
    badge: null,
    href: "/admin/help-center",
  },
  { icon: Settings, label: "Settings", badge: null, href: "/admin/settings" },
];

export function AdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center space-x-3 px-4 py-3">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AC</span>
          </div>
          <span className="text-lg font-semibold text-gray-900 group-data-[collapsible=icon]:hidden">
            AC Market
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between w-full"
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <Badge
                          variant="destructive"
                          className="bg-red-500 text-white rounded-full min-w-[20px] h-5 flex items-center justify-center text-xs ml-auto"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              {/* Logout */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button className="flex items-center space-x-3 w-full text-left">
                    <LogOut className="h-5 w-5" />
                    <span>Log Out</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
