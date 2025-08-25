'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  Users,
  User,
  ShoppingBag,
  CreditCard,
  MessageSquare,
  BarChart2,
  Settings,
  Shield,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/classes', label: 'Classes', icon: BookOpen },
  { href: '/enrolments', label: 'Enrolments', icon: Users },
  { href: '/students', label: 'Students & Families', icon: User },
  { href: '/staff', label: 'Coaches/Staff', icon: Users },
  { href: '/shop', label: 'Shop', icon: ShoppingBag },
  { href: '/payments', label: 'Payments', icon: CreditCard },
  { href: '/messaging', label: 'Messaging', icon: MessageSquare },
  { href: '/reports', label: 'Reports', icon: BarChart2 },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/audit-log', label: 'Audit Log', icon: Shield },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard')}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
