import React, { useState, useRef } from 'react';
import {
  FiUpload,
  FiCamera,
  FiAlertTriangle,
  FiCheckCircle,
  FiTrash2,
  FiRefreshCw,
  FiInfo,
  FiSearch
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import { PLANTID_CONFIG, fileToBase64, assessPlantHealth } from '../config/plantid';
import './PestDetection.css';

const PestDetection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!PLANTID_CONFIG.ACCEPTED_FORMATS.includes(file.type)) {
      setError('Please upload a valid image (JPEG, PNG, or WebP).');
      return;
    }

    if (file.size > PLANTID_CONFIG.MAX_IMAGE_SIZE) {
      setError('Image size must be less than 5MB.');
      return;
    }

    setError(null);
    setResult(null);
    setSelectedImage(file);

    const reader = new FileReader();
    reader.onload = (event) => setImagePreview(event.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) {
      const syntheticEvent = { target: { files: [file] } };
      handleImageSelect(syntheticEvent);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError('Please select an image first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const base64 = await fileToBase64(selectedImage);
      const response = await assessPlantHealth([base64]);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Failed to analyze the image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getHealthStatus = () => {
    if (!result || !result.result) return null;
    return result.result.is_healthy;
  };

  const getDiseases = () => {
    if (!result || !result.result || !result.result.disease) return [];
    return result.result.disease.suggestions || [];
  };

  const getProbabilityColor = (probability) => {
    if (probability >= 0.7) return '#ef4444';
    if (probability >= 0.4) return '#f59e0b';
    return '#10b981';
  };

  const getProbabilityLabel = (probability) => {
    if (probability >= 0.7) return 'High';
    if (probability >= 0.4) return 'Medium';
    return 'Low';
  };

  const healthStatus = getHealthStatus();
  const diseases = getDiseases();

  return (
    <div className="pest-detection-page">
      <div className="pest-detection-header">
        <div className="pest-detection-title">
          <h1>Pest & Disease Detection</h1>
          <p>Upload a photo of your plant to identify diseases, pests, and health issues using AI-powered analysis</p>
        </div>
      </div>

      <div className="pest-detection-content">
        {/* Upload Section */}
        <div className="upload-section">
          <Card className="upload-card">
            <h3 className="upload-title">
              <FiCamera /> Upload Plant Image
            </h3>

            <div
              className={`upload-dropzone ${imagePreview ? 'upload-dropzone--has-image' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => !imagePreview && fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <div className="image-preview-container">
                  <img src={imagePreview} alt="Selected plant" className="image-preview" />
                  <button className="image-remove-btn" onClick={(e) => { e.stopPropagation(); handleClear(); }}>
                    <FiTrash2 />
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <FiUpload className="upload-icon" />
                  <p className="upload-text">Drag & drop your plant image here</p>
                  <p className="upload-subtext">or click to browse files</p>
                  <p className="upload-formats">Supports: JPEG, PNG, WebP (max 5MB)</p>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageSelect}
              className="file-input-hidden"
            />

            <div className="upload-actions">
              {imagePreview && (
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                  <FiRefreshCw /> Change Image
                </Button>
              )}
              <Button
                variant="primary"
                size="large"
                onClick={handleAnalyze}
                disabled={!selectedImage || loading}
                loading={loading}
              >
                <FiSearch /> {loading ? 'Analyzing...' : 'Detect Disease'}
              </Button>
            </div>
          </Card>

          {/* Tips Card */}
          <Card className="tips-card">
            <h3 className="tips-title"><FiInfo /> Tips for Best Results</h3>
            <ul className="tips-list">
              <li>Take a clear, well-lit photo of the affected plant part</li>
              <li>Include close-up shots of any visible symptoms (spots, discoloration, wilting)</li>
              <li>Avoid blurry or dark images for accurate detection</li>
              <li>Capture both healthy and affected areas if possible</li>
            </ul>
          </Card>
        </div>

        {/* Results Section */}
        <div className="results-section">
          {error && (
            <Card className="error-card">
              <div className="error-content">
                <FiAlertTriangle className="error-icon" />
                <div>
                  <h4 className="error-title">Analysis Error</h4>
                  <p className="error-message">{error}</p>
                </div>
              </div>
            </Card>
          )}

          {loading && (
            <Card className="loading-card">
              <div className="loading-content">
                <div className="spinner-large"></div>
                <h3>Analyzing your plant...</h3>
                <p>Our AI is examining the image for diseases and pests</p>
              </div>
            </Card>
          )}

          {result && healthStatus !== null && healthStatus !== undefined && (
            <>
              {/* Health Status Card */}
              <Card className={`health-status-card ${healthStatus.binary ? 'health-status-card--healthy' : 'health-status-card--unhealthy'}`}>
                <div className="health-status-content">
                  <div className={`health-status-icon ${healthStatus.binary ? 'health-status-icon--healthy' : 'health-status-icon--unhealthy'}`}>
                    {healthStatus.binary ? <FiCheckCircle /> : <FiAlertTriangle />}
                  </div>
                  <div className="health-status-info">
                    <h3 className="health-status-title">
                      {healthStatus.binary ? 'Plant Appears Healthy' : 'Health Issues Detected'}
                    </h3>
                    <p className="health-status-probability">
                      Confidence: {(healthStatus.probability * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </Card>

              {/* Disease Results */}
              {diseases.length > 0 && (
                <div className="diseases-section">
                  <h3 className="diseases-title">Detected Issues ({diseases.length})</h3>
                  {diseases.map((disease, index) => (
                    <Card key={index} className="disease-card">
                      <div className="disease-header">
                        <div className="disease-name-section">
                          <h4 className="disease-name">{disease.name}</h4>
                          {disease.details?.local_name && (
                            <p className="disease-local-name">{disease.details.local_name}</p>
                          )}
                        </div>
                        <div className="disease-probability">
                          <span
                            className="probability-badge"
                            style={{ backgroundColor: getProbabilityColor(disease.probability) }}
                          >
                            {getProbabilityLabel(disease.probability)} - {(disease.probability * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>

                      <div className="probability-bar-container">
                        <div
                          className="probability-bar"
                          style={{
                            width: `${disease.probability * 100}%`,
                            backgroundColor: getProbabilityColor(disease.probability),
                          }}
                        ></div>
                      </div>

                      {disease.details?.description && (
                        <div className="disease-detail-section">
                          <h5 className="detail-label">Description</h5>
                          <p className="detail-text">{disease.details.description}</p>
                        </div>
                      )}

                      {disease.details?.cause && (
                        <div className="disease-detail-section">
                          <h5 className="detail-label">Cause</h5>
                          <p className="detail-text">{disease.details.cause}</p>
                        </div>
                      )}

                      {disease.details?.treatment && (
                        <div className="disease-detail-section">
                          <h5 className="detail-label">Treatment</h5>
                          {typeof disease.details.treatment === 'object' ? (
                            <div className="treatment-sections">
                              {disease.details.treatment.biological && disease.details.treatment.biological.length > 0 && (
                                <div className="treatment-group">
                                  <h6 className="treatment-type">Biological Treatment</h6>
                                  <ul className="treatment-list">
                                    {disease.details.treatment.biological.map((item, i) => (
                                      <li key={i}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {disease.details.treatment.chemical && disease.details.treatment.chemical.length > 0 && (
                                <div className="treatment-group">
                                  <h6 className="treatment-type">Chemical Treatment</h6>
                                  <ul className="treatment-list">
                                    {disease.details.treatment.chemical.map((item, i) => (
                                      <li key={i}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {disease.details.treatment.prevention && disease.details.treatment.prevention.length > 0 && (
                                <div className="treatment-group">
                                  <h6 className="treatment-type">Prevention</h6>
                                  <ul className="treatment-list">
                                    {disease.details.treatment.prevention.map((item, i) => (
                                      <li key={i}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ) : (
                            <p className="detail-text">{disease.details.treatment}</p>
                          )}
                        </div>
                      )}

                      {disease.similar_images && disease.similar_images.length > 0 && (
                        <div className="disease-detail-section">
                          <h5 className="detail-label">Similar Cases</h5>
                          <div className="similar-images-grid">
                            {disease.similar_images.slice(0, 3).map((img, i) => (
                              <div key={i} className="similar-image-item">
                                <img src={img.url} alt={`Similar case ${i + 1}`} className="similar-image" />
                                {img.similarity && (
                                  <span className="similarity-badge">
                                    {(img.similarity * 100).toFixed(0)}% match
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              )}

              {/* No issues found */}
              {healthStatus.binary && diseases.length === 0 && (
                <Card className="no-issues-card">
                  <div className="no-issues-content">
                    <FiCheckCircle className="no-issues-icon" />
                    <h3>No Diseases or Pests Detected</h3>
                    <p>Your plant appears to be healthy! Keep up the good care.</p>
                  </div>
                </Card>
              )}
            </>
          )}

          {/* Placeholder when no analysis */}
          {!result && !loading && !error && (
            <Card className="placeholder-card">
              <div className="placeholder-content">
                <FiSearch className="placeholder-icon" />
                <h3>Ready to Analyze</h3>
                <p>Upload a plant image and click "Detect Disease" to get started</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PestDetection;
