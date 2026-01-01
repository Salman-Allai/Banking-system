import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Transaction, SmartContract } from '../App';
import { ArrowUpRight, ArrowDownLeft, TrendingUp, Wallet, Shield, Activity } from 'lucide-react';
import { Badge } from './ui/badge';

interface DashboardProps {
  balance: number;
  transactions: Transaction[];
  smartContracts: SmartContract[];
}

export function Dashboard({ balance, transactions, smartContracts }: DashboardProps) {
  const totalInContracts = smartContracts.reduce((sum, contract) => sum + contract.balance, 0);
  const recentTransactions = transactions.slice(0, 5);
  const pendingTransactions = transactions.filter(t => t.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Wallet className="size-5" />
              Wallet Balance
            </CardTitle>
            <CardDescription className="text-blue-100">Available funds</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-white">${balance.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 border-emerald-500 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="size-5" />
              Smart Contracts
            </CardTitle>
            <CardDescription className="text-emerald-100">Total locked value</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-white">${totalInContracts.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-purple-500 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Activity className="size-5" />
              Total Assets
            </CardTitle>
            <CardDescription className="text-purple-100">Combined portfolio</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-white">${(balance + totalInContracts).toFixed(2)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-slate-300 text-slate-900">
          <CardHeader>
            <CardTitle className="text-slate-900">Recent Transactions</CardTitle>
            <CardDescription className="text-slate-600">
              {pendingTransactions > 0 && (
                <span className="text-yellow-600">{pendingTransactions} pending confirmation</span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div 
                  key={transaction.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'receive' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {transaction.type === 'receive' ? (
                        <ArrowDownLeft className="size-4" />
                      ) : (
                        <ArrowUpRight className="size-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-slate-900">
                        {transaction.type === 'receive' ? 'Received' : 'Sent'}
                      </p>
                      <p className="text-sm text-slate-600">
                        {transaction.address}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`${
                      transaction.type === 'receive' ? 'text-emerald-700' : 'text-red-700'
                    }`}>
                      {transaction.type === 'receive' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </p>
                    <Badge 
                      variant={transaction.status === 'confirmed' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-300 text-slate-900">
          <CardHeader>
            <CardTitle className="text-slate-900">Active Smart Contracts</CardTitle>
            <CardDescription className="text-slate-600">Your automated banking services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {smartContracts.map((contract) => (
                <div 
                  key={contract.id}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-900">{contract.name}</p>
                    <Badge variant="outline" className="text-xs">
                      {contract.type}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">
                      {contract.contractAddress}
                    </p>
                    <div className="text-right">
                      <p className="text-emerald-700">${contract.balance.toFixed(2)}</p>
                      {contract.apy && (
                        <p className="text-xs text-slate-600">{contract.apy}% APY</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Status */}
      <Card className="bg-white border-slate-300 text-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <Shield className="size-5 text-emerald-600" />
            Blockchain Security Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-slate-50">
              <p className="text-slate-600 text-sm mb-1">Network</p>
              <p className="text-emerald-700">Ethereum</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-50">
              <p className="text-slate-600 text-sm mb-1">Block Height</p>
              <p className="text-slate-900">18,234,567</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-50">
              <p className="text-slate-600 text-sm mb-1">Gas Price</p>
              <p className="text-slate-900">25 Gwei</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-50">
              <p className="text-slate-600 text-sm mb-1">Confirmations</p>
              <p className="text-emerald-700">12/12</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}