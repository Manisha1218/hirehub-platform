
        // ============ DATA ============
        const interviewQuestions = {
            behavioral: [
                { q: "Tell me about a time you faced a significant challenge at work. How did you handle it?", hint: "Use the STAR method: Situation, Task, Action, Result. Focus on your specific contribution." },
                { q: "Describe a situation where you had to work with a difficult team member.", hint: "Emphasize empathy, communication strategies, and the positive outcome you achieved." },
                { q: "Tell me about a project you're particularly proud of.", hint: "Highlight the impact, your role, and what you learned from the experience." },
                { q: "Describe a time when you had to learn something new quickly.", hint: "Focus on your learning process, resources used, and how you applied the knowledge." },
                { q: "Tell me about a time you failed. What did you learn?", hint: "Be honest, show self-awareness, and emphasize growth and what you'd do differently." }
            ],
            technical: [
                { q: "Explain how you would design a URL shortening service like bit.ly.", hint: "Consider: database schema, hashing algorithm, caching, rate limiting, and scalability." },
                { q: "What's the difference between SQL and NoSQL databases? When would you use each?", hint: "Discuss ACID properties, scalability, data structure, and use case examples." },
                { q: "How would you optimize a slow-loading web application?", hint: "Consider: database queries, caching, CDN, lazy loading, code splitting, image optimization." },
                { q: "Explain the concept of microservices architecture and its trade-offs.", hint: "Discuss: scalability, deployment independence, complexity, network latency, data consistency." },
                { q: "How would you handle authentication in a web application?", hint: "Cover: JWT, sessions, OAuth, refresh tokens, secure storage, and common vulnerabilities." }
            ]
        };

        const careerPaths = [
            { 
                title: "Senior Software Engineer", 
                match: 92, 
                salary: "$150k - $200k",
                growth: "High demand",
                skills: ["System Design", "Leadership", "Code Review", "Mentoring"],
                gap: ["System Design", "Cloud Architecture"]
            },
            { 
                title: "Tech Lead", 
                match: 78, 
                salary: "$160k - $220k",
                growth: "Growing demand",
                skills: ["Architecture", "Team Management", "Stakeholder Communication"],
                gap: ["Team Management", "Project Planning"]
            },
            { 
                title: "Staff Engineer", 
                match: 65, 
                salary: "$200k - $280k",
                growth: "High demand",
                skills: ["Technical Strategy", "Cross-team Collaboration", "Technical Vision"],
                gap: ["Technical Strategy", "Organizational Influence"]
            }
        ];

        const keywords = {
            found: ["JavaScript", "React", "Node.js", "Python", "Git", "REST API", "Agile", "Teamwork"],
            missing: ["AWS", "TypeScript", "Docker", "Kubernetes", "CI/CD", "Microservices"]
        };

        const sectionAnalysis = [
            { name: "Contact Info", score: 100, status: "complete" },
            { name: "Summary", score: 85, status: "good" },
            { name: "Experience", score: 90, status: "good" },
            { name: "Skills", score: 75, status: "needs-improvement" },
            { name: "Education", score: 100, status: "complete" }
        ];

        const resumeRecommendations = [
            { priority: "high", text: "Add quantifiable achievements to your experience section (e.g., 'Increased performance by 40%')" },
            { priority: "high", text: "Include missing ATS keywords: AWS, TypeScript, Docker" },
            { priority: "medium", text: "Expand your skills section with technical proficiencies" },
            { priority: "medium", text: "Add a certifications section to highlight credentials" },
            { priority: "low", text: "Consider adding links to your GitHub or portfolio" }
        ];

        const learningResources = [
            { title: "System Design Primer", type: "GitHub Repository", duration: "Self-paced", url: "#" },
            { title: "AWS Certified Solutions Architect", type: "Certification", duration: "60 hours", url: "#" },
            { title: "Docker & Kubernetes Course", type: "Online Course", duration: "25 hours", url: "#" },
            { title: "Technical Leadership Program", type: "Course Series", duration: "40 hours", url: "#" }
        ];

        const achievements = [
            { title: "First Interview", desc: "Complete your first mock interview", unlocked: true },
            { title: "Week Warrior", desc: "7-day practice streak", unlocked: true },
            { title: "Rising Star", desc: "Score above 80%", unlocked: true },
            { title: "Consistent", desc: "14-day practice streak", unlocked: true },
            { title: "Expert", desc: "Complete 50 interviews", unlocked: false },
            { title: "Perfectionist", desc: "Score 100% on an interview", unlocked: false }
        ];

        const recentSessions = [
            { type: "Behavioral", score: 82, date: "Today", duration: "15 min" },
            { type: "Technical", score: 75, date: "Yesterday", duration: "20 min" },
            { type: "Mixed", score: 88, date: "2 days ago", duration: "18 min" }
        ];

        const skillProgressData = [
            { name: "Communication", progress: 85 },
            { name: "Technical Knowledge", progress: 78 },
            { name: "Problem Solving", progress: 90 },
            { name: "Leadership", progress: 65 },
            { name: "System Design", progress: 55 }
        ];

        const progressData = [65, 70, 68, 75, 78, 82, 80, 85, 83, 88, 85, 90];

        // ============ STATE ============
        let currentPage = 'home';
        let userSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'];
        let currentQuestionIndex = 0;
        let currentQuestions = [];
        let interviewAnswers = [];

        // ============ INITIALIZATION ============
        document.addEventListener('DOMContentLoaded', () => {
            initializeNavigation();
            initializeMobileMenu();
            initializeResumeUpload();
            renderCareerPaths();
            renderSkillGaps();
            renderLearningResources();
            renderProgressChart();
            renderSkillProgress();
            renderAchievements();
            renderRecentSessions();
            renderSelectedSkills();
            renderSuggestedSkills();
            animateStagger();
        });

        // ============ NAVIGATION ============
        function initializeNavigation() {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    const page = link.dataset.page;
                    if (page) navigateTo(page);
                });
            });
        }

        function navigateTo(pageId) {
            currentPage = pageId;

            // Update nav
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.dataset.page === pageId);
            });

            // Update pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });

            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }

            // Close mobile menu
            document.getElementById('mobileMenu').classList.add('hidden');
            document.getElementById('mobileMenu').classList.remove('flex');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Re-animate
            setTimeout(animateStagger, 100);
        }

        function initializeMobileMenu() {
            const menuBtn = document.getElementById('mobileMenuBtn');
            const closeBtn = document.getElementById('closeMobileMenu');
            const menu = document.getElementById('mobileMenu');

            menuBtn.addEventListener('click', () => {
                menu.classList.remove('hidden');
                menu.classList.add('flex');
            });

            closeBtn.addEventListener('click', () => {
                menu.classList.add('hidden');
                menu.classList.remove('flex');
            });
        }

        // ============ INTERVIEW ============
        function startInterview() {
            const type = document.getElementById('interviewType').value;
            currentQuestions = type === 'mixed' 
                ? [...interviewQuestions.behavioral.slice(0, 3), ...interviewQuestions.technical.slice(0, 2)]
                : interviewQuestions[type];
            
            currentQuestionIndex = 0;
            interviewAnswers = [];

            document.getElementById('interviewSetup').classList.add('hidden');
            document.getElementById('interviewSession').classList.remove('hidden');
            document.getElementById('interviewResults').classList.add('hidden');
            document.getElementById('aiFeedback').classList.add('hidden');

            loadQuestion();
        }

        function loadQuestion() {
            const question = currentQuestions[currentQuestionIndex];
            document.getElementById('questionText').textContent = question.q;
            document.getElementById('currentQ').textContent = currentQuestionIndex + 1;
            document.getElementById('totalQ').textContent = currentQuestions.length;
            document.getElementById('interviewProgress').style.width = 
                ((currentQuestionIndex + 1) / currentQuestions.length * 100) + '%';
            document.getElementById('answerInput').value = '';
            document.getElementById('hintBox').classList.add('hidden');
            document.getElementById('aiFeedback').classList.add('hidden');
        }

        function showHint() {
            const question = currentQuestions[currentQuestionIndex];
            document.getElementById('hintText').textContent = question.hint;
            document.getElementById('hintBox').classList.remove('hidden');
        }

        function submitAnswer() {
            const answer = document.getElementById('answerInput').value.trim();
            if (!answer) return;

            interviewAnswers.push({ question: currentQuestions[currentQuestionIndex], answer });

            // Show AI feedback
            const feedback = generateFeedback(answer);
            document.getElementById('aiFeedback').classList.remove('hidden');
            document.getElementById('feedbackContent').innerHTML = feedback;

            // Move to next question after delay
            setTimeout(() => {
                if (currentQuestionIndex < currentQuestions.length - 1) {
                    currentQuestionIndex++;
                    loadQuestion();
                } else {
                    showResults();
                }
            }, 2000);
        }

        function generateFeedback(answer) {
            const scores = {
                clarity: Math.floor(Math.random() * 20) + 70,
                structure: Math.floor(Math.random() * 20) + 70,
                depth: Math.floor(Math.random() * 20) + 70
            };

            return `
                <div class="grid grid-cols-3 gap-4 mb-4">
                    <div class="text-center">
                        <p class="text-2xl font-bold" style="color: var(--accent)">${scores.clarity}%</p>
                        <p class="text-xs text-[var(--fg-muted)]">Clarity</p>
                    </div>
                    <div class="text-center">
                        <p class="text-2xl font-bold" style="color: var(--secondary)">${scores.structure}%</p>
                        <p class="text-xs text-[var(--fg-muted)]">Structure</p>
                    </div>
                    <div class="text-center">
                        <p class="text-2xl font-bold" style="color: var(--tertiary)">${scores.depth}%</p>
                        <p class="text-xs text-[var(--fg-muted)]">Depth</p>
                    </div>
                </div>
                <p class="text-sm text-[var(--fg-muted)]">
                    ${scores.clarity > 80 ? 'Your answer was clear and concise.' : 'Consider making your response more concise.'} 
                    ${scores.structure > 80 ? 'Great use of structured response.' : 'Try using the STAR method for better structure.'}
                </p>
            `;
        }

        function skipQuestion() {
            interviewAnswers.push({ question: currentQuestions[currentQuestionIndex], answer: '[Skipped]' });
            if (currentQuestionIndex < currentQuestions.length - 1) {
                currentQuestionIndex++;
                loadQuestion();
            } else {
                showResults();
            }
        }

        function showResults() {
            document.getElementById('interviewSession').classList.add('hidden');
            document.getElementById('interviewResults').classList.remove('hidden');

            const finalScore = Math.floor(Math.random() * 20) + 75;
            const circumference = 2 * Math.PI * 40;
            const offset = circumference - (finalScore / 100 * circumference);

            setTimeout(() => {
                document.getElementById('scoreCircle').style.strokeDasharray = `${circumference - offset} ${circumference}`;
                document.getElementById('finalScore').textContent = finalScore;
                document.getElementById('clarityScore').textContent = Math.floor(Math.random() * 15) + 75 + '%';
                document.getElementById('structureScore').textContent = Math.floor(Math.random() * 15) + 70 + '%';
                document.getElementById('depthScore').textContent = Math.floor(Math.random() * 15) + 72 + '%';
            }, 300);

            const improvements = [
                "Practice more system design questions",
                "Add more specific metrics to your answers",
                "Improve response structure with STAR method",
                "Work on concise communication"
            ];

            document.getElementById('improvementAreas').innerHTML = improvements.map(i => `
                <div class="flex items-center gap-3 p-3 rounded-lg bg-[var(--bg-elevated)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="12"/>
                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    <span class="text-sm">${i}</span>
                </div>
            `).join('');
        }

        function resetInterview() {
            document.getElementById('interviewSetup').classList.remove('hidden');
            document.getElementById('interviewSession').classList.add('hidden');
            document.getElementById('interviewResults').classList.add('hidden');
        }

        // ============ RESUME ============
        function initializeResumeUpload() {
            const uploadZone = document.getElementById('uploadZone');
            const resumeInput = document.getElementById('resumeInput');

            uploadZone.addEventListener('click', () => resumeInput.click());

            uploadZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadZone.classList.add('dragover');
            });

            uploadZone.addEventListener('dragleave', () => {
                uploadZone.classList.remove('dragover');
            });

            uploadZone.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadZone.classList.remove('dragover');
                if (e.dataTransfer.files.length) {
                    handleResumeUpload(e.dataTransfer.files[0]);
                }
            });

            resumeInput.addEventListener('change', (e) => {
                if (e.target.files.length) {
                    handleResumeUpload(e.target.files[0]);
                }
            });
        }

        function handleResumeUpload(file) {
            document.getElementById('uploadZone').classList.add('hidden');
            document.getElementById('uploadProgress').classList.remove('hidden');
            document.getElementById('uploadFileName').textContent = file.name;

            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(showResumeResults, 500);
                }
                document.getElementById('uploadProgressFill').style.width = progress + '%';
            }, 200);
        }

        function showResumeResults() {
            document.getElementById('resumeResults').classList.remove('hidden');

            const atsScore = Math.floor(Math.random() * 20) + 72;
            const circumference = 2 * Math.PI * 40;
            const offset = circumference - (atsScore / 100 * circumference);

            setTimeout(() => {
                document.getElementById('atsScoreCircle').style.strokeDasharray = `${circumference - offset} ${circumference}`;
                document.getElementById('atsScore').textContent = atsScore;
            }, 300);

            document.getElementById('atsVerdict').textContent = atsScore > 80 
                ? 'Excellent! Your resume is well-optimized for ATS.'
                : atsScore > 60 
                    ? 'Good, but there\'s room for improvement.'
                    : 'Your resume needs optimization for better ATS compatibility.';

            // Keywords
            document.getElementById('foundKeywords').innerHTML = keywords.found.map(k => 
                `<span class="skill-badge"><span class="w-1.5 h-1.5 rounded-full bg-[var(--success)]"></span>${k}</span>`
            ).join('');

            document.getElementById('missingKeywords').innerHTML = keywords.missing.map(k => 
                `<span class="skill-badge" style="border-color: var(--warning)"><span class="w-1.5 h-1.5 rounded-full bg-[var(--warning)]"></span>${k}</span>`
            ).join('');

            // Section analysis
            document.getElementById('sectionAnalysis').innerHTML = sectionAnalysis.map(s => `
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm">${s.name}</span>
                        <span class="text-sm font-medium" style="color: ${s.score >= 90 ? 'var(--success)' : s.score >= 75 ? 'var(--accent)' : 'var(--warning)'}">${s.score}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${s.score}%; background: ${s.score >= 90 ? 'var(--success)' : s.score >= 75 ? 'var(--accent)' : 'var(--warning)'}"></div>
                    </div>
                </div>
            `).join('');

            // Recommendations
            document.getElementById('resumeRecommendations').innerHTML = resumeRecommendations.map(r => `
                <div class="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-elevated)]">
                    <span class="tag ${r.priority === 'high' ? 'tag-accent' : r.priority === 'medium' ? 'tag-secondary' : 'tag-muted'}">${r.priority.toUpperCase()}</span>
                    <span class="text-sm">${r.text}</span>
                </div>
            `).join('');
        }

        // ============ CAREER PATH ============
        function renderSelectedSkills() {
            document.getElementById('selectedSkills').innerHTML = userSkills.map(s => `
                <span class="skill-badge">
                    ${s}
                    <button onclick="removeSkill('${s}')" class="ml-1 text-[var(--fg-muted)] hover:text-[var(--fg)]">&times;</button>
                </span>
            `).join('');
        }

        function renderSuggestedSkills() {
            const suggested = ['TypeScript', 'AWS', 'Docker', 'GraphQL', 'MongoDB', 'Kubernetes'];
            document.getElementById('suggestedSkills').innerHTML = suggested.map(s => `
                <button onclick="addSkillDirect('${s}')" class="tag tag-muted hover:bg-[var(--accent-dim)] hover:text-[var(--accent)] cursor-pointer transition-colors">${s}</button>
            `).join('');
        }

        function addSkill() {
            const input = document.getElementById('skillInput');
            const skill = input.value.trim();
            if (skill && !userSkills.includes(skill)) {
                userSkills.push(skill);
                renderSelectedSkills();
                input.value = '';
            }
        }

        function addSkillDirect(skill) {
            if (!userSkills.includes(skill)) {
                userSkills.push(skill);
                renderSelectedSkills();
            }
        }

        function removeSkill(skill) {
            userSkills = userSkills.filter(s => s !== skill);
            renderSelectedSkills();
        }

        function renderCareerPaths() {
            document.getElementById('careerPaths').innerHTML = careerPaths.map(path => `
                <div class="card p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h4 class="font-bold text-lg">${path.title}</h4>
                            <p class="text-sm text-[var(--fg-muted)]">${path.salary}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-2xl font-bold" style="color: var(--accent)">${path.match}%</p>
                            <p class="text-xs text-[var(--fg-muted)]">match</p>
                        </div>
                    </div>
                    <p class="text-sm text-[var(--success)] mb-3">${path.growth}</p>
                    <div class="flex flex-wrap gap-2 mb-3">
                        ${path.skills.map(s => `<span class="tag tag-muted">${s}</span>`).join('')}
                    </div>
                    <p class="text-sm text-[var(--fg-muted)]">
                        <span style="color: var(--warning)">Skills to develop:</span> ${path.gap.join(', ')}
                    </p>
                </div>
            `).join('');
        }

        function renderSkillGaps() {
            const gaps = [
                { skill: 'System Design', importance: 95, resources: 12 },
                { skill: 'Cloud Architecture', importance: 88, resources: 8 },
                { skill: 'Team Management', importance: 75, resources: 15 },
                { skill: 'Technical Strategy', importance: 70, resources: 6 }
            ];

            document.getElementById('skillGaps').innerHTML = gaps.map(g => `
                <div class="flex items-center gap-4 py-3 border-b border-[var(--border)] last:border-0">
                    <div class="flex-1">
                        <p class="font-medium">${g.skill}</p>
                        <p class="text-sm text-[var(--fg-muted)]">${g.resources} resources available</p>
                    </div>
                    <div class="w-24">
                        <div class="progress-bar">
                            <div class="progress-fill bg-[var(--accent)]" style="width: ${g.importance}%"></div>
                        </div>
                        <p class="text-xs text-[var(--fg-muted)] mt-1">${g.importance}% important</p>
                    </div>
                </div>
            `).join('');
        }

        function renderLearningResources() {
            document.getElementById('learningResources').innerHTML = learningResources.map(r => `
                <div class="p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors cursor-pointer">
                    <p class="font-medium mb-1">${r.title}</p>
                    <div class="flex items-center gap-2 text-sm text-[var(--fg-muted)]">
                        <span class="tag tag-secondary text-xs">${r.type}</span>
                        <span>${r.duration}</span>
                    </div>
                </div>
            `).join('');
        }

        // ============ PROGRESS ============
        function renderProgressChart() {
            const container = document.getElementById('progressChart');
            const width = container.offsetWidth || 600;
            const height = 180;
            const maxVal = Math.max(...progressData);
            const minVal = Math.min(...progressData) - 10;
            const range = maxVal - minVal;

            const points = progressData.map((val, i) => {
                const x = (i / (progressData.length - 1)) * width;
                const y = height - ((val - minVal) / range) * height * 0.8 - 20;
                return `${x},${y}`;
            }).join(' ');

            const areaPoints = `0,${height} ${points} ${width},${height}`;

            container.innerHTML = `
                <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="rgba(163, 230, 53, 0.3)"/>
                            <stop offset="100%" stop-color="rgba(163, 230, 53, 0)"/>
                        </linearGradient>
                    </defs>
                    <polygon points="${areaPoints}" fill="url(#chartGrad)"/>
                    <polyline points="${points}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
                    ${progressData.map((val, i) => {
                        const x = (i / (progressData.length - 1)) * width;
                        const y = height - ((val - minVal) / range) * height * 0.8 - 20;
                        return `<circle cx="${x}" cy="${y}" r="4" fill="var(--accent)"/>`;
                    }).join('')}
                </svg>
                <div class="flex justify-between text-xs text-[var(--fg-muted)] mt-2">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                </div>
            `;
        }

        function renderSkillProgress() {
            document.getElementById('skillProgress').innerHTML = skillProgressData.map(s => `
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm">${s.name}</span>
                        <span class="text-sm font-medium" style="color: var(--accent)">${s.progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)]" style="width: ${s.progress}%"></div>
                    </div>
                </div>
            `).join('');
        }

        function renderAchievements() {
            document.getElementById('achievements').innerHTML = achievements.map(a => `
                <div class="achievement ${a.unlocked ? '' : 'opacity-50'}">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-lg ${a.unlocked ? 'bg-[var(--accent)]' : 'bg-[var(--bg-elevated)]'} flex items-center justify-center">
                            ${a.unlocked 
                                ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--bg)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
                                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--fg-muted)" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
                            }
                        </div>
                        <div>
                            <p class="font-medium">${a.title}</p>
                            <p class="text-xs text-[var(--fg-muted)]">${a.desc}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function renderRecentSessions() {
            document.getElementById('recentSessions').innerHTML = recentSessions.map(s => `
                <div class="flex items-center gap-4 p-4 rounded-lg bg-[var(--bg-elevated)]">
                    <div class="w-10 h-10 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <p class="font-medium">${s.type} Interview</p>
                        <p class="text-sm text-[var(--fg-muted)]">${s.date} · ${s.duration}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-lg font-bold" style="color: var(--accent)">${s.score}%</p>
                    </div>
                </div>
            `).join('');
        }

        function exportProgress() {
            window.print();
        }

        // ============ ANIMATIONS ============
        function animateStagger() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, index * 100);
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.stagger').forEach(item => {
                item.classList.remove('visible');
                observer.observe(item);
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.getElementById('mobileMenu').classList.add('hidden');
                document.getElementById('mobileMenu').classList.remove('flex');
            }
        });
