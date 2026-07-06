const subjects = [
  {
    id: 1,
    class: "1st Class",
    oddTimetable: "/timetables/odd1.pdf",
    evenTimetable: "/timetables/even1.pdf",
    activeTimetable: "odd",
    semesters: [
      {
        id: 1,
        semester: "1st Semester",
        subjects: [
          {
            id: 1,
            name: "Mathematics",
            shortDescription: "Introduction to basic mathematics concepts including algebra and geometry. This course covers fundamental principles and problem-solving techniques that form the foundation for advanced mathematical studies. Students will engage in exercises that enhance logical thinking and analytical skills, preparing them for real-world applications and further academic pursuits. Topics include basic arithmetic operations, fractions, decimals, percentages, basic geometry shapes and their properties, area and perimeter calculations, and introductory algebra with variables and equations. The course emphasizes practical applications in everyday life, such as budgeting, measurements, and simple data analysis. Students will participate in group activities, quizzes, and homework assignments to reinforce learning. By the end of the course, students will have developed a strong foundation in mathematical reasoning and problem-solving skills essential for higher education and professional careers. Prerequisites include basic reading and writing skills. Assessment methods include regular quizzes, midterm and final exams, and project-based evaluations. Additional resources include online tutorials and interactive math games to support diverse learning styles.",
            image: "https://picsum.photos/300/200?random=1"
          },
          {
            id: 2,
            name: "English",
            shortDescription: "Basic English language skills focusing on reading, writing, and communication. The course emphasizes vocabulary development, grammar, and comprehension through interactive lessons and practical exercises. Students will improve their ability to express ideas clearly and effectively in both written and spoken forms, fostering confidence in everyday communication.",
            image: "https://picsum.photos/300/200?random=2"
          },
          {
            id: 3,
            name: "Science",
            shortDescription: "Fundamental principles of physics, chemistry, and biology. This comprehensive introduction explores the scientific method, key concepts, and the interrelation of various scientific disciplines. Students will participate in experiments and projects that encourage curiosity and a deeper understanding of the natural world.",
            image: "https://picsum.photos/300/200?random=3"
          }
        ]
      },
      {
        id: 2,
        semester: "2nd Semester",
        subjects: [
          {
            id: 4,
            name: "Advanced Mathematics",
            shortDescription: "Advanced algebraic concepts and introductory calculus. This course delves into complex equations, functions, and limits, providing a solid groundwork for calculus studies. Students will develop problem-solving strategies and analytical skills essential for higher-level mathematics and related fields.",
            image: "https://picsum.photos/300/200?random=4"
          },
          {
            id: 5,
            name: "Literature",
            shortDescription: "Study of classic and contemporary literature works. The course examines themes, styles, and historical contexts of various literary genres. Students will engage in critical analysis and creative writing exercises to enhance their appreciation and understanding of literature.",
            image: "https://picsum.photos/300/200?random=5"
          },
          {
            id: 6,
            name: "Physics",
            shortDescription: "Mechanics, thermodynamics, and basic quantum physics. This course introduces the fundamental laws governing physical phenomena, emphasizing practical applications and theoretical understanding. Students will conduct experiments and solve problems to grasp key concepts in physics.",
            image: "https://picsum.photos/300/200?random=6"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    class: "2nd Class",
    oddTimetable: "/timetables/odd2.pdf",
    evenTimetable: "/timetables/even2.pdf",
    activeTimetable: "even",
    semesters: [
      {
        id: 3,
        semester: "3rd Semester",
        subjects: [
          {
            id: 7,
            name: "Calculus",
            shortDescription: "Differential and integral calculus with applications. This course covers limits, derivatives, integrals, and their applications in various fields such as physics and engineering. Students will learn to solve complex problems and understand the behavior of functions.",
            image: "https://picsum.photos/300/200?random=7"
          },
          {
            id: 8,
            name: "Computer Science",
            shortDescription: "Introduction to programming and computer systems. Students will learn programming fundamentals, algorithms, and data structures, gaining practical experience through coding projects. The course also covers computer architecture and software development principles.",
            image: "https://picsum.photos/300/200?random=8"
          },
          {
            id: 9,
            name: "Chemistry",
            shortDescription: "Organic and inorganic chemistry principles. This course explores chemical reactions, molecular structures, and laboratory techniques. Students will develop analytical skills and understand the role of chemistry in everyday life and industry.",
            image: "https://picsum.photos/300/200?random=9"
          }
        ]
      },
      {
        id: 4,
        semester: "4th Semester",
        subjects: [
          {
            id: 10,
            name: "Statistics",
            shortDescription: "Introduction to statistical methods and data analysis. Students will learn about probability, distributions, hypothesis testing, and regression analysis. The course emphasizes practical applications and interpretation of statistical results.",
            image: "https://picsum.photos/300/200?random=10"
          },
          {
            id: 11,
            name: "History",
            shortDescription: "Study of historical events and civilizations. This course covers major historical periods, cultural developments, and significant figures. Students will develop critical thinking and research skills through analysis of historical sources.",
            image: "https://picsum.photos/300/200?random=11"
          },
          {
            id: 12,
            name: "Biology",
            shortDescription: "Study of living organisms and ecosystems. The course explores cell biology, genetics, evolution, and ecology. Students will engage in laboratory work and field studies to understand biological processes and environmental interactions.",
            image: "https://picsum.photos/300/200?random=12"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    class: "3rd Class",
    oddTimetable: "/timetables/odd3.pdf",
    evenTimetable: "/timetables/even3.pdf",
    activeTimetable: "odd",
    semesters: [
      {
        id: 5,
        semester: "5th Semester",
        subjects: [
          {
            id: 13,
            name: "Discrete Mathematics",
            shortDescription: "Logic, sets, and graph theory. This course introduces mathematical reasoning, combinatorics, and discrete structures essential for computer science and related fields. Students will solve problems and apply concepts to algorithms and data structures.",
            image: "https://picsum.photos/300/200?random=13"
          },
          {
            id: 14,
            name: "Philosophy",
            shortDescription: "Introduction to philosophical thought and ethics. Students will explore major philosophical ideas, ethical theories, and critical thinking skills. The course encourages reflection on moral issues and the development of reasoned arguments.",
            image: "https://picsum.photos/300/200?random=14"
          },
          {
            id: 15,
            name: "Environmental Science",
            shortDescription: "Study of environmental issues and sustainability. This course covers ecological principles, human impact on the environment, and conservation strategies. Students will participate in projects and discussions on sustainable development.",
            image: "https://picsum.photos/300/200?random=15"
          }
        ]
      },
      {
        id: 6,
        semester: "6th Semester",
        subjects: [
          {
            id: 16,
            name: "Linear Algebra",
            shortDescription: "Matrices, vectors, and linear transformations. Students will learn about vector spaces, matrix operations, and applications in engineering and computer science. The course includes problem-solving and theoretical concepts.",
            image: "https://picsum.photos/300/200?random=16"
          },
          {
            id: 17,
            name: "Psychology",
            shortDescription: "Study of human behavior and mental processes. This course explores cognitive, emotional, and social aspects of psychology. Students will engage in experiments and case studies to understand psychological theories.",
            image: "https://picsum.photos/300/200?random=17"
          },
          {
            id: 18,
            name: "Geology",
            shortDescription: "Study of the Earth's structure and history. Students will learn about minerals, rocks, plate tectonics, and geological processes. The course includes fieldwork and laboratory analysis.",
            image: "https://picsum.photos/300/200?random=18"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    class: "4th Class",
    oddTimetable: "/timetables/odd4.pdf",
    evenTimetable: "/timetables/even4.pdf",
    activeTimetable: "even",
    semesters: [
      {
        id: 7,
        semester: "7th Semester",
        subjects: [
          {
            id: 19,
            name: "Probability",
            shortDescription: "Probability theory and applications. This course covers random variables, distributions, and statistical inference. Students will apply probability concepts to real-world problems and data analysis.",
            image: "https://picsum.photos/300/200?random=19"
          },
          {
            id: 20,
            name: "Sociology",
            shortDescription: "Study of society and social behavior. Students will explore social institutions, culture, and group dynamics. The course emphasizes research methods and sociological theories.",
            image: "https://picsum.photos/300/200?random=20"
          },
          {
            id: 21,
            name: "Astronomy",
            shortDescription: "Study of celestial objects and the universe. This course covers stars, planets, galaxies, and cosmology. Students will learn observational techniques and theoretical models.",
            image: "https://picsum.photos/300/200?random=21"
          }
        ]
      },
      {
        id: 8,
        semester: "8th Semester",
        subjects: [
          {
            id: 22,
            name: "Number Theory",
            shortDescription: "Study of integers and number properties. Students will explore divisibility, prime numbers, and modular arithmetic. The course includes proofs and problem-solving exercises.",
            image: "https://picsum.photos/300/200?random=22"
          },
          {
            id: 23,
            name: "Anthropology",
            shortDescription: "Study of human cultures and societies. This course covers cultural diversity, archaeology, and human evolution. Students will engage in fieldwork and ethnographic studies.",
            image: "https://picsum.photos/300/200?random=23"
          },
          {
            id: 24,
            name: "Oceanography",
            shortDescription: "Study of oceans and marine life. Students will learn about ocean currents, marine ecosystems, and environmental issues. The course includes laboratory and field research.",
            image: "https://picsum.photos/300/200?random=24"
          }
        ]
      }
    ]
  }
];

export default subjects;
