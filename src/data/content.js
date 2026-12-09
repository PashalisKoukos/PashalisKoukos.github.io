export const profile = {
    name: "Paschalis Koukos",
    github: "https://github.com/PashalisKoukos",
    linkedin: "https://www.linkedin.com/in/paschalis-koukos-in/",
    email: "pashaliskouk4@gmail.com",
};

// Κοινά (ίδια και στις 2 γλώσσες): τεχνολογίες και links
export const projectsMeta = {
    foodie: {
        tech: ["Java", "Spring Boot", "PostgreSQL", "REST APIs"],
        github: "https://github.com/PashalisKoukos/Foodie-app",
    },
    airtraffic: {
        tech: ["Python", "UDP", "HMAC-SHA-256", "SQLite", "Flask"],
        github: "https://github.com/PashalisKoukos/AirTrafficSim",
    },
    coach: {
        tech: ["Java", "OOP","GUI Swing"],
        github: "https://github.com/PashalisKoukos/CoachManager",
    },
};

export const skillGroups = {
    security: ["Cybersecurity", "Networking", "Wireshark", "Packet Tracer", "Linux", "Socket Programming"],
    development: ["Java", "Python", "C", "Spring Framework", "Full-Stack Development", "Relational Databases"],
    foundations: ["Algorithms", "Distributed Systems", "Data Analytics"],
};

export const content = {
    en: {
        nav: { projects: "Projects", about: "About", education: "Education", contact: "Contact" },
        hero: {
            greeting: "Hi, I'm",
            title: "Informatics & Telematics Student · 3rd Year",
            tagline:
                "Third-year student at Harokopio University of Athens. I work on backend and networked applications, and I'm focusing my studies on cybersecurity.",
            cta: "View projects",
            cv: "Download CV",
            roles: ["Backend & full-stack development", "Networks & distributed systems", "Cybersecurity & privacy"],
        },
        projects: {
            title: "Selected Projects",
            code: "Code",
            more: "More on GitHub →",
            items: [
                {
                    id: "foodie",
                    title: "Foodie: Street Food Ordering Platform",
                    description:
                        "A distributed web application for street food ordering and delivery, featuring secure REST APIs, third-party service integration and fault-tolerant design.",
                },
                {
                    id: "airtraffic",
                    title: "AirTrafficSim: Air Traffic Simulation",
                    description:
                        "A real-time air traffic simulation system using a custom UDP protocol with HMAC-SHA-256 message authentication, packet sequencing, SQLite storage and an interactive Flask dashboard.",
                },
                {
                    id: "coach",
                    title: "CoachManager: Java Application",
                    description:
                        "A Java application developed for the Object-Oriented Programming II course at Harokopio University, applying object-oriented design principles.",
                },
            ],
        },
        about: {
            title: "About me",
            paragraphs: [
                "I'm a third-year student in Informatics and Telematics at Harokopio University of Athens, originally from Kavala. I've completed the core curriculum, which covers programming, algorithms, databases, computer networks, operating systems and distributed systems, and I'm now in the elective part of the program, where I'm focusing on cybersecurity.",
                "Alongside my courses I build projects: Java web applications with Spring Boot and PostgreSQL, and Python network applications over custom TCP and UDP protocols, including message authentication with HMAC. I like understanding how a system works end to end, from the application logic down to the network.",
                "Within cybersecurity, two areas interest me the most. The first is security at the national and international level: cyber defense, defense-related technologies such as radar systems, and the work of organizations like ENISA. The second is privacy and data integrity, especially how personal data can be better protected in the age of AI, which I'd like to explore through research. I'm also keeping an open mind about other areas of computer science.",
            ],
            skillsTitle: "Skills",
            groups: {
                security: "Security & Networking",
                development: "Development",
                foundations: "Foundations",
            },
            languagesTitle: "Languages",
            languages: [
                { name: "Greek", level: "Native" },
                { name: "English", level: "Full professional" },
                { name: "German", level: "Professional working" },
            ],
        },
        education: {
            title: "Education",
            degree: "BSc in Informatics and Telematics",
            school: "Harokopio University of Athens",
            status: "3rd year",
            note: "Core curriculum completed. Currently in the elective part of the program, focusing on cybersecurity.",
            coursesTitle: "Relevant coursework",
            courses: [
                "Computer Networks",
                "Advanced Topics in Operating Systems",
                "Object-Oriented Programming II",
                "Algorithms",
                "Distributed Systems",
                "Databases",
            ],
        },
        contact: {
            title: "Get in touch",
            text: "If you'd like to talk about a project, an idea, or anything related to technology and security, feel free to reach out.",
            email: "Email me",
        },
        footer: "Built with React & Vite",
    },

    el: {
        nav: { projects: "Projects", about: "Σχετικά", education: "Εκπαίδευση", contact: "Επικοινωνία" },
        hero: {
            greeting: "Γεια, είμαι ο",
            title: "Φοιτητής Πληροφορικής και Τηλεματικής · 3ο έτος",
            tagline:
                "Φοιτητής τρίτου έτους στο Χαροκόπειο Πανεπιστήμιο. Δουλεύω σε backend και δικτυακές εφαρμογές και κατευθύνω τις σπουδές μου προς την κυβερνοασφάλεια.",
            cta: "Δες τα projects",
            cv: "Κατέβασε το CV",
            roles: ["Backend & full-stack ανάπτυξη", "Δίκτυα & κατανεμημένα συστήματα", "Κυβερνοασφάλεια & ιδιωτικότητα"],
        },
        projects: {
            title: "Επιλεγμένα Projects",
            code: "Κώδικας",
            more: "Περισσότερα στο GitHub →",
            items: [
                {
                    id: "foodie",
                    title: "Foodie: Πλατφόρμα Παραγγελιών Street Food",
                    description:
                        "Κατανεμημένη web εφαρμογή για παραγγελίες και delivery street food, με ασφαλή REST APIs, ενσωμάτωση υπηρεσιών τρίτων και ανθεκτικότητα σε σφάλματα.",
                },
                {
                    id: "airtraffic",
                    title: "AirTrafficSim: Προσομοίωση Εναέριας Κυκλοφορίας",
                    description:
                        "Σύστημα προσομοίωσης εναέριας κυκλοφορίας σε πραγματικό χρόνο, με δικό μου UDP πρωτόκολλο, HMAC-SHA-256 αυθεντικοποίηση μηνυμάτων, αρίθμηση πακέτων, SQLite και διαδραστικό Flask dashboard.",
                },
                {
                    id: "coach",
                    title: "CoachManager: Εφαρμογή σε Java",
                    description:
                        "Εφαρμογή σε Java που αναπτύχθηκε στο μάθημα Αντικειμενοστρεφής Προγραμματισμός ΙΙ του Χαροκοπείου Πανεπιστημίου, με εφαρμογή αρχών αντικειμενοστρεφούς σχεδίασης.",
                },
            ],
        },
        about: {
            title: "Σχετικά με εμένα",
            paragraphs: [
                "Είμαι φοιτητής τρίτου έτους Πληροφορικής και Τηλεματικής στο Χαροκόπειο Πανεπιστήμιο, με καταγωγή από την Καβάλα. Έχω ολοκληρώσει τον βασικό κορμό σπουδών, που καλύπτει προγραμματισμό, αλγορίθμους, βάσεις δεδομένων, δίκτυα υπολογιστών, λειτουργικά συστήματα και κατανεμημένα συστήματα, και βρίσκομαι πλέον στο έτος επιλογής, όπου εστιάζω στην κυβερνοασφάλεια.",
                "Παράλληλα με τα μαθήματα φτιάχνω projects: web εφαρμογές σε Java με Spring Boot και PostgreSQL, και δικτυακές εφαρμογές σε Python πάνω σε δικά μου πρωτόκολλα TCP και UDP, με αυθεντικοποίηση μηνυμάτων μέσω HMAC. Μου αρέσει να καταλαβαίνω πώς λειτουργεί ένα σύστημα από άκρη σε άκρη, από τη λογική της εφαρμογής μέχρι το δίκτυο.",
                "Μέσα στην κυβερνοασφάλεια, δύο τομείς με ενδιαφέρουν περισσότερο. Ο πρώτος είναι η ασφάλεια σε επίπεδο κρατών και διεθνών οργανισμών: κυβερνοάμυνα, αμυντικές τεχνολογίες όπως τα συστήματα radar, και το έργο οργανισμών όπως ο ENISA. Ο δεύτερος είναι η ιδιωτικότητα και η ακεραιότητα των δεδομένων, ειδικά το πώς μπορούν να προστατευτούν καλύτερα τα προσωπικά δεδομένα στην εποχή του AI, κάτι που θα ήθελα να εξερευνήσω μέσα από έρευνα. Παράλληλα, κρατάω ανοιχτό το μυαλό μου και για άλλους τομείς της πληροφορικής.",
            ],
            skillsTitle: "Δεξιότητες",
            groups: {
                security: "Ασφάλεια & Δίκτυα",
                development: "Ανάπτυξη",
                foundations: "Βάσεις",
            },
            languagesTitle: "Γλώσσες",
            languages: [
                { name: "Ελληνικά", level: "Μητρική" },
                { name: "Αγγλικά", level: "Full professional" },
                { name: "Γερμανικά", level: "Professional working" },
            ],
        },
        education: {
            title: "Εκπαίδευση",
            degree: "Πτυχίο Πληροφορικής και Τηλεματικής",
            school: "Χαροκόπειο Πανεπιστήμιο Αθηνών",
            status: "3ο έτος",
            note: "Έχει ολοκληρωθεί ο βασικός κορμός. Βρίσκομαι στο έτος επιλογής, με εστίαση στην κυβερνοασφάλεια.",
            coursesTitle: "Σχετικά μαθήματα",
            courses: [
                "Δίκτυα Υπολογιστών",
                "Προχωρημένα Θέματα Λειτουργικών Συστημάτων",
                "Αντικειμενοστρεφής Προγραμματισμός ΙΙ",
                "Αλγόριθμοι",
                "Κατανεμημένα Συστήματα",
                "Βάσεις Δεδομένων",
            ],
        },
        contact: {
            title: "Επικοινωνία",
            text: "Αν θέλεις να μιλήσουμε για ένα project, μια ιδέα ή οτιδήποτε σχετίζεται με την τεχνολογία και την ασφάλεια, στείλε μου μήνυμα.",
            email: "Στείλε email",
        },
        footer: "Φτιαγμένο με React & Vite",
    },
};