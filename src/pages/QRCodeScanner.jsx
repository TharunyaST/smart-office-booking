import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Camera, QrCode } from 'lucide-react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://common-pants-tie.loca.lt/api/seats';
const CURRENT_USER_ID = 'user-1';

const QRCodeScanner = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const [isConfirming, setIsConfirming] = useState(false);
    const scanTimeoutRef = useRef(null);
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const urlSeatId = searchParams.get('seatId');
        if (urlSeatId && !scanResult && !isConfirming) {
            confirmSeat(urlSeatId);
        }
    }, [searchParams, scanResult, isConfirming]);

    const confirmSeat = async (seatId) => {
        setIsConfirming(true);
        try {
            await axios.post(`${API_URL}/confirm`, {
                seatId,
                userId: CURRENT_USER_ID
            }, { headers: { 'Bypass-Tunnel-Reminder': 'true' } });
            setScanResult(`Seat ${seatId} Confirmed`);
            toast.success(`Seat ${seatId} Occupancy Confirmed!`);
        } catch (error) {
            console.error('Confirmation failed:', error);
            const msg = error.response?.data?.error || 'Failed to confirm seat';
            toast.error(msg);
            setScanResult(`Failed: ${msg}`);
        } finally {
            setIsConfirming(false);
        }
    };

    const startScan = () => {
        setIsScanning(true);
        setScanResult(null);
        toast('Starting camera...', { icon: '📷' });
    };

    const handleScanResult = (detectedCodes) => {
        if (detectedCodes && detectedCodes.length > 0 && !scanResult) {
            setIsScanning(false);
            let scannedText = detectedCodes[0].rawValue || '';
            
            let parsedSeatId = null;
            try {
                const url = new URL(scannedText);
                parsedSeatId = url.searchParams.get('seatId');
            } catch (e) {
                parsedSeatId = scannedText.trim();
            }
            
            if (parsedSeatId) {
                toast(`QR Scanned: Verifying Seat ${parsedSeatId}...`);
                confirmSeat(parsedSeatId);
            } else {
                toast.error('Invalid QR Code Format');
                setScanResult('Invalid QR Code');
            }
        }
    };

    const resetScan = () => {
        setScanResult(null);
        setIsScanning(false);
    };

    return (
        <div className="flex flex-col items-center justify-center max-w-lg mx-auto py-8">
            <div className="text-center mb-8">
                <div className="mx-auto w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mb-4 transition-colors">
                    <QrCode className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Scan QR Code</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm max-w-xs mx-auto">
                    Scan the QR code on your booked desk or meeting room to confirm your arrival.
                </p>
            </div>

            <div className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 p-6 transition-colors">
                {!isScanning && !scanResult ? (
                    <div className="text-center py-12 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                        <Camera className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                        <button
                            onClick={startScan}
                            className="bg-primary-600 dark:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors shadow-sm"
                        >
                            Start Scanner
                        </button>
                    </div>
                ) : isScanning ? (
                    <div className="relative rounded-xl overflow-hidden bg-black aspect-square max-h-[400px] flex items-center justify-center">
                        <Scanner
                            onScan={handleScanResult}
                            onError={(error) => {
                                console.log("QR Reader Error: ", error);
                                toast.error(`Camera error: Access denied or no device found`);
                                setIsScanning(false);
                            }}
                        />
                        {/* Scanning frame overlay */}
                        <div className="absolute inset-0 border-4 border-primary-500/50 m-8 rounded-lg pointer-events-none"></div>
                        <div className="absolute top-4 right-4 z-10">
                            <button onClick={resetScan} className="bg-red-500 text-white px-3 py-1 rounded-md text-xs font-semibold hover:bg-red-600">
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-8 text-center border border-green-100 dark:border-green-800/30 transition-colors">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-800/50 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{scanResult.startsWith('Failed') ? 'Confirmation Failed' : 'Successfully Confirmed!'}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 mb-6 text-sm">
                            {scanResult.startsWith('Failed') ? scanResult : 'Your occupancy has been recorded. Have a great day at work.'}
                        </p>
                        <button
                            onClick={resetScan}
                            className="text-primary-600 dark:text-primary-400 font-medium text-sm hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                        >
                            Scan another QR code
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QRCodeScanner;
