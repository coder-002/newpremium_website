export type TeamMember = { name: string; role: string; photo: string };
export type TeamGroup = { title: string; members: TeamMember[] };

const MOHAN = { name: "Mohan Ban", photo: "/assets/images/team/mohan-ban.webp" } satisfies Omit<TeamMember, "role">;

// Titles and roles are English dictionary keys, translated with t().
export const TEAM_GROUPS: TeamGroup[] = [
  {
    title: "Board of Directors",
    members: [
      { ...MOHAN, role: "Chairman" },
      { name: "Dhurba Adhikari", role: "Director", photo: "/assets/images/team/dhurba-adhikari.webp" },
      { name: "Rabindra Raj Poudel", role: "Director", photo: "/assets/images/team/rabindra-raj-poudel.webp" },
    ],
  },
  {
    title: "Management Team",
    members: [
      { ...MOHAN, role: "Managing Director" },
      { name: "Apil Koirala", role: "Chief Executive Officer", photo: "/assets/images/team/apil-koirala.webp" },
      { name: "Sarita Lama", role: "HR/Operation Head", photo: "/assets/images/team/sarita-lama.webp" },
    ],
  },
];
