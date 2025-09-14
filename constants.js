// Configuration constants for Shaik Sohel's portfolio website

// Personal Information
const PERSONAL_INFO = {
    name: 'Shaik Sohel',
    role: 'Java Full Stack Developer',
    title: 'Java Full Stack Developer Trainee',
    description: 'My name is Shaik Sohel I am Java Full Stack Developer Trainee at Tap Academy.',
    resumeUrl: '#' // Dummy link as requested
};

// Typing Animation Texts
const TYPING_TEXTS = [
    'Java Full Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'Problem Solver'
];

// Projects data
const PROJECTS = [
    {
        id: 1,
        title: 'Portfolio',
        description: 'Portfolio which is used to describe my achievements and the tech used is nothing but HTML, CSS and JavaScript.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        category: 'Web Development',
        image: 'images/portfolio-project.jpg',
        demoUrl: '#',
        githubUrl: '#',
        featured: true
    },
    {
        id: 2,
        title: 'Java Console Application',
        description: 'A console-based application built with Java demonstrating core programming concepts and JDBC connectivity.',
        technologies: ['Java', 'JDBC', 'MySQL'],
        category: 'Backend Development',
        image: 'images/java-project.jpg',
        demoUrl: '#',
        githubUrl: '#',
        featured: false
    },
    {
        id: 3,
        title: 'Web Development Project',
        description: 'A responsive web application showcasing modern web development practices with interactive features.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
        category: 'Full Stack',
        image: 'images/web-project.jpg',
        demoUrl: '#',
        githubUrl: '#',
        featured: false
    }
];

// Experience data (jobs + education)
const EXPERIENCE = [
    {
        id: 1,
        type: 'training',
        title: 'Java Full Stack Developer Trainee',
        company: 'Tap Academy',
        location: 'Bangalore, India',
        startDate: '2024',
        endDate: 'Present',
        description: 'Currently learning Java Full Stack Development including core Java, web technologies, and database management.',
        skills: ['Java', 'JDBC', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        achievements: [
            'Mastering core Java programming concepts',
            'Learning database connectivity with JDBC',
            'Building responsive web applications',
            'Understanding full-stack development principles'
        ]
    },
    {
        id: 2,
        type: 'education',
        title: 'Full Stack Development Training',
        company: 'Tap Academy',
        location: 'Bangalore, India',
        startDate: '2024',
        endDate: 'Present',
        description: 'Comprehensive training program covering both frontend and backend technologies.',
        skills: ['Java', 'Spring Boot', 'React', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        achievements: [
            'Completed Java fundamentals',
            'Built multiple web applications',
            'Learned database design and management',
            'Developed problem-solving skills'
        ]
    }
];

// Skills data with categories and proficiency levels
const SKILLS = {
    technical: [
        { name: 'Java', icon: 'fab fa-java', proficiency: 85, color: '#f89820' },
        { name: 'JavaScript', icon: 'fab fa-js-square', proficiency: 80, color: '#f7df1e' },
        { name: 'HTML', icon: 'fab fa-html5', proficiency: 90, color: '#e34f26' },
        { name: 'CSS', icon: 'fab fa-css3-alt', proficiency: 85, color: '#1572b6' },
        { name: 'MySQL', icon: 'fas fa-database', proficiency: 75, color: '#4479a1' },
        { name: 'JDBC', icon: 'fas fa-plug', proficiency: 70, color: '#8b5cf6' }
    ],
    tools: [
        { name: 'Git', icon: 'fab fa-git-alt', proficiency: 75, color: '#f05032' },
        { name: 'VS Code', icon: 'fas fa-code', proficiency: 90, color: '#007acc' },
        { name: 'Eclipse', icon: 'fas fa-laptop-code', proficiency: 80, color: '#2c2255' },
        { name: 'GitHub', icon: 'fab fa-github', proficiency: 75, color: '#181717' }
    ],
    soft: [
        { name: 'Problem Solving', icon: 'fas fa-lightbulb', proficiency: 85, color: '#ffd700' },
        { name: 'Team Work', icon: 'fas fa-users', proficiency: 90, color: '#28a745' },
        { name: 'Communication', icon: 'fas fa-comments', proficiency: 80, color: '#17a2b8' },
        { name: 'Learning', icon: 'fas fa-graduation-cap', proficiency: 95, color: '#6f42c1' }
    ]
};

// Contact information
const CONTACT_INFO = {
    email: 'sksohel6458@gmail.com',
    phone: '+91 8886479659',
    location: 'India',
    linkedin: 'https://www.linkedin.com/in/shaik-sohel-21b30b256',
    github: '#', // Can be added later
    twitter: '#', // Can be added later
    availability: 'Available for opportunities'
};

// Social media links with brand colors
const SOCIAL_LINKS = [
    { 
        name: 'Email', 
        url: `mailto:${CONTACT_INFO.email}`, 
        icon: 'fas fa-envelope',
        color: '#ea4335',
        label: 'Send Email'
    },
    { 
        name: 'LinkedIn', 
        url: CONTACT_INFO.linkedin, 
        icon: 'fab fa-linkedin',
        color: '#0077b5',
        label: 'Connect on LinkedIn'
    },
    { 
        name: 'Phone', 
        url: `tel:${CONTACT_INFO.phone}`, 
        icon: 'fas fa-phone',
        color: '#25d366',
        label: 'Call Me'
    }
];

// Code Editor Content for Hero Section
const CODE_EDITOR_CONTENT = [
    'public class ShaikSohel {',
    '    // Java Full Stack Developer Trainee',
    '    private String name = "Shaik Sohel";',
    '    private String email = "sksohel6458@gmail.com";',
    '    private String phone = "+91 8886479659";',
    '    private String role = "Java Full Stack Developer";',
    '    private String company = "Tap Academy";',
    '    private String location = "India";',
    '    ',
    '    private String[] skills = {',
    '        "Java", "JDBC", "MySQL",',
    '        "HTML", "CSS", "JavaScript"',
    '    };',
    '    ',
    '    private String[] interests = {',
    '        "Backend Development",',
    '        "Frontend Development",',
    '        "Problem Solving",',
    '        "Learning New Technologies"',
    '    };',
    '    ',
    '    public void introduce() {',
    '        System.out.println("Hello! I am " + name);',
    '        System.out.println("Contact: " + email);',
    '        System.out.println("Ready to build amazing apps!");',
    '    }',
    '    ',
    '    public static void main(String[] args) {',
    '        ShaikSohel developer = new ShaikSohel();',
    '        developer.introduce();',
    '    }',
    '}'
];

// Animation settings
const ANIMATION_SETTINGS = {
    scrollOffset: 100,
    animationDuration: 1000,
    typingSpeed: 150,
    deletingSpeed: 75,
    loaderDuration: 2000,
    codeTypingSpeed: 50,
    codeLineDelay: 200
};
