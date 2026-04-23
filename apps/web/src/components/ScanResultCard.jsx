import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { AlertTriangle, Shield, AlertCircle, Download } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Button } from '@/ui/button';

const ScanResultCard = ({ result }) => {
  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'text-green-500';
      case 'medium':
        return 'text-yellow-500';
      case 'high':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getRiskGlow = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'glow-green';
      case 'medium':
        return 'shadow-yellow-500/20';
      case 'high':
        return 'shadow-red-500/20';
      default:
        return '';
    }
  };

  const getRiskIcon = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return <Shield className="w-5 h-5" />;
      case 'medium':
        return <AlertCircle className="w-5 h-5" />;
      case 'high':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Shield className="w-5 h-5" />;
    }
  };

  const chartData = [
    { name: 'Risk', value: result.riskScore },
    { name: 'Safe', value: 100 - result.riskScore },
  ];

  const COLORS = {
    low: '#00FF99',
    medium: '#FFB800',
    high: '#FF4444',
  };

  const riskColor = COLORS[result.riskLevel.toLowerCase()] || '#0066FF';

  const downloadReport = () => {
    const reportText = `CYBERSCAN SECURITY REPORT
-------------------------
Target        : ${result.target}
Source Type   : ${result.sourceType || 'N/A'}
Scan Type     : ${result.scanType}
Risk Level    : ${result.riskLevel}
Risk Score    : ${result.riskScore}%
Attack Vector : ${result.attackVector}
Cause         : ${result.cause}
Scanned At    : ${result.timestamp ? new Date(result.timestamp).toLocaleString() : 'N/A'}

Report Status : ${
  result.riskLevel === 'High'
    ? 'Dangerous'
    : result.riskLevel === 'Medium'
    ? 'Suspicious'
    : 'Safe'
}
`;

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `cyberscan-report-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <Card className={`card-glow transition-all duration-300 hover:scale-[1.02] ${getRiskGlow(result.riskLevel)}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-xl font-semibold">Scan Results</span>
          <Badge
            variant="outline"
            className={`${getRiskColor(result.riskLevel)} border-current flex items-center gap-2 px-3 py-1`}
          >
            {getRiskIcon(result.riskLevel)}
            {result.riskLevel} Risk
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  <Cell fill={riskColor} />
                  <Cell fill="hsl(var(--muted))" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="text-center -mt-32">
              <p className={`text-4xl font-bold ${getRiskColor(result.riskLevel)}`}>
                {result.riskScore}%
              </p>
              <p className="text-sm text-muted-foreground">Risk Score</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">File/URL</p>
              <p className="font-medium truncate">{result.target}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Scan Type</p>
              <p className="font-medium">{result.scanType}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Attack Vector</p>
              <p className="font-medium">{result.attackVector}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Cause</p>
              <p className="font-medium">{result.cause}</p>
            </div>

            {result.timestamp && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Scanned</p>
                <p className="font-medium text-sm">
                  {new Date(result.timestamp).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="pt-4">
          <Button onClick={downloadReport} className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScanResultCard;