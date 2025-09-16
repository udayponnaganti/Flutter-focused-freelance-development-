import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Download, 
  Send, 
  Eye,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  CreditCard
} from 'lucide-react';

interface Invoice {
  id: string;
  number: string;
  client: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: string;
  createdDate: string;
  items: Array<{
    description: string;
    hours: number;
    rate: number;
  }>;
}

export const InvoiceGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');
  const [invoiceForm, setInvoiceForm] = useState({
    client: '',
    projectName: '',
    dueDate: '',
    items: [{ description: '', hours: 0, rate: 75 }]
  });

  const invoices: Invoice[] = [
    {
      id: '1',
      number: 'INV-2024-001',
      client: 'TechStart Inc.',
      amount: 4500,
      status: 'paid',
      dueDate: '2024-12-15',
      createdDate: '2024-11-15',
      items: [
        { description: 'Flutter App Development', hours: 50, rate: 75 },
        { description: 'API Integration', hours: 10, rate: 85 }
      ]
    },
    {
      id: '2',
      number: 'INV-2024-002',
      client: 'Creative Co.',
      amount: 3200,
      status: 'sent',
      dueDate: '2024-12-20',
      createdDate: '2024-12-05',
      items: [
        { description: 'UI/UX Design', hours: 40, rate: 65 },
        { description: 'Frontend Development', hours: 8, rate: 75 }
      ]
    },
    {
      id: '3',
      number: 'INV-2024-003',
      client: 'DataFlow Ltd.',
      amount: 5600,
      status: 'overdue',
      dueDate: '2024-12-01',
      createdDate: '2024-11-01',
      items: [
        { description: 'Database Design', hours: 30, rate: 80 },
        { description: 'Python Backend', hours: 40, rate: 90 }
      ]
    }
  ];

  const addInvoiceItem = () => {
    setInvoiceForm(prev => ({
      ...prev,
      items: [...prev.items, { description: '', hours: 0, rate: 75 }]
    }));
  };

  const updateInvoiceItem = (index: number, field: string, value: any) => {
    setInvoiceForm(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const calculateTotal = () => {
    return invoiceForm.items.reduce((total, item) => total + (item.hours * item.rate), 0);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'sent':
        return <Send className="h-4 w-4 text-blue-600" />;
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'sent':
        return 'bg-blue-100 text-blue-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const PaymentTrackingCard = () => (
    <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-6 text-white mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-2">Payment Tracking</h3>
          <p className="text-green-100 text-sm">
            Automated reminders and status updates
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">$12,300</div>
          <div className="text-green-100 text-sm">Outstanding</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-lg font-semibold">94%</div>
          <div className="text-green-100 text-xs">Payment Rate</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold">2.3</div>
          <div className="text-green-100 text-xs">Avg Days</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold">$47k</div>
          <div className="text-green-100 text-xs">This Month</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoice Management</h1>
          <p className="text-gray-600">Generate invoices and track payments</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'create'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Create Invoice
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'manage'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Manage Invoices
          </button>
        </div>
      </div>

      <PaymentTrackingCard />

      {activeTab === 'create' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Invoice Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Create New Invoice</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Client
                  </label>
                  <select
                    value={invoiceForm.client}
                    onChange={(e) => setInvoiceForm(prev => ({ ...prev, client: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select client</option>
                    <option value="techstart">TechStart Inc.</option>
                    <option value="creative">Creative Co.</option>
                    <option value="dataflow">DataFlow Ltd.</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={invoiceForm.dueDate}
                    onChange={(e) => setInvoiceForm(prev => ({ ...prev, dueDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={invoiceForm.projectName}
                  onChange={(e) => setInvoiceForm(prev => ({ ...prev, projectName: e.target.value }))}
                  placeholder="Enter project name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Invoice Items
                  </label>
                  <button
                    onClick={addInvoiceItem}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Item</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {invoiceForm.items.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 gap-3 p-3 border border-gray-200 rounded-lg">
                      <div className="col-span-6">
                        <input
                          type="text"
                          placeholder="Description"
                          value={item.description}
                          onChange={(e) => updateInvoiceItem(index, 'description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          placeholder="Hours"
                          value={item.hours || ''}
                          onChange={(e) => updateInvoiceItem(index, 'hours', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          placeholder="Rate"
                          value={item.rate || ''}
                          onChange={(e) => updateInvoiceItem(index, 'rate', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="col-span-2 text-right text-sm font-medium text-gray-900 flex items-center justify-end">
                        ${(item.hours * item.rate).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-2xl font-bold text-blue-600">${calculateTotal().toFixed(2)}</span>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Save as Draft</span>
                </button>
                <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                  <Send className="h-4 w-4" />
                  <span>Generate & Send</span>
                </button>
              </div>
            </div>
          </div>

          {/* Invoice Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Invoice Preview</h2>
            
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">Invoice #INV-2024-004</h3>
                  <p className="text-gray-600">Date: {new Date().toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">Sarah Wilson</p>
                  <p className="text-gray-600">Freelance Developer</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium mb-2">Bill To:</h4>
                <p className="text-gray-900">{invoiceForm.client || 'Select Client'}</p>
                <p className="text-gray-600">{invoiceForm.projectName || 'Project Name'}</p>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <table className="w-full">
                  <thead>
                    <tr className="text-left">
                      <th className="pb-2 text-sm font-medium text-gray-700">Description</th>
                      <th className="pb-2 text-sm font-medium text-gray-700 text-right">Hours</th>
                      <th className="pb-2 text-sm font-medium text-gray-700 text-right">Rate</th>
                      <th className="pb-2 text-sm font-medium text-gray-700 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {invoiceForm.items.map((item, index) => (
                      <tr key={index}>
                        <td className="py-2 text-sm">{item.description || 'Description'}</td>
                        <td className="py-2 text-sm text-right">{item.hours}</td>
                        <td className="py-2 text-sm text-right">${item.rate}</td>
                        <td className="py-2 text-sm text-right font-medium">${(item.hours * item.rate).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-xl font-bold text-blue-600">${calculateTotal().toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Due: {invoiceForm.dueDate || 'Select due date'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">Invoice Management</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Invoice
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{invoice.number}</div>
                            <div className="text-sm text-gray-500">{invoice.createdDate}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {invoice.client}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${invoice.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(invoice.status)}
                          <span className={`ml-2 px-2 py-1 text-xs rounded-full ${getStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {invoice.dueDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900">
                            <Download className="h-4 w-4" />
                          </button>
                          <button className="text-purple-600 hover:text-purple-900">
                            <Send className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};