document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const qrContentInput = document.getElementById('qr-content');
    const qrSizeInput = document.getElementById('qr-size');
    const sizeValue = document.getElementById('size-value');
    const qrColorInput = document.getElementById('qr-color');
    const qrBgColorInput = document.getElementById('qr-bgcolor');
    const qrErrorInput = document.getElementById('qr-error');
    const qrMarginInput = document.getElementById('qr-margin');
    const marginValue = document.getElementById('margin-value');
    const qrShapeInput = document.getElementById('qr-shape');
    const qrLogoInput = document.getElementById('qr-logo');
    const logoPreview = document.getElementById('logo-preview');
    const logoSizeInput = document.getElementById('logo-size');
    const logoSizeValue = document.getElementById('logo-size-value');
    const logoControls = document.querySelector('.logo-controls');
    const generateBtn = document.getElementById('generate-btn');
    const qrCodeContainer = document.getElementById('qr-code');
    const downloadPngBtn = document.getElementById('download-png');
    const downloadSvgBtn = document.getElementById('download-svg');
    const downloadJpgBtn = document.getElementById('download-jpg');
    const detailSize = document.getElementById('detail-size');
    const detailLength = document.getElementById('detail-length');
    const detailError = document.getElementById('detail-error');

    // QR Code instance
    const qrCode = new QRCodeStyling({
        width: 300,
        height: 300,
        data: qrContentInput.value,
        margin: parseInt(qrMarginInput.value),
        qrOptions: {
            typeNumber: 0,
            mode: 'Byte',
            errorCorrectionLevel: qrErrorInput.value
        },
        imageOptions: {
            hideBackgroundDots: true,
            imageSize: 0.3,
            margin: 5
        },
        dotsOptions: {
            color: qrColorInput.value,
            type: qrShapeInput.value
        },
        backgroundOptions: {
            color: qrBgColorInput.value
        }
    });

    // Initialize QR code
    qrCode.append(qrCodeContainer);

    // Event Listeners
    qrSizeInput.addEventListener('input', updateSizeValue);
    qrMarginInput.addEventListener('input', updateMarginValue);
    logoSizeInput.addEventListener('input', updateLogoSizeValue);
    generateBtn.addEventListener('click', generateQRCode);
    downloadPngBtn.addEventListener('click', downloadPNG);
    downloadSvgBtn.addEventListener('click', downloadSVG);
    downloadJpgBtn.addEventListener('click', downloadJPG);
    qrLogoInput.addEventListener('change', handleLogoUpload);

    // Update functions
    function updateSizeValue() {
        sizeValue.textContent = `${qrSizeInput.value}px`;
    }

    function updateMarginValue() {
        marginValue.textContent = qrMarginInput.value;
    }

    function updateLogoSizeValue() {
        logoSizeValue.textContent = `${logoSizeInput.value}%`;
    }

    function handleLogoUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = document.createElement('img');
                img.src = event.target.result;
                logoPreview.innerHTML = '';
                logoPreview.appendChild(img);
                logoControls.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            logoPreview.innerHTML = '<span>No image selected</span>';
            logoControls.style.display = 'none';
        }
    }

    // Modified generateQRCode function
    function generateQRCode() {
        const options = {
            width: parseInt(qrSizeInput.value),
            height: parseInt(qrSizeInput.value),
            data: qrContentInput.value,
            margin: parseInt(qrMarginInput.value),
            qrOptions: {
                errorCorrectionLevel: qrErrorInput.value
            },
            dotsOptions: {
                color: qrColorInput.value,
                type: qrShapeInput.value
            },
            backgroundOptions: {
                color: qrBgColorInput.value
            }
        };

        // Add logo if uploaded - modified this section
        if (qrLogoInput.files && qrLogoInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                options.image = event.target.result;
                options.imageOptions = {
                    hideBackgroundDots: true,
                    imageSize: logoSizeInput.value / 100,
                    margin: 5
                };
                qrCode.update(options);
                updateQRDetails();
            };
            reader.readAsDataURL(qrLogoInput.files[0]);
        } else {
            qrCode.update(options);
            updateQRDetails();
        }
    }

    // Download functions
    function downloadPNG() {
        qrCode.download({
            name: 'qr-code',
            extension: 'png'
        });
    }

    function downloadSVG() {
        qrCode.download({
            name: 'qr-code',
            extension: 'svg'
        });
    }

    function downloadJPG() {
        // Create a temporary canvas to convert to JPG
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const qrCanvas = qrCodeContainer.querySelector('canvas');
        
        canvas.width = qrCanvas.width;
        canvas.height = qrCanvas.height;
        
        // Fill with white background (JPG doesn't support transparency)
        ctx.fillStyle = qrBgColorInput.value;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(qrCanvas, 0, 0);
        
        // Download
        const link = document.createElement('a');
        link.download = 'qr-code.jpg';
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
    }

    // Update QR Code details
    function updateQRDetails() {
        detailSize.textContent = `${qrSizeInput.value} × ${qrSizeInput.value} px`;
        detailLength.textContent = `${qrContentInput.value.length} characters`;
        
        let errorText = '';
        switch(qrErrorInput.value) {
            case 'L': errorText = 'Low (7%)'; break;
            case 'M': errorText = 'Medium (15%)'; break;
            case 'Q': errorText = 'Quartile (25%)'; break;
            case 'H': errorText = 'High (30%)'; break;
        }
        detailError.textContent = errorText;
    }

    // Initialize values
    updateSizeValue();
    updateMarginValue();
    updateLogoSizeValue();
});