import React, { useState, useEffect, useRef, useCallback } from 'react';
import { analyzeFoodProduct, getProductFromBarcode } from '../services/foodScanService';
import Quagga from '@ericblade/quagga2';

const SmartFoodScan = () => {
  const [productData, setProductData] = useState({
    product_name: '',
    ingredients: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    sugar: '',
    sodium: '',
    additives: ''
  });

  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [isCameraMode, setIsCameraMode] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [detectedBarcode, setDetectedBarcode] = useState(null);
  const [barcodeLoading, setBarcodeLoading] = useState(false);
  const videoRef = useRef(null);
  const detectedBarcodeRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  // Auto-analyze a product after barcode scan fills the form
  const autoAnalyze = useCallback(async (product) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeFoodProduct(product);
      setScanResult(result);
      setScanHistory(prev => [result, ...prev].slice(0, 10));
    } catch (err) {
      setError(err.message || 'Failed to analyze product. Please try again.');
      console.error('Auto-analyze error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch product from barcode
  const fetchProductFromBarcode = useCallback(async (barcode) => {
    setBarcodeLoading(true);
    try {
      const product = await getProductFromBarcode(barcode);
      const filledProduct = {
        product_name: product.product_name || '',
        ingredients: product.ingredients || '',
        calories: product.calories || '',
        protein: product.protein || '',
        carbs: product.carbs || '',
        fats: product.fats || '',
        sugar: product.sugar || '',
        sodium: product.sodium || '',
        additives: product.additives || ''
      };
      setProductData(prev => ({ ...prev, ...filledProduct }));
      setError(null);
      // Close camera after successful scan
      setTimeout(() => {
        setIsCameraMode(false);
      }, 500);
      // Auto-trigger analysis
      setBarcodeLoading(false);
      autoAnalyze(filledProduct);
    } catch (err) {
      setError('Failed to fetch product information. Please enter manually.');
      console.error('Barcode lookup error:', err);
      setBarcodeLoading(false);
    }
  }, [autoAnalyze]);

  // Handle barcode detection
  const handleBarcodeDetected = useCallback((result) => {
    if (result.codeResult && result.codeResult.code) {
      const barcode = result.codeResult.code;
      
      // Avoid duplicate scans using ref
      if (detectedBarcodeRef.current === barcode) {
        return;
      }

      detectedBarcodeRef.current = barcode;
      setDetectedBarcode(barcode);
      console.log('Barcode detected:', barcode);
      
      // Fetch product information
      fetchProductFromBarcode(barcode);
    }
  }, [fetchProductFromBarcode]);

  // Stop camera
  const stopCamera = useCallback(() => {
    try {
      Quagga.stop();
      Quagga.offDetected(handleBarcodeDetected);
    } catch (err) {
      console.log('Camera stop error:', err);
    }
    setIsCameraActive(false);
    setDetectedBarcode(null);
    detectedBarcodeRef.current = null;
  }, [handleBarcodeDetected]);

  // Initialize camera
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const initCamera = async () => {
      try {
        const video = videoRef.current;
        if (!video) return;

        await Quagga.init(
          {
            inputStream: {
              type: 'LiveStream',
              constraints: {
                width: { min: 640 },
                height: { min: 480 },
                facingMode: 'environment',
              },
              target: video,
            },
            locator: {
              patchSize: 'medium',
              halfSample: true,
            },
            numOfWorkers: navigator.hardwareConcurrency || 4,
            frequency: 10,
            decoder: {
              readers: [
                'ean_reader',
                'ean_8_reader',
                'code_128_reader',
                'code_39_reader',
                'upc_reader',
                'upc_e_reader',
              ],
            },
            locate: true,
          },
          async (err) => {
            if (err) {
              console.error('Barcode scanner error:', err);
              setError('Failed to access camera. Please check permissions.');
              setIsCameraMode(false);
              return;
            }
            Quagga.start();
            setIsCameraActive(true);
            Quagga.onDetected(handleBarcodeDetected);
          }
        );
      } catch (err) {
        setError('Camera access denied. Please check browser permissions.');
        setIsCameraMode(false);
        console.error('Camera init error:', err);
      }
    };

    if (isCameraMode && !isCameraActive) {
      initCamera();
    }

    return () => {
      if (isCameraActive) {
        stopCamera();
      }
    };
  }, [isCameraMode, isCameraActive, stopCamera, handleBarcodeDetected]);

  const toggleCameraMode = () => {
    if (isCameraActive) {
      stopCamera();
      setIsCameraMode(false);
    } else {
      setIsCameraMode(true);
    }
  };

  const handleScan = async (e) => {
    e.preventDefault();
    
    if (!productData.product_name.trim()) {
      setError('Product name is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeFoodProduct(productData);
      setScanResult(result);
      setScanHistory(prev => [result, ...prev].slice(0, 10));
    } catch (err) {
      setError(err.message || 'Failed to analyze product. Please try again.');
      console.error('Error analyzing product:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setProductData({
      product_name: '',
      ingredients: '',
      calories: '',
      protein: '',
      carbs: '',
      fats: '',
      sugar: '',
      sodium: '',
      additives: ''
    });
    setScanResult(null);
    setError(null);
  };

  const getRatingColor = (rating) => {
    const colors = {
      'Excellent': 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
      'Good': 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
      'Moderate': 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20',
      'Poor': 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20',
      'Very Poor': 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
    };
    return colors[rating] || colors['Moderate'];
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 70) return '#3b82f6';
    if (score >= 50) return '#f59e0b';
    if (score >= 30) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-white/20 dark:border-white/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span>📱</span> Smart Food Scan
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Scan product barcodes in real-time and get instant health analysis
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              {/* Camera Mode Toggle */}
              <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <button
                  onClick={toggleCameraMode}
                  disabled={loading}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                    isCameraMode
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
                  } disabled:opacity-50`}
                >
                  <span className="text-xl">{isCameraMode ? '❌' : '📷'}</span>
                  {isCameraMode ? 'Stop Camera' : 'Scan Barcode'}
                </button>
                {isCameraActive && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2 text-center font-semibold">
                    ✓ Camera active - Point at barcode
                  </p>
                )}
              </div>

              {/* Camera Feed */}
              {isCameraMode && (
                <div className="mb-6">
                  <div className="relative bg-black rounded-lg overflow-hidden border-2 border-blue-400">
                    <div
                      ref={videoRef}
                      id="quagga-scanner"
                      className="w-full aspect-video"
                    />
                    
                    {/* Scanning overlay */}
                    <div className="absolute inset-0 border-4 border-green-400" style={{
                      background: 'linear-gradient(90deg, transparent 30%, rgba(74, 222, 128, 0.2) 50%, transparent 70%)',
                      animation: 'scan 2s infinite'
                    }} />
                    
                    {/* Corner guides */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-green-400"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-green-400"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-green-400"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-green-400"></div>
                  </div>
                  
                  {barcodeLoading && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
                      <p className="text-sm text-blue-700 dark:text-blue-400 text-center">
                        ⏳ Fetching product details...
                      </p>
                    </div>
                  )}
                  
                  {detectedBarcode && (
                    <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
                      <p className="text-sm text-green-700 dark:text-green-400 text-center font-mono font-semibold">
                        ✓ Barcode: {detectedBarcode}
                      </p>
                    </div>
                  )}
                  
                  <style>{`
                    @keyframes scan {
                      0% { transform: translateY(-100%); }
                      50% { transform: translateY(0); }
                      100% { transform: translateY(100%); }
                    }
                    #quagga-scanner video,
                    #quagga-scanner canvas {
                      width: 100% !important;
                      height: 100% !important;
                      object-fit: cover;
                    }
                    #quagga-scanner canvas.drawingBuffer {
                      position: absolute;
                      top: 0;
                      left: 0;
                    }
                  `}</style>
                </div>
              )}

              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                📸 Product Information
              </h2>
              
              <form onSubmit={handleScan} className="space-y-4">
                {/* Product Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="product_name"
                    value={productData.product_name}
                    onChange={handleInputChange}
                    placeholder="e.g., Whole Grain Bread"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Ingredients */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Ingredients
                  </label>
                  <textarea
                    name="ingredients"
                    value={productData.ingredients}
                    onChange={handleInputChange}
                    placeholder="Separate by comma if multiple"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Nutritional Values */}
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Nutritional Values
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Calories
                      </label>
                      <input
                        type="number"
                        name="calories"
                        value={productData.calories}
                        onChange={handleInputChange}
                        placeholder="kcal"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Protein (g)
                      </label>
                      <input
                        type="number"
                        name="protein"
                        value={productData.protein}
                        onChange={handleInputChange}
                        placeholder="g"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Carbs (g)
                      </label>
                      <input
                        type="number"
                        name="carbs"
                        value={productData.carbs}
                        onChange={handleInputChange}
                        placeholder="g"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Fats (g)
                      </label>
                      <input
                        type="number"
                        name="fats"
                        value={productData.fats}
                        onChange={handleInputChange}
                        placeholder="g"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Sugar (g)
                      </label>
                      <input
                        type="number"
                        name="sugar"
                        value={productData.sugar}
                        onChange={handleInputChange}
                        placeholder="g"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Sodium (mg)
                      </label>
                      <input
                        type="number"
                        name="sodium"
                        value={productData.sodium}
                        onChange={handleInputChange}
                        placeholder="mg"
                        className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Additives */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Additives/Preservatives
                  </label>
                  <textarea
                    name="additives"
                    value={productData.additives}
                    onChange={handleInputChange}
                    placeholder="e.g., Artificial colors, BHA, MSG"
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-2 px-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all"
                  >
                    {loading ? 'Analyzing...' : '🔍 Analyze'}
                  </button>
                  <button
                    type="button"
                    onClick={clearForm}
                    disabled={loading}
                    className="flex-1 py-2 px-4 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 disabled:opacity-50 text-gray-900 dark:text-white font-semibold rounded-lg transition-all"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {loading && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <div className="inline-block animate-spin mb-4">
                    <div className="w-12 h-12 border-4 border-teal-200 border-t-teal-600 rounded-full"></div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-semibold">
                    Analyzing your product...
                  </p>
                </div>
              </div>
            )}

            {!loading && !scanResult && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
                <div className="text-5xl mb-4">📸</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No Product Analyzed Yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Scan a barcode using your camera or enter product information manually, then click "Analyze" to get your instant health score and recommendations.
                </p>
              </div>
            )}

            {!loading && scanResult && (
              <div className="space-y-4">
                {/* Health Score Card */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {scanResult.product_name}
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Health Analysis Result
                      </p>
                    </div>
                  </div>

                  {/* Score Circle */}
                  <div className="flex items-center gap-8 mb-8">
                    <div className="flex-shrink-0">
                      <div className="relative w-32 h-32">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                            className="dark:stroke-gray-700"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke={getScoreColor(scanResult.health_score)}
                            strokeWidth="8"
                            strokeDasharray={`${(scanResult.health_score / 100) * 339.3} 339.3`}
                            className="transition-all duration-500"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-gray-900 dark:text-white">
                              {scanResult.health_score}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">/ 100</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Rating & Summary */}
                    <div className="flex-1">
                      <div className={`inline-block px-4 py-2 rounded-full font-semibold text-base mb-4 ${getRatingColor(scanResult.rating)}`}>
                        {scanResult.rating}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {scanResult.summary}
                      </p>
                    </div>
                  </div>

                  {/* Recommendation */}
                  <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-lg p-4 mb-6">
                    <h3 className="text-sm font-semibold text-teal-900 dark:text-teal-400 mb-2">
                      💡 Recommendation
                    </h3>
                    <p className="text-teal-800 dark:text-teal-300">
                      {scanResult.recommendation}
                    </p>
                  </div>

                  {/* Positives and Concerns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Positives */}
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <span className="text-green-600">✓</span> Positives
                      </h3>
                      <ul className="space-y-2">
                        {scanResult.positives.map((positive, idx) => (
                          <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <span className="text-green-500 font-bold mt-0.5">+</span>
                            <span>{positive}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Concerns */}
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <span className="text-red-600">⚠</span> Concerns
                      </h3>
                      <ul className="space-y-2">
                        {scanResult.concerns.map((concern, idx) => (
                          <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <span className="text-red-500 font-bold mt-0.5">-</span>
                            <span>{concern}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scan History */}
        {scanHistory.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              📋 Recent Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {scanHistory.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setScanResult(item)}
                  className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer border-l-4"
                  style={{ borderLeftColor: getScoreColor(item.health_score) }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold" style={{ color: getScoreColor(item.health_score) }}>
                      {item.health_score}
                    </span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded ${getRatingColor(item.rating)}`}>
                      {item.rating}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {item.product_name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SmartFoodScan;
