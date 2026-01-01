import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Transaction } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { ArrowUpRight, ArrowDownLeft, Send, Copy, CheckCircle2, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface TransactionPanelProps {
  transactions: Transaction[];
  walletAddress: string;
  onNewTransaction: (transaction: Omit<Transaction, 'id' | 'timestamp' | 'blockNumber' | 'hash' | 'status'>) => void;
}

export function TransactionPanel({ transactions, walletAddress, onNewTransaction }: TransactionPanelProps) {
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSendTransaction = () => {
    if (!recipientAddress || !amount) return;

    onNewTransaction({
      type: 'send',
      amount: parseFloat(amount),
      address: recipientAddress,
      gasUsed: 21000
    });

    setRecipientAddress('');
    setAmount('');
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Send Money Form */}
      <Card className="bg-white border-slate-300 text-slate-900 lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <Send className="size-5" />
            Send Transaction
          </CardTitle>
          <CardDescription className="text-slate-600">Transfer funds securely on blockchain</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="recipient" className="text-slate-700">Recipient Address</Label>
            <Input
              id="recipient"
              placeholder="0x..."
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
              className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div>
            <Label htmlFor="amount" className="text-slate-700">Amount (USD)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-600">Network Fee</span>
              <span className="text-slate-900">~$0.50</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Estimated Gas</span>
              <span className="text-slate-900">21,000</span>
            </div>
          </div>

          <Button 
            onClick={handleSendTransaction}
            disabled={!recipientAddress || !amount}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Send Transaction
          </Button>

          <div className="pt-4 border-t border-slate-300">
            <p className="text-sm text-slate-600 mb-2">Your Wallet Address</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 p-2 bg-slate-50 rounded text-xs text-slate-900 overflow-x-auto">
                {walletAddress}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={copyAddress}
                className="border-slate-300"
              >
                {copied ? <CheckCircle2 className="size-4" /> : <Copy className="size-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card className="bg-white border-slate-300 text-slate-900 lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-slate-900">Transaction History</CardTitle>
          <CardDescription className="text-slate-600">All blockchain transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="bg-slate-100 border border-slate-300 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="sent">Sent</TabsTrigger>
              <TabsTrigger value="received">Received</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {transactions.map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))}
            </TabsContent>

            <TabsContent value="sent" className="space-y-3">
              {transactions.filter(t => t.type === 'send').map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))}
            </TabsContent>

            <TabsContent value="received" className="space-y-3">
              {transactions.filter(t => t.type === 'receive').map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

function TransactionItem({ transaction }: { transaction: Transaction }) {
  return (
    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
      <div className="flex items-start justify-between mb-3">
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
            <div className="flex items-center gap-2">
              <p className="text-slate-900">
                {transaction.type === 'receive' ? 'Received from' : 'Sent to'} {transaction.address}
              </p>
              <Badge 
                variant={transaction.status === 'confirmed' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {transaction.status === 'confirmed' ? (
                  <CheckCircle2 className="size-3 mr-1" />
                ) : (
                  <Clock className="size-3 mr-1" />
                )}
                {transaction.status}
              </Badge>
            </div>
            <p className="text-sm text-slate-600">
              {transaction.timestamp.toLocaleString()}
            </p>
          </div>
        </div>
        <p className={`${
          transaction.type === 'receive' ? 'text-emerald-700' : 'text-red-700'
        }`}>
          {transaction.type === 'receive' ? '+' : '-'}${transaction.amount.toFixed(2)}
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-600">Block Number</p>
          <p className="text-slate-900 font-mono">{transaction.blockNumber}</p>
        </div>
        <div>
          <p className="text-slate-600">Transaction Hash</p>
          <p className="text-slate-900 font-mono">{transaction.hash}</p>
        </div>
        {transaction.gasUsed && (
          <div>
            <p className="text-slate-600">Gas Used</p>
            <p className="text-slate-900">{transaction.gasUsed}</p>
          </div>
        )}
      </div>
    </div>
  );
}