import { getDatabase, ref, get, update } from './firebase.js';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function initExport(userId) {
    const exportBtn = document.getElementById('exportBtn');
    if (!exportBtn) return;

    exportBtn.addEventListener('click', async () => {
        try {
            // Check last export time
            const db = getDatabase();
            const userRef = ref(db, `users/${userId}`);
            const snapshot = await get(userRef);
            
            if (snapshot.exists()) {
                const userData = snapshot.val();
                const lastExport = userData.lastExport || 0;
                const now = Date.now();
                const timeSinceLastExport = now - lastExport;

                if (timeSinceLastExport < WEEK_MS) {
                    const daysLeft = Math.ceil((WEEK_MS - timeSinceLastExport) / (24 * 60 * 60 * 1000));
                    alert(`Anda hanya bisa export 1x per 7 hari. Silakan coba lagi dalam ${daysLeft} hari.`);
                    return;
                }
            }

            // Show export options
            const format = confirm('Pilih format:\nOK = PNG\nCancel = PDF') ? 'png' : 'pdf';
            
            await exportTemplate(format, userId);
        } catch (error) {
            console.error('Export error:', error);
            alert('Error saat export: ' + error.message);
        }
    });
}

async function exportTemplate(format, userId) {
    const preview = document.getElementById('templatePreview');
    if (!preview) return;

    // html2canvas and jsPDF should be loaded in editor.html
    // Wait a bit if they're still loading
    if (typeof html2canvas === 'undefined') {
        await new Promise(resolve => setTimeout(resolve, 500));
        if (typeof html2canvas === 'undefined') {
            throw new Error('html2canvas not loaded');
        }
    }
    if (format === 'pdf' && !window.jspdf) {
        await new Promise(resolve => setTimeout(resolve, 500));
        if (!window.jspdf) {
            throw new Error('jsPDF not loaded');
        }
    }

    // Create a clone of the preview to add watermark
    const clone = preview.cloneNode(true);
    clone.style.position = 'absolute';
    clone.style.left = '-9999px';
    document.body.appendChild(clone);

    // Add watermark
    const watermark = document.createElement('div');
    watermark.textContent = 'Emydn Group – Tools Free Export';
    watermark.style.position = 'absolute';
    watermark.style.bottom = '20px';
    watermark.style.left = '50%';
    watermark.style.transform = 'translateX(-50%)';
    watermark.style.color = '#A3001B';
    watermark.style.fontSize = '14px';
    watermark.style.fontWeight = 'bold';
    watermark.style.opacity = '0.7';
    watermark.style.pointerEvents = 'none';
    watermark.style.zIndex = '9999';
    clone.appendChild(watermark);

    try {
        const canvas = await html2canvas(clone, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });

        document.body.removeChild(clone);

        if (format === 'png') {
            // Export as PNG
            const link = document.createElement('a');
            link.download = `emydn-template-${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } else {
            // Export as PDF
            const imgData = canvas.toDataURL('image/png');
            // jsPDF from CDN is available as window.jspdf.jsPDF
            const { jsPDF } = window.jspdf || {};
            if (!jsPDF) {
                throw new Error('jsPDF not loaded');
            }
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`emydn-template-${Date.now()}.pdf`);
        }

        // Update last export time
        const db = getDatabase();
        const userRef = ref(db, `users/${userId}`);
        await update(userRef, {
            lastExport: Date.now()
        });

        alert('Export berhasil!');
    } catch (error) {
        if (document.body.contains(clone)) {
            document.body.removeChild(clone);
        }
        throw error;
    }
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

