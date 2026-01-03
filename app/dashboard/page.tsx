"use client";

import * as React from "react";
import { Mail, Users, Server, TrendingUp, Plus, Settings, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  // Mock data (in production, fetch from API)
  const user = {
    name: "John Doe",
    email: "john@example.com",
    plan: "Business",
  };

  const stats = [
    { icon: Mail, label: "Email Accounts", value: "12", limit: "25", color: "from-blue-500 to-cyan-500" },
    { icon: Users, label: "Active Users", value: "8", limit: "25", color: "from-purple-500 to-pink-500" },
    { icon: Server, label: "Storage Used", value: "24 GB", limit: "50 GB", color: "from-green-500 to-emerald-500" },
    { icon: TrendingUp, label: "Emails Today", value: "234", limit: "∞", color: "from-orange-500 to-red-500" },
  ];

  const emailAccounts = [
    { email: "john@example.com", storage: "2.4 GB", status: "active" },
    { email: "jane@example.com", storage: "1.8 GB", status: "active" },
    { email: "support@example.com", storage: "5.2 GB", status: "active" },
    { email: "sales@example.com", storage: "3.1 GB", status: "active" },
  ];

  const recentActivity = [
    { action: "Email account created", email: "sales@example.com", time: "2 hours ago" },
    { action: "Password changed", email: "john@example.com", time: "1 day ago" },
    { action: "Storage upgraded", email: "All accounts", time: "3 days ago" },
  ];

  return (
    <div className="min-h-screen bg-background-gray">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-dark">Dashboard</h1>
              <p className="text-sm text-text-gray">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="default">{user.plan} Plan</Badge>
              <Button variant="ghost" size="sm">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-text-gray mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-text-dark">{stat.value}</p>
                      <p className="text-xs text-text-gray mt-1">of {stat.limit}</p>
                    </div>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Email Accounts */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Email Accounts</CardTitle>
                  <CardDescription>Manage your email accounts</CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Account
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emailAccounts.map((account, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-background-gray hover:bg-secondary-dark transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light">
                          <Mail className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-text-dark">{account.email}</p>
                          <p className="text-sm text-text-gray">{account.storage} used</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="success">{account.status}</Badge>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-text-dark">{activity.action}</p>
                      <p className="text-sm text-text-gray">{activity.email}</p>
                      <p className="text-xs text-text-light mt-1">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Create Email Account
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  Manage DNS
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
