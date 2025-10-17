'use client';

import React from 'react';
import { DollarSign } from 'lucide-react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';

export default function FinancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Finance Management</h1>
            <p className="text-gray-600 mt-1">
              Manage money collection, expenses, and financial tracking
            </p>
          </div>
        </div>

        <Card className="p-12 text-center">
          <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Finance Management</h3>
          <p className="text-gray-500 mb-6">
            This page is under development. Finance management functionality will be available soon.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}