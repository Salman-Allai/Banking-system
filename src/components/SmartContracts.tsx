import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { SmartContract } from '../App';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { FileCode, TrendingUp, DollarSign, Calendar, Lock, CheckCircle } from 'lucide-react';
import { Progress } from './ui/progress';

interface SmartContractsProps {
  contracts: SmartContract[];
}

export function SmartContracts({ contracts }: SmartContractsProps) {
  const getContractIcon = (type: string) => {
    switch (type) {
      case 'savings':
        return <DollarSign className="size-5" />;
      case 'loan':
        return <TrendingUp className="size-5" />;
      case 'investment':
        return <TrendingUp className="size-5" />;
      default:
        return <FileCode className="size-5" />;
    }
  };

  const getContractColor = (type: string) => {
    switch (type) {
      case 'savings':
        return 'from-emerald-600 to-emerald-700 border-emerald-500';
      case 'loan':
        return 'from-orange-600 to-orange-700 border-orange-500';
      case 'investment':
        return 'from-purple-600 to-purple-700 border-purple-500';
      default:
        return 'from-blue-600 to-blue-700 border-blue-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-300 text-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <FileCode className="size-6" />
            Smart Contract Overview
          </CardTitle>
          <CardDescription className="text-slate-600">
            Automated, transparent, and secure banking services powered by blockchain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-1">Active Contracts</p>
              <p className="text-slate-900">{contracts.filter(c => c.status === 'active').length}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-1">Total Value Locked</p>
              <p className="text-slate-900">${contracts.reduce((sum, c) => sum + c.balance, 0).toFixed(2)}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-1">Average APY</p>
              <p className="text-emerald-700">
                {(contracts.reduce((sum, c) => sum + (c.apy || 0), 0) / contracts.length).toFixed(2)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contract Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {contracts.map((contract) => (
          <Card 
            key={contract.id}
            className={`bg-gradient-to-br ${getContractColor(contract.type)} text-white`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getContractIcon(contract.type)}
                  <div>
                    <CardTitle className="text-white">{contract.name}</CardTitle>
                    <CardDescription className="text-white/80">
                      {contract.contractAddress}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                  {contract.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">Contract Balance</p>
                  <p className="text-white">${contract.balance.toFixed(2)}</p>
                </div>
                {contract.apy && (
                  <div className="text-right">
                    <p className="text-white/80 text-sm">APY</p>
                    <p className="text-white">{contract.apy}%</p>
                  </div>
                )}
              </div>

              {contract.maturityDate && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white/80 text-sm flex items-center gap-2">
                      <Calendar className="size-4" />
                      Maturity Date
                    </p>
                    <p className="text-white text-sm">
                      {contract.maturityDate.toLocaleDateString()}
                    </p>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              )}

              <div className="pt-4 border-t border-white/20 space-y-2">
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <CheckCircle className="size-4 text-white" />
                  <span>Verified Smart Contract</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <Lock className="size-4 text-white" />
                  <span>Multi-signature Security</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <FileCode className="size-4 text-white" />
                  <span>Audited by CertiK</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="secondary" className="flex-1 bg-white/20 hover:bg-white/30 text-white border-white/30">
                  View Details
                </Button>
                <Button variant="secondary" className="flex-1 bg-white/20 hover:bg-white/30 text-white border-white/30">
                  Manage
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contract Features */}
      <Card className="bg-white border-slate-300 text-slate-900">
        <CardHeader>
          <CardTitle className="text-slate-900">Smart Contract Features</CardTitle>
          <CardDescription className="text-slate-600">
            Benefits of blockchain-powered banking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
              <Lock className="size-8 mx-auto mb-2 text-blue-600" />
              <p className="text-slate-900 mb-1">Immutable</p>
              <p className="text-sm text-slate-600">Cannot be altered once deployed</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
              <FileCode className="size-8 mx-auto mb-2 text-emerald-600" />
              <p className="text-slate-900 mb-1">Transparent</p>
              <p className="text-sm text-slate-600">All transactions are visible</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
              <CheckCircle className="size-8 mx-auto mb-2 text-purple-600" />
              <p className="text-slate-900 mb-1">Automated</p>
              <p className="text-sm text-slate-600">Self-executing conditions</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
              <TrendingUp className="size-8 mx-auto mb-2 text-orange-600" />
              <p className="text-slate-900 mb-1">Trustless</p>
              <p className="text-sm text-slate-600">No intermediaries needed</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}