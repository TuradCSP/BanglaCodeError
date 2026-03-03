/**
 * ============================================
 * বাংলা কোডিং এরর লাইব্রেরি - জাভাস্ক্রিপ্ট ফাইল
 * Bangla Coding Error Library - JavaScript
 * ============================================
 */

// ==================== ডকুমেন্ট রেডি ইভেন্ট ====================
document.addEventListener('DOMContentLoaded', function() {
    // সব ফাংশন ইনিশিয়ালাইজ করুন
    initPreloader();
    initNavbar();
    initThemeToggle();
    initMobileMenu();
    initSearch();
    initScrollEffects();
    initCounters();
    initCopyButtons();
    initSmoothScroll();
    initSuggestions();
});

/**
 * প্রিলোডার ফাংশন
 * পেজ লোড হওয়ার আগে প্রিলোডার দেখায়
 */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    if (preloader) {
        // পেজ লোড হলে প্রিলোডার হাইড করুন
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
            }, 1500);
        });
        
        // ব্যাকআপ: যদি ৩ সেকেন্ড পরেও না লোড হয়
        setTimeout(function() {
            preloader.classList.add('hidden');
        }, 3000);
    }
}

/**
 * ন্যাভবার ফাংশন
 * স্ক্রল করলে ন্যাভবারের স্টাইল পরিবর্তন করে
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    if (!navbar) return;
    
    // স্ক্রল ইভেন্ট লিসেনার
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        
        // ন্যাভবার স্ক্রলড ক্লাস টগল
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // অ্যাক্টিভ লিংক আপডেট
        let currentSection = '';
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                currentSection = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * থিম টগল ফাংশন
 * লাইট/ডার্ক মোড সুইচ করে
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (!themeToggle) return;
    
    // সেভ করা থিম চেক করুন
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
    }
    
    // ক্লিক ইভেন্ট
    themeToggle.addEventListener('click', function() {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', '');
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });
    
    // সিস্টেম থিম পরিবর্তন ডিটেক্ট
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                body.classList.add('dark-mode');
            } else {
                body.classList.remove('dark-mode');
            }
        }
    });
}

/**
 * মোবাইল মেনু ফাংশন
 * মোবাইলে মেনু টগল করে
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (!mobileMenuBtn || !navMenu) return;
    
    mobileMenuBtn.addEventListener('click', function() {
        // বাটন অ্যানিমেশন
        mobileMenuBtn.classList.toggle('active');
        
        // মেনু ভিজিবিলিটি
        navMenu.classList.toggle('active');
        
        // বডি স্ক্রল লক
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // মেনু আইটেম ক্লিক করলে মেনু বন্ধ হবে
    const navItems = navMenu.querySelectorAll('.nav-item a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ড্রপডাউন মোবাইলে কাজ করবে
    const dropdowns = navMenu.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });
}

/**
 * সার্চ ফাংশন
 * সার্চ বার এবং সাজেশন কাজ করে
 */
function initSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchDropdown = document.getElementById('searchDropdown');
    const mainSearch = document.getElementById('mainSearch');
    const navSearchInput = document.getElementById('navSearchInput');
    
    // ন্যাভবার সার্চ টগল
    if (searchToggle && searchDropdown) {
        searchToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            searchDropdown.classList.toggle('active');
            if (searchDropdown.classList.contains('active')) {
                navSearchInput.focus();
            }
        });
        
        // বাইরে ক্লিক করলে বন্ধ
        document.addEventListener('click', function(e) {
            if (!searchDropdown.contains(e.target) && e.target !== searchToggle) {
                searchDropdown.classList.remove('active');
            }
        });
    }
    
    // মূল সার্চ ফাংশনালিটি - Chat Style Results
    function performSearch(query) {
        if (!query || query.trim() === '') return;
        
        const searchResults = document.getElementById('searchResults');
        const resultsContainer = document.getElementById('resultsContainer');
        
        if (!searchResults || !resultsContainer) return;
        
        // Error database for chatbot responses
        const errorDatabase = {
            'syntaxerror': {
                name: 'SyntaxError',
                problem: 'কোডের বাক্য গঠনে ভুল থাকলে এই এরর দেখা যায়।',
                solution: 'কোডের সিনট্যাক্স ঠিক করুন। যেমন: বন্ধনী, কমা, সেমিকোলন ইত্যাদি চেক করুন।',
                language: 'Python/JavaScript'
            },
            'indentationerror': {
                name: 'IndentationError',
                problem: 'পাইথনে ইন্ডেন্টেশন (ফাঁক) ভুল থাকলে এই এরর হয়।',
                solution: 'for/if/while লুপের পরে সঠিক ইন্ডেন্টেশন দিন।',
                language: 'Python'
            },
            'nameerror': {
                name: 'NameError',
                problem: 'ভেরিয়েবল আগে ডিফাইন না করলে এই এরর হয়।',
                solution: 'ভেরিয়েবল ব্যবহার করার আগে ডিফাইন করুন।',
                language: 'Python'
            },
            'typeerror': {
                name: 'TypeError',
                problem: 'ভুল ডেটা টাইপে অপারেশন করলে এই এরর হয়।',
                solution: 'ডেটা টাইপ মিলিয়ে নিন। স্ট্রিং এবং নম্বর যোগ করতে পারবেন না।',
                language: 'Python/JavaScript'
            },
            'indexerror': {
                name: 'IndexError',
                problem: 'লিস্টের বাইরের ইনডেক্স ব্যবহার করলে এই এরর হয়।',
                solution: 'লিস্টের দৈর্ঘ্য চেক করে তারপর ইনডেক্স ব্যবহার করুন।',
                language: 'Python'
            },
            'undefined': {
                name: 'undefined is not a function',
                problem: 'ফাংশন সঠিকভাবে কল না করলে এই এরর হয়।',
                solution: 'ফাংশন সঠিক নামে এবং সঠিকভাবে কল করুন।',
                language: 'JavaScript'
            },
            'nullpointer': {
                name: 'NullPointerException',
                problem: 'নাল অবজেক্ট ব্যবহার করলে এই এরর হয়।',
                solution: 'অবজেক্ট নাল কিনা চেক করে তারপর ব্যবহার করুন।',
                language: 'Java'
            }
        };
        
        const searchTerm = query.toLowerCase().trim();
        let response = null;
        
        // Find matching error
        for (const key in errorDatabase) {
            if (searchTerm.includes(key)) {
                response = errorDatabase[key];
                break;
            }
        }
        
        // Show results in chat style
        searchResults.style.display = 'block';
        resultsContainer.innerHTML = '';
        
        if (response) {
            // User question
            const userMsg = document.createElement('div');
            userMsg.className = 'result-user-message';
            userMsg.innerHTML = '<p>' + query + '</p>';
            resultsContainer.appendChild(userMsg);
            
            // Bot response
            const botMsg = document.createElement('div');
            botMsg.className = 'result-bot-message';
            botMsg.innerHTML = '<div class="result-icon"><i class="fas fa-robot"></i></div><div class="result-content"><h4>' + response.name + '</h4><p class="result-lang"><i class="fas fa-code"></i> ' + response.language + '</p><p class="result-problem"><strong>সমস্যা:</strong> ' + response.problem + '</p><p class="result-solution"><strong>সমাধান:</strong> ' + response.solution + '</p></div>';
            resultsContainer.appendChild(botMsg);
        } else {
            // No results found
            const noResult = document.createElement('div');
            noResult.className = 'result-bot-message';
            noResult.innerHTML = '<div class="result-icon"><i class="fas fa-search"></i></div><div class="result-content"><h4>এরর খুঁজে পাওয়া যায়নি</h4><p>নিচের এররগুলি থেকে চেস্টা করুন:</p><p class="result-suggestions">SyntaxError, IndentationError, NameError, TypeError, IndexError, undefined, NullPointer</p></div>';
            resultsContainer.appendChild(noResult);
        }
        
        // Show the results
        searchResults.classList.add('active');
    }
    
    // মূল সার্চ বার এন্টার কী
    if (mainSearch) {
        mainSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        // সার্চ বাটন ক্লিক - search-button ক্লাস দিয়ে খুঁজুন
        const searchButton = document.querySelector('.search-button');
        if (searchButton) {
            searchButton.addEventListener('click', function() {
                performSearch(mainSearch.value);
            });
        }
    }
    
    // ন্যাভবার সার্চ এন্টার
    if (navSearchInput) {
        navSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
    
    // ন্যাভবার সার্চ বাটন ক্লিক
    const navSearchBtn = document.querySelector('.search-dropdown .search-btn');
    if (navSearchBtn) {
        navSearchBtn.addEventListener('click', function() {
            performSearch(navSearchInput.value);
        });
    }
}

/**
 * স্ক্রল ইফেক্ট ফাংশন
 * স্ক্রল করলে অ্যানিমেশন দেখায়
 */
function initScrollEffects() {
    // সব ফেড-ইন এলিমেন্ট ট্র্যাক করুন
    const fadeElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // স্ক্রল প্রগ্রেস বার (অপশনাল)
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #6366f1, #8b5cf6);
        z-index: 9999;
        transition: width 0.1s;
    `;
    document.body.appendChild(scrollProgress);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });
}

/**
 * কাউন্টার অ্যানিমেশন ফাংশন
 * স্ট্যাটিস্টিক্স নম্বর গণনা করে
 */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // ২ সেকেন্ড
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                const updateCounter = function() {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString('bn-BD');
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString('bn-BD');
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

/**
 * কপি বাটন ফাংশন
 * কোড ব্লক কপি করে
 */
function initCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // কোড ব্লক খুঁজুন
            const codeBlock = this.closest('.code-block-wrapper')?.querySelector('.code-block code');
            
            if (codeBlock) {
                const textToCopy = codeBlock.textContent;
                
                // ক্লিপবোর্ডে কপি করুন
                navigator.clipboard.writeText(textToCopy).then(function() {
                    // সফল হলে ফিডব্যাক দিন
                    const originalText = button.innerHTML;
                    button.classList.add('copied');
                    button.innerHTML = '<i class="fas fa-check"></i><span>কপি হয়েছে</span>';
                    
                    setTimeout(function() {
                        button.classList.remove('copied');
                        button.innerHTML = originalText;
                    }, 2000);
                }).catch(function(err) {
                    console.error('কপি করতে সমস্যা:', err);
                    // ফলব্যাক: পুরানো পদ্ধতি
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    
                    button.classList.add('copied');
                    button.innerHTML = '<i class="fas fa-check"></i><span>কপি হয়েছে</span>';
                    
                    setTimeout(function() {
                        button.classList.remove('copied');
                        button.innerHTML = originalText;
                    }, 2000);
                });
            }
        });
    });
}

/**
 * স্মুথ স্ক্রল ফাংশন
 * লিংকে ক্লিক করলে স্মুথলি স্ক্রল করে
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // ন্যাভবার হাইট বাদ দিয়ে
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // URL আপডেট করুন
                history.pushState(null, null, href);
            }
        });
    });
}

/**
 * সাজেশন ট্যাগ ফাংশন
 * সার্চ সাজেশন কাজ করে
 */
function initSuggestions() {
    const suggestionTags = document.querySelectorAll('.suggestion-tag');
    const mainSearch = document.getElementById('mainSearch');
    
    suggestionTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const searchTerm = this.getAttribute('data-search');
            
            if (mainSearch) {
                mainSearch.value = searchTerm;
                mainSearch.focus();
                
                // সার্চ ট্রিগার করুন
                mainSearch.dispatchEvent(new Event('keypress', { key: 'Enter' }));
            }
        });
    });
}

/**
 * এক্সট্রা ইউটিলিটি ফাংশন
 */

// ফর্ম ভ্যালিডেশন
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// ইমেইল ভ্যালিডেশন
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// লোকাল স্টোরেজ হেল্পার
const Storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('স্টোরেজ সেট করতে সমস্যা:', e);
        }
    },
    
    get: function(key) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        } catch (e) {
            console.error('স্টোরেজ পড়তে সমস্যা:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('স্টোরেজ রিমুভ করতে সমস্যা:', e);
        }
    }
};

// ডিবাউন্স ফাংশন
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// থ্রোটল ফাংশন
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// এরর ডেটা (এটি ডাটা ফাইলে আলাদা করা যাবে)
const errorData = {
    python: [
        {
            id: 'syntax-error',
            name: 'SyntaxError',
            title: 'SyntaxError: invalid syntax',
            severity: 'high',
            problem: 'কোডের সিনট্যাক্স ভুল',
            causes: ['কোলন (:) নেই', 'বন্ধনী মিল নেই', 'কোটেশন অসম্পূর্ণ'],
            solution: 'কোড সঠিকভাবে লিখুন'
        },
        {
            id: 'indentation-error',
            name: 'IndentationError',
            title: 'IndentationError: unexpected indent',
            severity: 'medium',
            problem: 'ইন্ডেন্টেশন ভুল',
            causes: ['স্পেস এবং ট্যাব মিশিয়ে', 'ইন্ডেন্ট কম-বেশি'],
            solution: 'সঠিক ইন্ডেন্টেশন ব্যবহার করুন'
        },
        {
            id: 'name-error',
            name: 'NameError',
            title: "NameError: name 'x' is not defined",
            severity: 'medium',
            problem: 'ভেরিয়েবল ডিফাইন নেই',
            causes: ['ভেরিয়েবল ডিক্লেয়ার করেনি', 'বানান ভুল'],
            solution: 'ভেরিয়েবল আগে ডিফাইন করুন'
        },
        {
            id: 'type-error',
            name: 'TypeError',
            title: 'TypeError: unsupported operand type(s)',
            severity: 'high',
            problem: 'ভুল ডেটা টাইপ অপারেশন',
            causes: ['স্ট্রিং + নম্বর', 'ভুল টাইপ কনভার্সন'],
            solution: 'সঠিক টাইপ ব্যবহার করুন'
        },
        {
            id: 'index-error',
            name: 'IndexError',
            title: 'IndexError: list index out of range',
            severity: 'medium',
            problem: 'লিস্ট ইনডেক্স বাইরে',
            causes: ['বড় ইনডেক্স', 'খালি লিস্ট'],
            solution: 'সঠিক ইনডেক্স ব্যবহার করুন'
        },
        {
            id: 'key-error',
            name: 'KeyError',
            title: "KeyError: 'key'",
            severity: 'medium',
            problem: 'ডিকশনারিতে কী নেই',
            causes: ['অস্তিত্বহীন কী', 'বানান ভুল'],
            solution: 'get() মেথড ব্যবহার করুন'
        },
        {
            id: 'file-not-found',
            name: 'FileNotFoundError',
            title: 'FileNotFoundError: No such file',
            severity: 'medium',
            problem: 'ফাইল পাওয়া যায়নি',
            causes: ['ভুল পাথ', 'ফাইল নেই'],
            solution: 'সঠিক পাথ দিন'
        },
        {
            id: 'import-error',
            name: 'ImportError',
            title: 'ImportError: No module named',
            severity: 'high',
            problem: 'মডিউল ইমপোর্ট ব্যর্থ',
            causes: ['মডিউল ইন্সটল নেই', 'নাম ভুল'],
            solution: 'মডিউল ইন্সটল করুন'
        },
        {
            id: 'value-error',
            name: 'ValueError',
            title: 'ValueError: invalid literal',
            severity: 'medium',
            problem: 'ভুল মান কনভার্ট',
            causes: ['স্ট্রিং থেকে ইন্ট করা'],
            solution: 'সঠিক মান দিন'
        },
        {
            id: 'zero-division',
            name: 'ZeroDivisionError',
            title: 'ZeroDivisionError: division by zero',
            severity: 'medium',
            problem: 'শূন্য দিয়ে ভাগ',
            causes: ['শূন্য দিয়ে ভাগ'],
            solution: 'চেক করে ভাগ করুন'
        }
    ],
    javascript: [
        {
            id: 'reference-error',
            name: 'ReferenceError',
            title: "ReferenceError: x is not defined",
            severity: 'high',
            problem: 'ভেরিয়েবল রেফারেন্স নেই',
            causes: ['ডিক্লেয়ার করেনি', 'স্কোপের বাইরে'],
            solution: 'ভেরিয়েবল ডিক্লেয়ার করুন'
        },
        {
            id: 'type-error-js',
            name: 'TypeError',
            title: "TypeError: Cannot read property 'x' of undefined",
            severity: 'high',
            problem: 'আনিফাইন্ড প্রপার্টি অ্যাক্সেস',
            causes: ['null/undefined অ্যাক্সেস', 'ভুল অবজেক্ট'],
            solution: 'চেক করে অ্যাক্সেস করুন'
        },
        {
            id: 'syntax-error-js',
            name: 'SyntaxError',
            title: 'SyntaxError: Unexpected token',
            severity: 'high',
            problem: 'জাভাস্ক্রিপ্ট সিনট্যাক্স ভুল',
            causes: ['টোকেন মিসিং', 'ব্র্যাকেট মিসিং'],
            solution: 'সঠিক সিনট্যাক্স ব্যবহার করুন'
        },
        {
            id: 'range-error',
            name: 'RangeError',
            title: 'RangeError: Invalid array length',
            severity: 'medium',
            problem: 'অ্যারে লেংথ ভুল',
            causes: ['নেগেটিভ লেংথ', 'বড় সংখ্যা'],
            solution: 'সঠিক লেংথ দিন'
        },
        {
            id: 'eval-error',
            name: 'EvalError',
            title: 'EvalError: Incorrect use of eval',
            severity: 'medium',
            problem: 'eval ফাংশন ভুল ব্যবহার',
            causes: ['eval এ অসুরক্ষিত কোড'],
            solution: 'eval এড়িয়ে চলুন'
        },
        {
            id: 'uri-error',
            name: 'URIError',
            title: 'URIError: URI malformed',
            severity: 'low',
            problem: 'URI এনকোডিং সমস্যা',
            causes: ['ভুল URI ফাংশন ব্যবহার'],
            solution: 'সঠিক URI ফাংশন ব্যবহার করুন'
        },
        {
            id: 'callback-hell',
            name: 'Callback Hell',
            title: 'Callback Hell / Pyramid of Doom',
            severity: 'medium',
            problem: 'অনেক নেস্টেড কলব্যাক',
            causes: ['অনেক অ্যাসিঙ্ক অপারেশন'],
            solution: 'async/await ব্যবহার করুন'
        },
        {
            id: 'promise-rejection',
            name: 'Unhandled Promise Rejection',
            title: 'UnhandledPromiseRejectionWarning',
            severity: 'high',
            problem: 'প্রমিস রিজেকশন হ্যান্ডেল হয়নি',
            causes: ['.catch() মিসিং'],
            solution: 'এরর হ্যান্ডলিং যোগ করুন'
        },
        {
            id: 'this-undefined',
            name: 'this undefined',
            title: 'this কীওয়ার্ড সমস্যা',
            severity: 'medium',
            problem: 'this কনটেক্সট হারানো',
            causes: ['ফাংশন কল করার ভুল উপায়'],
            solution: 'bind() বা arrow function ব্যবহার করুন'
        },
        {
            id: 'hoisting',
            name: 'Hoisting Issues',
            title: 'Hoisting সমস্যা',
            severity: 'low',
            problem: 'ভেরিয়েবল হোইস্টিং',
            causes: ['var এর hoisting'],
            solution: 'let/const ব্যবহার করুন'
        }
    ],
    cpp: [
        {
            id: 'compile-error',
            name: 'Compile Error',
            title: 'Compilation Error',
            severity: 'high',
            problem: 'কম্পাইলেশন সমস্যা',
            causes: ['সিনট্যাক্স ভুল', 'হিডার ভুল'],
            solution: 'কোড ঠিক করুন'
        },
        {
            id: 'linker-error',
            name: 'Linker Error',
            title: 'Undefined reference',
            severity: 'high',
            problem: 'লিংকার সমস্যা',
            causes: ['ফাংশন ডেফিনিশন নেই', 'লাইব্রেরি মিসিং'],
            solution: 'সঠিক লিংকিং করুন'
        },
        {
            id: 'runtime-error',
            name: 'Runtime Error',
            title: 'Runtime Error',
            severity: 'high',
            problem: 'রানটাইম সমস্যা',
            causes: ['শূন্য দিয়ে ভাগ', 'অ্যারে বাইরে'],
            solution: 'এরর হ্যান্ডলিং যোগ করুন'
        },
        {
            id: 'segmentation-fault',
            name: 'Segmentation Fault',
            title: 'Segmentation fault (core dumped)',
            severity: 'high',
            problem: 'সেগমেন্টেশন ফল্ট',
            causes: ['নাল পয়েন্টার', 'অ্যারে বাইরে'],
            solution: 'পয়েন্টার চেক করুন'
        },
        {
            id: 'memory-leak',
            name: 'Memory Leak',
            title: 'Memory Leak সমস্যা',
            severity: 'medium',
            problem: 'মেমোরি লিক',
            causes: ['new মুছে না', 'রিসোর্স রিলিজ না'],
            solution: 'delete বা smart pointer ব্যবহার করুন'
        },
        {
            id: 'heap-corruption',
            name: 'Heap Corruption',
            title: 'Heap corruption detected',
            severity: 'high',
            problem: 'হিপ করাপশন',
            causes: ['বাফার ওভারফ্লো'],
            solution: 'বাউন্ডস চেক করুন'
        },
        {
            id: 'undefined-behavior',
            name: 'Undefined Behavior',
            title: 'Undefined Behavior',
            severity: 'high',
            problem: 'আনডিফাইন্ড বিহেভিয়ার',
            causes: ['ভুল পয়েন্টার অ্যাক্সেস'],
            solution: 'সঠিক মেমোরি অ্যাক্সেস করুন'
        },
        {
            id: 'template-error',
            name: 'Template Error',
            title: 'Template instantiation error',
            severity: 'medium',
            problem: 'টেমপ্লেট ত্রুটি',
            causes: ['ভুল টাইপ', 'সিনট্যাক্স ভুল'],
            solution: 'সঠিক টেমপ্লেট ব্যবহার করুন'
        },
        {
            id: 'namespace-error',
            name: 'Namespace Error',
            title: 'Namespace conflict',
            severity: 'low',
            problem: 'নেমস্পেস দ্বন্দ্ব',
            causes: ['same name', 'using namespace সমস্যা'],
            solution: 'সঠিক namespace ব্যবহার করুন'
        },
        {
            id: 'stl-error',
            name: 'STL Error',
            title: 'STL container error',
            severity: 'medium',
            problem: 'STL কনটেইনার এরর',
            causes: ['ভুল ইটারেটর', 'অপারেশন ভুল'],
            solution: 'সঠিক STL ব্যবহার করুন'
        }
    ],
    java: [
        {
            id: 'null-pointer',
            name: 'NullPointerException',
            title: 'java.lang.NullPointerException',
            severity: 'high',
            problem: 'নাল পয়েন্টার এক্সেস',
            causes: ['null অবজেক্ট মেথড কল', 'নাল ফিল্ড অ্যাক্সেস'],
            solution: 'null চেক করুন'
        },
        {
            id: 'array-index',
            name: 'ArrayIndexOutOfBounds',
            title: 'ArrayIndexOutOfBoundsException',
            severity: 'high',
            problem: 'অ্যারে ইনডেক্স সমস্যা',
            causes: ['বড় ইনডেক্স', 'নেগেটিভ ইনডেক্স'],
            solution: 'সঠিক ইনডেক্স ব্যবহার করুন'
        },
        {
            id: 'class-not-found',
            name: 'ClassNotFoundException',
            title: 'java.lang.ClassNotFoundException',
            severity: 'high',
            problem: 'ক্লাস পাওয়া যায়নি',
            causes: ['ক্লাসপাথ সমস্যা', 'প্যাকেজ ভুল'],
            solution: 'ক্লাসপাথ ঠিক করুন'
        },
        {
            id: 'io-exception',
            name: 'IOException',
            title: 'java.io.IOException',
            severity: 'medium',
            problem: 'ইনপুট-আউটপুট এরর',
            causes: ['ফাইল নেই', 'পারমিশন সমস্যা'],
            solution: 'এরর হ্যান্ডলিং যোগ করুন'
        },
        {
            id: 'class-cast',
            name: 'ClassCastException',
            title: 'java.lang.ClassCastException',
            severity: 'high',
            problem: 'ভুল টাইপ কাস্ট',
            causes: ['ভুল কাস্ট', 'অসামঞ্জস্যপূর্ণ টাইপ'],
            solution: 'instanceof চেক করুন'
        },
        {
            id: 'number-format',
            name: 'NumberFormatException',
            title: 'java.lang.NumberFormatException',
            severity: 'medium',
            problem: 'নম্বর ফরম্যাট এরর',
            causes: ['ভুল স্ট্রিং পার্স'],
            solution: 'সঠিক ফরম্যাট দিন'
        },
        {
            id: 'illegal-argument',
            name: 'IllegalArgumentException',
            title: 'java.lang.IllegalArgumentException',
            severity: 'medium',
            problem: 'অবৈধ আর্গুমেন্ট',
            causes: ['ভুল প্যারামিটার'],
            solution: 'সঠিক আর্গুমেন্ট দিন'
        },
        {
            id: 'thread-exception',
            name: 'InterruptedException',
            title: 'java.lang.InterruptedException',
            severity: 'medium',
            problem: 'থ্রেড ইন্টারাপ্ট',
            causes: ['থ্রেড বন্ধ', 'wait() সমস্যা'],
            solution: 'এরর হ্যান্ডলিং যোগ করুন'
        },
        {
            id: 'out-of-memory',
            name: 'OutOfMemoryError',
            title: 'java.lang.OutOfMemoryError',
            severity: 'high',
            problem: 'মেমোরি শেষ',
            causes: ['বড় অবজেক্ট', 'ইনফিনিট লুপ'],
            solution: 'মেমোরি অপ্টিমাইজ করুন'
        },
        {
            id: 'stack-overflow',
            name: 'StackOverflowError',
            title: 'java.lang.StackOverflowError',
            severity: 'high',
            problem: 'স্ট্যাক ওভারফ্লো',
            causes: ['রিকার্সিভ ইনফিনিট লুপ'],
            solution: 'রিকার্সন ঠিক করুন'
        }
    ],
    html: [
        {
            id: 'doctype-missing',
            name: 'Missing DOCTYPE',
            title: 'DOCTYPE ডিক্লারেশন নেই',
            severity: 'medium',
            problem: 'DOCTYPE মিসিং',
            causes: ['DOCTYPE না লেখা'],
            solution: '<!DOCTYPE html> যোগ করুন'
        }
    ],
    php: [
        {
            id: 'parse-error',
            name: 'Parse Error',
            title: 'PHP Parse Error',
            severity: 'high',
            problem: 'পার্স এরর',
            causes: ['সিনট্যাক্স ভুল', 'সেমিকোলন মিসিং'],
            solution: 'কোড ঠিক করুন'
        },
        {
            id: 'undefined-variable',
            name: 'Undefined Variable',
            title: 'Undefined variable',
            severity: 'medium',
            problem: 'ভেরিয়েবল ডিফাইন নেই',
            causes: ['ভেরিয়েবল আগে ডিফাইন করেনি'],
            solution: 'ভেরিয়েবল ইনিশিয়ালাইজ করুন'
        },
        {
            id: 'headers-already-sent',
            name: 'Headers Already Sent',
            title: 'Headers already sent',
            severity: 'high',
            problem: 'হেডার ইতিমধ্যে পাঠানো হয়েছে',
            causes: ['output قبل از header', 'UTF-8 BOM'],
            solution: 'ob_start() ব্যবহার করুন'
        },
        {
            id: 'session-start',
            name: 'Session Start Error',
            title: 'session_start() error',
            severity: 'medium',
            problem: 'সেশন শুরু করতে সমস্যা',
            causes: ['output already sent'],
            solution: 'session_start() আগে কল করুন'
        },
        {
            id: 'mysql-connect',
            name: 'MySQL Connection Error',
            title: 'MySQL connection failed',
            severity: 'high',
            problem: 'MySQL কানেকশন ব্যর্থ',
            causes: ['ভুল credentials', 'সার্ভার চালু নেই'],
            solution: 'সঠিক তথ্য দিন'
        },
        {
            id: 'undefined-index',
            name: 'Undefined Index',
            title: 'Undefined index',
            severity: 'medium',
            problem: 'অ্যারে ইনডেক্স নেই',
            causes: ['key নেই', 'পোস্ট/গেট ভুল'],
            solution: 'isset() চেক করুন'
        },
        {
            id: 'foreach-warning',
            name: 'Foreach Warning',
            title: 'foreach invalid argument',
            severity: 'medium',
            problem: 'ফোরিচ এ এরর',
            causes: ['অ্যারে নেই', 'ভুল টাইপ'],
            solution: 'is_array() চেক করুন'
        },
        {
            id: 'maximum-execution',
            name: 'Maximum Execution Time',
            title: 'Maximum execution time exceeded',
            severity: 'medium',
            problem: 'সর্বোচ্চ এক্সিকিউশন সময় অতিক্রম',
            causes: ['লুপ ইনফিনিট', 'বড় প্রসেসিং'],
            solution: 'set_time_limit() বাড়ান'
        },
        {
            id: 'allowed-memory',
            name: 'Memory Limit',
            title: 'Allowed memory size exhausted',
            severity: 'high',
            problem: 'মেমোরি লিমিট শেষ',
            causes: ['বড় অ্যারে', 'ইনফিনিট লুপ'],
            solution: 'memory_limit বাড়ান'
        },
        {
            id: 'class-not-found',
            name: 'Class Not Found',
            title: 'Class not found',
            severity: 'high',
            problem: 'ক্লাস পাওয়া যায়নি',
            causes: ['namespace ভুল', 'autoload নেই'],
            solution: 'namespace ঠিক করুন'
        }
    ],
    django: [
        {
            id: 'template-not-found',
            name: 'TemplateDoesNotExist',
            title: 'TemplateDoesNotExist',
            severity: 'high',
            problem: 'টেমপ্লেট পাওয়া যায়নি',
            causes: ['ভুল পাথ', 'TEMPLATES কনফিগ ভুল'],
            solution: 'টেমপ্লেট পাথ ঠিক করুন'
        },
        {
            id: 'import-error-django',
            name: 'ImportError',
            title: 'ImportError in Django',
            severity: 'high',
            problem: 'ইমপোর্ট এরর',
            causes: ['মডিউল নেই', 'PYTHONPATH ভুল'],
            solution: 'মডিউল ইন্সটল করুন'
        },
        {
            id: 'database-error',
            name: 'Database Error',
            title: 'Database error',
            severity: 'high',
            problem: 'ডেটাবেস এরর',
            causes: ['মাইগ্রেশন নেই', 'কানেকশন ভুল'],
            solution: 'মাইগ্রেশন রান করুন'
        },
        {
            id: 'csrf-error',
            name: 'CSRF Error',
            title: 'CSRF verification failed',
            severity: 'medium',
            problem: 'CSRF ভেরিফিকেশন ব্যর্থ',
            causes: ['csrf_token নেই', 'POST request'],
            solution: '{% csrf_token %} যোগ করুন'
        },
        {
            id: 'staticfiles-error',
            name: 'StaticFiles Error',
            title: 'Static files error',
            severity: 'medium',
            problem: 'স্ট্যাটিক ফাইল এরর',
            causes: ['STATIC_ROOT ভুল', 'collectstatic নেই'],
            solution: 'collectstatic রান করুন'
        },
        {
            id: 'migrations-error',
            name: 'Migration Error',
            title: 'No migrations to apply',
            severity: 'medium',
            problem: 'মাইগ্রেশন সমস্যা',
            causes: ['মাইগ্রেশন নেই', 'আগে মাইগ্রেট করা হয়েছে'],
            solution: 'makemigrations রান করুন'
        },
        {
            id: 'model-field-error',
            name: 'Model Field Error',
            title: 'Model field error',
            severity: 'medium',
            problem: 'মডেল ফিল্ড এরর',
            causes: ['ফিল্ড নেই', 'ভুল টাইপ'],
            solution: 'মডেল ঠিক করুন'
        },
        {
            id: 'url-error',
            name: 'URL Error',
            title: 'No URL pattern found',
            severity: 'medium',
            problem: 'URL প্যাটার্ন এরর',
            causes: ['urls.py ভুল', 'include ভুল'],
            solution: 'urls.py ঠিক করুন'
        },
        {
            id: 'middleware-error',
            name: 'Middleware Error',
            title: 'Middleware error',
            severity: 'medium',
            problem: 'মিডলওয়্যার এরর',
            causes: ['মিডলওয়্যার ক্রম ভুল', 'সিটিংস ভুল'],
            solution: 'MIDDLEWARE ঠিক করুন'
        },
        {
            id: 'admin-error',
            name: 'Admin Error',
            title: 'Admin site error',
            severity: 'low',
            problem: 'অ্যাডমিন সাইট এরর',
            causes: ['admin নেই', 'রেজিস্টার করা হয়নি'],
            solution: 'admin.py তে রেজিস্টার করুন'
        }
    ],
    flask: [
        {
            id: 'blueprint-error',
            name: 'Blueprint Error',
            title: 'Blueprint error',
            severity: 'high',
            problem: 'ব্লুপ্রিন্ট এরর',
            causes: ['ব্লুপ্রিন্ট রেজিস্টার ভুল', 'url_prefix ভুল'],
            solution: 'ব্লুপ্রিন্ট ঠিক করুন'
        },
        {
            id: 'jinja2-error',
            name: 'Jinja2 Error',
            title: 'Jinja2 template error',
            severity: 'high',
            problem: 'জিঞ্জা2 টেমপ্লেট এরর',
            causes: ['সিনট্যাক্স ভুল', 'ফিল্টার নেই'],
            solution: 'টেমপ্লেট ঠিক করুন'
        },
        {
            id: 'request-error',
            name: 'Request Error',
            title: 'Request object error',
            severity: 'medium',
            problem: 'রিকোয়েস্ট অবজেক্ট এরর',
            causes: ['request context নেই'],
            solution: 'request.context ব্যবহার করুন'
        },
        {
            id: 'session-error',
            name: 'Session Error',
            title: 'Session error',
            severity: 'medium',
            problem: 'সেশন এরর',
            causes: ['SECRET_KEY নেই', 'সেশন কনফিগ ভুল'],
            solution: 'SECRET_KEY সেট করুন'
        },
        {
            id: 'app-context',
            name: 'App Context Error',
            title: 'Working outside app context',
            severity: 'medium',
            problem: 'অ্যাপ কনটেক্সট এরর',
            causes: ['app context বাইরে কোড'],
            solution: 'with app.app_context() ব্যবহার করুন'
        },
        {
            id: 'database-flask',
            name: 'Database Error',
            title: 'Database error in Flask',
            severity: 'high',
            problem: 'ডেটাবেস এরর',
            causes: ['connection নেই', 'query ভুল'],
            solution: 'SQLAlchemy কনফিগ ঠিক করুন'
        },
        {
            id: 'werkzeug-routing',
            name: 'Routing Error',
            title: 'Werkzeug routing error',
            severity: 'medium',
            problem: 'রাউটিং এরর',
            causes: ['URL rule ভুল', 'methods ভুল'],
            solution: 'রাউট ঠিক করুন'
        },
        {
            id: 'csrf-flask',
            name: 'CSRF Error',
            title: 'CSRF token missing',
            severity: 'medium',
            problem: 'CSRF টোকেন মিসিং',
            causes: ['csrf_token নেই', 'formে token নেই'],
            solution: 'csrf_token() যোগ করুন'
        },
        {
            id: 'wtforms-error',
            name: 'WTForms Error',
            title: 'WTForms validation error',
            severity: 'medium',
            problem: 'WTForms ভ্যালিডেশন এরর',
            causes: ['ফিল্ড ভুল', 'ভ্যালিডেটর ভুল'],
            solution: 'ফর্ম ঠিক করুন'
        },
        {
            id: 'extension-error',
            name: 'Extension Error',
            title: 'Flask extension error',
            severity: 'medium',
            problem: 'এক্সটেনশন এরর',
            causes: ['extension init ভুল', 'version সমস্যা'],
            solution: 'এক্সটেনশন ঠিক করুন'
        }
    ],
    streamlit: [
        {
            id: 'session-state-error',
            name: 'Session State Error',
            title: 'Session state error',
            severity: 'medium',
            problem: 'সেশন স্টেট এরর',
            causes: ['key নেই', 'ভুল access'],
            solution: 'st.session_state ব্যবহার করুন'
        },
        {
            id: 'component-error',
            name: 'Component Error',
            title: 'Streamlit component error',
            severity: 'medium',
            problem: 'কম্পোনেন্ট এরর',
            causes: ['component নেই', 'props ভুল'],
            solution: 'কম্পোনেন্ট ঠিক করুন'
        },
        {
            id: 'data-loading-error',
            name: 'Data Loading Error',
            title: 'Data loading error',
            severity: 'high',
            problem: 'ডেটা লোডিং এরর',
            causes: ['ফাইল নেই', 'ফরম্যাট ভুল'],
            solution: 'পাথ/ফরম্যাট ঠিক করুন'
        },
        {
            id: 'render-error',
            name: 'Render Error',
            title: 'Streamlit render error',
            severity: 'medium',
            problem: 'রেন্ডার এরর',
            causes: ['ভুল st. ফাংশন', 'অর্ডার ভুল'],
            solution: 'st. ফাংশন ঠিক করুন'
        },
        {
            id: 'cache-error',
            name: 'Cache Error',
            title: '@st.cache এরর',
            severity: 'medium',
            problem: 'ক্যাশে এরর',
            causes: ['ভুল ক্যাশে ব্যবহার', 'প্যারামিটার ভুল'],
            solution: '@st.cache ঠিক ব্যবহার করুন'
        },
        {
            id: 'widget-key-error',
            name: 'Widget Key Error',
            title: 'Widget key error',
            severity: 'medium',
            problem: 'উইজেট কী এরর',
            causes: ['key নেই', 'key duplicate'],
            solution: 'unique key ব্যবহার করুন'
        },
        {
            id: 'multipage-error',
            name: 'Multipage Error',
            title: 'Multipage app error',
            severity: 'medium',
            problem: 'মাল্টিপেজ এরর',
            causes: ['pages ফোল্ডার নেই', 'নাম ভুল'],
            solution: 'pages ফোল্ডার ঠিক করুন'
        },
        {
            id: 'theme-error',
            name: 'Theme Error',
            title: 'Theme configuration error',
            severity: 'low',
            problem: 'থিম কনফিগারেশন এরর',
            causes: ['.streamlit/config.toml ভুল'],
            solution: 'config.toml ঠিক করুন'
        },
        {
            id: 'file-uploader-error',
            name: 'File Uploader Error',
            title: 'File uploader error',
            severity: 'medium',
            problem: 'ফাইল আপলোডার এরর',
            causes: ['accept_multiple_files ভুল', 'type ভুল'],
            solution: 'আপলোডার ঠিক করুন'
        },
        {
            id: 'st-dataframe-error',
            name: 'DataFrame Error',
            title: 'st.dataframe error',
            severity: 'medium',
            problem: 'ডেটাফ্রেম এরর',
            causes: ['ভুল ডেটা টাইপ', 'size বড়'],
            solution: 'ডেটা ঠিক করুন'
        }
    ]
};

// গ্লোবাল এক্সপোজ (পরে ব্যবহারের জন্য)
window.BanglaErrorLibrary = {
    errorData: errorData,
    validateForm: validateForm,
    isValidEmail: isValidEmail,
    Storage: Storage,
    debounce: debounce,
    throttle: throttle
};

console.log('বাংলা কোডিং এরর লাইব্রেরি সফলভাবে লোড হয়েছে!');
