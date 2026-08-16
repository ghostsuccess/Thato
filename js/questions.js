const questions = [

    // =========================
    // WORD
    // =========================

    {
        id: 1,
        category: "Word",
        difficulty: "Easy",
        question: "Which tab is used to insert a table into a document?",
        options: ["Home", "Insert", "Review", "View"],
        answer: 1
    },

    {
        id: 2,
        category: "Word",
        difficulty: "Easy",
        question: "Which shortcut saves a Microsoft Word document?",
        options: ["Ctrl + P", "Ctrl + S", "Ctrl + C", "Ctrl + Z"],
        answer: 1
    },

    {
        id: 3,
        category: "Word",
        difficulty: "Medium",
        question: "Which feature checks spelling and grammar?",
        options: ["Translate", "Mail Merge", "Editor", "Word Count"],
        answer: 2
    },

    {
        id: 4,
        category: "Word",
        difficulty: "Easy",
        question: "Which tab contains the Font formatting tools?",
        options: ["Insert", "Home", "Layout", "References"],
        answer: 1
    },

    {
        id: 5,
        category: "Word",
        difficulty: "Medium",
        question: "Which alignment places text equally between the left and right margins?",
        options: ["Left", "Center", "Right", "Justify"],
        answer: 3
    },

    // =========================
    // EXCEL
    // =========================

    {
        id: 6,
        category: "Excel",
        difficulty: "Easy",
        question: "Which function adds numbers together?",
        options: ["COUNT()", "SUM()", "AVERAGE()", "MAX()"],
        answer: 1
    },

    {
        id: 7,
        category: "Excel",
        difficulty: "Easy",
        question: "Every Excel file is called a...",
        options: ["Workbook", "Worksheet", "Slide", "Database"],
        answer: 0
    },

    {
        id: 8,
        category: "Excel",
        difficulty: "Easy",
        question: "Which symbol begins every formula?",
        options: ["#", "$", "=", "&"],
        answer: 2
    },

    {
        id: 9,
        category: "Excel",
        difficulty: "Medium",
        question: "Which chart is best for showing parts of a whole?",
        options: ["Bar Chart", "Line Chart", "Pie Chart", "Scatter Plot"],
        answer: 2
    },

    {
        id: 10,
        category: "Excel",
        difficulty: "Medium",
        question: "Which feature automatically arranges data alphabetically?",
        options: ["Filter", "Sort", "Freeze Panes", "Wrap Text"],
        answer: 1
    },

    // =========================
    // POWERPOINT
    // =========================

    {
        id: 11,
        category: "PowerPoint",
        difficulty: "Easy",
        question: "PowerPoint presentations are made up of...",
        options: ["Sheets", "Pages", "Slides", "Frames"],
        answer: 2
    },

    {
        id: 12,
        category: "PowerPoint",
        difficulty: "Easy",
        question: "Which tab is used to insert pictures?",
        options: ["Insert", "Review", "Design", "View"],
        answer: 0
    },

    {
        id: 13,
        category: "PowerPoint",
        difficulty: "Medium",
        question: "Animations are applied to...",
        options: ["Slides only", "Objects on slides", "Documents", "Workbooks"],
        answer: 1
    },

    {
        id: 14,
        category: "PowerPoint",
        difficulty: "Medium",
        question: "Which view displays all slides at once?",
        options: ["Reading View", "Normal View", "Slide Sorter", "Outline View"],
        answer: 2
    },

    {
        id: 15,
        category: "PowerPoint",
        difficulty: "Easy",
        question: "Which key starts a slideshow from the beginning?",
        options: ["F5", "F1", "Ctrl + P", "Esc"],
        answer: 0
    },

    // =========================
    // PDF
    // =========================

    {
        id: 16,
        category: "PDF",
        difficulty: "Easy",
        question: "PDF stands for...",
        options: [
            "Portable Document Format",
            "Personal Document File",
            "Printable Digital File",
            "Protected Data Format"
        ],
        answer: 0
    },

    {
        id: 17,
        category: "PDF",
        difficulty: "Easy",
        question: "Which software is commonly used to open PDF files?",
        options: [
            "Adobe Acrobat Reader",
            "Microsoft Paint",
            "Notepad",
            "Excel"
        ],
        answer: 0
    },

    {
        id: 18,
        category: "PDF",
        difficulty: "Medium",
        question: "One advantage of PDF files is that...",
        options: [
            "They always allow editing",
            "They preserve formatting",
            "They only work online",
            "They are Excel files"
        ],
        answer: 1
    },

    {
        id: 19,
        category: "PDF",
        difficulty: "Easy",
        question: "Which feature allows users to search for words in a PDF?",
        options: [
            "Ctrl + F",
            "Ctrl + B",
            "Ctrl + V",
            "Ctrl + R"
        ],
        answer: 0
    },

    {
        id: 20,
        category: "PDF",
        difficulty: "Medium",
        question: "PDF documents can contain...",
        options: [
            "Only text",
            "Only images",
            "Text, images and hyperlinks",
            "Only tables"
        ],
        answer: 2
    }

];

// =========================
// SHUFFLE QUESTIONS
// =========================

function shuffleQuestions(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

}

shuffleQuestions(questions);