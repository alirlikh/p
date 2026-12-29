export interface IExperience {
  id: string | number;
  jobTitle: string;
  companyName: string;
  type: string;
  startTime: string;
  endTime: string;
  location: string;
  duties: IDuty[];
}

export interface IDuty {
  id: string | number;
  name: string;
  duties: string[];
}

export const experiences: IExperience[] = [
  {
    id: 1,
    jobTitle: "Full-Stack",
    companyName: "Gunesh Bilgy",
    type: "contract",
    startTime: "June 2022",
    endTime: "December 2023",
    location: "Tabriz-Iran",
    duties: [
      {
        id: 1,
        name: "E-commerce Project for Asamarpich",
        duties: [
          "Conceptualized and implemented the blog and menu sections to improve user engagement",
          "Developed and integrated user authentication systems, including signup and signin pages",
          "Utilized React to create a dynamic and engaging user interface",
          "Employed MongoDB as the database for storing e-commerce data",
        ],
      },
      {
        id: 2,
        name: "Admin Panel Development for Petronam",
        duties: [
          "Spearheaded the development of an admin panel for a production and sales automation system.",
          "Implemented secure login mechanisms, including SMS-based authentication",
          "Monitored and managed inventory data, presented comprehensive statistics through intuitive charts, and facilitated invoice printing and management",
        ],
      },
      {
        id: 3,
        name: "Financial System for Tabriz University",
        duties: [
          "Designed and developed a financial system for Tabriz University",
          "Monitored and managed inventory data, presented comprehensive statistics through intuitive charts, and facilitated invoice printing and management",
          "Integrated reporting functionalities with advanced filtering options for detailed analysis",
          "Conducted CRUD operations for various financial tasks, ensuring data accuracy and integrity",
          "Managed form state and validation using Formik and Yup, streamlining financial processes",
        ],
      },
    ],
  },
];
