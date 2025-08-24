"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { IconCreditCard, IconReceipt, IconDownload, IconCalendar, IconCurrency } from "@tabler/icons-react";

export function Billing() {
  // Mock data for demonstration
  const currentPlan = {
    name: "Free Plan",
    price: "$0",
    period: "month",
    features: [
      "100 messages per month",
      "Basic AI models",
      "Standard support"
    ]
  };

  const billingHistory = [
    {
      id: "inv_001",
      date: "2024-01-15",
      amount: "$0.00",
      status: "paid",
      description: "Free Plan - January 2024"
    },
    {
      id: "inv_002", 
      date: "2023-12-15",
      amount: "$0.00",
      status: "paid",
      description: "Free Plan - December 2023"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Current Plan Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCreditCard className="h-5 w-5" />
            Current Plan
          </CardTitle>
          <CardDescription>
            Manage your subscription and billing preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{currentPlan.name}</h3>
              <p className="text-sm text-muted-foreground">
                {currentPlan.price}/{currentPlan.period}
              </p>
            </div>
            <Badge variant="secondary">Active</Badge>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Plan Features:</h4>
            <ul className="space-y-1">
              {currentPlan.features.map((feature, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2">
            <Button>Upgrade Plan</Button>
            <Button variant="outline">Change Plan</Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCurrency className="h-5 w-5" />
            Payment Method
          </CardTitle>
          <CardDescription>
            Manage your payment methods and billing information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-8">
            <IconCreditCard className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No payment method on file</p>
            <p className="text-sm text-muted-foreground mt-1">
              Add a payment method to upgrade your plan
            </p>
          </div>
          
          <Button className="w-full">Add Payment Method</Button>
        </CardContent>
      </Card>

      {/* Billing History Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconReceipt className="h-5 w-5" />
            Billing History
          </CardTitle>
          <CardDescription>
            View and download your past invoices and receipts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {billingHistory.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between py-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{invoice.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <IconCalendar className="h-3 w-3" />
                    {new Date(invoice.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{invoice.amount}</span>
                  <Badge variant={invoice.status === 'paid' ? 'default' : 'secondary'}>
                    {invoice.status}
                  </Badge>
                  <Button size="sm" variant="ghost">
                    <IconDownload className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            
            {billingHistory.length === 0 && (
              <div className="text-center py-8">
                <IconReceipt className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No billing history available</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Usage Card */}
      <Card>
        <CardHeader>
          <CardTitle>Current Usage</CardTitle>
          <CardDescription>
            Track your usage for the current billing period.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Messages Used</span>
                <span>45 / 100</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }} />
              </div>
            </div>
            
            <Separator />
            
            <div className="text-sm text-muted-foreground">
              <p>Billing period: January 1 - January 31, 2024</p>
              <p>Next billing date: February 1, 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
