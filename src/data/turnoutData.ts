export interface ElectionData {
  date: string;
  totalVoters: number;
  voted: number;
  notVoted: number;
  percentage: string;
}

export const turnoutData: ElectionData[] = [
  {
    date: '26 март 2017',
    totalVoters: 6810341,
    voted: 3682151,
    notVoted: 3128190,
    percentage: '54.07%'
  },
  {
    date: '4 април 2021',
    totalVoters: 6588372,
    voted: 3334283,
    notVoted: 3254089,
    percentage: '50.61%'
  },
  {
    date: '11 юли 2021',
    totalVoters: 6578716,
    voted: 2775410,
    notVoted: 3803306,
    percentage: '42.19%'
  },
  {
    date: '2 октомври 2022',
    totalVoters: 6602990,
    voted: 2601963,
    notVoted: 4001027,
    percentage: '39.41%'
  },
  {
    date: '2 април 2023',
    totalVoters: 6594593,
    voted: 2683606,
    notVoted: 3910987,
    percentage: '40.69%'
  },
  {
    date: '9 юни 2024',
    totalVoters: 6593275,
    voted: 2268849,
    notVoted: 4324426,
    percentage: '34.41%'
  },
  {
    date: '27 октомври 2024',
    totalVoters: 6601262,
    voted: 2570629,
    notVoted: 4030633,
    percentage: '38.94%'
  }
];
