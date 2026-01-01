import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { TransactionPanel } from './components/TransactionPanel';
import { SmartContracts } from './components/SmartContracts';
import { SecurityPanel } from './components/SecurityPanel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Shield, Blocks } from 'lucide-react';

export interface Transaction {
  id: string;
  type: 'send' | 'receive';
  amount: number;
  address: string;
  timestamp: Date;
  blockNumber: number;
  hash: string;
  status: 'confirmed' | 'pending';
  gasUsed?: number;
}

export interface SmartContract {
  id: string;
  name: string;
  type: 'savings' | 'loan' | 'investment';
  balance: number;
  apy?: number;
  maturityDate?: Date;
  status: 'active' | 'completed' | 'pending';
  contractAddress: string;
}

function App() {
  const [balance, setBalance] = useState(15847.52);
  const [walletAddress] = useState('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb2');
  
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'receive',
      amount: 5000,
      address: '0x1234...5678',
      timestamp: new Date(Date.now() - 3600000),
      blockNumber: 18234567,
      hash: '0xabc123...',
      status: 'confirmed',
      gasUsed: 21000
    },
    {
      id: '2',
      type: 'send',
      amount: 1500,
      address: '0x9876...4321',
      timestamp: new Date(Date.now() - 7200000),
      blockNumber: 18234520,
      hash: '0xdef456...',
      status: 'confirmed',
      gasUsed: 21000
    },
    {
      id: '3',
      type: 'receive',
      amount: 2500,
      address: '0x5555...9999',
      timestamp: new Date(Date.now() - 86400000),
      blockNumber: 18233890,
      hash: '0xghi789...',
      status: 'confirmed',
      gasUsed: 21000
    }
  ]);

  const [smartContracts, setSmartContracts] = useState<SmartContract[]>([
    {
      id: '1',
      name: 'High Yield Savings',
      type: 'savings',
      balance: 10000,
      apy: 5.5,
      status: 'active',
      contractAddress: '0xSAV123...789'
    },
    {
      id: '2',
      name: 'DeFi Investment Pool',
      type: 'investment',
      balance: 7500,
      apy: 8.2,
      status: 'active',
      contractAddress: '0xINV456...012'
    },
    {
      id: '3',
      name: 'Personal Loan',
      type: 'loan',
      balance: 3000,
      apy: 4.5,
      maturityDate: new Date(Date.now() + 15552000000),
      status: 'active',
      contractAddress: '0xLOAN789...345'
    }
  ]);

  const handleNewTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp' | 'blockNumber' | 'hash' | 'status'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      timestamp: new Date(),
      blockNumber: 18234567 + transactions.length,
      hash: `0x${Math.random().toString(36).substring(2, 15)}...`,
      status: 'pending',
      gasUsed: 21000
    };

    setTransactions([newTransaction, ...transactions]);
    
    // Simulate blockchain confirmation
    setTimeout(() => {
      setTransactions(prev => 
        prev.map(t => t.id === newTransaction.id ? { ...t, status: 'confirmed' } : t)
      );
    }, 3000);

    // Update balance
    if (transaction.type === 'send') {
      setBalance(prev => prev - transaction.amount);
    } else {
      setBalance(prev => prev + transaction.amount);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100">
      <header className="bg-slate-200 backdrop-blur-sm border-b border-slate-300 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Shield className="size-8 text-blue-600" />
                <Blocks className="size-8 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-slate-900">SecureChain Bank</h1>
                <p className="text-slate-600 text-sm">Blockchain-Powered Banking</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-slate-600 text-sm">Wallet Address</p>
                <p className="text-slate-900 text-sm font-mono">{walletAddress.substring(0, 10)}...{walletAddress.substring(walletAddress.length - 8)}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="bg-slate-300/50 border border-slate-400">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="contracts">Smart Contracts</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard 
              balance={balance} 
              transactions={transactions}
              smartContracts={smartContracts}
            />
          </TabsContent>

          <TabsContent value="transactions">
            <TransactionPanel 
              transactions={transactions}
              walletAddress={walletAddress}
              onNewTransaction={handleNewTransaction}
            />
          </TabsContent>

          <TabsContent value="contracts">
            <SmartContracts contracts={smartContracts} />
          </TabsContent>

          <TabsContent value="security">
            <SecurityPanel walletAddress={walletAddress} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;