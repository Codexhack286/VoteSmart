// quizData.js — Election stage data for Google Charts Timeline + Quiz Modal
// Each stage has: id, title, startDate, endDate, color, citizenActions, eciDeadline, quiz[]

const quizData = [
  {
    id: 'registration',
    title: 'Registration',
    startDate: new Date(2024, 0, 1),   // Jan 1
    endDate: new Date(2024, 1, 15),    // Feb 15
    color: '#6366f1',
    citizenActions: [
      'Fill Form 6 on the National Voters Service Portal (NVSP)',
      'Submit age proof (Aadhaar, birth certificate) and address proof',
      'Check your name in the draft electoral roll',
      'Visit your local BLO (Booth Level Officer) if documents are incomplete',
    ],
    eciDeadline: '15 February 2024 – Last date for new voter enrollment',
    quiz: [
      {
        question: 'Which form must a first-time voter fill to enroll in the voters list?',
        options: ['Form 7', 'Form 6', 'Form 8', 'Form 6B'],
        correctIndex: 1,
        explanation:
          'Form 6 is the application for inclusion of name in the electoral roll for new voters.',
      },
      {
        question: 'Which government body is responsible for maintaining the voters list in India?',
        options: [
          'Ministry of Home Affairs',
          'State Legislative Assembly',
          'Election Commission of India (ECI)',
          'UIDAI',
        ],
        correctIndex: 2,
        explanation:
          'The Election Commission of India (ECI) is the constitutional authority that supervises and maintains the electoral rolls.',
      },
      {
        question: 'What is the minimum age to register as a voter in India?',
        options: ['16', '21', '18', '25'],
        correctIndex: 2,
        explanation:
          'As per Article 326 of the Constitution, the minimum age for voter registration in India is 18 years.',
      },
    ],
  },
  {
    id: 'nomination',
    title: 'Nomination',
    startDate: new Date(2024, 1, 16),  // Feb 16
    endDate: new Date(2024, 2, 5),     // Mar 5
    color: '#f59e0b',
    citizenActions: [
      'Review the list of candidates who have filed nominations',
      'Check candidate affidavits on affidavit.eci.gov.in',
      'Report fake or duplicate candidates to ECI',
    ],
    eciDeadline: '5 March 2024 – Last date for filing nomination papers',
    quiz: [
      {
        question: 'What document does a candidate submit to declare their assets and criminal record?',
        options: ['Form 6', 'Voter ID Card', 'Affidavit (Form 26)', 'Aadhaar Card'],
        correctIndex: 2,
        explanation:
          'Candidates are required to submit an affidavit in Form 26 disclosing their criminal antecedents, assets, liabilities, and educational qualifications.',
      },
      {
        question: 'Which portal can citizens use to check a candidate\'s affidavit?',
        options: [
          'voters.eci.gov.in',
          'affidavit.eci.gov.in',
          'nvsp.in',
          'myneta.info only',
        ],
        correctIndex: 1,
        explanation:
          'The ECI hosts candidate affidavits at affidavit.eci.gov.in. Third-party sites like myneta.info also aggregate this data.',
      },
      {
        question: 'What is the security deposit for a general category Lok Sabha candidate?',
        options: ['₹5,000', '₹10,000', '₹25,000', '₹1,00,000'],
        correctIndex: 2,
        explanation:
          'A general category candidate for the Lok Sabha must pay a security deposit of ₹25,000 (₹12,500 for SC/ST candidates).',
      },
    ],
  },
  {
    id: 'campaigning',
    title: 'Campaigning',
    startDate: new Date(2024, 2, 6),   // Mar 6
    endDate: new Date(2024, 3, 17),    // Apr 17
    color: '#10b981',
    citizenActions: [
      'Attend public rallies and town halls to hear candidate positions',
      'Verify claims made in campaign speeches using fact-checkers',
      'Report Model Code of Conduct violations to ECI cVIGIL app',
      'Discuss policy positions with family and community',
    ],
    eciDeadline:
      '17 April 2024 – Campaign silence period begins 48 hours before polling',
    quiz: [
      {
        question: 'What is the Model Code of Conduct (MCC)?',
        options: [
          'A law passed by Parliament to regulate elections',
          'Guidelines issued by ECI to govern party and candidate behavior during elections',
          'A manual published by political parties for their workers',
          'A Supreme Court ruling on election spending',
        ],
        correctIndex: 1,
        explanation:
          'The MCC is a set of guidelines issued by the ECI that governs the conduct of political parties and candidates during elections. It comes into effect with the announcement of election dates.',
      },
      {
        question: 'When does campaign silence (prohibiting public meetings) begin before polling day?',
        options: ['12 hours', '24 hours', '48 hours', '72 hours'],
        correctIndex: 2,
        explanation:
          'Section 126 of the Representation of the People Act prohibits public meetings and processions 48 hours before polling ends.',
      },
      {
        question: 'Which ECI app allows citizens to report Model Code of Conduct violations?',
        options: ['Voter Helpline', 'cVIGIL', 'NVSP', 'KnowYourCandidate'],
        correctIndex: 1,
        explanation:
          'cVIGIL is an ECI mobile app that allows citizens to report MCC violations using geotagged photos and videos in real time.',
      },
    ],
  },
  {
    id: 'polling',
    title: 'Polling Day',
    startDate: new Date(2024, 3, 19),  // Apr 19
    endDate: new Date(2024, 5, 1),     // Jun 1 (multi-phase)
    color: '#ef4444',
    citizenActions: [
      'Carry your EPIC (Voter ID Card) or any of the 12 approved alternative IDs',
      'Locate your polling booth on voters.eci.gov.in',
      'Vote before the official closing time (usually 6 PM)',
      'Report booth capture or intimidation immediately to the presiding officer',
    ],
    eciDeadline: '1 June 2024 – Last phase of polling ends',
    quiz: [
      {
        question: 'Which document is primarily used to vote at a polling booth in India?',
        options: [
          'Aadhaar Card',
          'EPIC (Electors Photo Identity Card / Voter ID)',
          'PAN Card',
          'Passport',
        ],
        correctIndex: 1,
        explanation:
          'The EPIC (Voter ID Card) is the primary identity document for voting. However, the ECI also accepts 11 alternative photo IDs including Aadhaar, PAN Card, and Passport.',
      },
      {
        question: 'What happens if a voter arrives at the polling booth before closing time but has not voted?',
        options: [
          'They are turned away',
          'They must wait until the next phase',
          'They are given a slip and allowed to vote',
          'They lose their vote for that election',
        ],
        correctIndex: 2,
        explanation:
          'Voters who are in the queue before the official closing time are issued a slip and are permitted to vote even if it goes beyond the closing time.',
      },
      {
        question: 'What is the NOTA option on the EVM?',
        options: [
          'National Outer Territorial Area',
          'None Of The Above – to register dissent against all candidates',
          'A candidate who declined to contest',
          'A blank vote that is discounted',
        ],
        correctIndex: 1,
        explanation:
          'NOTA (None Of The Above) was introduced in 2013 following a Supreme Court order. It allows voters to express dissatisfaction with all candidates without invalidating their vote. NOTA votes are counted but cannot win.',
      },
    ],
  },
  {
    id: 'counting',
    title: 'Counting',
    startDate: new Date(2024, 5, 4),   // Jun 4
    endDate: new Date(2024, 5, 4),     // Jun 4
    color: '#8b5cf6',
    citizenActions: [
      'Follow live results on ECI results.eci.gov.in',
      'Verify results through official ECI channels before sharing',
      'Understand the difference between "leading" and "elected" tallies',
    ],
    eciDeadline: '4 June 2024 – Vote counting and result declaration',
    quiz: [
      {
        question: 'What is an EVM?',
        options: [
          'Electronic Voting Machine',
          'Election Verification Method',
          'Electoral Vote Monitor',
          'Electronic Voter Management',
        ],
        correctIndex: 0,
        explanation:
          'An EVM (Electronic Voting Machine) is a standalone device used in Indian elections to record votes electronically, replacing paper ballots since 1999.',
      },
      {
        question: 'What does VVPAT stand for?',
        options: [
          'Voter Verified Paper Audit Trail',
          'Validated Voter Poll Authentication Terminal',
          'Verified Voting Paper Acknowledgment Ticket',
          'Voter Verification and Paper Audit Technology',
        ],
        correctIndex: 0,
        explanation:
          'VVPAT (Voter Verified Paper Audit Trail) is a printer attached to the EVM that prints a paper slip showing the candidate and symbol voted for. It allows voters to verify their vote and provides an audit trail.',
      },
      {
        question: 'In a First-Past-the-Post system, how is a winner determined?',
        options: [
          'The candidate with more than 50% of votes wins',
          'The candidate with the highest number of votes wins, regardless of majority',
          'A run-off election is held between the top two candidates',
          'The winner is decided by the Election Commission',
        ],
        correctIndex: 1,
        explanation:
          'India uses the First-Past-the-Post (FPTP) system. The candidate who receives the most votes in their constituency wins, even if they do not have an absolute majority.',
      },
    ],
  },
  {
    id: 'results',
    title: 'Results',
    startDate: new Date(2024, 5, 5),   // Jun 5
    endDate: new Date(2024, 5, 15),    // Jun 15
    color: '#06b6d4',
    citizenActions: [
      'Review the official Gazette notification of elected members',
      'Track new government formation and swearing-in ceremony',
      'Contact your newly elected MP using lok sabha.nic.in',
    ],
    eciDeadline: '15 June 2024 – Gazette notification of results published',
    quiz: [
      {
        question: 'How many seats are needed for an outright majority in the Lok Sabha?',
        options: ['200', '272', '300', '543'],
        correctIndex: 1,
        explanation:
          'The Lok Sabha has 543 elected seats. A party or coalition needs 272 seats (a simple majority — more than half) to form the government.',
      },
      {
        question: 'Who is invited to form the government after a Lok Sabha election?',
        options: [
          'The party with the most votes nationally',
          'The leader who won the most individual votes',
          'The leader who can demonstrate majority support in the Lok Sabha',
          'The outgoing Prime Minister automatically continues',
        ],
        correctIndex: 2,
        explanation:
          'The President invites the leader of the party or alliance that can prove a majority (272+ seats) in the Lok Sabha to form the government and be sworn in as Prime Minister.',
      },
      {
        question: 'What is a "hung parliament" in the context of Indian elections?',
        options: [
          'A parliament that has been dissolved by the President',
          'A situation where no single party wins an outright majority',
          'A parliament that passes no legislation for a term',
          'An emergency session called by the President',
        ],
        correctIndex: 1,
        explanation:
          'A hung parliament (or hung assembly) refers to a situation where no single party or pre-election alliance wins an outright majority of seats, necessitating coalition negotiations.',
      },
    ],
  },
];

export default quizData;
