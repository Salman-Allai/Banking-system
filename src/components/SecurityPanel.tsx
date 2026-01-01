import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Shield, Lock, Key, CheckCircle, AlertTriangle, Fingerprint, Eye, Clock } from 'lucide-react';
import { Button } from './ui/button';

interface SecurityPanelProps {
  walletAddress: string;
}

export function SecurityPanel({ walletAddress }: SecurityPanelProps) {
  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 border-emerald-500 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Shield className="size-6" />
            Security Status: Protected
          </CardTitle>
          <CardDescription className="text-emerald-100">
            Your account is secured with blockchain technology and multi-factor authentication
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 p-4 rounded-lg">
              <CheckCircle className="size-6 mb-2" />
              <p className="text-white mb-1">Wallet Verified</p>
              <p className="text-sm text-emerald-100">Active</p>
            </div>
            <div className="bg-white/10 p-4 rounded-lg">
              <CheckCircle className="size-6 mb-2" />
              <p className="text-white mb-1">2FA Enabled</p>
              <p className="text-sm text-emerald-100">Active</p>
            </div>
            <div className="bg-white/10 p-4 rounded-lg">
              <CheckCircle className="size-6 mb-2" />
              <p className="text-white mb-1">Biometric Lock</p>
              <p className="text-sm text-emerald-100">Active</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Security Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-slate-300 text-slate-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-900">
              <Lock className="size-5 text-blue-600" />
              Blockchain Security
            </CardTitle>
            <CardDescription className="text-slate-600">
              Cryptographic protection mechanisms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">256-bit Encryption</p>
                <p className="text-sm text-slate-600">
                  All transactions are encrypted using SHA-256 algorithm
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Distributed Ledger</p>
                <p className="text-sm text-slate-600">
                  Transactions recorded across multiple nodes for tamper-proof security
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Smart Contract Auditing</p>
                <p className="text-sm text-slate-600">
                  All contracts verified by third-party security firms
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Immutable Records</p>
                <p className="text-sm text-slate-600">
                  Transaction history cannot be altered or deleted
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-300 text-slate-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-900">
              <Key className="size-5 text-purple-600" />
              Account Security
            </CardTitle>
            <CardDescription className="text-slate-600">
              Multi-layer authentication and protection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Private Key Management</p>
                <p className="text-sm text-slate-600">
                  Your private keys are stored in hardware security modules
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Multi-Signature Wallet</p>
                <p className="text-sm text-slate-600">
                  Requires multiple approvals for large transactions
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Biometric Authentication</p>
                <p className="text-sm text-slate-600">
                  Fingerprint and face recognition for account access
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <CheckCircle className="size-5 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-900 mb-1">Real-time Monitoring</p>
                <p className="text-sm text-slate-600">
                  AI-powered fraud detection and suspicious activity alerts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Wallet Information */}
      <Card className="bg-white border-slate-300 text-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <Fingerprint className="size-5 text-orange-600" />
            Wallet Information
          </CardTitle>
          <CardDescription className="text-slate-600">
            Your blockchain identity details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-2">Public Address</p>
              <p className="text-slate-900 font-mono text-sm break-all">{walletAddress}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-2">Network</p>
              <Badge variant="outline" className="text-emerald-700 border-emerald-600">
                Ethereum Mainnet
              </Badge>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-2">Created</p>
              <p className="text-slate-900">January 15, 2024</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600 text-sm mb-2">Total Transactions</p>
              <p className="text-slate-900">247</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Actions */}
      <Card className="bg-white border-slate-300 text-slate-900">
        <CardHeader>
          <CardTitle className="text-slate-900">Security Actions</CardTitle>
          <CardDescription className="text-slate-600">
            Manage your account security settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 h-auto py-4 flex-col gap-2">
              <Key className="size-5" />
              Backup Keys
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 h-auto py-4 flex-col gap-2">
              <Eye className="size-5" />
              View Activity
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700 h-auto py-4 flex-col gap-2">
              <AlertTriangle className="size-5" />
              Report Issue
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 h-auto py-4 flex-col gap-2">
              <Clock className="size-5" />
              History
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Tips */}
      <Card className="bg-white border-slate-300 text-slate-900 border-l-4 border-l-yellow-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <AlertTriangle className="size-5 text-yellow-600" />
            Security Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">•</span>
              <span>Never share your private keys or seed phrase with anyone</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">•</span>
              <span>Always verify transaction details before confirming</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">•</span>
              <span>Enable all available security features including 2FA and biometrics</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">•</span>
              <span>Regularly backup your wallet and keep it in a secure location</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">•</span>
              <span>Be cautious of phishing attempts and only use official applications</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}