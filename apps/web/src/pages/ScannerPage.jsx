import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Upload,
  Globe,
  FileIcon,
  LinkIcon,
  Loader2,
  Trash2,
} from 'lucide-react';

import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ScanResultCard from '../components/ScanResultCard.jsx';
import { toast } from 'sonner';

const ScannerPage = () => {
  const [activeScanner, setActiveScanner] = useState(null);

  const [fileScanType, setFileScanType] = useState('quick');
  const [file, setFile] = useState(null);
  const [isFileDragging, setIsFileDragging] = useState(false);
  const [isFileScanning, setIsFileScanning] = useState(false);
  const [fileResult, setFileResult] = useState(null);

  const [urlScanType, setUrlScanType] = useState('quick');
  const [url, setUrl] = useState('');
  const [isUrlScanning, setIsUrlScanning] = useState(false);
  const [urlResult, setUrlResult] = useState(null);

  const [scanHistory, setScanHistory] = useState([]);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    const stored = localStorage.getItem('scanHistory');
    if (stored) {
      setScanHistory(JSON.parse(stored));
    }
  }, []);

  const saveToHistory = (result) => {
    const updated = [result, ...scanHistory].slice(0, 50);
    setScanHistory(updated);
    localStorage.setItem('scanHistory', JSON.stringify(updated));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileResult(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsFileDragging(true);
  };

  const handleDragLeave = () => {
    setIsFileDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsFileDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setFileResult(null);
    }
  };

  const simulateScan = (target, type, sourceType) => {
    const attackVectors = [
      'Phishing',
      'Malware',
      'Ransomware',
      'SQL Injection',
      'XSS',
      'Trojan',
      'Spyware',
    ];

    const causes = [
      'Suspicious URL pattern',
      'Known malware signature',
      'Encrypted payload detected',
      'Obfuscated code',
      'Unauthorized data access',
      'Suspicious network activity',
    ];

    let riskLevel = 'Low';
    let riskScore = 12;

    const lowerTarget = target.toLowerCase();

    if (
      lowerTarget.includes('google.com') ||
      lowerTarget.includes('github.com') ||
      lowerTarget.includes('wikipedia.org') ||
      lowerTarget.includes('openai.com') ||
      lowerTarget.includes('amazon.in') ||
      lowerTarget.includes('microsoft.com') ||
      lowerTarget.includes('apple.com')
    ) {
      riskLevel = 'Low';
      riskScore = Math.floor(Math.random() * 20) + 5;
    } else if (
      lowerTarget.includes('login') ||
      lowerTarget.includes('verify') ||
      lowerTarget.includes('bank') ||
      lowerTarget.includes('prize') ||
      lowerTarget.includes('free') ||
      lowerTarget.includes('update') ||
      lowerTarget.includes('.xyz') ||
      lowerTarget.includes('.fake') ||
      lowerTarget.includes('.scam') ||
      lowerTarget.includes('.ru') ||
      lowerTarget.includes('.tk')
    ) {
      riskLevel = 'High';
      riskScore = Math.floor(Math.random() * 15) + 85;
    } else if (
      lowerTarget.includes('.exe') ||
      lowerTarget.includes('.bat') ||
      lowerTarget.includes('.cmd') ||
      lowerTarget.includes('.scr') ||
      lowerTarget.includes('crack') ||
      lowerTarget.includes('keygen') ||
      lowerTarget.includes('trojan') ||
      lowerTarget.includes('malware') ||
      lowerTarget.includes('virus')
    ) {
      riskLevel = 'High';
      riskScore = Math.floor(Math.random() * 10) + 88;
    } else if (
      lowerTarget.includes('.zip') ||
      lowerTarget.includes('.rar') ||
      lowerTarget.includes('.7z') ||
      lowerTarget.includes('invoice') ||
      lowerTarget.includes('attachment') ||
      lowerTarget.includes('download')
    ) {
      riskLevel = 'Medium';
      riskScore = Math.floor(Math.random() * 20) + 45;
    } else {
      riskLevel = 'Medium';
      riskScore = Math.floor(Math.random() * 25) + 35;
    }

    return {
      id: Date.now() + Math.random(),
      target,
      sourceType,
      scanType: type.charAt(0).toUpperCase() + type.slice(1),
      riskLevel,
      riskScore,
      attackVector: attackVectors[Math.floor(Math.random() * attackVectors.length)],
      cause: causes[Math.floor(Math.random() * causes.length)],
      timestamp: new Date().toISOString(),
    };
  };

  const handleFileScan = () => {
    if (!file) {
      toast.error('Please upload a file to scan');
      return;
    }

    setIsFileScanning(true);
    setFileResult(null);
    toast.success('File scan initiated');

    setTimeout(() => {
      const result = simulateScan(file.name, fileScanType, 'file');
      setFileResult(result);
      saveToHistory(result);
      setIsFileScanning(false);
      toast.success('File scan completed');
    }, 2500);
  };

  const handleUrlScan = () => {
    if (!url) {
      toast.error('Please enter a URL to scan');
      return;
    }

    if (!url.match(/^https?:\/\/.+/)) {
      toast.error('Please enter a valid URL (including http:// or https://)');
      return;
    }

    setIsUrlScanning(true);
    setUrlResult(null);
    toast.success('URL scan initiated');

    setTimeout(() => {
      const result = simulateScan(url, urlScanType, 'url');
      setUrlResult(result);
      saveToHistory(result);
      setIsUrlScanning(false);
      toast.success('URL scan completed');
    }, 2000);
  };

  const clearHistory = () => {
    setScanHistory([]);
    localStorage.removeItem('scanHistory');
    toast.success('History cleared');
  };

  const deleteHistoryItem = (id) => {
    const updated = scanHistory.filter((item) => item.id !== id);
    setScanHistory(updated);
    localStorage.setItem('scanHistory', JSON.stringify(updated));
    toast.success('Scan removed from history');
  };

  const filteredHistory =
    filterType === 'all'
      ? scanHistory
      : scanHistory.filter((item) => item.scanType.toLowerCase() === filterType);

  const getRiskBadgeVariant = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'default';
      case 'medium':
        return 'secondary';
      case 'high':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const resetScanner = () => {
    setActiveScanner(null);
    setFileResult(null);
    setUrlResult(null);
  };

  return (
    <>
      <Helmet>
        <title>Scanner - CyberScan</title>
        <meta
          name="description"
          content="Scan files and URLs for threats with CyberScan's advanced AI-powered security scanner. Quick, deep, and AI-assisted scanning options available."
        />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="min-h-[400px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!activeScanner ? (
                  <motion.div
                    key="selection"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                      <Card
                        onClick={() => setActiveScanner('file')}
                        className="cursor-pointer h-72 flex flex-col items-center justify-center border-primary/30 bg-card/50 backdrop-blur-sm hover:bg-primary/5 transition-all duration-500 shadow-[0_0_30px_rgba(0,102,255,0.15)] hover:shadow-[0_0_50px_rgba(0,102,255,0.4)] hover:border-primary group"
                      >
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500 shadow-[0_0_20px_rgba(0,102,255,0.3)] group-hover:shadow-[0_0_40px_rgba(0,102,255,0.6)]">
                          <Upload className="w-12 h-12 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          File Scanner
                        </CardTitle>
                        <CardDescription className="mt-2 text-center px-6">
                          Upload and analyze suspicious files for malware and hidden threats
                        </CardDescription>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                      <Card
                        onClick={() => setActiveScanner('url')}
                        className="cursor-pointer h-72 flex flex-col items-center justify-center border-fuchsia-500/30 bg-card/50 backdrop-blur-sm hover:bg-fuchsia-500/5 transition-all duration-500 shadow-[0_0_30px_rgba(217,70,239,0.15)] hover:shadow-[0_0_50px_rgba(217,70,239,0.4)] hover:border-fuchsia-500 group"
                      >
                        <div className="w-24 h-24 rounded-full bg-fuchsia-500/10 flex items-center justify-center mb-6 group-hover:bg-fuchsia-500/20 transition-colors duration-500 shadow-[0_0_20px_rgba(217,70,239,0.3)] group-hover:shadow-[0_0_40px_rgba(217,70,239,0.6)]">
                          <Globe className="w-12 h-12 text-fuchsia-500" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-foreground group-hover:text-fuchsia-500 transition-colors duration-300">
                          URL Scanner
                        </CardTitle>
                        <CardDescription className="mt-2 text-center px-6">
                          Analyze web addresses for phishing, scams, and malicious content
                        </CardDescription>
                      </Card>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="active-scanner"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-3xl mx-auto w-full space-y-6"
                  >
                    <Button
                      variant="ghost"
                      onClick={resetScanner}
                      className="mb-2 hover:bg-transparent hover:text-primary transition-colors duration-200 -ml-4"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Selection
                    </Button>

                    {activeScanner === 'file' && (
                      <div className="space-y-6">
                        <Card className="border-primary/30 shadow-[0_0_30px_rgba(0,102,255,0.15)]">
                          <CardHeader>
                            <CardTitle className="text-2xl font-semibold flex items-center gap-2">
                              <FileIcon className="w-6 h-6 text-primary" />
                              File Scanner
                            </CardTitle>
                            <CardDescription>Upload suspicious files for deep malware analysis</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div>
                              <Label className="mb-3 block text-sm font-medium">Analysis Depth</Label>
                              <ToggleGroup
                                type="single"
                                value={fileScanType}
                                onValueChange={(value) => value && setFileScanType(value)}
                                className="justify-start"
                              >
                                <ToggleGroupItem value="quick">Quick</ToggleGroupItem>
                                <ToggleGroupItem value="deep">Deep</ToggleGroupItem>
                                <ToggleGroupItem value="ai">AI-assisted</ToggleGroupItem>
                              </ToggleGroup>
                            </div>

                            <div>
                              <Label className="mb-3 block text-sm font-medium">Select File</Label>
                              <div
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`min-h-[200px] flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                                  isFileDragging
                                    ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(0,102,255,0.3)] scale-[1.02]'
                                    : 'border-primary/30 hover:border-primary/60 hover:bg-primary/5'
                                }`}
                              >
                                <Upload
                                  className={`w-12 h-12 mx-auto mb-4 transition-colors duration-300 ${
                                    isFileDragging ? 'text-primary' : 'text-muted-foreground'
                                  }`}
                                />
                                <p className="text-sm text-muted-foreground mb-2">
                                  Drag and drop a file here, or click to browse
                                </p>

                                <Input
                                  type="file"
                                  onChange={handleFileChange}
                                  className="hidden"
                                  id="file-upload"
                                  disabled={isFileScanning}
                                />

                                <Label
                                  htmlFor="file-upload"
                                  className={`cursor-pointer ${isFileScanning ? 'pointer-events-none opacity-50' : ''}`}
                                >
                                  <Button variant="outline" className="mt-2" asChild>
                                    <span>Browse Files</span>
                                  </Button>
                                </Label>

                                {file && (
                                  <div className="mt-4 p-3 bg-background/50 rounded-lg border border-border w-full max-w-xs truncate">
                                    <p className="text-sm font-medium text-primary truncate">
                                      {file.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>

                            <Button
                              onClick={handleFileScan}
                              size="lg"
                              disabled={isFileScanning || !file}
                              className="w-full"
                            >
                              {isFileScanning ? (
                                <>
                                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                  Analyzing File...
                                </>
                              ) : (
                                'Scan File'
                              )}
                            </Button>
                          </CardContent>
                        </Card>

                        {fileResult && (
                          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <ScanResultCard result={fileResult} />
                          </motion.div>
                        )}
                      </div>
                    )}

                    {activeScanner === 'url' && (
                      <div className="space-y-6">
                        <Card className="border-fuchsia-500/30 shadow-[0_0_30px_rgba(217,70,239,0.15)]">
                          <CardHeader>
                            <CardTitle className="text-2xl font-semibold flex items-center gap-2">
                              <Globe className="w-6 h-6 text-fuchsia-500" />
                              URL Scanner
                            </CardTitle>
                            <CardDescription>Analyze web addresses for phishing and malicious content</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div>
                              <Label className="mb-3 block text-sm font-medium">Analysis Depth</Label>
                              <ToggleGroup
                                type="single"
                                value={urlScanType}
                                onValueChange={(value) => value && setUrlScanType(value)}
                                className="justify-start"
                              >
                                <ToggleGroupItem value="quick">Quick</ToggleGroupItem>
                                <ToggleGroupItem value="deep">Deep</ToggleGroupItem>
                                <ToggleGroupItem value="ai">AI-assisted</ToggleGroupItem>
                              </ToggleGroup>
                            </div>

                            <div>
                              <Label htmlFor="url-input" className="mb-3 block text-sm font-medium">
                                Target URL
                              </Label>
                              <div className="relative w-full">
                                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                  id="url-input"
                                  type="url"
                                  placeholder="https://example.com"
                                  value={url}
                                  onChange={(e) => {
                                    setUrl(e.target.value);
                                    setUrlResult(null);
                                  }}
                                  disabled={isUrlScanning}
                                  className="pl-12 py-6 text-lg"
                                />
                              </div>
                              <p className="text-sm text-muted-foreground mt-3">
                                Enter a complete URL including http:// or https://
                              </p>
                            </div>

                            <Button
                              onClick={handleUrlScan}
                              size="lg"
                              disabled={isUrlScanning || !url}
                              className="w-full"
                            >
                              {isUrlScanning ? (
                                <>
                                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                  Analyzing URL...
                                </>
                              ) : (
                                'Scan URL'
                              )}
                            </Button>
                          </CardContent>
                        </Card>

                        {urlResult && (
                          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <ScanResultCard result={urlResult} />
                          </motion.div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {scanHistory.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }}>
                <Card className="border-border/50 shadow-lg bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl font-semibold">Recent Scans</CardTitle>
                        <CardDescription>Combined history of file and URL analyses</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={clearHistory}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear All
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="mb-6 flex flex-wrap gap-2">
                      <Button
                        variant={filterType === 'all' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFilterType('all')}
                      >
                        All
                      </Button>
                      <Button
                        variant={filterType === 'quick' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFilterType('quick')}
                      >
                        Quick
                      </Button>
                      <Button
                        variant={filterType === 'deep' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFilterType('deep')}
                      >
                        Deep
                      </Button>
                      <Button
                        variant={filterType === 'ai' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFilterType('ai')}
                      >
                        AI-assisted
                      </Button>
                    </div>

                    <div className="rounded-xl border border-border/50 overflow-hidden bg-background/50">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent">
                            <TableHead>Date</TableHead>
                            <TableHead>Target</TableHead>
                            <TableHead>Source</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Risk Level</TableHead>
                            <TableHead className="text-right">Score</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>

                        <TableBody>
                          {filteredHistory.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                                {new Date(item.timestamp).toLocaleDateString()}{' '}
                                {new Date(item.timestamp).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </TableCell>

                              <TableCell className="font-medium max-w-[200px] truncate" title={item.target}>
                                {item.target}
                              </TableCell>

                              <TableCell>
                                <Badge variant="outline" className="capitalize">
                                  {item.sourceType}
                                </Badge>
                              </TableCell>

                              <TableCell>
                                <span className="text-sm text-muted-foreground">{item.scanType}</span>
                              </TableCell>

                              <TableCell>
                                <Badge variant={getRiskBadgeVariant(item.riskLevel)}>
                                  {item.riskLevel}
                                </Badge>
                              </TableCell>

                              <TableCell className="text-right font-semibold">
                                {item.riskScore}%
                              </TableCell>

                              <TableCell className="text-right">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => deleteHistoryItem(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                  <span className="sr-only">Delete</span>
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ScannerPage;