class AITextSummarizer {
    constructor() {
        this.currentSummary = '';
        this.isProcessing = false;
        this.initializeElements();
        this.setupSampleTexts();
        this.bindEvents();
        this.initializeAnimations();
        this.updateStats();
        console.log('AI Text Summarizer initialized with enhanced animations');
    }

    initializeElements() {
        // Input elements
        this.inputText = document.getElementById('inputText');
        this.charCount = document.getElementById('charCount');
        this.wordCount = document.getElementById('wordCount');
        this.clearInputBtn = document.getElementById('clearInput');
        this.loadSampleBtn = document.getElementById('loadSample');
        this.fileInput = document.getElementById('fileInput');

        // Control elements
        this.summaryTypeRadios = document.querySelectorAll('input[name="summaryType"]');
        this.summaryLengthSlider = document.getElementById('summaryLength');
        this.lengthValue = document.getElementById('lengthValue');
        this.maxSentences = document.getElementById('maxSentences');
        this.focusKeywords = document.getElementById('focusKeywords');
        this.generateBtn = document.getElementById('generateSummary');
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');

        // Output elements
        this.summaryOutput = document.getElementById('summaryOutput');
        this.outputStats = document.getElementById('outputStats');
        this.outputControls = document.getElementById('outputControls');
        this.originalLength = document.getElementById('originalLength');
        this.summaryLengthStat = document.getElementById('summaryLengthStat');
        this.compressionRatio = document.getElementById('compressionRatio');
        this.copySummaryBtn = document.getElementById('copySummary');
        this.downloadSummaryBtn = document.getElementById('downloadSummary');
        this.clearOutputBtn = document.getElementById('clearOutput');
        this.statusMessages = document.getElementById('statusMessages');

        // Modal elements
        this.sampleModal = document.getElementById('sampleModal');
        this.closeSampleModal = document.getElementById('closeSampleModal');
        this.sampleBtns = document.querySelectorAll('.sample-btn');

        console.log('Elements initialized successfully', {
            inputText: !!this.inputText,
            charCount: !!this.charCount,
            wordCount: !!this.wordCount,
            slider: !!this.summaryLengthSlider,
            generateBtn: !!this.generateBtn
        });
    }

    setupSampleTexts() {
        this.sampleTexts = {
            news: `Comprehensive climate research conducted over the past decade reveals accelerating changes in global weather patterns, with significant implications for ecosystems, human societies, and economic systems worldwide. Temperature records continue to be broken annually, with the last ten years representing the warmest period in recorded history. Ocean temperatures are rising at alarming rates, contributing to coral bleaching events, marine ecosystem disruption, and accelerated ice sheet melting in polar regions. Sea level rise is occurring faster than previously predicted, threatening coastal communities and infrastructure across the globe. Extreme weather events, including hurricanes, droughts, floods, and wildfires, are becoming more frequent and intense, causing billions of dollars in damages and displacing millions of people. Arctic ice coverage has declined by over 13% per decade, creating feedback loops that accelerate warming trends. Precipitation patterns are shifting dramatically, with some regions experiencing increased flooding while others face prolonged droughts that threaten agricultural productivity and water security. Carbon dioxide levels in the atmosphere have reached concentrations not seen in over 3 million years, despite international efforts to reduce emissions. The research indicates that without immediate and substantial action to reduce greenhouse gas emissions, global temperatures could rise by 3-4 degrees Celsius by the end of the century, triggering catastrophic environmental changes. However, the studies also highlight promising developments in renewable energy technologies, energy storage solutions, and carbon capture methods. Wind and solar power costs have decreased dramatically, making clean energy economically competitive with fossil fuels in many regions. Electric vehicle adoption is accelerating, supported by improving battery technology and expanding charging infrastructure. Governments and corporations are implementing ambitious net-zero emission targets, though current commitments fall short of what scientists say is necessary to limit warming to 1.5 degrees Celsius. The research emphasizes that the next decade is critical for implementing transformative changes in energy systems, transportation, agriculture, and urban planning to mitigate the worst impacts of climate change and build resilient communities for the future.`,

            tech: `Artificial intelligence continues to revolutionize industries worldwide, with recent breakthroughs in natural language processing and machine learning capabilities reaching unprecedented levels. Major technology companies are investing billions in AI research, leading to innovations in autonomous systems, predictive analytics, and human-computer interaction. These advancements are transforming healthcare, finance, transportation, and education sectors. Recent developments in large language models have demonstrated remarkable abilities in text generation, code writing, and complex reasoning tasks. The integration of AI into everyday applications is accelerating, with smart assistants, recommendation systems, and automated decision-making becoming increasingly sophisticated. However, this rapid progress also raises important questions about data privacy, algorithmic bias, and the future of human employment. Researchers and policymakers are working to establish ethical frameworks and regulatory guidelines to ensure responsible AI development. The next decade promises even more transformative changes as AI capabilities continue to expand and mature.`,

            academic: `The global economy is experiencing significant shifts driven by technological innovation, changing consumer behaviors, and evolving market dynamics. Digital transformation has accelerated across all industries, with companies investing heavily in cloud computing, data analytics, and automation technologies. E-commerce platforms have seen unprecedented growth, fundamentally changing retail landscapes and consumer expectations. Supply chain resilience has become a critical focus for businesses worldwide, leading to diversification strategies and regional sourcing initiatives. Sustainable business practices are no longer optional but essential for long-term viability and competitive advantage. Environmental, social, and governance (ESG) factors are increasingly influencing investment decisions and corporate strategies. The rise of remote work has reshaped commercial real estate markets and urban planning considerations. Cryptocurrency and blockchain technologies are gaining mainstream adoption, challenging traditional financial systems and payment methods. Emerging markets are becoming increasingly important drivers of global growth, with rising middle classes and increasing purchasing power. International trade relationships continue to evolve, with new partnerships and agreements reshaping global commerce patterns. Companies that successfully adapt to these changing conditions are positioning themselves for sustainable growth and market leadership in the coming decades.`
        };
    }

    initializeAnimations() {
        // Trigger page load animations with stagger
        const animatedElements = document.querySelectorAll('.animate-on-load');
        animatedElements.forEach((element, index) => {
            const delay = element.dataset.delay || (index * 200);
            setTimeout(() => {
                element.style.animationPlayState = 'running';
            }, delay);
        });

        // Initialize counter animations
        this.animateCounters();
        
        // Setup intersection observer for scroll animations
        this.setupScrollAnimations();
    }

    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.glass-card').forEach(card => {
            observer.observe(card);
        });
    }

    animateCounters() {
        const animateValue = (element, start, end, duration) => {
            const range = end - start;
            const increment = range / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
                current += increment;
                element.textContent = Math.floor(current).toLocaleString();
                
                if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                    clearInterval(timer);
                    element.textContent = end.toLocaleString();
                }
            }, 16);
        };

        // Animate counters when they become visible
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = parseInt(entry.target.textContent.replace(/,/g, '')) || 0;
                        animateValue(entry.target, 0, target, 1000);
                        observer.unobserve(entry.target);
                    }
                });
            });
            observer.observe(counter);
        });
    }

    bindEvents() {
        console.log('Binding enhanced events...');
        
        // Input events with animations - FIXED
        if (this.inputText) {
            this.inputText.addEventListener('input', (e) => {
                console.log('Input event triggered', e.target.value.length);
                this.updateStats();
                this.addInputFeedback();
            });
            
            this.inputText.addEventListener('keyup', () => {
                this.updateStats();
            });
            
            this.inputText.addEventListener('focus', () => {
                console.log('Input focused');
                this.addFocusEffect();
            });
            
            this.inputText.addEventListener('blur', () => {
                console.log('Input blurred');
                this.removeFocusEffect();
            });
            
            this.inputText.addEventListener('paste', () => {
                setTimeout(() => {
                    this.updateStats();
                    this.showStatusMessage('Text pasted successfully! ✨', 'success');
                }, 50);
            });
        } else {
            console.error('Input text element not found!');
        }

        // Enhanced button interactions
        if (this.clearInputBtn) {
            this.clearInputBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Clear input clicked');
                this.clearInputWithAnimation();
            });
        }

        if (this.loadSampleBtn) {
            this.loadSampleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Load sample clicked');
                this.showSampleModalWithAnimation();
            });
        }

        if (this.fileInput) {
            this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        }

        // Enhanced slider with real-time feedback - FIXED
        if (this.summaryLengthSlider && this.lengthValue) {
            console.log('Setting up slider events');
            
            const updateSlider = (e) => {
                const value = e.target.value;
                console.log('Slider value changed:', value);
                this.lengthValue.textContent = value + '%';
                this.animateSliderFeedback(value);
            };
            
            // Multiple event types for better compatibility
            this.summaryLengthSlider.addEventListener('input', updateSlider);
            this.summaryLengthSlider.addEventListener('change', updateSlider);
            this.summaryLengthSlider.addEventListener('mousemove', updateSlider);
            
            // Set initial value
            this.lengthValue.textContent = this.summaryLengthSlider.value + '%';
            console.log('Initial slider value set:', this.summaryLengthSlider.value);
        } else {
            console.error('Slider elements not found!', {
                slider: !!this.summaryLengthSlider,
                valueDisplay: !!this.lengthValue
            });
        }

        // Enhanced generate button - FIXED
        if (this.generateBtn) {
            this.generateBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Generate button clicked');
                if (!this.isProcessing) {
                    this.generateSummaryWithAnimations();
                } else {
                    console.log('Already processing, ignoring click');
                }
            });
        } else {
            console.error('Generate button not found!');
        }

        // Output controls with animations
        if (this.copySummaryBtn) {
            this.copySummaryBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.copyToClipboardWithAnimation();
            });
        }

        if (this.downloadSummaryBtn) {
            this.downloadSummaryBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.downloadSummaryWithAnimation();
            });
        }

        if (this.clearOutputBtn) {
            this.clearOutputBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.clearOutputWithAnimation();
            });
        }

        // Enhanced modal interactions
        if (this.closeSampleModal) {
            this.closeSampleModal.addEventListener('click', (e) => {
                e.preventDefault();
                this.hideSampleModalWithAnimation();
            });
        }

        if (this.sampleModal) {
            this.sampleModal.addEventListener('click', (e) => {
                if (e.target === this.sampleModal || e.target.classList.contains('modal-backdrop')) {
                    this.hideSampleModalWithAnimation();
                }
            });
        }

        // Enhanced sample button interactions
        this.sampleBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const sampleType = e.currentTarget.dataset.sample;
                console.log('Sample button clicked:', sampleType);
                this.loadSampleTextWithAnimation(sampleType);
                this.hideSampleModalWithAnimation();
            });
        });

        // Enhanced keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter' && !this.isProcessing) {
                e.preventDefault();
                this.generateSummaryWithAnimations();
            }
            if (e.key === 'Escape' && this.sampleModal && !this.sampleModal.classList.contains('hidden')) {
                this.hideSampleModalWithAnimation();
            }
        });

        console.log('Enhanced events bound successfully');
    }

    addInputFeedback() {
        // Add subtle glow effect when typing
        if (this.inputText) {
            this.inputText.style.transform = 'scale(1.002)';
            setTimeout(() => {
                this.inputText.style.transform = '';
            }, 150);
        }
    }

    addFocusEffect() {
        const container = this.inputText?.closest('.textarea-container');
        if (container) {
            container.classList.add('focused');
        }
        if (this.inputText) {
            this.inputText.style.borderColor = '#00d4ff';
            this.inputText.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.3)';
        }
    }

    removeFocusEffect() {
        const container = this.inputText?.closest('.textarea-container');
        if (container) {
            container.classList.remove('focused');
        }
        if (this.inputText) {
            this.inputText.style.borderColor = '';
            this.inputText.style.boxShadow = '';
        }
    }

    animateSliderFeedback(value) {
        if (this.lengthValue) {
            this.lengthValue.style.transform = 'scale(1.1)';
            this.lengthValue.style.color = `hsl(${180 + (value * 2)}, 70%, 60%)`;
            setTimeout(() => {
                this.lengthValue.style.transform = '';
                this.lengthValue.style.color = '';
            }, 200);
        }
    }

    updateStats() {
        if (!this.inputText) {
            console.error('Input text element not found for stats update');
            return;
        }
        if (!this.charCount || !this.wordCount) {
            console.error('Counter elements not found', {
                charCount: !!this.charCount,
                wordCount: !!this.wordCount
            });
            return;
        }
        
        const text = this.inputText.value || '';
        const chars = text.length;
        const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

        console.log('Updating stats:', { chars, words });

        // Animate counter updates
        this.animateCounterChange(this.charCount, chars);
        this.animateCounterChange(this.wordCount, words);
    }

    animateCounterChange(element, newValue) {
        if (!element) return;
        
        const currentValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
        console.log('Animating counter change:', currentValue, '->', newValue);
        
        element.style.transform = 'scale(1.1)';
        element.style.color = '#00d4ff';
        
        setTimeout(() => {
            element.textContent = newValue.toLocaleString();
            element.style.transform = '';
            setTimeout(() => {
                element.style.color = '';
            }, 100);
        }, 150);
    }

    clearInputWithAnimation() {
        if (this.inputText) {
            // Animate clearing
            this.inputText.style.opacity = '0.5';
            this.inputText.style.transform = 'scale(0.98)';
            
            setTimeout(() => {
                this.inputText.value = '';
                this.updateStats();
                this.inputText.style.opacity = '';
                this.inputText.style.transform = '';
                this.inputText.focus();
                this.showStatusMessage('Input cleared successfully! ✨', 'success');
            }, 200);
        }
    }

    showSampleModalWithAnimation() {
        if (this.sampleModal) {
            this.sampleModal.classList.remove('hidden');
            // Trigger reflow for animation
            this.sampleModal.offsetHeight;
        }
    }

    hideSampleModalWithAnimation() {
        if (this.sampleModal) {
            const modalContent = this.sampleModal.querySelector('.glass-modal');
            if (modalContent) {
                modalContent.style.animation = 'modalExit 0.3s ease forwards';
                setTimeout(() => {
                    this.sampleModal.classList.add('hidden');
                    modalContent.style.animation = '';
                }, 300);
            }
        }
    }

    loadSampleTextWithAnimation(sampleType) {
        if (this.sampleTexts[sampleType] && this.inputText) {
            console.log('Loading sample text:', sampleType);
            
            // Animate text loading
            this.inputText.style.opacity = '0.3';
            this.inputText.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                this.inputText.value = this.sampleTexts[sampleType];
                this.updateStats();
                this.inputText.style.opacity = '';
                this.inputText.style.transform = '';
                
                const typeName = sampleType.charAt(0).toUpperCase() + sampleType.slice(1);
                this.showStatusMessage(`${typeName} sample loaded successfully! 🚀`, 'success');
            }, 300);
        }
    }

    async generateSummaryWithAnimations() {
        console.log('Starting AI summary generation with animations...');
        
        if (!this.inputText) {
            console.error('Input text element not found');
            this.showStatusMessage('Input element not found ❌', 'error');
            return;
        }
        
        const text = this.inputText.value.trim();
        console.log('Input text length:', text.length);
        
        // Enhanced validation with animations
        if (!text) {
            this.shakeElement(this.inputText);
            this.showStatusMessage('Please enter some text to summarize 📝', 'error');
            return;
        }

        if (text.length < 50) {
            this.shakeElement(this.inputText);
            this.showStatusMessage('Text should be at least 50 characters long for effective analysis 📊', 'error');
            return;
        }

        // Get settings
        const summaryTypeEl = document.querySelector('input[name="summaryType"]:checked');
        const summaryType = summaryTypeEl ? summaryTypeEl.value : 'extractive';
        const summaryPercent = this.summaryLengthSlider ? parseInt(this.summaryLengthSlider.value) : 30;
        const maxSents = this.maxSentences ? parseInt(this.maxSentences.value) : 5;
        const keywords = this.focusKeywords ? this.focusKeywords.value.trim() : '';

        console.log('AI Settings:', { summaryType, summaryPercent, maxSents, keywords });

        // Start enhanced processing animation
        this.startProcessingAnimation();
        this.showEnhancedProgress();

        try {
            let summary;
            if (summaryType === 'extractive') {
                summary = await this.extractiveSummarization(text, summaryPercent, maxSents, keywords);
            } else {
                summary = await this.abstractiveSummarization(text, summaryPercent, keywords);
            }

            console.log('Generated summary:', summary ? summary.substring(0, 100) + '...' : 'null');

            if (summary && summary.trim()) {
                await this.displaySummaryWithAnimations(summary, summaryType);
                this.updateOutputStatsWithAnimations(text, summary);
                this.showStatusMessage('AI Summary generated successfully! ✨🤖', 'success');
            } else {
                this.showStatusMessage('Failed to generate summary. Please try again 🔄', 'error');
            }

        } catch (error) {
            console.error('AI Summarization error:', error);
            this.showStatusMessage('An error occurred during AI processing. Please try again 🛠️', 'error');
        } finally {
            this.stopProcessingAnimation();
            this.hideEnhancedProgress();
        }
    }

    shakeElement(element) {
        if (!element) return;
        
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
        
        // Add shake keyframes if not exists
        if (!document.querySelector('#shake-keyframes')) {
            const style = document.createElement('style');
            style.id = 'shake-keyframes';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    startProcessingAnimation() {
        this.isProcessing = true;
        
        if (this.generateBtn) {
            const btnContent = this.generateBtn.querySelector('.btn-content');
            const spinner = this.generateBtn.querySelector('.loading-spinner');
            
            if (btnContent) {
                btnContent.style.opacity = '0.7';
                const btnText = btnContent.querySelector('.btn-text');
                if (btnText) btnText.textContent = 'AI Processing...';
            }
            
            if (spinner) {
                spinner.classList.remove('hidden');
            }
            
            this.generateBtn.disabled = true;
            this.generateBtn.style.transform = 'scale(0.98)';
        }
    }

    stopProcessingAnimation() {
        this.isProcessing = false;
        
        if (this.generateBtn) {
            const btnContent = this.generateBtn.querySelector('.btn-content');
            const spinner = this.generateBtn.querySelector('.loading-spinner');
            
            if (btnContent) {
                btnContent.style.opacity = '';
                const btnText = btnContent.querySelector('.btn-text');
                if (btnText) btnText.textContent = 'Generate AI Summary';
            }
            
            if (spinner) {
                spinner.classList.add('hidden');
            }
            
            this.generateBtn.disabled = false;
            this.generateBtn.style.transform = '';
        }
    }

    showEnhancedProgress() {
        if (this.progressContainer) {
            this.progressContainer.classList.remove('hidden');
            this.progressContainer.style.opacity = '0';
            this.progressContainer.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                this.progressContainer.style.opacity = '';
                this.progressContainer.style.transform = '';
            }, 100);
        }
    }

    hideEnhancedProgress() {
        if (this.progressContainer) {
            this.progressContainer.style.opacity = '0';
            this.progressContainer.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                this.progressContainer.classList.add('hidden');
                this.progressContainer.style.opacity = '';
                this.progressContainer.style.transform = '';
            }, 300);
        }
    }

    updateEnhancedProgress(percent, text) {
        if (this.progressFill) {
            this.progressFill.style.width = percent + '%';
        }
        if (this.progressText) {
            this.progressText.textContent = text;
            // Add typewriter effect to progress text
            this.progressText.style.opacity = '0';
            setTimeout(() => {
                this.progressText.style.opacity = '';
            }, 100);
        }
    }

    // Enhanced AI summarization methods (keeping the same logic but with better progress updates)
    async extractiveSummarization(text, summaryPercent, maxSents, keywords) {
        this.updateEnhancedProgress(10, '🧠 Analyzing text structure...');
        await this.delay(400);

        const sentences = this.splitIntoSentences(text);
        console.log(`Split into ${sentences.length} sentences`);
        
        if (sentences.length === 0) {
            throw new Error('No sentences found in text');
        }
        
        this.updateEnhancedProgress(30, '🎯 Calculating sentence importance...');
        await this.delay(600);

        const keywordList = keywords ? keywords.split(',').map(k => k.trim().toLowerCase()) : [];
        const scoredSentences = sentences.map((sentence, index) => ({
            sentence: sentence,
            index: index,
            score: this.calculateSentenceScore(sentence, sentences, index, keywordList)
        }));

        this.updateEnhancedProgress(60, '✨ Selecting best sentences...');
        await this.delay(500);

        const targetSentences = Math.min(maxSents, Math.max(1, Math.floor(sentences.length * summaryPercent / 100)));
        const topSentences = scoredSentences
            .sort((a, b) => b.score - a.score)
            .slice(0, targetSentences)
            .sort((a, b) => a.index - b.index);

        this.updateEnhancedProgress(90, '🔧 Finalizing AI summary...');
        await this.delay(300);

        const summary = topSentences.map(item => item.sentence).join(' ');
        console.log(`Created extractive AI summary with ${topSentences.length} sentences`);
        return summary;
    }

    async abstractiveSummarization(text, summaryPercent, keywords) {
        this.updateEnhancedProgress(10, '🤖 AI analyzing content...');
        await this.delay(500);

        const words = text.split(/\s+/);
        const originalLength = words.length;
        const targetLength = Math.max(20, Math.floor(originalLength * (summaryPercent / 100)));
        
        console.log(`AI target: ${targetLength} words (${summaryPercent}% of ${originalLength} words)`);

        const sentences = this.splitIntoSentences(text);
        const keyPhrases = this.extractKeyPhrases(text);
        const keywordList = keywords ? keywords.split(',').map(k => k.trim()) : [];

        this.updateEnhancedProgress(40, '🧬 Identifying key concepts...');
        await this.delay(600);

        const mainConcepts = this.identifyMainConcepts(text, keyPhrases, keywordList);

        this.updateEnhancedProgress(70, '✍️ AI generating new sentences...');
        await this.delay(700);

        const summary = this.generateAbstractiveSummary(text, mainConcepts, targetLength, keywordList);

        this.updateEnhancedProgress(90, '🎨 Polishing AI summary...');
        await this.delay(400);

        const actualLength = summary.split(' ').length;
        console.log(`Created AI abstractive summary: ${actualLength} words (target: ${targetLength})`);
        return summary;
    }

    async displaySummaryWithAnimations(summary, type) {
        if (!this.summaryOutput || !summary) {
            console.error('Cannot display summary - missing elements');
            return;
        }
        
        this.currentSummary = summary;
        
        // Clear with animation
        this.summaryOutput.style.opacity = '0';
        this.summaryOutput.style.transform = 'scale(0.95)';
        
        await this.delay(300);
        
        let displayHTML = '';
        if (type === 'extractive') {
            const sentences = summary.split(/(?<=[.!?])\s+/);
            displayHTML = '<div class="summary-content">';
            sentences.forEach((sentence, index) => {
                if (sentence.trim()) {
                    displayHTML += `<div class="sentence" style="animation-delay: ${index * 0.1}s">${sentence.trim()}</div>`;
                }
            });
            displayHTML += '</div>';
        } else {
            displayHTML = `<div class="summary-content"><div class="abstractive-text">${summary}</div></div>`;
        }

        this.summaryOutput.innerHTML = displayHTML;
        
        // Animate in
        this.summaryOutput.style.opacity = '';
        this.summaryOutput.style.transform = '';
        
        // Show controls with animation
        if (this.outputControls) {
            this.outputControls.classList.remove('hidden');
            this.outputControls.style.opacity = '0';
            this.outputControls.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                this.outputControls.style.opacity = '';
                this.outputControls.style.transform = '';
            }, 500);
        }
        
        console.log('AI Summary displayed with animations');
    }

    updateOutputStatsWithAnimations(originalText, summary) {
        const originalWords = originalText.trim().split(/\s+/).length;
        const summaryWords = summary.trim().split(/\s+/).length;
        const compression = Math.round((1 - summaryWords / originalWords) * 100);

        // Animate stats appearance
        if (this.outputStats) {
            this.outputStats.classList.remove('hidden');
            this.outputStats.style.opacity = '0';
            this.outputStats.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                this.outputStats.style.opacity = '';
                this.outputStats.style.transform = '';
            }, 300);
        }

        // Animate counter updates with delay
        setTimeout(() => {
            if (this.originalLength) {
                this.animateStatValue(this.originalLength, 0, originalWords, 1000);
            }
        }, 400);
        
        setTimeout(() => {
            if (this.summaryLengthStat) {
                this.animateStatValue(this.summaryLengthStat, 0, summaryWords, 1000);
            }
        }, 600);
        
        setTimeout(() => {
            if (this.compressionRatio) {
                this.animateStatValue(this.compressionRatio, 0, compression, 1000, '%');
            }
        }, 800);
    }

    animateStatValue(element, start, end, duration, suffix = '') {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            const value = Math.floor(current);
            element.textContent = value.toLocaleString() + suffix;
            element.style.transform = 'scale(1.05)';
            
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                clearInterval(timer);
                element.textContent = end.toLocaleString() + suffix;
                element.style.transform = '';
            } else {
                setTimeout(() => {
                    element.style.transform = '';
                }, 50);
            }
        }, 16);
    }

    async copyToClipboardWithAnimation() {
        if (!this.currentSummary) {
            this.showStatusMessage('No summary to copy ❌', 'error');
            return;
        }

        // Animate button
        if (this.copySummaryBtn) {
            this.copySummaryBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.copySummaryBtn.style.transform = '';
            }, 150);
        }

        try {
            await navigator.clipboard.writeText(this.currentSummary);
            this.showStatusMessage('Summary copied to clipboard! 📋✨', 'success');
        } catch (error) {
            // Fallback method
            const textArea = document.createElement('textarea');
            textArea.value = this.currentSummary;
            textArea.style.position = 'fixed';
            textArea.style.top = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                this.showStatusMessage('Summary copied to clipboard! 📋✨', 'success');
            } catch (fallbackError) {
                this.showStatusMessage('Failed to copy to clipboard ❌', 'error');
            }
            document.body.removeChild(textArea);
        }
    }

    downloadSummaryWithAnimation() {
        if (!this.currentSummary) {
            this.showStatusMessage('No summary to download ❌', 'error');
            return;
        }

        // Animate button
        if (this.downloadSummaryBtn) {
            this.downloadSummaryBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.downloadSummaryBtn.style.transform = '';
            }, 150);
        }

        const blob = new Blob([this.currentSummary], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai_summary_${new Date().toISOString().slice(0, 10)}.txt`;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showStatusMessage('AI Summary downloaded successfully! 💾🚀', 'success');
    }

    clearOutputWithAnimation() {
        // Animate out
        if (this.summaryOutput) {
            this.summaryOutput.style.opacity = '0.5';
            this.summaryOutput.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                this.summaryOutput.innerHTML = `
                    <div class="placeholder-content">
                        <div class="placeholder-icon">
                            <div class="ai-brain">
                                <div class="brain-pulse"></div>
                                🧠
                            </div>
                        </div>
                        <h4>Your AI-generated summary will appear here</h4>
                        <p>Enter text and click "Generate AI Summary" to experience intelligent summarization</p>
                    </div>
                `;
                this.summaryOutput.style.opacity = '';
                this.summaryOutput.style.transform = '';
            }, 300);
        }
        
        if (this.outputStats) {
            this.outputStats.style.opacity = '0';
            setTimeout(() => {
                this.outputStats.classList.add('hidden');
                this.outputStats.style.opacity = '';
            }, 300);
        }
        
        if (this.outputControls) {
            this.outputControls.style.opacity = '0';
            setTimeout(() => {
                this.outputControls.classList.add('hidden');
                this.outputControls.style.opacity = '';
            }, 300);
        }
        
        this.currentSummary = '';
        this.showStatusMessage('Output cleared successfully! ✨🗑️', 'success');
    }

    showStatusMessage(message, type) {
        if (!this.statusMessages) return;
        
        const messageEl = document.createElement('div');
        messageEl.className = `status-message status-message--${type}`;
        
        const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
        messageEl.innerHTML = `<span>${icon}</span><span>${message}</span>`;
        
        // Clear previous messages with animation
        const existingMessages = this.statusMessages.querySelectorAll('.status-message');
        existingMessages.forEach(msg => {
            msg.style.animation = 'statusSlideOut 0.3s ease forwards';
            setTimeout(() => msg.remove(), 300);
        });
        
        this.statusMessages.appendChild(messageEl);
        
        // Auto-remove after delay
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.animation = 'statusSlideOut 0.3s ease forwards';
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 5000);
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
            this.showStatusMessage('Please select a .txt file only 📄', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            if (this.inputText) {
                // Animate file loading
                this.inputText.style.opacity = '0.3';
                this.inputText.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    this.inputText.value = e.target.result;
                    this.updateStats();
                    this.inputText.style.opacity = '';
                    this.inputText.style.transform = '';
                    this.showStatusMessage('File uploaded successfully! 📁✨', 'success');
                }, 300);
            }
        };
        reader.onerror = () => {
            this.showStatusMessage('Error reading file. Please try again 📄❌', 'error');
        };
        reader.readAsText(file);
    }

    // Keep all existing AI processing methods unchanged
    splitIntoSentences(text) {
        const sentences = text
            .split(/[.!?]+/)
            .map(s => s.trim())
            .filter(s => s.length > 10)
            .map(s => {
                const cleaned = s.charAt(0).toUpperCase() + s.slice(1);
                return cleaned.endsWith('.') ? cleaned : cleaned + '.';
            });
        
        return sentences;
    }

    calculateSentenceScore(sentence, allSentences, index, keywords) {
        const words = sentence.toLowerCase().split(/\s+/);
        let score = 0;

        score += Math.max(0, (allSentences.length - index) / allSentences.length * 0.1);

        const wordCount = words.length;
        if (wordCount >= 8 && wordCount <= 35) {
            score += 0.2;
        }

        const wordFreq = this.calculateWordFrequencies(allSentences.join(' '));
        const sentenceWords = words.filter(w => w.length > 3);
        if (sentenceWords.length > 0) {
            const avgFreq = sentenceWords.reduce((sum, word) => sum + (wordFreq[word] || 0), 0) / sentenceWords.length;
            score += Math.min(avgFreq * 0.1, 0.3);
        }

        if (keywords.length > 0) {
            const keywordMatches = keywords.filter(keyword => 
                sentence.toLowerCase().includes(keyword.toLowerCase())
            ).length;
            score += keywordMatches * 0.3;
        }

        if (/\d/.test(sentence)) {
            score += 0.1;
        }

        const importantWords = ['important', 'significant', 'key', 'main', 'primary', 'crucial', 'essential', 'major'];
        const hasImportantWords = importantWords.some(word => sentence.toLowerCase().includes(word));
        if (hasImportantWords) {
            score += 0.15;
        }

        return score;
    }

    calculateWordFrequencies(text) {
        const words = text.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const freq = {};
        words.forEach(word => {
            const cleanWord = word.replace(/[^\w]/g, '');
            if (cleanWord.length > 3) {
                freq[cleanWord] = (freq[cleanWord] || 0) + 1;
            }
        });
        return freq;
    }

    extractKeyPhrases(text) {
        const words = text.toLowerCase().split(/\s+/);
        const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'this', 'that', 'these', 'those', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'from', 'up', 'about', 'into', 'over', 'after']);
        
        const phrases = [];
        for (let i = 0; i < words.length - 1; i++) {
            const word1 = words[i].replace(/[^\w]/g, '');
            const word2 = words[i + 1].replace(/[^\w]/g, '');
            if (!stopWords.has(word1) && !stopWords.has(word2) && word1.length > 3 && word2.length > 3) {
                phrases.push(word1 + ' ' + word2);
            }
        }
        
        return [...new Set(phrases)].slice(0, 15);
    }

    identifyMainConcepts(text, keyPhrases, keywords) {
        const sentences = this.splitIntoSentences(text);
        const concepts = [];

        const importantSentences = sentences.slice(0, 2).concat(sentences.slice(-1));
        
        importantSentences.forEach(sentence => {
            const words = sentence.split(/\s+/)
                .map(w => w.replace(/[^\w]/g, ''))
                .filter(w => w.length > 4);
            concepts.push(...words.slice(0, 2));
        });

        concepts.push(...keyPhrases.slice(0, 5));
        concepts.push(...keywords);

        const cleanedConcepts = [...new Set(concepts)]
            .filter(c => c && c.length > 2)
            .slice(0, 12);

        return cleanedConcepts;
    }

    generateAbstractiveSummary(text, concepts, targetWordCount, focusKeywords) {
        const sentences = this.splitIntoSentences(text);
        const keyPhrases = this.extractKeyPhrases(text).slice(0, 10);
        
        const entities = this.extractEntities(text);
        const importantTerms = [...concepts, ...keyPhrases, ...focusKeywords].filter(t => t && t.length > 2);
        
        let summary = [];
        let currentLength = 0;
        
        const openingTemplates = [
            "The content analyzes {concept1} and its significant relationship to {concept2}.",
            "This analysis examines {concept1} and explores its impact on {concept2}.",
            "The research focuses on {concept1} and demonstrates connections with {concept2}.",
            "Key findings reveal the importance of {concept1} in understanding {concept2}."
        ];
        
        const contentTemplates = [
            "Research indicates that {concept1} significantly influences {concept2} outcomes.",
            "Studies demonstrate clear connections between {concept1} and {concept2} systems.",
            "Evidence shows how {concept1} directly impacts {concept2} development.",
            "Analysis reveals that {concept1} plays a crucial role in {concept2} processes.",
            "Findings suggest that {concept1} substantially contributes to {concept2} effectiveness.",
            "Data analysis confirms {concept1} has measurable effects on {concept2} performance.",
            "The investigation highlights how {concept1} shapes {concept2} implementations.",
            "Research confirms the vital importance of {concept1} in {concept2} contexts."
        ];
        
        const conclusionTemplates = [
            "Overall, {concept1} remains essential for optimizing {concept2} outcomes.",
            "In conclusion, {concept1} proves fundamental to successful {concept2} implementation.",
            "The comprehensive analysis establishes {concept1} as key to {concept2} advancement.",
            "These findings confirm {concept1}'s critical role in {concept2} development."
        ];
        
        let templateIndex = 0;
        let attempts = 0;
        const maxAttempts = 50;
        
        while (currentLength < targetWordCount && attempts < maxAttempts) {
            let template;
            
            if (summary.length === 0) {
                template = openingTemplates[templateIndex % openingTemplates.length];
            } else if (currentLength < targetWordCount * 0.8) {
                template = contentTemplates[templateIndex % contentTemplates.length];
            } else {
                template = conclusionTemplates[templateIndex % conclusionTemplates.length];
            }
            
            const sentence = this.fillTemplate(template, importantTerms);
            const sentenceLength = sentence.split(' ').length;
            
            if (currentLength + sentenceLength <= targetWordCount + 15 || summary.length === 0) {
                summary.push(sentence);
                currentLength += sentenceLength;
            } else {
                break;
            }
            
            templateIndex++;
            attempts++;
        }
        
        return summary.join(' ').trim();
    }
    
    fillTemplate(template, concepts) {
        const shuffledConcepts = [...concepts].sort(() => Math.random() - 0.5);
        let result = template;
        
        result = result.replace(/{concept1}/g, shuffledConcepts[0] || 'key elements');
        result = result.replace(/{concept2}/g, shuffledConcepts[1] || 'important factors');
        
        return result;
    }

    extractEntities(text) {
        const words = text.split(/\s+/);
        const entities = [];
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i].replace(/[^\w]/g, '');
            if (word.length > 3 && /^[A-Z]/.test(word)) {
                entities.push(word.toLowerCase());
            }
        }
        
        return [...new Set(entities)].slice(0, 8);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the enhanced AI application
document.addEventListener('DOMContentLoaded', () => {
    try {
        window.aiTextSummarizer = new AITextSummarizer();
        console.log('🚀 AI Text Summarizer with premium animations loaded successfully!');
        
        // Add exit animation keyframes
        const exitAnimations = document.createElement('style');
        exitAnimations.textContent = `
            @keyframes modalExit {
                from { transform: scale(1) translateY(0); opacity: 1; }
                to { transform: scale(0.8) translateY(50px); opacity: 0; }
            }
            
            @keyframes statusSlideOut {
                from { transform: translateX(0) scale(1); opacity: 1; }
                to { transform: translateX(100%) scale(0.8); opacity: 0; }
            }
        `;
        document.head.appendChild(exitAnimations);
        
    } catch (error) {
        console.error('Failed to initialize AI Text Summarizer:', error);
    }
});