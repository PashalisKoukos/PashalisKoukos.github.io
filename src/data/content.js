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
    bidit: {
        tech: ["Python", "TCP", "Sockets"],
        github: "https://github.com/PashalisKoukos/BidIT",
    },
};

export const skillGroups = {
    security: ["Cybersecurity", "Networking", "Wireshark", "Packet Tracer", "Linux", "Socket Programming"],
    development: ["Java", "Python", "C", "Spring Framework", "Full-Stack Development", "Relational Databases"],
    foundations: ["Algorithms", "Distributed Systems", "Data Analytics"],
};

export const content = {
    en: {
        nav: { projects: "Projects", about: "About", contact: "Contact" },
        hero: {
            greeting: "Hi, I'm",
            title: "Computer Science Student · Cybersecurity & Systems",
            tagline:
                "Third-year Informatics and Telematics student at Harokopio University of Athens. I build secure, networked systems and I'm aiming for a career in cybersecurity and cyber defense.",
            cta: "View projects",
            roles: ["Cybersecurity enthusiast", "Network & systems programmer", "Future cyber defense engineer"],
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
                    id: "bidit",
                    title: "BidIT: Real-Time Auction Platform",
                    description:
                        "A real-time online auction platform built on a custom TCP-based application protocol and sockets.",
                },
            ],
        },
        about: {
            title: "About me",
            paragraphs: [
                "I'm a third-year undergraduate student in Informatics and Telematics at Harokopio University of Athens, originally from Kavala, Greece. Through coursework in computer networks and advanced operating systems, I developed a strong interest in network security and information security.",
                "My goal is a career in cybersecurity and cyber defense, with a focus on security research and new ways to protect personal data, ensure data integrity and enhance privacy. I'm also interested in the defense sector: cyber defense, radar systems and the protection of critical infrastructure.",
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
        contact: {
            title: "Get in touch",
            text: "I'm open to internships and new opportunities, especially in cybersecurity. Feel free to reach out!",
            email: "Email me",
        },
        footer: "Built with React & Vite",
    },

    el: {
        nav: { projects: "Projects", about: "Σχετικά", contact: "Επικοινωνία" },
        hero: {
            greeting: "Γεια, είμαι ο",
            title: "Φοιτητής Πληροφορικής · Cybersecurity & Συστήματα",
            tagline:
                "Φοιτητής τρίτου έτους Πληροφορικής και Τηλεματικής στο Χαροκόπειο Πανεπιστήμιο. Χτίζω ασφαλή δικτυακά συστήματα και στοχεύω σε καριέρα στην κυβερνοασφάλεια και στην κυβερνοάμυνα.",
            cta: "Δες τα projects",
            roles: ["Λάτρης της κυβερνοασφάλειας", "Προγραμματιστής δικτύων & συστημάτων", "Μελλοντικός μηχανικός κυβερνοάμυνας"],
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
                    id: "bidit",
                    title: "BidIT: Πλατφόρμα Δημοπρασιών",
                    description:
                        "Πλατφόρμα online δημοπρασιών σε πραγματικό χρόνο, βασισμένη σε δικό μου πρωτόκολλο εφαρμογής πάνω από TCP και sockets.",
                },
            ],
        },
        about: {
            title: "Σχετικά με εμένα",
            paragraphs: [
                "Είμαι φοιτητής τρίτου έτους Πληροφορικής και Τηλεματικής στο Χαροκόπειο Πανεπιστήμιο, με καταγωγή από την Καβάλα. Μέσα από μαθήματα όπως τα Δίκτυα Υπολογιστών και τα Προχωρημένα Θέματα Λειτουργικών Συστημάτων, ανέπτυξα έντονο ενδιαφέρον για την ασφάλεια δικτύων και πληροφοριών.",
                "Στόχος μου είναι μια καριέρα στην κυβερνοασφάλεια και στην κυβερνοάμυνα, με έμφαση στην έρευνα ασφάλειας και σε νέους τρόπους προστασίας προσωπικών δεδομένων, ακεραιότητας δεδομένων και ιδιωτικότητας. Με ενδιαφέρει επίσης ο αμυντικός τομέας: κυβερνοάμυνα, συστήματα radar και προστασία κρίσιμων υποδομών.",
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
        contact: {
            title: "Επικοινωνία",
            text: "Ενδιαφέρομαι για πρακτική άσκηση και νέες ευκαιρίες, ειδικά στην κυβερνοασφάλεια. Στείλε μου μήνυμα!",
            email: "Στείλε email",
        },
        footer: "Φτιαγμένο με React & Vite",
    },
};