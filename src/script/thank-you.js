export default class AppModal {
    constructor() {
        this.isInitialized = false;
        this.queue = [];
        this.isOpen = false;
    }

    initDOM() {
        if (this.isInitialized) return;

        const style = document.createElement('style');
        style.textContent = `
            #app-modal-overlay {
                position: fixed; inset: 0; 
                background: var(--bs-backdrop-bg, rgba(0, 0, 0, 0.5)); 
                display: flex; align-items: center; justify-content: center;
                z-index: 99999; opacity: 0; pointer-events: none; 
                transition: all 0.3s ease; backdrop-filter: blur(4px);
            }
            #app-modal-overlay.active { opacity: 1; pointer-events: all; }
            #app-modal-box {
                background: var(--bs-surface-bg, var(--bs-body-bg)); 
                border: 1px solid var(--bs-border-color-translucent);
                border-radius: 12px; padding: 30px 20px; 
                max-width: 400px; width: 90%; text-align: center;
                transform: translateY(-30px); transition: transform 0.3s ease;
                box-shadow: var(--bs-box-shadow-lg);
            }
            #app-modal-overlay.active #app-modal-box { transform: translateY(0); }
            .modal-icon { 
                width: 60px; height: 60px; border-radius: 50%; display: flex; 
                align-items: center; justify-content: center; margin: 0 auto 15px; 
                font-size: 32px; font-weight: bold;
            }
            .modal-success .modal-icon { background: var(--bs-secondary-bg); color: #4CAF50; }
            .modal-error .modal-icon { background: var(--bs-secondary-bg); color: #F44336; }
            #app-modal-title { 
                font-size: 22px; margin: 0 0 10px; 
                color: var(--bs-body-color); 
                font-family: "Montserrat", sans-serif; font-weight: 600; 
            }
            #app-modal-text { 
                font-size: 15px; 
                color: var(--bs-secondary-color); 
                margin: 0 0 25px; line-height: 1.5; 
                font-family: "Montserrat", sans-serif; 
            }
            
            #app-modal-btn { 
                background: var(--bs-body-color); 
                color: var(--bs-body-bg); 
                border: none; padding: 12px 30px; 
                border-radius: 8px; cursor: pointer; font-size: 15px; transition: 0.2s;
                font-family: "Montserrat", sans-serif; font-weight: 600;
            }
            
            .modal-success #app-modal-btn { background: #4CAF50; color: #fff; }
            .modal-success #app-modal-btn:hover { background: #43A047; }
            
            .modal-error #app-modal-btn { background: #F44336; color: #fff; }
            .modal-error #app-modal-btn:hover { background: #E53935; }
        `;
        document.head.appendChild(style);

        const overlay = document.createElement('div');
        overlay.id = 'app-modal-overlay';
        overlay.innerHTML = `
            <div id="app-modal-box">
                <div id="app-modal-icon" class="modal-icon"></div>
                <h3 id="app-modal-title"></h3>
                <p id="app-modal-text"></p>
                <button id="app-modal-btn">Tamam</button>
            </div>
        `;
        document.body.appendChild(overlay);

        this.overlayEl = overlay;
        this.boxEl = document.getElementById('app-modal-box');
        this.iconEl = document.getElementById('app-modal-icon');
        this.titleEl = document.getElementById('app-modal-title');
        this.textEl = document.getElementById('app-modal-text');
        this.btnEl = document.getElementById('app-modal-btn');

        this.btnEl.addEventListener('click', () => this.close());
        this.overlayEl.addEventListener('click', (e) => {
            if (e.target === this.overlayEl) this.close();
        });

        this.isInitialized = true;
    }

    show({ type = 'success', title = '', message = '', buttonText = 'Tamam' }) {
        this.initDOM();
        this.queue.push({ type, title, message, buttonText });
        if (!this.isOpen) {
            this.processQueue();
        }
    }

    processQueue() {
        if (this.queue.length === 0) return;

        this.isOpen = true;
        const currentModal = this.queue.shift();

        this.titleEl.textContent = currentModal.title;
        this.textEl.textContent = currentModal.message;
        this.btnEl.textContent = currentModal.buttonText;

        this.boxEl.className = `modal-${currentModal.type}`;
        this.iconEl.innerHTML = currentModal.type === 'success' ? '✓' : '✕';

        this.overlayEl.classList.add('active');
    }

    close() {
        if (this.overlayEl) {
            this.overlayEl.classList.remove('active');
            this.isOpen = false;

            setTimeout(() => {
                this.processQueue();
            }, 300);
        }
    }
}