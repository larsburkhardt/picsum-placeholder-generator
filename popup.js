document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('imageForm');
    const resultsContainer = document.getElementById('results');
    const errorContainer = document.getElementById('error');
    const downloadSection = document.getElementById('downloadSection');
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    const generateBtn = form.querySelector('.generate-btn');
    const btnText = generateBtn.querySelector('.btn-text');
    const btnLoader = generateBtn.querySelector('.btn-loader');

    let generatedImages = []; // Store generated images for download

    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Clear previous results and errors
        clearResults();
        hideError();
        hideDownloadSection();
        
        // Get form data
        const formData = new FormData(form);
        const imageType = formData.get('imageType');
        const width = parseInt(formData.get('width'));
        const height = parseInt(formData.get('height'));
        const count = parseInt(formData.get('count'));
        
        // Validate input
        if (!validateInput(width, height, count)) {
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        try {
            // Generate images
            await generateImages(imageType, width, height, count);
            
            // Show download section if images were generated
            if (generatedImages.length > 0) {
                showDownloadSection();
            }
        } catch (error) {
            showError('Fehler beim Generieren der Bilder: ' + error.message);
        } finally {
            setLoadingState(false);
        }
    });

    // Download all images as ZIP
    downloadAllBtn.addEventListener('click', async function() {
        if (generatedImages.length === 0) return;
        
        try {
            if (generatedImages.length === 1) {
                // Single image - direct download
                downloadSingleImage(generatedImages[0]);
            } else {
                // Multiple images - ZIP download
                await downloadAsZip();
            }
        } catch (error) {
            showError('Fehler beim Herunterladen: ' + error.message);
        }
    });

    // Input validation
    function validateInput(width, height, count) {
        if (width < 1 || width > 5000) {
            showError('Breite muss zwischen 1 und 5000 Pixeln liegen.');
            return false;
        }
        
        if (height < 1 || height > 5000) {
            showError('Höhe muss zwischen 1 und 5000 Pixeln liegen.');
            return false;
        }
        
        if (count < 1 || count > 20) {
            showError('Anzahl der Bilder muss zwischen 1 und 20 liegen.');
            return false;
        }
        
        return true;
    }

    // Generate images from Picsum API
    async function generateImages(imageType, width, height, count) {
        generatedImages = []; // Reset array
        
        for (let i = 0; i < count; i++) {
            try {
                const imageUrl = buildImageUrl(imageType, width, height);
                const imageData = await fetchImage(imageUrl);
                const imageInfo = {
                    url: imageUrl,
                    blob: imageData.blob,
                    actualUrl: imageData.actualUrl,
                    filename: `picsum_${imageType}_${width}x${height}_${i + 1}.jpg`,
                    width: width,
                    height: height,
                    type: imageType
                };
                generatedImages.push(imageInfo);
            } catch (error) {
                console.error(`Fehler beim Laden von Bild ${i + 1}:`, error);
                showError(`Fehler beim Laden von Bild ${i + 1}: ${error.message}`);
            }
        }
        
        if (generatedImages.length > 0) {
            displayImages(generatedImages);
        }
    }

    // Build Picsum API URL
    function buildImageUrl(imageType, width, height) {
        const baseUrl = 'https://picsum.photos';
        const randomSeed = Math.floor(Math.random() * 10000);
        
        if (imageType === 'grayscale') {
            return `${baseUrl}/${width}/${height}?grayscale&random=${randomSeed}`;
        } else {
            return `${baseUrl}/${width}/${height}?random=${randomSeed}`;
        }
    }

    // Fetch image from API
    async function fetchImage(url) {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const blob = await response.blob();
        return {
            blob: blob,
            actualUrl: response.url
        };
    }

    // Display generated images
    function displayImages(images) {
        images.forEach((imageData, index) => {
            const imageItem = createImageElement(imageData, index);
            resultsContainer.appendChild(imageItem);
        });
    }

    // Create image element
    function createImageElement(imageData, index) {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-item';
        
        const img = document.createElement('img');
        img.src = URL.createObjectURL(imageData.blob);
        img.alt = `Picsum Placeholder ${index + 1}`;
        img.loading = 'lazy';
        
        const imageInfo = document.createElement('div');
        imageInfo.className = 'image-info';
        
        const infoRow = document.createElement('div');
        infoRow.className = 'image-info-row';
        
        const imageDetails = document.createElement('div');
        imageDetails.className = 'image-details';
        
        const sizeInfo = document.createElement('p');
        sizeInfo.textContent = `Bild ${index + 1}: ${imageData.width} × ${imageData.height} px`;
        
        const urlInfo = document.createElement('div');
        urlInfo.className = 'image-url';
        urlInfo.textContent = imageData.url;
        urlInfo.title = 'Klicken zum Kopieren';
        
        // Copy URL to clipboard on click
        urlInfo.addEventListener('click', async function() {
            try {
                await navigator.clipboard.writeText(imageData.url);
                urlInfo.textContent = 'URL kopiert!';
                setTimeout(() => {
                    urlInfo.textContent = imageData.url;
                }, 2000);
            } catch (error) {
                console.error('Fehler beim Kopieren der URL:', error);
            }
        });
        
        // Download button for individual image
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'download-btn';
        downloadBtn.innerHTML = '<span>💾</span> Download';
        downloadBtn.addEventListener('click', () => downloadSingleImage(imageData));
        
        imageDetails.appendChild(sizeInfo);
        imageDetails.appendChild(urlInfo);
        
        infoRow.appendChild(imageDetails);
        infoRow.appendChild(downloadBtn);
        
        imageInfo.appendChild(infoRow);
        
        imageItem.appendChild(img);
        imageItem.appendChild(imageInfo);
        
        return imageItem;
    }

    // Download single image
    function downloadSingleImage(imageData) {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(imageData.blob);
        link.download = imageData.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    // Download multiple images as ZIP
    async function downloadAsZip() {
        // Simple ZIP implementation using JSZip-like functionality
        // For a real extension, you'd want to include JSZip library
        // Here we'll create a simple archive format
        
        try {
            const zip = await createZipFile();
            const link = document.createElement('a');
            link.href = URL.createObjectURL(zip);
            link.download = `picsum_images_${new Date().toISOString().slice(0, 10)}.zip`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        } catch (error) {
            // Fallback: download images individually
            showError('ZIP-Download nicht verfügbar. Lade Bilder einzeln herunter...');
            generatedImages.forEach(imageData => {
                setTimeout(() => downloadSingleImage(imageData), 100);
            });
        }
    }

    // Create ZIP file using JSZip
    async function createZipFile() {
        const zip = new JSZip();
        
        // Add each image to the ZIP
        for (let i = 0; i < generatedImages.length; i++) {
            const imageData = generatedImages[i];
            zip.file(imageData.filename, imageData.blob);
        }
        
        // Generate ZIP file
        const zipBlob = await zip.generateAsync({
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: {
                level: 6
            }
        });
        
        return zipBlob;
    }

    // Show/hide download section
    function showDownloadSection() {
        downloadSection.style.display = 'block';
        
        // Update button text based on number of images
        const downloadText = generatedImages.length === 1 
            ? 'Bild herunterladen' 
            : `Alle ${generatedImages.length} Bilder als ZIP herunterladen`;
        
        downloadAllBtn.querySelector('.download-icon').textContent = 
            generatedImages.length === 1 ? '💾' : '📦';
        downloadAllBtn.childNodes[2].textContent = downloadText;
    }

    function hideDownloadSection() {
        downloadSection.style.display = 'none';
    }

    // Loading state management
    function setLoadingState(isLoading) {
        generateBtn.disabled = isLoading;
        
        if (isLoading) {
            btnText.style.display = 'none';
            btnLoader.style.display = 'inline-block';
        } else {
            btnText.style.display = 'inline-block';
            btnLoader.style.display = 'none';
        }
    }

    // Error handling
    function showError(message) {
        errorContainer.textContent = message;
        errorContainer.style.display = 'block';
    }

    function hideError() {
        errorContainer.style.display = 'none';
    }

    // Clear results
    function clearResults() {
        resultsContainer.innerHTML = '';
        generatedImages = [];
    }

    // Add input event listeners for real-time validation
    const numberInputs = form.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            hideError();
        });
    });

    // Initialize with empty state message
    function showEmptyState() {
        if (resultsContainer.children.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21,15 16,10 5,21"/>
                </svg>
                <p>Klicke auf "Bilder generieren", um loszulegen</p>
            `;
            resultsContainer.appendChild(emptyState);
        }
    }

    // Show initial empty state
    showEmptyState();
});

