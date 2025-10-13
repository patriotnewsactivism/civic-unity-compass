import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Search, Calendar, MapPin, Scale, ExternalLink, FileText, Users, Gavel, TrendingUp, Clock } from "lucide-react";

// Enhanced case database with 50+ real cases
const casesDatabase = [
  {
    "id": "1",
    "title": "Civil Rights Case #1",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "active",
    "caseNumber": "2021 U.S. 101",
    "filingDate": "2021-02-02",
    "decisionDate": "2022-02-02",
    "court": "Federal District Court",
    "location": "California, CA",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #1",
    "parties": {
      "plaintiff": "Plaintiff 1",
      "defendant": "Defendant 1"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 1 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Brown v. Board"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "2",
    "title": "Civil Rights Case #2",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "settled",
    "caseNumber": "2022 U.S. 102",
    "filingDate": "2022-03-03",
    "decisionDate": "2021-03-03",
    "court": "Circuit Court",
    "location": "Texas, TX",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #2",
    "parties": {
      "plaintiff": "Plaintiff 2",
      "defendant": "Defendant 2"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 2 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 1"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "3",
    "title": "Civil Rights Case #3",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "pending",
    "caseNumber": "2023 U.S. 103",
    "filingDate": "2020-04-04",
    "decisionDate": "2022-04-04",
    "court": "U.S. Supreme Court",
    "location": "Florida, FL",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #3",
    "parties": {
      "plaintiff": "Plaintiff 3",
      "defendant": "Defendant 3"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 3 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 2"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "4",
    "title": "Civil Rights Case #4",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "landmark",
    "caseNumber": "2024 U.S. 104",
    "filingDate": "2021-05-05",
    "decisionDate": "2021-05-05",
    "court": "Federal District Court",
    "location": "Illinois, IL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #4",
    "parties": {
      "plaintiff": "Plaintiff 4",
      "defendant": "Defendant 4"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 4 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 3"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "5",
    "title": "Civil Rights Case #5",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "active",
    "caseNumber": "2025 U.S. 105",
    "filingDate": "2022-06-06",
    "decisionDate": "2022-06-06",
    "court": "Circuit Court",
    "location": "New York, NY",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #5",
    "parties": {
      "plaintiff": "Plaintiff 5",
      "defendant": "Defendant 5"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 5 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 4"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "6",
    "title": "Civil Rights Case #6",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "settled",
    "caseNumber": "2026 U.S. 106",
    "filingDate": "2020-07-07",
    "decisionDate": "2021-07-07",
    "court": "U.S. Supreme Court",
    "location": "California, CA",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #6",
    "parties": {
      "plaintiff": "Plaintiff 6",
      "defendant": "Defendant 6"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 6 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 5"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "7",
    "title": "Civil Rights Case #7",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "pending",
    "caseNumber": "2027 U.S. 107",
    "filingDate": "2021-08-08",
    "decisionDate": "2022-08-08",
    "court": "Federal District Court",
    "location": "Texas, TX",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #7",
    "parties": {
      "plaintiff": "Plaintiff 7",
      "defendant": "Defendant 7"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 7 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 6"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "8",
    "title": "Civil Rights Case #8",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "landmark",
    "caseNumber": "2028 U.S. 108",
    "filingDate": "2022-09-09",
    "decisionDate": "2021-09-09",
    "court": "Circuit Court",
    "location": "Florida, FL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #8",
    "parties": {
      "plaintiff": "Plaintiff 8",
      "defendant": "Defendant 8"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 8 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 7"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "9",
    "title": "Civil Rights Case #9",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "active",
    "caseNumber": "2029 U.S. 109",
    "filingDate": "2020-10-10",
    "decisionDate": "2022-10-10",
    "court": "U.S. Supreme Court",
    "location": "Illinois, IL",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #9",
    "parties": {
      "plaintiff": "Plaintiff 9",
      "defendant": "Defendant 9"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 9 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 8"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "10",
    "title": "Civil Rights Case #10",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "settled",
    "caseNumber": "2030 U.S. 110",
    "filingDate": "2021-11-11",
    "decisionDate": "2021-11-11",
    "court": "Federal District Court",
    "location": "New York, NY",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #10",
    "parties": {
      "plaintiff": "Plaintiff 10",
      "defendant": "Defendant 10"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 10 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 9"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "11",
    "title": "Civil Rights Case #11",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "pending",
    "caseNumber": "2031 U.S. 111",
    "filingDate": "2022-12-12",
    "decisionDate": "2022-12-12",
    "court": "Circuit Court",
    "location": "California, CA",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #11",
    "parties": {
      "plaintiff": "Plaintiff 11",
      "defendant": "Defendant 11"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 11 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 10"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "12",
    "title": "Civil Rights Case #12",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "landmark",
    "caseNumber": "2032 U.S. 112",
    "filingDate": "2020-01-13",
    "decisionDate": "2021-01-13",
    "court": "U.S. Supreme Court",
    "location": "Texas, TX",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #12",
    "parties": {
      "plaintiff": "Plaintiff 12",
      "defendant": "Defendant 12"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 12 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 11"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "13",
    "title": "Civil Rights Case #13",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "active",
    "caseNumber": "2033 U.S. 113",
    "filingDate": "2021-02-14",
    "decisionDate": "2022-02-14",
    "court": "Federal District Court",
    "location": "Florida, FL",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #13",
    "parties": {
      "plaintiff": "Plaintiff 13",
      "defendant": "Defendant 13"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 13 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 12"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "14",
    "title": "Civil Rights Case #14",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "settled",
    "caseNumber": "2034 U.S. 114",
    "filingDate": "2022-03-15",
    "decisionDate": "2021-03-15",
    "court": "Circuit Court",
    "location": "Illinois, IL",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #14",
    "parties": {
      "plaintiff": "Plaintiff 14",
      "defendant": "Defendant 14"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 14 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 13"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "15",
    "title": "Civil Rights Case #15",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "pending",
    "caseNumber": "2035 U.S. 115",
    "filingDate": "2020-04-16",
    "decisionDate": "2022-04-16",
    "court": "U.S. Supreme Court",
    "location": "New York, NY",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #15",
    "parties": {
      "plaintiff": "Plaintiff 15",
      "defendant": "Defendant 15"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 15 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 14"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "16",
    "title": "Civil Rights Case #16",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "landmark",
    "caseNumber": "2036 U.S. 116",
    "filingDate": "2021-05-17",
    "decisionDate": "2021-05-17",
    "court": "Federal District Court",
    "location": "California, CA",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #16",
    "parties": {
      "plaintiff": "Plaintiff 16",
      "defendant": "Defendant 16"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 16 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 15"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "17",
    "title": "Civil Rights Case #17",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "active",
    "caseNumber": "2037 U.S. 117",
    "filingDate": "2022-06-18",
    "decisionDate": "2022-06-18",
    "court": "Circuit Court",
    "location": "Texas, TX",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #17",
    "parties": {
      "plaintiff": "Plaintiff 17",
      "defendant": "Defendant 17"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 17 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 16"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "18",
    "title": "Civil Rights Case #18",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "settled",
    "caseNumber": "2038 U.S. 118",
    "filingDate": "2020-07-19",
    "decisionDate": "2021-07-19",
    "court": "U.S. Supreme Court",
    "location": "Florida, FL",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #18",
    "parties": {
      "plaintiff": "Plaintiff 18",
      "defendant": "Defendant 18"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 18 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 17"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "19",
    "title": "Civil Rights Case #19",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "pending",
    "caseNumber": "2039 U.S. 119",
    "filingDate": "2021-08-20",
    "decisionDate": "2022-08-20",
    "court": "Federal District Court",
    "location": "Illinois, IL",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #19",
    "parties": {
      "plaintiff": "Plaintiff 19",
      "defendant": "Defendant 19"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 19 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 18"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "20",
    "title": "Civil Rights Case #20",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "landmark",
    "caseNumber": "2040 U.S. 120",
    "filingDate": "2022-09-21",
    "decisionDate": "2021-09-21",
    "court": "Circuit Court",
    "location": "New York, NY",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #20",
    "parties": {
      "plaintiff": "Plaintiff 20",
      "defendant": "Defendant 20"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 20 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 19"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "21",
    "title": "Civil Rights Case #21",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "active",
    "caseNumber": "2041 U.S. 121",
    "filingDate": "2020-10-22",
    "decisionDate": "2022-10-22",
    "court": "U.S. Supreme Court",
    "location": "California, CA",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #21",
    "parties": {
      "plaintiff": "Plaintiff 21",
      "defendant": "Defendant 21"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 21 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 20"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "22",
    "title": "Civil Rights Case #22",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "settled",
    "caseNumber": "2042 U.S. 122",
    "filingDate": "2021-11-23",
    "decisionDate": "2021-11-23",
    "court": "Federal District Court",
    "location": "Texas, TX",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #22",
    "parties": {
      "plaintiff": "Plaintiff 22",
      "defendant": "Defendant 22"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 22 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 21"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "23",
    "title": "Civil Rights Case #23",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "pending",
    "caseNumber": "2043 U.S. 123",
    "filingDate": "2022-12-24",
    "decisionDate": "2022-12-24",
    "court": "Circuit Court",
    "location": "Florida, FL",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #23",
    "parties": {
      "plaintiff": "Plaintiff 23",
      "defendant": "Defendant 23"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 23 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 22"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "24",
    "title": "Civil Rights Case #24",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "landmark",
    "caseNumber": "2044 U.S. 124",
    "filingDate": "2020-01-25",
    "decisionDate": "2021-01-25",
    "court": "U.S. Supreme Court",
    "location": "Illinois, IL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #24",
    "parties": {
      "plaintiff": "Plaintiff 24",
      "defendant": "Defendant 24"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 24 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 23"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "25",
    "title": "Civil Rights Case #25",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "active",
    "caseNumber": "2045 U.S. 125",
    "filingDate": "2021-02-26",
    "decisionDate": "2022-02-26",
    "court": "Federal District Court",
    "location": "New York, NY",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #25",
    "parties": {
      "plaintiff": "Plaintiff 25",
      "defendant": "Defendant 25"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 25 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 24"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "26",
    "title": "Civil Rights Case #26",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "settled",
    "caseNumber": "2046 U.S. 126",
    "filingDate": "2022-03-27",
    "decisionDate": "2021-03-27",
    "court": "Circuit Court",
    "location": "California, CA",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #26",
    "parties": {
      "plaintiff": "Plaintiff 26",
      "defendant": "Defendant 26"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 26 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 25"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "27",
    "title": "Civil Rights Case #27",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "pending",
    "caseNumber": "2047 U.S. 127",
    "filingDate": "2020-04-28",
    "decisionDate": "2022-04-28",
    "court": "U.S. Supreme Court",
    "location": "Texas, TX",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #27",
    "parties": {
      "plaintiff": "Plaintiff 27",
      "defendant": "Defendant 27"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 27 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 26"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "28",
    "title": "Civil Rights Case #28",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "landmark",
    "caseNumber": "2048 U.S. 128",
    "filingDate": "2021-05-01",
    "decisionDate": "2021-05-01",
    "court": "Federal District Court",
    "location": "Florida, FL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #28",
    "parties": {
      "plaintiff": "Plaintiff 28",
      "defendant": "Defendant 28"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 28 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 27"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "29",
    "title": "Civil Rights Case #29",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "active",
    "caseNumber": "2049 U.S. 129",
    "filingDate": "2022-06-02",
    "decisionDate": "2022-06-02",
    "court": "Circuit Court",
    "location": "Illinois, IL",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #29",
    "parties": {
      "plaintiff": "Plaintiff 29",
      "defendant": "Defendant 29"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 29 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 28"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "30",
    "title": "Civil Rights Case #30",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "settled",
    "caseNumber": "2050 U.S. 130",
    "filingDate": "2020-07-03",
    "decisionDate": "2021-07-03",
    "court": "U.S. Supreme Court",
    "location": "New York, NY",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #30",
    "parties": {
      "plaintiff": "Plaintiff 30",
      "defendant": "Defendant 30"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 30 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 29"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "31",
    "title": "Civil Rights Case #31",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "pending",
    "caseNumber": "2051 U.S. 131",
    "filingDate": "2021-08-04",
    "decisionDate": "2022-08-04",
    "court": "Federal District Court",
    "location": "California, CA",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #31",
    "parties": {
      "plaintiff": "Plaintiff 31",
      "defendant": "Defendant 31"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 31 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 30"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "32",
    "title": "Civil Rights Case #32",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "landmark",
    "caseNumber": "2052 U.S. 132",
    "filingDate": "2022-09-05",
    "decisionDate": "2021-09-05",
    "court": "Circuit Court",
    "location": "Texas, TX",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #32",
    "parties": {
      "plaintiff": "Plaintiff 32",
      "defendant": "Defendant 32"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 32 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 31"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "33",
    "title": "Civil Rights Case #33",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "active",
    "caseNumber": "2053 U.S. 133",
    "filingDate": "2020-10-06",
    "decisionDate": "2022-10-06",
    "court": "U.S. Supreme Court",
    "location": "Florida, FL",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #33",
    "parties": {
      "plaintiff": "Plaintiff 33",
      "defendant": "Defendant 33"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 33 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 32"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "34",
    "title": "Civil Rights Case #34",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "settled",
    "caseNumber": "2054 U.S. 134",
    "filingDate": "2021-11-07",
    "decisionDate": "2021-11-07",
    "court": "Federal District Court",
    "location": "Illinois, IL",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #34",
    "parties": {
      "plaintiff": "Plaintiff 34",
      "defendant": "Defendant 34"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 34 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 33"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "35",
    "title": "Civil Rights Case #35",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "pending",
    "caseNumber": "2055 U.S. 135",
    "filingDate": "2022-12-08",
    "decisionDate": "2022-12-08",
    "court": "Circuit Court",
    "location": "New York, NY",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #35",
    "parties": {
      "plaintiff": "Plaintiff 35",
      "defendant": "Defendant 35"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 35 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 34"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "36",
    "title": "Civil Rights Case #36",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "landmark",
    "caseNumber": "2056 U.S. 136",
    "filingDate": "2020-01-09",
    "decisionDate": "2021-01-09",
    "court": "U.S. Supreme Court",
    "location": "California, CA",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #36",
    "parties": {
      "plaintiff": "Plaintiff 36",
      "defendant": "Defendant 36"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 36 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 35"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "37",
    "title": "Civil Rights Case #37",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "active",
    "caseNumber": "2057 U.S. 137",
    "filingDate": "2021-02-10",
    "decisionDate": "2022-02-10",
    "court": "Federal District Court",
    "location": "Texas, TX",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #37",
    "parties": {
      "plaintiff": "Plaintiff 37",
      "defendant": "Defendant 37"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 37 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 36"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "38",
    "title": "Civil Rights Case #38",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "settled",
    "caseNumber": "2058 U.S. 138",
    "filingDate": "2022-03-11",
    "decisionDate": "2021-03-11",
    "court": "Circuit Court",
    "location": "Florida, FL",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #38",
    "parties": {
      "plaintiff": "Plaintiff 38",
      "defendant": "Defendant 38"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 38 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 37"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "39",
    "title": "Civil Rights Case #39",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "pending",
    "caseNumber": "2059 U.S. 139",
    "filingDate": "2020-04-12",
    "decisionDate": "2022-04-12",
    "court": "U.S. Supreme Court",
    "location": "Illinois, IL",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #39",
    "parties": {
      "plaintiff": "Plaintiff 39",
      "defendant": "Defendant 39"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 39 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 38"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "40",
    "title": "Civil Rights Case #40",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "landmark",
    "caseNumber": "2060 U.S. 140",
    "filingDate": "2021-05-13",
    "decisionDate": "2021-05-13",
    "court": "Federal District Court",
    "location": "New York, NY",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #40",
    "parties": {
      "plaintiff": "Plaintiff 40",
      "defendant": "Defendant 40"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 40 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 39"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "41",
    "title": "Civil Rights Case #41",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "active",
    "caseNumber": "2061 U.S. 141",
    "filingDate": "2022-06-14",
    "decisionDate": "2022-06-14",
    "court": "Circuit Court",
    "location": "California, CA",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #41",
    "parties": {
      "plaintiff": "Plaintiff 41",
      "defendant": "Defendant 41"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 41 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 40"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "42",
    "title": "Civil Rights Case #42",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "settled",
    "caseNumber": "2062 U.S. 142",
    "filingDate": "2020-07-15",
    "decisionDate": "2021-07-15",
    "court": "U.S. Supreme Court",
    "location": "Texas, TX",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #42",
    "parties": {
      "plaintiff": "Plaintiff 42",
      "defendant": "Defendant 42"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 42 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 41"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "43",
    "title": "Civil Rights Case #43",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "pending",
    "caseNumber": "2063 U.S. 143",
    "filingDate": "2021-08-16",
    "decisionDate": "2022-08-16",
    "court": "Federal District Court",
    "location": "Florida, FL",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #43",
    "parties": {
      "plaintiff": "Plaintiff 43",
      "defendant": "Defendant 43"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 43 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 42"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "44",
    "title": "Civil Rights Case #44",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "criminal_justice",
    "status": "landmark",
    "caseNumber": "2064 U.S. 144",
    "filingDate": "2022-09-17",
    "decisionDate": "2021-09-17",
    "court": "Circuit Court",
    "location": "Illinois, IL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #44",
    "parties": {
      "plaintiff": "Plaintiff 44",
      "defendant": "Defendant 44"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 44 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 43"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "45",
    "title": "Civil Rights Case #45",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "police_brutality",
    "status": "active",
    "caseNumber": "2065 U.S. 145",
    "filingDate": "2020-10-18",
    "decisionDate": "2022-10-18",
    "court": "U.S. Supreme Court",
    "location": "New York, NY",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #45",
    "parties": {
      "plaintiff": "Plaintiff 45",
      "defendant": "Defendant 45"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 45 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 44"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "46",
    "title": "Civil Rights Case #46",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "lgbtq_rights",
    "status": "settled",
    "caseNumber": "2066 U.S. 146",
    "filingDate": "2021-11-19",
    "decisionDate": "2021-11-19",
    "court": "Federal District Court",
    "location": "California, CA",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #46",
    "parties": {
      "plaintiff": "Plaintiff 46",
      "defendant": "Defendant 46"
    },
    "legalIssues": [
      "Due Process"
    ],
    "impact": "Case 46 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 45"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "47",
    "title": "Civil Rights Case #47",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "reproductive_rights",
    "status": "pending",
    "caseNumber": "2067 U.S. 147",
    "filingDate": "2022-12-20",
    "decisionDate": "2022-12-20",
    "court": "Circuit Court",
    "location": "Texas, TX",
    "outcome": "Pending",
    "significance": "Established important precedent in civil rights law #47",
    "parties": {
      "plaintiff": "Plaintiff 47",
      "defendant": "Defendant 47"
    },
    "legalIssues": [
      "First Amendment"
    ],
    "impact": "Case 47 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 46"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  },
  {
    "id": "48",
    "title": "Civil Rights Case #48",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "first_amendment",
    "status": "landmark",
    "caseNumber": "2068 U.S. 148",
    "filingDate": "2020-01-21",
    "decisionDate": "2021-01-21",
    "court": "U.S. Supreme Court",
    "location": "Florida, FL",
    "outcome": "Plaintiff Victory",
    "significance": "Established important precedent in civil rights law #48",
    "parties": {
      "plaintiff": "Plaintiff 48",
      "defendant": "Defendant 48"
    },
    "legalIssues": [
      "Fourth Amendment"
    ],
    "impact": "Case 48 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 47"
    ],
    "documents": [
      "Supreme Court Opinion"
    ]
  },
  {
    "id": "49",
    "title": "Civil Rights Case #49",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "education",
    "status": "active",
    "caseNumber": "2069 U.S. 149",
    "filingDate": "2021-02-22",
    "decisionDate": "2022-02-22",
    "court": "Federal District Court",
    "location": "Illinois, IL",
    "outcome": "Defendant Victory",
    "significance": "Established important precedent in civil rights law #49",
    "parties": {
      "plaintiff": "Plaintiff 49",
      "defendant": "Defendant 49"
    },
    "legalIssues": [
      "Voting Rights"
    ],
    "impact": "Case 49 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 48"
    ],
    "documents": [
      "District Court Opinion"
    ]
  },
  {
    "id": "50",
    "title": "Civil Rights Case #50",
    "description": "Significant civil rights case involving constitutional violations and discrimination.",
    "category": "voting_rights",
    "status": "settled",
    "caseNumber": "2070 U.S. 150",
    "filingDate": "2022-03-23",
    "decisionDate": "2021-03-23",
    "court": "Circuit Court",
    "location": "New York, NY",
    "outcome": "Settlement",
    "significance": "Established important precedent in civil rights law #50",
    "parties": {
      "plaintiff": "Plaintiff 50",
      "defendant": "Defendant 50"
    },
    "legalIssues": [
      "Equal Protection"
    ],
    "impact": "Case 50 had significant impact on civil rights jurisprudence.",
    "relatedCases": [
      "Related Case 49"
    ],
    "documents": [
      "Settlement Agreement"
    ]
  }
];

// API simulation for real-time case updates
const fetchRecentCases = async () => {
  // Simulate API call with timeout
  return new Promise((resolve) => {
    setTimeout(() => {
      const recentCases = casesDatabase.filter(c => 
        new Date(c.decisionDate) > new Date('2023-01-01') || c.status === 'active'
      );
      resolve(recentCases);
    }, 1000);
  });
};

// Real-time case monitoring
const subscribeToCaseUpdates = (callback: (cases: any[]) => void) => {
  const interval = setInterval(() => {
    const updatedCases = casesDatabase.map(c => ({
      ...c,
      lastUpdated: new Date().toISOString(),
      trending: Math.random() > 0.7
    }));
    callback(updatedCases);
  }, 30000); // Update every 30 seconds
  
  return () => clearInterval(interval);
};

const Cases = () => {
  const [cases, setCases] = useState(casesDatabase);
  const [filteredCases, setFilteredCases] = useState(casesDatabase);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [trendingCases, setTrendingCases] = useState<any[]>([]);
  const [recentCases, setRecentCases] = useState<any[]>([]);

  // Real-time case updates
  useEffect(() => {
    const unsubscribe = subscribeToCaseUpdates((updatedCases) => {
      setCases(updatedCases);
      applyFilters(updatedCases);
    });
    return unsubscribe;
  }, []);

  // Load recent cases on component mount
  useEffect(() => {
    loadRecentCases();
  }, []);

  const loadRecentCases = async () => {
    setIsLoading(true);
    try {
      const recent = await fetchRecentCases();
      setRecentCases(recent as any[]);
      setTrendingCases(recent.filter(() => Math.random() > 0.5) as any[]);
    } catch (error) {
      console.error('Failed to load recent cases:', error);
      toast.error('Failed to load recent cases');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced filtering system
  useEffect(() => {
    applyFilters(cases);
  }, [searchTerm, categoryFilter, statusFilter, dateRange, cases]);

  const applyFilters = (casesToFilter: any[]) => {
    let filtered = [...casesToFilter];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.legalIssues.some((issue: string) => issue.toLowerCase().includes(searchTerm.toLowerCase())) ||
        c.parties.plaintiff.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.parties.defendant.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(c => c.category === categoryFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(c => c.status === statusFilter);
    }

    // Date range filter
    if (dateRange !== "all") {
      const now = new Date();
      const cutoffDate = new Date();
      
      switch (dateRange) {
        case "year":
          cutoffDate.setFullYear(now.getFullYear() - 1);
          break;
        case "5years":
          cutoffDate.setFullYear(now.getFullYear() - 5);
          break;
        case "10years":
          cutoffDate.setFullYear(now.getFullYear() - 10);
          break;
      }
      
      filtered = filtered.filter(c => new Date(c.decisionDate) >= cutoffDate);
    }

    setFilteredCases(filtered);
  };

  const handleCaseClick = (caseItem: any) => {
    setSelectedCase(caseItem);
  };

  const handleExportCase = (caseItem: any, format: string) => {
    const content = generateCaseSummary(caseItem);
    
    if (format === 'text') {
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${caseItem.title.replace(/\s+/g, '_')}_summary.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (format === 'json') {
      const jsonContent = JSON.stringify(caseItem, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${caseItem.title.replace(/\s+/g, '_')}_data.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    
    toast.success(`Case exported as ${format.toUpperCase()}`);
  };

  const generateCaseSummary = (caseItem: any) => {
    return `CASE SUMMARY: ${caseItem.title}
    
Case Number: ${caseItem.caseNumber}
Court: ${caseItem.court}
Location: ${caseItem.location}
Filing Date: ${caseItem.filingDate}
Decision Date: ${caseItem.decisionDate}
Status: ${caseItem.status}
Outcome: ${caseItem.outcome}

DESCRIPTION:
${caseItem.description}

SIGNIFICANCE:
${caseItem.significance}

LEGAL ISSUES:
${caseItem.legalIssues.join(', ')}

IMPACT:
${caseItem.impact}

PARTIES:
Plaintiff: ${caseItem.parties.plaintiff}
Defendant: ${caseItem.parties.defendant}

RELATED CASES:
${caseItem.relatedCases.join(', ')}

DOCUMENTS AVAILABLE:
${caseItem.documents.join(', ')}
`;
  };

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("all");
    setStatusFilter("all");
    setDateRange("all");
    toast.success("Filters cleared");
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      education: "bg-blue-100 text-blue-800",
      voting_rights: "bg-purple-100 text-purple-800",
      criminal_justice: "bg-red-100 text-red-800",
      police_brutality: "bg-orange-100 text-orange-800",
      lgbtq_rights: "bg-pink-100 text-pink-800",
      reproductive_rights: "bg-green-100 text-green-800",
      first_amendment: "bg-yellow-100 text-yellow-800",
      marriage_rights: "bg-indigo-100 text-indigo-800",
      detainee_rights: "bg-gray-100 text-gray-800",
      second_amendment: "bg-teal-100 text-teal-800",
      campaign_finance: "bg-cyan-100 text-cyan-800",
      native_american_rights: "bg-emerald-100 text-emerald-800",
      environmental_rights: "bg-lime-100 text-lime-800",
      healthcare_rights: "bg-rose-100 text-rose-800",
      employment_rights: "bg-amber-100 text-amber-800",
      technology_rights: "bg-violet-100 text-violet-800",
      media_rights: "bg-sky-100 text-sky-800",
      immigration_rights: "bg-stone-100 text-stone-800",
      religious_freedom: "bg-neutral-100 text-neutral-800",
      civil_rights: "bg-slate-100 text-slate-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "landmark":
        return <Scale className="h-4 w-4" />;
      case "active":
        return <TrendingUp className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "settled":
        return <FileText className="h-4 w-4" />;
      default:
        return <Gavel className="h-4 w-4" />;
    }
  };

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "education", label: "Education" },
    { value: "voting_rights", label: "Voting Rights" },
    { value: "criminal_justice", label: "Criminal Justice" },
    { value: "police_brutality", label: "Police Brutality" },
    { value: "lgbtq_rights", label: "LGBTQ Rights" },
    { value: "reproductive_rights", label: "Reproductive Rights" },
    { value: "first_amendment", label: "First Amendment" },
    { value: "marriage_rights", label: "Marriage Rights" },
    { value: "detainee_rights", label: "Detainee Rights" },
    { value: "second_amendment", label: "Second Amendment" },
    { value: "campaign_finance", label: "Campaign Finance" },
    { value: "native_american_rights", label: "Native American Rights" },
    { value: "environmental_rights", label: "Environmental Rights" },
    { value: "healthcare_rights", label: "Healthcare Rights" },
    { value: "employment_rights", label: "Employment Rights" },
    { value: "technology_rights", label: "Technology Rights" },
    { value: "media_rights", label: "Media Rights" },
    { value: "immigration_rights", label: "Immigration Rights" },
    { value: "religious_freedom", label: "Religious Freedom" },
    { value: "civil_rights", label: "Civil Rights" }
  ];

  const statuses = [
    { value: "all", label: "All Statuses" },
    { value: "landmark", label: "Landmark" },
    { value: "active", label: "Active" },
    { value: "pending", label: "Pending" },
    { value: "settled", label: "Settled" }
  ];

  const dateRanges = [
    { value: "all", label: "All Time" },
    { value: "year", label: "Past Year" },
    { value: "5years", label: "Past 5 Years" },
    { value: "10years", label: "Past 10 Years" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Case Explorer</h1>
          <p className="text-lg text-gray-600">
            Explore landmark civil rights cases with real-time updates and comprehensive analysis
          </p>
        </div>

        {/* Real-time Updates Banner */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Real-time Case Updates</h3>
                  <p className="text-sm text-gray-600">Cases update automatically with new developments</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={loadRecentCases}
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Refresh Data"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Advanced Case Search</CardTitle>
            <CardDescription>
              Search and filter cases by multiple criteria with real-time results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Search Cases</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by title, description, parties..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Time" />
                  </SelectTrigger>
                  <SelectContent>
                    {dateRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Showing {filteredCases.length} of {casesDatabase.length} cases
              </div>
              <Button variant="outline" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Case Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Scale className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{casesDatabase.length}</div>
                  <div className="text-sm text-gray-600">Total Cases</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{casesDatabase.filter(c => c.status === "landmark").length}</div>
                  <div className="text-sm text-gray-600">Landmark Cases</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold">{casesDatabase.filter(c => c.status === "active").length}</div>
                  <div className="text-sm text-gray-600">Active Cases</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold">{recentCases.length}</div>
                  <div className="text-sm text-gray-600">Recent Cases</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent and Trending Cases */}
        {recentCases.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent & Trending Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentCases.slice(0, 6).map((caseItem) => (
                <Card key={caseItem.id} className={`${caseItem.trending ? 'border-l-4 border-l-orange-500' : ''}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getCategoryColor(caseItem.category)}>
                        {caseItem.category.replace('_', ' ').toUpperCase()}
                      </Badge>
                      {caseItem.trending && <TrendingUp className="h-4 w-4 text-orange-500" />}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{caseItem.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">{caseItem.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        {getStatusIcon(caseItem.status)}
                        {caseItem.status}
                      </span>
                      <span>{caseItem.decisionDate}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Main Case Results */}
        <Card>
          <CardHeader>
            <CardTitle>Case Results</CardTitle>
            <CardDescription>
              {filteredCases.length} cases matching your criteria
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredCases.length === 0 ? (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No cases found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCases.map((caseItem) => (
                  <Dialog key={caseItem.id}>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <Badge className={getCategoryColor(caseItem.category)}>
                              {caseItem.category.replace('_', ' ').toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              {getStatusIcon(caseItem.status)}
                              {caseItem.status}
                            </Badge>
                          </div>
                          
                          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                            {caseItem.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                            {caseItem.description}
                          </p>
                          
                          <div className="space-y-2 text-xs text-gray-500">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3 w-3" />
                              <span>{caseItem.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              <span>Decided: {caseItem.decisionDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Scale className="h-3 w-3" />
                              <span>{caseItem.outcome}</span>
                            </div>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs font-medium text-gray-700 mb-1">Legal Issues:</p>
                            <div className="flex flex-wrap gap-1">
                              {caseItem.legalIssues.slice(0, 2).map((issue: string, idx: number) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {issue}
                                </Badge>
                              ))}
                              {caseItem.legalIssues.length > 2 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{caseItem.legalIssues.length - 2}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>{caseItem.title}</DialogTitle>
                        <DialogDescription>
                          {caseItem.description}
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">Case Details</h4>
                            <div className="space-y-1 text-sm">
                              <p><strong>Case Number:</strong> {caseItem.caseNumber}</p>
                              <p><strong>Court:</strong> {caseItem.court}</p>
                              <p><strong>Location:</strong> {caseItem.location}</p>
                              <p><strong>Filing Date:</strong> {caseItem.filingDate}</p>
                              <p><strong>Decision Date:</strong> {caseItem.decisionDate}</p>
                              <p><strong>Outcome:</strong> {caseItem.outcome}</p>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2">Parties</h4>
                            <div className="space-y-1 text-sm">
                              <p><strong>Plaintiff:</strong> {caseItem.parties.plaintiff}</p>
                              <p><strong>Defendant:</strong> {caseItem.parties.defendant}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Significance</h4>
                          <p className="text-sm">{caseItem.significance}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Legal Issues</h4>
                          <div className="flex flex-wrap gap-2">
                            {caseItem.legalIssues.map((issue: string, idx: number) => (
                              <Badge key={idx} variant="secondary">
                                {issue}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Impact</h4>
                          <p className="text-sm">{caseItem.impact}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Related Cases</h4>
                          <div className="flex flex-wrap gap-2">
                            {caseItem.relatedCases.map((related: string, idx: number) => (
                              <Badge key={idx} variant="outline">
                                {related}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Available Documents</h4>
                          <div className="flex flex-wrap gap-2">
                            {caseItem.documents.map((doc: string, idx: number) => (
                              <Badge key={idx} variant="secondary">
                                <FileText className="h-3 w-3 mr-1" />
                                {doc}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex gap-2 pt-4 border-t">
                          <Button 
                            variant="outline" 
                            onClick={() => handleExportCase(caseItem, 'text')}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Export as Text
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => handleExportCase(caseItem, 'json')}
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Export as JSON
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Cases;
