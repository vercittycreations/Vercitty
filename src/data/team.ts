export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  /** Basename in /images/team, saved at 540 and 1086px wide */
  portrait: string;
}

export const team: TeamMember[] = [
  { name: 'Mohit', role: 'CEO', focus: 'UI/UX Designer', portrait: 'mohit' },
  { name: 'Anshu', role: 'COO', focus: 'Developer', portrait: 'anshu' },
  { name: 'Dibya Darshan', role: 'CMO', focus: 'Cybersecurity Engineer', portrait: 'dibya-darshan' },
];
