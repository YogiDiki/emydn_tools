let selectedElement = null;
let isEditMode = false;
let fieldMap = {};

export function setEditMode(mode) {
    isEditMode = mode;
    const preview = document.getElementById('templatePreview');
    if (!preview) return;
    
    if (mode) {
        preview.querySelectorAll('[data-field]').forEach(el => {
            if (el.tagName === 'P' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4' || el.tagName === 'SPAN' || el.tagName === 'DIV' || el.tagName === 'LI') {
                el.classList.add('editable');
                el.style.cursor = 'move';
            }
        });
        setupInteract();
    } else {
        preview.querySelectorAll('.editable').forEach(el => {
            el.classList.remove('editable', 'selected');
            el.style.cursor = '';
        });
    }
}

export async function initEditor(templateId) {
    const preview = document.getElementById('templatePreview');
    const formContainer = document.getElementById('formContainer');
    
    if (!preview || !formContainer) return;

    try {
        // Load template HTML
        const response = await fetch(`templates/${templateId}.html`);
        if (!response.ok) {
            throw new Error('Template not found');
        }
        
        const html = await response.text();
        preview.innerHTML = html;

        // Find all elements with data-field attribute
        const fields = preview.querySelectorAll('[data-field]');
        fieldMap = {};

        fields.forEach(field => {
            const fieldName = field.getAttribute('data-field');
            if (!fieldMap[fieldName]) {
                fieldMap[fieldName] = [];
            }
            fieldMap[fieldName].push(field);
        });

        // Generate form
        formContainer.innerHTML = '';
        Object.keys(fieldMap).forEach(fieldName => {
            const label = document.createElement('label');
            label.className = 'block text-sm font-medium text-gray-700 mb-2';
            label.textContent = fieldName.charAt(0).toUpperCase() + fieldName.slice(1).replace(/-/g, ' ');

            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'w-full px-3 py-2 border border-gray-300 rounded-lg mb-4';
            input.placeholder = `Masukkan ${fieldName}`;
            input.dataset.field = fieldName;

            input.addEventListener('input', (e) => {
                const value = e.target.value;
                fieldMap[fieldName].forEach(el => {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.value = value;
                    } else {
                        el.textContent = value;
                    }
                });
            });

            formContainer.appendChild(label);
            formContainer.appendChild(input);
        });

        // Initialize interact.js for drag and resize
        setupInteract();
    } catch (error) {
        console.error('Error loading template:', error);
        preview.innerHTML = `<div class="text-center text-red-600 p-8">Error: ${error.message}</div>`;
    }
}

function setupInteract() {
    if (typeof interact === 'undefined') {
        console.error('interact.js not loaded');
        return;
    }

    const preview = document.getElementById('templatePreview');
    if (!preview) return;

    // Make all editable elements draggable
    interact('.editable').draggable({
        listeners: {
            start(event) {
                event.target.classList.add('selected');
                selectedElement = event.target;
                updateEditorControls(event.target);
            },
            move(event) {
                const target = event.target;
                const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
                const y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

                target.style.transform = `translate(${x}px, ${y}px)`;
                target.setAttribute('data-x', x);
                target.setAttribute('data-y', y);
            },
            end(event) {
                // Keep selected
            }
        },
        modifiers: [
            interact.modifiers.restrictRect({
                restriction: 'parent',
                endOnly: true
            })
        ]
    });

    // Make elements resizable
    interact('.editable').resizable({
        edges: { left: true, right: true, top: true, bottom: true },
        listeners: {
            move(event) {
                const target = event.target;
                let x = (parseFloat(target.getAttribute('data-x')) || 0);
                let y = (parseFloat(target.getAttribute('data-y')) || 0);

                target.style.width = event.rect.width + 'px';
                target.style.height = event.rect.height + 'px';

                x += event.deltaRect.left;
                y += event.deltaRect.top;

                target.style.transform = `translate(${x}px, ${y}px)`;
                target.setAttribute('data-x', x);
                target.setAttribute('data-y', y);
            }
        },
        modifiers: [
            interact.modifiers.restrictSize({
                min: { width: 50, height: 30 }
            })
        ]
    });

        // Make text elements contenteditable and editable
        preview.querySelectorAll('[data-field]').forEach(el => {
            if (el.tagName === 'P' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4' || el.tagName === 'SPAN' || el.tagName === 'DIV' || el.tagName === 'LI') {
                el.contentEditable = 'true';
                
                el.addEventListener('click', (e) => {
                    if (isEditMode) {
                        e.stopPropagation();
                        // Remove previous selection
                        preview.querySelectorAll('.selected').forEach(sel => {
                            sel.classList.remove('selected');
                        });
                        selectedElement = el;
                        el.classList.add('selected');
                        updateEditorControls(el);
                    }
                });

                el.addEventListener('blur', () => {
                    // Save changes
                });
            }
        });

    // Click outside to deselect
    preview.addEventListener('click', (e) => {
        if (!e.target.closest('.editable')) {
            preview.querySelectorAll('.selected').forEach(el => {
                el.classList.remove('selected');
            });
            selectedElement = null;
            document.getElementById('editorControls').classList.add('hidden');
        }
    });

    // Editor controls
    setupEditorControls();
}

function setupEditorControls() {
    const fontFamily = document.getElementById('fontFamily');
    const fontSize = document.getElementById('fontSize');
    const textColor = document.getElementById('textColor');
    const bgColor = document.getElementById('bgColor');
    const deleteBtn = document.getElementById('deleteElement');

    if (fontFamily) {
        fontFamily.addEventListener('change', (e) => {
            if (selectedElement) {
                selectedElement.style.fontFamily = e.target.value;
            }
        });
    }

    if (fontSize) {
        fontSize.addEventListener('input', (e) => {
            if (selectedElement) {
                selectedElement.style.fontSize = e.target.value + 'px';
            }
        });
    }

    if (textColor) {
        textColor.addEventListener('input', (e) => {
            if (selectedElement) {
                selectedElement.style.color = e.target.value;
            }
        });
    }

    if (bgColor) {
        bgColor.addEventListener('input', (e) => {
            if (selectedElement) {
                selectedElement.style.backgroundColor = e.target.value;
            }
        });
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (selectedElement && confirm('Hapus elemen ini?')) {
                selectedElement.remove();
                selectedElement = null;
                document.getElementById('editorControls').classList.add('hidden');
            }
        });
    }
}

function updateEditorControls(element) {
    const fontFamily = document.getElementById('fontFamily');
    const fontSize = document.getElementById('fontSize');
    const textColor = document.getElementById('textColor');
    const bgColor = document.getElementById('bgColor');

    if (fontFamily && element.style.fontFamily) {
        fontFamily.value = element.style.fontFamily;
    }
    if (fontSize && element.style.fontSize) {
        fontSize.value = parseInt(element.style.fontSize) || 16;
    }
    if (textColor && element.style.color) {
        textColor.value = rgbToHex(element.style.color) || '#000000';
    }
    if (bgColor && element.style.backgroundColor) {
        bgColor.value = rgbToHex(element.style.backgroundColor) || '#ffffff';
    }

    document.getElementById('editorControls').classList.remove('hidden');
}

function rgbToHex(rgb) {
    if (!rgb) return null;
    if (rgb.startsWith('#')) return rgb;
    
    const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    if (!match) return null;
    
    return '#' + [1, 2, 3].map(i => {
        const hex = parseInt(match[i]).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

// Export for external use
export { selectedElement, isEditMode };

