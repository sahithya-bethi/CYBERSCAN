import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Trash2, Calendar, TrendingUp, Filter } from 'lucide-react';
import { Button } from '@/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ScanResultCard from '@/components/ScanResultCard.jsx';
import { toast } from 'sonner';

const ScanHistoryPage = () => {
  const [scanHistory, setScanHistory] = useState([]);
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [selectedScan, setSelectedScan] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('scanHistory');
    if (stored) {
      setScanHistory(JSON.parse(stored));
    }
  }, []);

  const clearHistory = () => {
    setScanHistory([]);
    localStorage.removeItem('scanHistory');
    setSelectedScan(null);
    toast.success('History cleared');
  };

  const deleteHistoryItem = (id) => {
    const updated = scanHistory.filter(item => item.id !== id);
    setScanHistory(updated);
    localStorage.setItem('scanHistory', JSON.stringify(updated));
    if (selectedScan?.id === id) {
      setSelectedScan(null);
    }
    toast.success('Scan removed from history');
  };

  const getFilteredAndSortedHistory = () => {
    let filtered = scanHistory;

    if (filterRisk !== 'all') {
      filtered = filtered.filter(item => item.riskLevel.toLowerCase() === filterRisk);
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.scanType.toLowerCase() === filterType);
    }

    if (sortBy === 'date') {
      filtered = [...filtered].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else if (sortBy === 'risk') {
      filtered = [...filtered].sort((a, b) => b.riskScore - a.riskScore);
    }

    return filtered;
  };

  const filteredHistory = getFilteredAndSortedHistory();

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'low': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'high': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getRiskBadgeVariant = (level) => {
    switch (level.toLowerCase()) {
      case 'low': return 'default';
      case 'medium': return 'secondary';
      case 'high': return 'destructive';
      default: return 'outline';
    }
  };

  const stats = {
    total: scanHistory.length,
    high: scanHistory.filter(s => s.riskLevel.toLowerCase() === 'high').length,
    medium: scanHistory.filter(s => s.riskLevel.toLowerCase() === 'medium').length,
    low: scanHistory.filter(s => s.riskLevel.toLowerCase() === 'low').length,
  };

  return (
    <>
      <Helmet>
        <title>Scan History - CyberScan</title>
        <meta name="description" content="View your complete scan history with detailed threat analysis and risk metrics. Filter and sort scans by date, risk level, and scan type." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-semibold mb-2" style={{ textBalance: 'balance' }}>
                  Scan History
                </h1>
                <p className="text-muted-foreground">
                  View and manage all your security scans
                </p>
              </div>
              {scanHistory.length > 0 && (
                <Button 
                  variant="outline" 
                  onClick={clearHistory}
                  className="transition-all duration-200 active:scale-[0.98]"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>

            {/* Stats Cards */}
            {scanHistory.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="card-glow">
                  <CardHeader className="pb-3">
                    <CardDescription>Total Scans</CardDescription>
                    <CardTitle className="text-3xl font-bold">{stats.total}</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="card-glow">
                  <CardHeader className="pb-3">
                    <CardDescription>High Risk</CardDescription>
                    <CardTitle className="text-3xl font-bold text-red-500">{stats.high}</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="card-glow">
                  <CardHeader className="pb-3">
                    <CardDescription>Medium Risk</CardDescription>
                    <CardTitle className="text-3xl font-bold text-yellow-500">{stats.medium}</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="card-glow">
                  <CardHeader className="pb-3">
                    <CardDescription>Low Risk</CardDescription>
                    <CardTitle className="text-3xl font-bold text-green-500">{stats.low}</CardTitle>
                  </CardHeader>
                </Card>
              </div>
            )}

            {scanHistory.length === 0 ? (
              <Card className="card-glow">
                <CardContent className="py-16 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No scan history</h3>
                  <p className="text-muted-foreground mb-6">
                    Start scanning files and URLs to build your security history
                  </p>
                  <Button asChild className="transition-all duration-200 active:scale-[0.98]">
                    <a href="/scanner">Go to Scanner</a>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Filters and Sort */}
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                      <Filter className="w-5 h-5" />
                      Filters & Sort
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4">
                      {/* Risk Level Filter */}
                      <div className="flex flex-wrap gap-2">
                        <span className="text-sm font-medium text-muted-foreground self-center">Risk:</span>
                        <Button
                          variant={filterRisk === 'all' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterRisk('all')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          All
                        </Button>
                        <Button
                          variant={filterRisk === 'high' ? 'destructive' : 'outline'}
                          size="sm"
                          onClick={() => setFilterRisk('high')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          High
                        </Button>
                        <Button
                          variant={filterRisk === 'medium' ? 'secondary' : 'outline'}
                          size="sm"
                          onClick={() => setFilterRisk('medium')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          Medium
                        </Button>
                        <Button
                          variant={filterRisk === 'low' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterRisk('low')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          Low
                        </Button>
                      </div>

                      {/* Scan Type Filter */}
                      <div className="flex flex-wrap gap-2">
                        <span className="text-sm font-medium text-muted-foreground self-center">Type:</span>
                        <Button
                          variant={filterType === 'all' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterType('all')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          All
                        </Button>
                        <Button
                          variant={filterType === 'quick' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterType('quick')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          Quick
                        </Button>
                        <Button
                          variant={filterType === 'deep' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterType('deep')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          Deep
                        </Button>
                        <Button
                          variant={filterType === 'ai' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFilterType('ai')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          AI-assisted
                        </Button>
                      </div>

                      {/* Sort */}
                      <div className="flex flex-wrap gap-2 ml-auto">
                        <span className="text-sm font-medium text-muted-foreground self-center">Sort:</span>
                        <Button
                          variant={sortBy === 'date' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSortBy('date')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          <Calendar className="w-4 h-4 mr-1" />
                          Date
                        </Button>
                        <Button
                          variant={sortBy === 'risk' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSortBy('risk')}
                          className="transition-all duration-200 active:scale-[0.98]"
                        >
                          <TrendingUp className="w-4 h-4 mr-1" />
                          Risk Score
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Scan Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredHistory.map((scan) => (
                    <Card 
                      key={scan.id}
                      className={`card-glow cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                        selectedScan?.id === scan.id ? 'ring-2 ring-primary' : ''
                      } ${scan.riskLevel.toLowerCase() === 'high' ? 'shadow-red-500/10' : ''}`}
                      onClick={() => setSelectedScan(scan)}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <CardTitle className="text-lg font-semibold truncate">
                              {scan.target}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {new Date(scan.timestamp).toLocaleString()}
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteHistoryItem(scan.id);
                            }}
                            className="transition-all duration-200 active:scale-[0.98]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Risk Level</span>
                          <Badge variant={getRiskBadgeVariant(scan.riskLevel)}>
                            {scan.riskLevel}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Risk Score</span>
                          <span className={`text-lg font-bold ${getRiskColor(scan.riskLevel)}`}>
                            {scan.riskScore}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Scan Type</span>
                          <span className="text-sm font-medium">{scan.scanType}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Attack Vector</span>
                          <span className="text-sm font-medium">{scan.attackVector}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Selected Scan Details */}
                {selectedScan && (
                  <div className="stagger-item">
                    <ScanResultCard result={selectedScan} />
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ScanHistoryPage;