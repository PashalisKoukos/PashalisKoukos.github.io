
export const profile = {
    name: "Paschalis Koukos",
    github: "https://github.com/PashalisKoukos",
    linkedin: "https://www.linkedin.com/in/paschalis-koukos-in/",
    email: "pashaliskouk4@gmail.com",
};

// Shared project metadata
export const projectsMeta = {
    airtraffic: {
        tech: [
            "Python",
            "UDP",
            "HMAC-SHA-256",
            "Socket Programming",
            "SQLite",
            "Flask",
        ],
        github: "https://github.com/PashalisKoukos/AirTrafficSim",
    },

    bidit: {
        tech: [
            "Python",
            "TCP Sockets",
            "Client-Server Architecture",
            "Multithreading",
            "Flask",
        ],
        github: "https://github.com/PashalisKoukos/BidIT",
    },

    foodie: {
        tech: [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "REST APIs",
            "RabbitMQ",
            "Docker",
            "Nginx",
            "Prometheus",
            "Python",
        ],
        github: "https://github.com/PashalisKoukos/Foodie-app",
    },

    // Additional academic project
    coach: {
        tech: [
            "Java",
            "Object-Oriented Programming",
            "Swing GUI",
        ],
        github: "https://github.com/PashalisKoukos/CoachManager",
    },
};

// Technical skills
export const skillGroups = {
    security: [
        "Cybersecurity",
        "Computer Networks",
        "Network Security",
        "Socket Programming",
        "Wireshark",
        "Linux",
        "Cisco Packet Tracer",
    ],

    development: [
        "Java",
        "Python",
        "C",
        "JavaScript",
        "HTML",
        "CSS",
        "Spring Boot",
        "REST APIs",
        "PostgreSQL",
        "SQLite",
    ],

    foundations: [
        "Object-Oriented Programming",
        "Algorithms",
        "Data Structures",
        "Distributed Systems",
        "Operating Systems",
        "Client-Server Architecture",
    ],
};

export const content = {
    en: {
        nav: {
            projects: "Projects",
            about: "About",
            education: "Education",
            contact: "Contact",
        },

        hero: {
            greeting: "Hi, I'm",
            title: "Informatics & Telematics Student · 3rd Year",
            tagline:
                "Third-year Informatics and Telematics student at Harokopio University of Athens, with a strong interest in backend development, computer networks, and cybersecurity. I enjoy building backend applications and networked systems while exploring how software and communication protocols work together.",
            cta: "Explore Projects",
            cv: "Download CV",
            roles: [
                "Backend Development",
                "Computer Networks & Distributed Systems",
                "Cybersecurity & Network Security",
            ],
        },

        projects: {
            title: "Selected Projects",
            code: "View Source Code",
            more: "Explore more on GitHub →",
            highlightsTitle: "Key features",
            zoom: "Click to enlarge",

            items: [
                {
                    id: "airtraffic",
                    title: "AirTrafficSim: Secure Air Traffic Simulation",
                    description:
                        "A Python-based air traffic simulation where simulated aircraft communicate with a central server over UDP.",
                    imageAlt: "Diagram of the AirTrafficSim architecture",
                    highlights: [
                        "UDP communication between simulated aircraft and a central server",
                        "HMAC-SHA-256 message authentication",
                        "Packet sequence validation, with checks for malformed or outdated messages",
                        "Aircraft conflict detection",
                        "SQLite data storage and a Flask dashboard for monitoring activity",
                    ],
                },

                {
                    id: "bidit",
                    title: "BidIT: Client-Server Auction Platform",
                    description:
                        "A Python-based auction application built on a custom TCP application protocol and socket programming.",
                    imageAlt: "Diagram of the BidIT client-server architecture",
                    highlights: [
                        "Custom TCP application protocol over sockets",
                        "Multithreaded server with synchronized auction state",
                        "Command-line client",
                        "Flask web interface that talks to the backend through TCP socket connections",
                    ],
                },

                {
                    id: "foodie",
                    title: "Foodie: Street Food Ordering Platform",
                    description:
                        "A distributed food ordering and delivery platform built with Java Spring Boot and PostgreSQL for the Distributed Systems course, integrating two independent external services.",
                    imageAlt: "Component diagram of the Foodie application and its services",
                    highlights: [
                        "Integrates two independent services: Courier Service (REST) for delivery creation and tracking, and HUANOC for phone validation and SMS",
                        "Asynchronous order notifications through RabbitMQ, with a retry policy and a dead-letter queue",
                        "Idempotent Courier requests using a stable key, bounded retries on timeouts, and a 60-second cache for phone validation",
                        "Orders and their items are stored in a single PostgreSQL transaction, and external calls run after the commit",
                        "Layered architecture: Spring MVC with Thymeleaf, REST API, Spring Data JPA and Flyway migrations",
                        "Secured REST API with JWT authentication and ownership checks",
                        "Independent Python clients that authenticate with a JWT and call the REST API directly or through Nginx",
                        "Nginx reverse proxy in front of the application, with request IDs that can be traced in the Foodie logs",
                        "Observability with Actuator, Prometheus metrics and correlation IDs in logs, on local infrastructure run with Docker Compose",
                    ],
                },
            ],
        },

        about: {
            title: "About Me",

            paragraphs: [
                "I am a third-year undergraduate student in Informatics and Telematics at Harokopio University of Athens. My academic background covers core areas of computer science, including programming, algorithms, data structures, databases, computer networks, and operating systems. I am particularly interested in backend development and cybersecurity, while continuing to strengthen my understanding of software engineering and computer systems.",

                "Alongside my university studies, I develop personal and academic projects focused on backend applications and network programming. I have worked with Java, Spring Boot, Python, relational databases, and client-server communication using TCP and UDP sockets. Through projects such as AirTrafficSim and BidIT, I have explored network communication, custom application protocols, message authentication, concurrency, and server-side application design. I am interested in understanding how software systems operate as a whole, from application-level logic to the underlying network protocols.",

                "My main areas of interest within cybersecurity are network security, cyber defense, and data privacy. I am particularly interested in the security of critical infrastructure, defense-related technologies, and the role of organizations such as ENISA in strengthening cybersecurity across Europe. I am also interested in data integrity and the protection of personal information, especially in the context of emerging artificial intelligence technologies. I aim to develop these interests further through practical projects, academic exploration, and continuous learning.",
            ],

            skillsTitle: "Technical Skills",

            groups: {
                security: "Cybersecurity & Networking",
                development: "Software Development",
                foundations: "Computer Science Foundations",
            },

            languagesTitle: "Languages",

            languages: [
                {
                    name: "Greek",
                    level: "Native",
                },
                {
                    name: "English",
                    level: "C1/C2",
                },
                {
                    name: "German",
                    level: "B1/B2/C1",
                },
            ],
        },

        education: {
            title: "Education",
            degree: "Undergraduate Studies in Informatics and Telematics",
            school: "Harokopio University of Athens",
            status: "3rd Year · 5th Semester",

            note:
                "Currently pursuing undergraduate studies in Informatics and Telematics, having successfully completed the first four semesters and earned 125 ECTS credits. My academic background covers fundamental areas of computer science, with an increasing focus on software engineering, computer networks, distributed systems, and cybersecurity.",

            coursesTitle: "Relevant Coursework",

            courses: [
                "Programming I & II",
                "Object-Oriented Programming I & II",
                "Data Structures",
                "Algorithms and Complexity",
                "Computational Mathematics",
                "Discrete Mathematics",
                "Probability and Statistics",
                "Numerical Analysis",
                "Computer Architecture",
                "Logic Design",
                "Operating Systems",
                "Computer Networks",
                "Database Systems",
                "Systems Analysis and Software Technology",
                "Web Application Technologies",
                "Signals and Systems",
                "Digital Technology and Telematics Applications",
            ],

            currentCoursesTitle: "Current Coursework · 5th Semester",

            currentCourses: [
                "Internet Technologies",
                "Economics of Digital Technology",
                "Advanced Topics in Operating Systems",
                "Distributed Systems",
                "Artificial Intelligence",
                "Systems Security",
            ],
        },

        contact: {
            title: "Get in Touch",
            text:
                "I am open to professional opportunities, collaborations, and technical discussions related to backend development, computer networks, and cybersecurity. Feel free to get in touch.",
            email: "Contact Me",
        },

        footer: "Designed & Developed with React and Vite",
    },

    el: {
        nav: {
            projects: "Projects",
            about: "Σχετικά",
            education: "Εκπαίδευση",
            contact: "Επικοινωνία",
        },

        hero: {
            greeting: "Γεια, είμαι ο",
            title: "Φοιτητής Πληροφορικής και Τηλεματικής · 3ο έτος",
            tagline:
                "Φοιτητής τρίτου έτους στο Τμήμα Πληροφορικής και Τηλεματικής του Χαροκοπείου Πανεπιστημίου Αθηνών, με ενδιαφέρον για την ανάπτυξη backend εφαρμογών, τα δίκτυα υπολογιστών και την κυβερνοασφάλεια. Ασχολούμαι με την ανάπτυξη εφαρμογών και δικτυακών συστημάτων, εξερευνώντας τη συνεργασία μεταξύ λογισμικού και πρωτοκόλλων επικοινωνίας.",
            cta: "Εξερεύνησε τα Projects",
            cv: "Λήψη Βιογραφικού",
            roles: [
                "Ανάπτυξη Backend Εφαρμογών",
                "Δίκτυα Υπολογιστών & Κατανεμημένα Συστήματα",
                "Κυβερνοασφάλεια & Ασφάλεια Δικτύων",
            ],
        },

        projects: {
            title: "Επιλεγμένα Projects",
            code: "Προβολή Κώδικα",
            more: "Περισσότερα στο GitHub →",
            highlightsTitle: "Βασικά χαρακτηριστικά",
            zoom: "Κλικ για μεγέθυνση",

            items: [
                {
                    id: "airtraffic",
                    title: "AirTrafficSim: Ασφαλές Σύστημα Προσομοίωσης Εναέριας Κυκλοφορίας",
                    description:
                        "Σύστημα προσομοίωσης εναέριας κυκλοφορίας σε Python, όπου προσομοιωμένα αεροσκάφη επικοινωνούν με κεντρικό server μέσω UDP.",
                    imageAlt: "Διάγραμμα αρχιτεκτονικής του AirTrafficSim",
                    highlights: [
                        "Επικοινωνία UDP μεταξύ προσομοιωμένων αεροσκαφών και κεντρικού server",
                        "Αυθεντικοποίηση μηνυμάτων με HMAC-SHA-256",
                        "Έλεγχος ακολουθίας πακέτων και εντοπισμός μη έγκυρων ή παρωχημένων μηνυμάτων",
                        "Εντοπισμός πιθανών συγκρούσεων αεροσκαφών",
                        "Αποθήκευση δεδομένων σε SQLite και dashboard παρακολούθησης μέσω Flask",
                    ],
                },

                {
                    id: "bidit",
                    title: "BidIT: Πλατφόρμα Δημοπρασιών Client-Server",
                    description:
                        "Εφαρμογή δημοπρασιών σε Python, βασισμένη σε custom πρωτόκολλο εφαρμογής πάνω από TCP και προγραμματισμό sockets.",
                    imageAlt: "Διάγραμμα αρχιτεκτονικής client-server του BidIT",
                    highlights: [
                        "Custom πρωτόκολλο εφαρμογής μέσω TCP sockets",
                        "Multithreaded server με συγχρονισμένη κατάσταση δημοπρασιών",
                        "Client γραμμής εντολών",
                        "Web περιβάλλον Flask που επικοινωνεί με το backend μέσω TCP socket συνδέσεων",
                    ],
                },

                {
                    id: "foodie",
                    title: "Foodie: Πλατφόρμα Παραγγελιών Street Food",
                    description:
                        "Κατανεμημένη πλατφόρμα παραγγελιών και διανομής φαγητού με Java Spring Boot και PostgreSQL, αναπτυγμένη για το μάθημα Κατανεμημένα Συστήματα, που ενσωματώνει δύο ανεξάρτητες εξωτερικές υπηρεσίες.",
                    imageAlt: "Διάγραμμα components της εφαρμογής Foodie και των υπηρεσιών της",
                    highlights: [
                        "Ενσωμάτωση δύο ανεξάρτητων υπηρεσιών: Courier Service (REST) για δημιουργία και παρακολούθηση παραδόσεων και HUANOC για επικύρωση τηλεφώνου και SMS",
                        "Ασύγχρονες ειδοποιήσεις παραγγελιών μέσω RabbitMQ, με πολιτική επαναπροσπαθειών και dead-letter queue",
                        "Idempotent αιτήματα προς το Courier με σταθερό κλειδί, περιορισμένες επαναπροσπάθειες σε timeouts και cache 60 δευτερολέπτων για την επικύρωση τηλεφώνου",
                        "Η παραγγελία και τα items της αποθηκεύονται σε μία συναλλαγή PostgreSQL, ενώ οι εξωτερικές κλήσεις εκτελούνται μετά το commit",
                        "Αρχιτεκτονική σε επίπεδα: Spring MVC με Thymeleaf, REST API, Spring Data JPA και Flyway migrations",
                        "Ασφαλές REST API με αυθεντικοποίηση JWT και ελέγχους ιδιοκτησίας",
                        "Ανεξάρτητοι Python clients που αυθεντικοποιούνται με JWT και καλούν το REST API απευθείας ή μέσω Nginx",
                        "Nginx reverse proxy μπροστά από την εφαρμογή, με request IDs που εντοπίζονται στα logs του Foodie",
                        "Παρατηρησιμότητα με Actuator, μετρικές Prometheus και correlation IDs στα logs, πάνω σε τοπική υποδομή με Docker Compose",
                    ],
                },
            ],
        },
        about: {
            title: "Σχετικά με Εμένα",

            paragraphs: [
                "Είμαι προπτυχιακός φοιτητής τρίτου έτους στο Τμήμα Πληροφορικής και Τηλεματικής του Χαροκοπείου Πανεπιστημίου Αθηνών. Το ακαδημαϊκό μου υπόβαθρο καλύπτει βασικούς τομείς της επιστήμης των υπολογιστών, όπως προγραμματισμό, αλγορίθμους, δομές δεδομένων, βάσεις δεδομένων, δίκτυα υπολογιστών και λειτουργικά συστήματα. Με ενδιαφέρουν ιδιαίτερα η ανάπτυξη backend εφαρμογών και η κυβερνοασφάλεια, ενώ παράλληλα συνεχίζω να ενισχύω τις γνώσεις μου στη μηχανική λογισμικού και στα υπολογιστικά συστήματα.",

                "Παράλληλα με τις σπουδές μου, αναπτύσσω προσωπικά και ακαδημαϊκά projects που εστιάζουν σε backend εφαρμογές και στον δικτυακό προγραμματισμό. Έχω ασχοληθεί με Java, Spring Boot, Python, σχεσιακές βάσεις δεδομένων και επικοινωνία client-server μέσω TCP και UDP sockets. Μέσα από projects όπως τα AirTrafficSim και BidIT, έχω εξερευνήσει τη δικτυακή επικοινωνία, custom πρωτόκολλα εφαρμογών, την αυθεντικοποίηση μηνυμάτων, την ταυτόχρονη εκτέλεση εργασιών και τον σχεδιασμό server-side εφαρμογών. Με ενδιαφέρει η κατανόηση της συνολικής λειτουργίας ενός συστήματος, από τη λογική της εφαρμογής έως τα υποκείμενα δικτυακά πρωτόκολλα.",

                "Τα κύρια ενδιαφέροντά μου στον χώρο της κυβερνοασφάλειας επικεντρώνονται στην ασφάλεια δικτύων, την κυβερνοάμυνα και την προστασία της ιδιωτικότητας. Με ενδιαφέρει ιδιαίτερα η ασφάλεια κρίσιμων υποδομών, οι τεχνολογίες που σχετίζονται με την άμυνα και ο ρόλος οργανισμών όπως ο ENISA στην ενίσχυση της κυβερνοασφάλειας σε ευρωπαϊκό επίπεδο. Παράλληλα, με απασχολούν η ακεραιότητα των δεδομένων και η προστασία των προσωπικών πληροφοριών, ιδιαίτερα στο πλαίσιο της εξέλιξης της τεχνητής νοημοσύνης. Στόχος μου είναι να εξελίξω περαιτέρω αυτά τα ενδιαφέροντα μέσα από πρακτικά projects, ακαδημαϊκή ενασχόληση και συνεχή μάθηση.",
            ],

            skillsTitle: "Τεχνικές Δεξιότητες",

            groups: {
                security: "Κυβερνοασφάλεια & Δίκτυα",
                development: "Ανάπτυξη Λογισμικού",
                foundations: "Θεμελιώδεις Γνώσεις Πληροφορικής",
            },

            languagesTitle: "Γλώσσες",

            languages: [
                {
                    name: "Ελληνικά",
                    level: "Μητρική",
                },
                {
                    name: "Αγγλικά",
                    level: "C1/C2",
                },
                {
                    name: "Γερμανικά",
                    level: "B1/B2/C1",
                },
            ],
        },

        education: {
            title: "Εκπαίδευση",
            degree: "Προπτυχιακές Σπουδές στην Πληροφορική και Τηλεματική",
            school: "Χαροκόπειο Πανεπιστήμιο Αθηνών",
            status: "3ο Έτος · 5ο Εξάμηνο",

            note:
                "Φοιτώ στο Τμήμα Πληροφορικής και Τηλεματικής, έχοντας ολοκληρώσει επιτυχώς τα πρώτα τέσσερα εξάμηνα σπουδών και συγκεντρώσει 125 πιστωτικές μονάδες ECTS. Το ακαδημαϊκό μου υπόβαθρο καλύπτει βασικούς τομείς της επιστήμης των υπολογιστών, με αυξανόμενη εστίαση στη μηχανική λογισμικού, τα δίκτυα υπολογιστών, τα κατανεμημένα συστήματα και την κυβερνοασφάλεια.",

            coursesTitle: "Σχετικά Ακαδημαϊκά Μαθήματα",

            courses: [
                "Προγραμματισμός Ι & ΙΙ",
                "Αντικειμενοστρεφής Προγραμματισμός Ι & ΙΙ",
                "Δομές Δεδομένων",
                "Αλγόριθμοι και Πολυπλοκότητα",
                "Υπολογιστικά Μαθηματικά",
                "Διακριτά Μαθηματικά",
                "Πιθανότητες και Στατιστική",
                "Αριθμητική Ανάλυση",
                "Αρχιτεκτονική Υπολογιστών",
                "Λογική Σχεδίαση",
                "Λειτουργικά Συστήματα",
                "Δίκτυα Υπολογιστών",
                "Βάσεις Δεδομένων",
                "Ανάλυση Συστημάτων και Τεχνολογία Λογισμικού",
                "Τεχνολογίες Εφαρμογών Ιστού",
                "Σήματα και Συστήματα",
                "Ψηφιακή Τεχνολογία και Εφαρμογές Τηλεματικής",
            ],

            currentCoursesTitle: "Τρέχοντα Μαθήματα · 5ο Εξάμηνο",

            currentCourses: [
                "Τεχνολογίες Διαδικτύου",
                "Οικονομικά της Ψηφιακής Τεχνολογίας",
                "Προηγμένα Θέματα Λειτουργικών Συστημάτων",
                "Κατανεμημένα Συστήματα",
                "Τεχνητή Νοημοσύνη",
                "Ασφάλεια Συστημάτων",
            ],
        },

        contact: {
            title: "Επικοινωνία",
            text:
                "Είμαι ανοιχτός σε επαγγελματικές ευκαιρίες, συνεργασίες και τεχνικές συζητήσεις γύρω από την ανάπτυξη backend εφαρμογών, τα δίκτυα υπολογιστών και την κυβερνοασφάλεια. Μπορείς να επικοινωνήσεις μαζί μου.",
            email: "Επικοινωνία μέσω Email",
        },

        footer: "Σχεδιάστηκε και αναπτύχθηκε με React και Vite",
    },
};
