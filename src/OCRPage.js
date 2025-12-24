import React, { useState } from 'react';
import './App.css';
import logo from './logo.png';
import ExportToolbar from './ExportToolbar';



const OCRPage = ({ onBack }) => {
    const [image, setImage] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [extractedText, setExtractedText] = useState("");

    // Camera State
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = React.useRef(null);
    const canvasRef = React.useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
                setExtractedText(""); // Clear previous results
                setIsCameraOpen(false); // Close camera if file uploaded
            };
            reader.readAsDataURL(file);
        }
    };

    const startCamera = async () => {
        setIsCameraOpen(true);
        setImage(null);
        setExtractedText("");
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access camera. Please check permissions.");
            setIsCameraOpen(false);
        }
    };

    const captureImage = () => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            canvasRef.current.width = videoRef.current.videoWidth;
            canvasRef.current.height = videoRef.current.videoHeight;
            context.drawImage(videoRef.current, 0, 0);
            const dataUrl = canvasRef.current.toDataURL('image/png');
            setImage(dataUrl);

            // Stop stream
            const stream = videoRef.current.srcObject;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
            setIsCameraOpen(false);
        }
    };

    const closeCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
        }
        setIsCameraOpen(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
                setExtractedText("");
                setIsCameraOpen(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleExtract = () => {
        if (!image) return;
        setIsLoading(true);
        setTimeout(() => {
            setExtractedText("This is a simulated extracted text result. Backend integration required for real OCR.");
            setIsLoading(false);
        }, 2000);
    };

    const handleCopy = () => {
        if (extractedText) {
            navigator.clipboard.writeText(extractedText);
            alert("Text copied to clipboard!");
        }
    };

    // Effect to attach stream when videoRef becomes available after render
    React.useEffect(() => {
        if (isCameraOpen && videoRef.current && !videoRef.current.srcObject) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    videoRef.current.srcObject = stream;
                })
                .catch(err => console.error(err));
        }
    }, [isCameraOpen]);

    return (
        <div className="ocr-container">
            <div className="ocr-bg-overlay"></div>

            <div className="ocr-content">
                <header className="ocr-header">
                    <div className="logo" onClick={onBack} style={{ cursor: 'pointer' }}>
                        <img src={logo} alt="CeyScript Logo" className="logo-img" />
                        CeyScript
                    </div>
                    <p className="ocr-tagline">Extract text from images in seconds.</p>
                    <button className="back-btn" onClick={onBack}>← Back to Home</button>
                </header>

                <main className="ocr-main">
                    <div className="glass-card liquid-glass upload-section">
                        <h3>Upload Image</h3>

                        <div
                            className={`drop-zone ${isDragging ? 'dragging' : ''}`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            {isCameraOpen ? (
                                <div className="camera-container">
                                    <video ref={videoRef} autoPlay playsInline className="video-preview"></video>
                                    <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
                                    <div className="camera-controls">
                                        <button className="capture-btn" onClick={captureImage}>Capture</button>
                                        <button className="cancel-btn" onClick={closeCamera}>Cancel</button>
                                    </div>
                                </div>
                            ) : !image ? (
                                <div className="upload-placeholder">
                                    <span className="material-icons upload-icon">cloud_upload</span>
                                    <p>Drag & Drop an image here</p>
                                    <p className="or-text">or</p>

                                    <div className="action-buttons">
                                        <label htmlFor="file-upload" className="upload-btn">
                                            Browse File
                                        </label>
                                        <button className="scan-btn" onClick={startCamera}>
                                            <span className="material-icons">camera_alt</span> Open Camera
                                        </button>
                                    </div>

                                    <input
                                        id="file-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        hidden
                                    />
                                </div>
                            ) : (
                                <div className="image-preview-container">
                                    <img src={image} alt="Uploaded" className="image-preview" />
                                    <button className="clear-btn" onClick={() => setImage(null)}>×</button>
                                </div>
                            )}
                        </div>

                        <button
                            className={`extract-btn ${isLoading ? 'loading' : ''}`}
                            onClick={handleExtract}
                            disabled={!image || isLoading}
                        >
                            {isLoading ? (
                                <> <span className="spinner"></span> Processing... </>
                            ) : (
                                <> <span className="material-icons">center_focus_strong</span> Extract Text </>
                            )}
                        </button>
                    </div>

                    <div className="glass-card liquid-glass result-section">
                        <div className="result-header">
                            <h3>Extracted Text</h3>
                            {extractedText && (
                                <button className="copy-btn" onClick={handleCopy}>
                                    <span className="material-icons">content_copy</span> Copy
                                </button>
                            )}
                        </div>
                        <div className="result-area">
                            {extractedText ? (
                                <p>{extractedText}</p>
                            ) : (
                                <div className="empty-state">
                                    <span className="material-icons">text_fields</span>
                                    <p>Text results will appear here</p>
                                </div>
                            )}
                        </div>
                        <ExportToolbar textToExport={extractedText} />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default OCRPage;
