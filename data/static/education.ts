export interface IEducation {
  id: string | number;
  degree: string;
  degreeTitle: string;
  college: string;
  startTime: string;
  graduateTime: string;
  certificate: null | string;
}

export const educations: IEducation[] = [
  {
    id: 1,
    degree: "Bachelor degree",
    degreeTitle: "Computer Engineering",
    college: "Tabriz University",
    startTime: "Sep 2019",
    graduateTime: "Aug 2023",
    certificate: null,
  },
  {
    id: 2,
    degree: "High School Diploma",
    degreeTitle: "Mathematics",
    college: "Allameh Helli High School",
    startTime: "Oct 2013",
    graduateTime: "Jun 2019",
    certificate: null,
  },
];
