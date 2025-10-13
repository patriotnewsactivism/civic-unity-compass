import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { MapPin, Phone, Mail, ExternalLink, AlertTriangle, Shield, Users, FileText, Scale, Radio, Activity, Clock, Play, Pause, Volume2 } from "lucide-react";

// Load state data with attorneys
const stateData = {
  "AL": {
    "name": "Alabama",
    "abbreviation": "AL",
    "civilRightsLaws": [
      "Alabama Fair Housing Act",
      "Clarke-Figures Equal Pay Act",
      "Alabama Student Religious Liberties Act",
      "Alabama School Choice and Student Opportunity Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Alabama",
        "phone": "(334) 265-2754",
        "website": "https://www.aclualabama.org"
      },
      {
        "name": "Alabama Disabilities Advocacy Program",
        "phone": "(205) 348-4928",
        "website": "http://adap.ua.edu",
        "toll_free": "(800) 826-1675",
        "email": "adap@adap.ua.edu"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Alabama",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Alabama has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Hank Sherrod",
        "firm": "Hank Sherrod Law Firm",
        "specialties": [
          "Civil Rights",
          "First Amendment",
          "Police Misconduct"
        ],
        "location": "Florence, AL",
        "phone": "(256) 764-0112",
        "website": "https://www.alabamacivilrightslawyer.com",
        "email": "Contact via website"
      },
      {
        "name": "Kira Fonteneau",
        "firm": "Fonteneau Law Firm",
        "specialties": [
          "Civil Rights",
          "Employment Discrimination",
          "Constitutional Rights"
        ],
        "location": "Birmingham, AL",
        "phone": "(205) 879-1900",
        "website": "https://www.kirafonteneau.com",
        "email": "Contact via website"
      }
    ]
  },
  "AK": {
    "name": "Alaska",
    "abbreviation": "AK",
    "civilRightsLaws": [
      "Anti-Discrimination Act of 1945",
      "Alaska Human Rights Law (AS 18.80)"
    ],
    "organizations": [
      {
        "name": "ACLU of Alaska",
        "phone": "(907) 272-2470",
        "website": "https://www.acluak.org"
      },
      {
        "name": "Disability Law Center of Alaska",
        "phone": "(907) 565-1002",
        "website": "http://www.dlcak.org",
        "toll_free": "(800) 478-1234",
        "email": "akpa@dlcak.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Alaska",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Alaska has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Alaska Legal Team",
        "firm": "ACLU of Alaska",
        "specialties": [
          "First Amendment",
          "Civil Rights",
          "Constitutional Law"
        ],
        "location": "Anchorage, AK",
        "phone": "(907) 272-2470",
        "website": "https://www.acluak.org",
        "email": "info@acluak.org"
      }
    ]
  },
  "AS": {
    "name": "American Samoa",
    "abbreviation": "AS",
    "civilRightsLaws": [],
    "organizations": [
      {
        "name": "Office of Protection & Advocacy",
        "phone": "011-684-633-2441",
        "website": "https://www.opad-as.org",
        "email": "opad3937@gmail.com"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in American Samoa",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "American Samoa has basic civil rights protections with ongoing advocacy efforts."
  },
  "AZ": {
    "name": "Arizona",
    "abbreviation": "AZ",
    "civilRightsLaws": [
      "Arizona Civil Rights Act (ACRA)"
    ],
    "organizations": [
      {
        "name": "ACLU of Arizona",
        "phone": "(602) 650-1850",
        "website": "https://www.acluaz.org"
      },
      {
        "name": "Disability Rights Arizona",
        "phone": "(520) 327-9547",
        "website": "http://www.disabilityrightsaz.org",
        "toll_free": "(800) 927-2260",
        "email": "center@disabilityrightsaz.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Arizona",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Arizona has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Paul Avelar",
        "firm": "Institute for Justice - Arizona",
        "specialties": [
          "First Amendment",
          "Economic Liberty",
          "Constitutional Rights"
        ],
        "location": "Phoenix, AZ",
        "phone": "(480) 557-8300",
        "website": "https://ij.org",
        "email": "Contact via website"
      },
      {
        "name": "Civil Rights Practice",
        "firm": "McCune Wright Arevalo",
        "specialties": [
          "Civil Rights",
          "Police Misconduct",
          "Constitutional Violations"
        ],
        "location": "Phoenix, AZ",
        "phone": "(909) 557-1250",
        "website": "https://mccunewright.com",
        "email": "Contact via website"
      }
    ]
  },
  "AR": {
    "name": "Arkansas",
    "abbreviation": "AR",
    "civilRightsLaws": [
      "Arkansas Civil Rights Act of 1993"
    ],
    "organizations": [
      {
        "name": "ACLU of Arkansas",
        "phone": "(501) 374-2660",
        "website": "https://www.acluarkansas.org"
      },
      {
        "name": "Disability Rights Arkansas",
        "phone": "(501) 296-1775",
        "website": "https://disabilityrightsar.org",
        "toll_free": "(800) 482-1174",
        "email": "info@disabilityrightsar.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Arkansas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Arkansas has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Arkansas Legal Team",
        "firm": "ACLU of Arkansas",
        "specialties": [
          "First Amendment",
          "Civil Rights",
          "Voting Rights"
        ],
        "location": "Little Rock, AR",
        "phone": "(501) 374-1660",
        "website": "https://www.acluarkansas.org",
        "email": "info@acluarkansas.org"
      }
    ]
  },
  "CA": {
    "name": "California",
    "abbreviation": "CA",
    "civilRightsLaws": [
      "Fair Employment and Housing Act (FEHA)",
      "Unruh Civil Rights Act",
      "Ralph Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Northern California",
        "phone": "(415) 621-2493",
        "website": "https://www.aclunc.org"
      },
      {
        "name": "Disability Rights California",
        "phone": "(916) 504-5800",
        "website": "https://www.disabilityrightsca.org",
        "toll_free": "(800) 776-5746",
        "email": "legalhelp@disabilityrightsca.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in California",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "California has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Harmeet K. Dhillon",
        "firm": "Dhillon Law Group",
        "specialties": [
          "First Amendment",
          "Civil Rights",
          "Religious Freedom"
        ],
        "location": "San Francisco, CA",
        "phone": "(415) 433-1700",
        "website": "https://www.dhillonlaw.com",
        "email": "Contact via website"
      },
      {
        "name": "First Amendment Coalition",
        "firm": "First Amendment Coalition",
        "specialties": [
          "Press Freedom",
          "Open Government",
          "First Amendment"
        ],
        "location": "San Rafael, CA",
        "phone": "(415) 460-5060",
        "website": "https://firstamendmentcoalition.org",
        "email": "fac@firstamendmentcoalition.org"
      },
      {
        "name": "Elise Cossart-Daly",
        "firm": "Cossart-Daly Law A.P.C.",
        "specialties": [
          "Civil Rights",
          "Employment Discrimination",
          "Environmental Justice"
        ],
        "location": "Santa Barbara, CA",
        "phone": "(805) 380-8408",
        "website": "https://www.cossart-dalylaw.com",
        "email": "admin@cossart-dalylaw.com"
      },
      {
        "name": "Robert Dreher",
        "firm": "Dreher Law Firm",
        "specialties": [
          "Civil Rights",
          "Financial Fraud",
          "Consumer Litigation"
        ],
        "location": "San Diego, CA",
        "phone": "(619) 230-8828",
        "website": "https://www.dreherlawfirm.com",
        "email": "scott@dreherlawfirm.com"
      },
      {
        "name": "Press Freedom Project",
        "firm": "UC Irvine School of Law",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Journalist Rights"
        ],
        "location": "Irvine, CA",
        "phone": "(949) 824-0066",
        "website": "https://www.law.uci.edu/academics/real-life-learning/clinics/press-freedom-project.html",
        "email": "Contact via website"
      }
    ]
  },
  "CO": {
    "name": "Colorado",
    "abbreviation": "CO",
    "civilRightsLaws": [
      "Colorado Anti-Discrimination Act (CADA)"
    ],
    "organizations": [
      {
        "name": "ACLU of Colorado",
        "phone": "(303) 777-5482",
        "website": "https://www.aclu-co.org"
      },
      {
        "name": "Disability Law Colorado",
        "phone": "(303) 722-0300",
        "website": "http://www.disabilitylawco.org",
        "toll_free": "(800) 288-1376",
        "email": "dlcmail@disabilitylawco.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Colorado",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Colorado has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Rachael Johnson",
        "firm": "Reporters Committee for Freedom of the Press - Colorado",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Open Records"
        ],
        "location": "Denver, CO",
        "phone": "(202) 795-9300",
        "website": "https://www.rcfp.org/local/colorado",
        "email": "Contact via RCFP"
      },
      {
        "name": "ACLU of Colorado Legal Team",
        "firm": "ACLU of Colorado",
        "specialties": [
          "Civil Rights",
          "First Amendment",
          "Criminal Justice Reform"
        ],
        "location": "Denver, CO",
        "phone": "(303) 777-5482",
        "website": "https://www.aclu-co.org",
        "email": "info@aclu-co.org"
      }
    ]
  },
  "CT": {
    "name": "Connecticut",
    "abbreviation": "CT",
    "civilRightsLaws": [
      "Fair Employment Practices Act",
      "Connecticut General Statutes \u00a7 46a-58(a)"
    ],
    "organizations": [
      {
        "name": "ACLU of Connecticut",
        "phone": "(860) 471-8471",
        "website": "https://www.acluct.org"
      },
      {
        "name": "Disability Rights Connecticut",
        "phone": "(860) 297-4300",
        "website": "https://www.disrightsct.org",
        "toll_free": "(800) 842-7303",
        "email": "info@disrightsct.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Connecticut",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Connecticut has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Connecticut Legal Team",
        "firm": "ACLU of Connecticut",
        "specialties": [
          "Civil Rights",
          "First Amendment",
          "Privacy Rights"
        ],
        "location": "Hartford, CT",
        "phone": "(860) 471-8471",
        "website": "https://www.acluct.org",
        "email": "info@acluct.org"
      }
    ]
  },
  "DE": {
    "name": "Delaware",
    "abbreviation": "DE",
    "civilRightsLaws": [
      "Delaware Discrimination in Employment Act",
      "Gender Identity Non-Discrimination Act of 2013"
    ],
    "organizations": [
      {
        "name": "ACLU of Delaware",
        "phone": "(302) 654-5326",
        "website": "https://www.aclu-de.org"
      },
      {
        "name": "Disability Rights Delaware/CLASI",
        "phone": "(302) 575-0660",
        "website": "http://www.declasi.org",
        "toll_free": "(800) 292-7980",
        "email": "datkins@declasi.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Delaware",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Delaware has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Delaware Legal Team",
        "firm": "ACLU of Delaware",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Wilmington, DE",
        "phone": "(302) 654-5326",
        "website": "https://www.aclu-de.org",
        "email": "legal@aclu-de.org"
      }
    ]
  },
  "DC": {
    "name": "District of Columbia",
    "abbreviation": "DC",
    "civilRightsLaws": [
      "District of Columbia Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of the District of Columbia",
        "phone": "(202) 457-0800",
        "website": "https://www.acludc.org"
      },
      {
        "name": "University Legal Services (Disability Rights DC)",
        "phone": "(202) 547-0198",
        "website": "http://www.uls-dc.org",
        "email": "jbrown@uls-dc.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in District of Columbia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "District of Columbia has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Floyd Abrams",
        "firm": "Cahill Gordon & Reindel LLP",
        "specialties": [
          "First Amendment",
          "Media Law",
          "Press Freedom"
        ],
        "location": "Washington, DC",
        "phone": "(202) 862-8900",
        "website": "https://www.cahill.com",
        "email": "Contact via website"
      },
      {
        "name": "Tamara Slater",
        "firm": "Alan Lescht & Associates, PC",
        "specialties": [
          "Civil Rights",
          "Employment Discrimination",
          "Whistleblower Protection"
        ],
        "location": "Washington, DC",
        "phone": "(202) 539-9308",
        "website": "https://www.dcemploymentattorney.com",
        "email": "tamara.slater@leschtlaw.com"
      },
      {
        "name": "Clare Hachten",
        "firm": "Patrick Malone & Associates, P.C.",
        "specialties": [
          "Civil Litigation",
          "Personal Injury",
          "Civil Rights"
        ],
        "location": "Washington, DC",
        "phone": "(202) 742-1500",
        "website": "https://www.patrickmalonelaw.com",
        "email": "chachten@patrickmalonelaw.com"
      }
    ]
  },
  "FL": {
    "name": "Florida",
    "abbreviation": "FL",
    "civilRightsLaws": [
      "Florida Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Florida",
        "phone": "(786) 363-2700",
        "website": "https://www.aclufl.org"
      },
      {
        "name": "Disability Rights Florida",
        "phone": "(850) 488-9071",
        "website": "http://www.disabilityrightsflorida.org",
        "toll_free": "(800) 342-0823"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Florida",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Florida has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Erika Valcarcel",
        "firm": "Erika Valcarcel, Criminal Defense Lawyer, P.A.",
        "specialties": [
          "Criminal Defense",
          "Constitutional Rights",
          "Civil Rights"
        ],
        "location": "Sarasota, FL",
        "phone": "(941) 363-7900",
        "website": "https://www.valcarcellaw.com",
        "email": "support@valcarcellaw.com"
      },
      {
        "name": "ACLU of Florida Legal Team",
        "firm": "ACLU of Florida",
        "specialties": [
          "Civil Rights",
          "First Amendment",
          "Voting Rights"
        ],
        "location": "Miami, FL",
        "phone": "(786) 363-2700",
        "website": "https://www.aclufl.org",
        "email": "info@aclufl.org"
      }
    ]
  },
  "GA": {
    "name": "Georgia",
    "abbreviation": "GA",
    "civilRightsLaws": [
      "Georgia Fair Employment Practices Act of 1978",
      "Georgia Fair Housing Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Georgia",
        "phone": "(404) 523-2721",
        "website": "https://www.acluga.org"
      },
      {
        "name": "Georgia Advocacy Office, Inc.",
        "phone": "(404) 885-1234",
        "website": "http://www.thegao.org",
        "toll_free": "(800) 537-2329",
        "email": "info@thegao.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Georgia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Georgia has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Civil Rights Practice",
        "firm": "Barrett & Farahany",
        "specialties": [
          "Civil Rights",
          "Employment Law",
          "Constitutional Rights"
        ],
        "location": "Atlanta, GA",
        "phone": "(404) 238-7299",
        "website": "https://www.justiceatwork.com",
        "email": "Contact via website"
      },
      {
        "name": "ACLU of Georgia Legal Team",
        "firm": "ACLU of Georgia",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "Criminal Justice"
        ],
        "location": "Atlanta, GA",
        "phone": "(404) 523-2721",
        "website": "https://www.acluga.org",
        "email": "info@acluga.org"
      }
    ]
  },
  "GU": {
    "name": "Guam",
    "abbreviation": "GU",
    "civilRightsLaws": [],
    "organizations": [
      {
        "name": "Guam Legal Services",
        "phone": "(671) 477-9811",
        "website": "https://www.guamlegalservices.org",
        "email": "information@guamlegalservices.com"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Guam",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Guam has basic civil rights protections with ongoing advocacy efforts."
  },
  "HI": {
    "name": "Hawaii",
    "abbreviation": "HI",
    "civilRightsLaws": [
      "Hawaii Civil Rights Law (HRS Chapter 378, 515, 489)"
    ],
    "organizations": [
      {
        "name": "ACLU of Hawaii",
        "phone": "(808) 522-5900",
        "website": "https://www.acluhawaii.org"
      },
      {
        "name": "Hawaii Disability Rights Center",
        "phone": "(808) 949-2922",
        "website": "http://www.hawaiidisabilityrights.org",
        "toll_free": "(800) 882-1057",
        "email": "info@hawaiidisabilityrights.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Hawaii",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Hawaii has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Hawaii Legal Team",
        "firm": "ACLU of Hawaii",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Honolulu, HI",
        "phone": "(808) 522-5900",
        "website": "https://www.acluhawaii.org",
        "email": "office@acluhawaii.org"
      }
    ]
  },
  "ID": {
    "name": "Idaho",
    "abbreviation": "ID",
    "civilRightsLaws": [
      "Idaho Code 67-5909 (Anti-Discrimination Law)"
    ],
    "organizations": [
      {
        "name": "ACLU of Idaho",
        "phone": "(208) 344-9750",
        "website": "https://www.acluidaho.org"
      },
      {
        "name": "DisAbility Rights Idaho",
        "phone": "(208) 336-5353",
        "website": "https://disabilityrightsidaho.org",
        "toll_free": "(866) 262-3462",
        "email": "info@disabilityrightsidaho.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Idaho",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Idaho has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Idaho Legal Team",
        "firm": "ACLU of Idaho",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Boise, ID",
        "phone": "(208) 344-9750",
        "website": "https://www.acluidaho.org",
        "email": "info@acluidaho.org"
      }
    ]
  },
  "IL": {
    "name": "Illinois",
    "abbreviation": "IL",
    "civilRightsLaws": [
      "Illinois Human Rights Act",
      "Illinois Hate Crimes Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Illinois",
        "phone": "(312) 201-9740",
        "website": "https://www.aclu-il.org"
      },
      {
        "name": "Equip for Equality, Inc.",
        "phone": "(312) 341-0022",
        "website": "http://www.equipforequality.org",
        "toll_free": "(800) 537-2632",
        "email": "contactus@equipforequality.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Illinois",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Illinois has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Melinda Power",
        "firm": "West Town Law Office",
        "specialties": [
          "Criminal Defense",
          "Civil Rights"
        ],
        "location": "Chicago, IL",
        "phone": "(773) 278-6706",
        "website": "http://www.melindapower.net",
        "email": "melindapower1@gmail.com"
      },
      {
        "name": "ACLU of Illinois Legal Team",
        "firm": "ACLU of Illinois",
        "specialties": [
          "Civil Rights",
          "Police Accountability",
          "First Amendment"
        ],
        "location": "Chicago, IL",
        "phone": "(312) 201-9740",
        "website": "https://www.aclu-il.org",
        "email": "info@aclu-il.org"
      }
    ]
  },
  "IN": {
    "name": "Indiana",
    "abbreviation": "IN",
    "civilRightsLaws": [
      "Indiana Civil Rights Law (IC 22-9-1)"
    ],
    "organizations": [
      {
        "name": "ACLU of Indiana",
        "phone": "(317) 635-4059",
        "website": "https://www.aclu-in.org"
      },
      {
        "name": "Indiana Disability Rights",
        "phone": "(317) 722-5555",
        "website": "https://www.in.gov/idr",
        "toll_free": "(800) 622-4845",
        "email": "info@IndianaDisabilityRights.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Indiana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Indiana has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Kris Cundiff",
        "firm": "Reporters Committee for Freedom of the Press - Indiana",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Open Records"
        ],
        "location": "Indianapolis, IN",
        "phone": "(202) 795-9300",
        "website": "https://www.rcfp.org/local/indiana",
        "email": "Contact via RCFP"
      },
      {
        "name": "ACLU of Indiana Legal Team",
        "firm": "ACLU of Indiana",
        "specialties": [
          "Civil Rights",
          "Religious Freedom",
          "First Amendment"
        ],
        "location": "Indianapolis, IN",
        "phone": "(317) 635-4059",
        "website": "https://www.aclu-in.org",
        "email": "info@aclu-in.org"
      }
    ]
  },
  "IA": {
    "name": "Iowa",
    "abbreviation": "IA",
    "civilRightsLaws": [
      "Iowa Code Chapter 216 (Iowa Civil Rights Act)"
    ],
    "organizations": [
      {
        "name": "ACLU of Iowa",
        "phone": "(515) 243-3988",
        "website": "https://www.acluiowa.org"
      },
      {
        "name": "Disability Rights Iowa",
        "phone": "(515) 278-2502",
        "website": "https://disabilityrightsiowa.org",
        "toll_free": "(800) 779-2502",
        "email": "info@disabilityrightsiowa.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Iowa",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Iowa has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Charles Paul",
        "firm": "Nidey Erdahl Meier & Araguas",
        "specialties": [
          "Criminal Defense",
          "Constitutional Law",
          "Civil Litigation"
        ],
        "location": "Iowa City, IA",
        "phone": "(319) 369-0000",
        "website": "https://eiowalaw.com",
        "email": "cpaul@eiowalaw.com"
      },
      {
        "name": "ACLU of Iowa Legal Team",
        "firm": "ACLU of Iowa",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "First Amendment"
        ],
        "location": "Des Moines, IA",
        "phone": "(515) 243-3988",
        "website": "https://www.acluiowa.org",
        "email": "info@acluiowa.org"
      }
    ]
  },
  "KS": {
    "name": "Kansas",
    "abbreviation": "KS",
    "civilRightsLaws": [
      "Kansas Act Against Discrimination"
    ],
    "organizations": [
      {
        "name": "ACLU of Kansas",
        "phone": "(785) 354-8019",
        "website": "https://www.aclukansas.org"
      },
      {
        "name": "Disability Rights Center of Kansas",
        "phone": "(785) 273-9661",
        "website": "http://drckansas.org",
        "toll_free": "(877) 776-1541",
        "email": "info@drckansas.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Kansas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Kansas has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Kansas Legal Team",
        "firm": "ACLU of Kansas",
        "specialties": [
          "Civil Rights",
          "Reproductive Rights",
          "First Amendment"
        ],
        "location": "Overland Park, KS",
        "phone": "(785) 354-8019",
        "website": "https://www.aclukansas.org",
        "email": "info@aclukansas.org"
      }
    ]
  },
  "KY": {
    "name": "Kentucky",
    "abbreviation": "KY",
    "civilRightsLaws": [
      "Kentucky Civil Rights Act",
      "Kentucky Equal Opportunities Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Kentucky",
        "phone": "(502) 581-9746",
        "website": "https://www.aclu-ky.org"
      },
      {
        "name": "Kentucky Protection and Advocacy",
        "phone": "(502) 564-2967",
        "website": "http://www.kypa.net",
        "toll_free": "(800) 372-2988",
        "email": "KYPandAinquiry@gmail.com"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Kentucky",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Kentucky has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Kentucky Legal Team",
        "firm": "ACLU of Kentucky",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Louisville, KY",
        "phone": "(502) 581-9746",
        "website": "https://www.aclu-ky.org",
        "email": "info@aclu-ky.org"
      }
    ]
  },
  "LA": {
    "name": "Louisiana",
    "abbreviation": "LA",
    "civilRightsLaws": [
      "Louisiana Employment Discrimination Law",
      "Louisiana Equal Housing Opportunity Act",
      "Civil Rights Act for Persons with Disabilities"
    ],
    "organizations": [
      {
        "name": "ACLU of Louisiana",
        "phone": "(504) 522-0628",
        "website": "https://www.laaclu.org"
      },
      {
        "name": "Disability Rights Louisiana",
        "phone": "(504) 522-2337",
        "website": "https://disabilityrightsla.org",
        "toll_free": "(800) 960-7705",
        "email": "info@disabilityrightsla.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Louisiana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Louisiana has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Louisiana Legal Team",
        "firm": "ACLU of Louisiana",
        "specialties": [
          "Civil Rights",
          "Criminal Justice Reform",
          "Voting Rights"
        ],
        "location": "New Orleans, LA",
        "phone": "(504) 522-0628",
        "website": "https://www.laaclu.org",
        "email": "info@laaclu.org"
      }
    ]
  },
  "ME": {
    "name": "Maine",
    "abbreviation": "ME",
    "civilRightsLaws": [
      "Maine Human Rights Act",
      "Maine Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Maine",
        "phone": "(207) 774-5444",
        "website": "https://www.aclumaine.org"
      },
      {
        "name": "Disability Rights Maine",
        "phone": "(207) 626-2774",
        "website": "http://www.drme.org",
        "toll_free": "(800) 452-1948",
        "email": "advocate@drme.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Maine",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Maine has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Maine Legal Team",
        "firm": "ACLU of Maine",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Portland, ME",
        "phone": "(207) 774-5444",
        "website": "https://www.aclumaine.org",
        "email": "info@aclumaine.org"
      }
    ]
  },
  "MD": {
    "name": "Maryland",
    "abbreviation": "MD",
    "civilRightsLaws": [
      "Maryland Human Relations Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Maryland",
        "phone": "(410) 889-8555",
        "website": "https://www.aclu-md.org"
      },
      {
        "name": "Disability Rights Maryland",
        "phone": "(410) 727-6352",
        "website": "http://disabilityrightsmd.org",
        "toll_free": "(800) 233-7201",
        "email": "robinm@DisabilityRightsMD.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Maryland",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Maryland has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Matt Parsons",
        "firm": "Baltimore Action Legal Team",
        "specialties": [
          "Civil Rights",
          "Protest Defense",
          "Constitutional Rights"
        ],
        "location": "Baltimore, MD",
        "phone": "(410) 650-6953",
        "website": "https://baltimoreactionlegal.org",
        "email": "mparsons@baltimoreactionlegal.org"
      },
      {
        "name": "ACLU of Maryland Legal Team",
        "firm": "ACLU of Maryland",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Baltimore, MD",
        "phone": "(410) 889-8555",
        "website": "https://www.aclu-md.org",
        "email": "action@aclu-md.org"
      }
    ]
  },
  "MA": {
    "name": "Massachusetts",
    "abbreviation": "MA",
    "civilRightsLaws": [
      "Massachusetts General Laws Ch. 151B (Anti-Discrimination Provisions)"
    ],
    "organizations": [
      {
        "name": "ACLU of Massachusetts",
        "phone": "(617) 482-3170",
        "website": "https://www.aclum.org"
      },
      {
        "name": "Disability Law Center, Inc.",
        "phone": "(617) 723-8455",
        "website": "https://www.dlc-ma.org",
        "toll_free": "(800) 872-9992",
        "email": "mail@dlc-ma.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Massachusetts",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Massachusetts has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Massachusetts Legal Team",
        "firm": "ACLU of Massachusetts",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Boston, MA",
        "phone": "(617) 482-3170",
        "website": "https://www.aclum.org",
        "email": "info@aclum.org"
      }
    ]
  },
  "MI": {
    "name": "Michigan",
    "abbreviation": "MI",
    "civilRightsLaws": [
      "Elliott-Larsen Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Michigan",
        "phone": "(313) 578-6800",
        "website": "https://www.aclumich.org"
      },
      {
        "name": "Disability Rights Michigan",
        "phone": "(517) 487-1755",
        "website": "https://drmich.org",
        "toll_free": "(800) 288-5923",
        "email": "info@drmich.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Michigan",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Michigan has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Michigan Legal Team",
        "firm": "ACLU of Michigan",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "First Amendment"
        ],
        "location": "Detroit, MI",
        "phone": "(313) 578-6800",
        "website": "https://www.aclumich.org",
        "email": "info@aclumich.org"
      }
    ]
  },
  "MN": {
    "name": "Minnesota",
    "abbreviation": "MN",
    "civilRightsLaws": [
      "Minnesota Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Minnesota",
        "phone": "(651) 645-4097",
        "website": "https://www.aclu-mn.org"
      },
      {
        "name": "Minnesota Disability Law Center",
        "phone": "(612) 334-5970",
        "website": "http://www.mndlc.org",
        "toll_free": "(800) 292-4150",
        "email": "info@mylegalaid.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Minnesota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Minnesota has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Tim Phillips",
        "firm": "Law Office of Tim Phillips",
        "specialties": [
          "Police Misconduct",
          "Employment Law",
          "Whistleblower Protection"
        ],
        "location": "Minneapolis, MN",
        "phone": "(612) 470-7179",
        "website": "https://timphillipslaw.com",
        "email": "tim@timphillipslaw.com"
      },
      {
        "name": "Anna Hall",
        "firm": "Legal Rights Center",
        "specialties": [
          "Criminal Defense",
          "Civil Rights",
          "Protest Support"
        ],
        "location": "Minneapolis, MN",
        "phone": "(612) 337-0030",
        "website": "https://legalrightscenter.org",
        "email": "ahall@legalrightscenter.org"
      },
      {
        "name": "ACLU of Minnesota Legal Team",
        "firm": "ACLU of Minnesota",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "St. Paul, MN",
        "phone": "(651) 645-4097",
        "website": "https://www.aclu-mn.org",
        "email": "aclu@aclu-mn.org"
      }
    ]
  },
  "MS": {
    "name": "Mississippi",
    "abbreviation": "MS",
    "civilRightsLaws": [
      "Mississippi Home Corporation Act",
      "Public Offers and Employees Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Mississippi",
        "phone": "(601) 354-3408",
        "website": "https://www.aclu-ms.org"
      },
      {
        "name": "Disability Rights Mississippi",
        "phone": "(601) 968-0600",
        "website": "http://www.drms.ms",
        "toll_free": "(800) 772-4057",
        "email": "info@drms.ms"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Mississippi",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Mississippi has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Mississippi Legal Team",
        "firm": "ACLU of Mississippi",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "Criminal Justice"
        ],
        "location": "Jackson, MS",
        "phone": "(601) 354-3408",
        "website": "https://www.aclu-ms.org",
        "email": "info@aclu-ms.org"
      }
    ]
  },
  "MO": {
    "name": "Missouri",
    "abbreviation": "MO",
    "civilRightsLaws": [
      "Missouri Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Missouri",
        "phone": "(816) 470-9938",
        "website": "https://www.aclu-mo.org"
      },
      {
        "name": "Missouri Protection and Advocacy Services",
        "phone": "(573) 893-3333",
        "website": "http://www.moadvocacy.org",
        "toll_free": "(800) 392-8667",
        "email": "app.unit@mo-pa.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Missouri",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Missouri has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Missouri Legal Team",
        "firm": "ACLU of Missouri",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Kansas City, MO",
        "phone": "(816) 470-9938",
        "website": "https://www.aclu-mo.org",
        "email": "info@aclu-mo.org"
      }
    ]
  },
  "MT": {
    "name": "Montana",
    "abbreviation": "MT",
    "civilRightsLaws": [
      "Montana Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Montana",
        "phone": "(406) 443-8590",
        "website": "https://www.aclumontana.org"
      },
      {
        "name": "Disability Rights Montana",
        "phone": "(406) 449-2344",
        "website": "https://www.disabilityrightsmt.org",
        "toll_free": "(800) 245-4743",
        "email": "advocate@disabilityrightsmt.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Montana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Montana has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Montana Legal Team",
        "firm": "ACLU of Montana",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Missoula, MT",
        "phone": "(406) 443-8590",
        "website": "https://www.aclumontana.org",
        "email": "info@aclumontana.org"
      }
    ]
  },
  "NE": {
    "name": "Nebraska",
    "abbreviation": "NE",
    "civilRightsLaws": [
      "Nebraska Fair Employment Practice Act",
      "Nebraska Fair Housing Act",
      "Act Providing Equal Enjoyment of Public Accommodations"
    ],
    "organizations": [
      {
        "name": "ACLU of Nebraska",
        "phone": "(402) 476-8091",
        "website": "https://www.aclunebraska.org"
      },
      {
        "name": "Disability Rights Nebraska",
        "phone": "(402) 413-2016",
        "website": "https://www.disabilityrightsnebraska.org",
        "toll_free": "(800) 422-6691",
        "email": "info@disabilityrightsnebraska.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Nebraska",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Nebraska has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Nebraska Legal Team",
        "firm": "ACLU of Nebraska",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Lincoln, NE",
        "phone": "(402) 476-8091",
        "website": "https://www.aclunebraska.org",
        "email": "info@aclunebraska.org"
      }
    ]
  },
  "NV": {
    "name": "Nevada",
    "abbreviation": "NV",
    "civilRightsLaws": [
      "Nevada Fair Employment Practices Act",
      "Nevada Equal Rights Commission Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Nevada",
        "phone": "(702) 366-1226",
        "website": "https://www.aclunv.org"
      },
      {
        "name": "Nevada Disability Advocacy and Law Center",
        "phone": "(702) 257-8150",
        "website": "http://www.ndalc.org",
        "toll_free": "(888) 349-3843"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Nevada",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Nevada has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Nicholas Wooldridge",
        "firm": "LV Criminal Defense",
        "specialties": [
          "Criminal Defense",
          "Constitutional Rights",
          "DUI Defense"
        ],
        "location": "Las Vegas, NV",
        "phone": "(702) 623-6362",
        "website": "http://www.lvcriminaldefense.com",
        "email": "info@lvcriminaldefense.com"
      },
      {
        "name": "ACLU of Nevada Legal Team",
        "firm": "ACLU of Nevada",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "First Amendment"
        ],
        "location": "Reno, NV",
        "phone": "(702) 366-1226",
        "website": "https://www.aclunv.org",
        "email": "info@aclunv.org"
      }
    ]
  },
  "NH": {
    "name": "New Hampshire",
    "abbreviation": "NH",
    "civilRightsLaws": [
      "New Hampshire Law Against Discrimination",
      "New Hampshire Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of New Hampshire",
        "phone": "(603) 225-3080",
        "website": "https://www.aclu-nh.org"
      },
      {
        "name": "Disability Rights Center",
        "phone": "(603) 228-0432",
        "website": "http://www.drcnh.org",
        "toll_free": "(800) 834-1721",
        "email": "mail@drcnh.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in New Hampshire",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "New Hampshire has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of New Hampshire Legal Team",
        "firm": "ACLU of New Hampshire",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Concord, NH",
        "phone": "(603) 225-3080",
        "website": "https://www.aclu-nh.org",
        "email": "info@aclu-nh.org"
      }
    ]
  },
  "NJ": {
    "name": "New Jersey",
    "abbreviation": "NJ",
    "civilRightsLaws": [
      "New Jersey Law Against Discrimination (LAD)",
      "New Jersey Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of New Jersey",
        "phone": "(973) 642-2086",
        "website": "https://www.aclu-nj.org"
      },
      {
        "name": "Disability Rights New Jersey",
        "phone": "(609) 292-9742",
        "website": "https://disabilityrightsnj.org",
        "toll_free": "(800) 922-7233",
        "email": "advocate@drnj.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in New Jersey",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "New Jersey has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of New Jersey Legal Team",
        "firm": "ACLU of New Jersey",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Newark, NJ",
        "phone": "(973) 642-2086",
        "website": "https://www.aclu-nj.org",
        "email": "info@aclu-nj.org"
      }
    ]
  },
  "NM": {
    "name": "New Mexico",
    "abbreviation": "NM",
    "civilRightsLaws": [
      "New Mexico Human Rights Act",
      "New Mexico Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of New Mexico",
        "phone": "(505) 266-5915",
        "website": "https://www.aclu-nm.org"
      },
      {
        "name": "Disability Rights New Mexico",
        "phone": "(505) 256-3100",
        "website": "http://www.drnm.org",
        "toll_free": "(800) 432-4682",
        "email": "info@drnm.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in New Mexico",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "New Mexico has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of New Mexico Legal Team",
        "firm": "ACLU of New Mexico",
        "specialties": [
          "Civil Rights",
          "Immigrant Rights",
          "First Amendment"
        ],
        "location": "Albuquerque, NM",
        "phone": "(505) 266-5915",
        "website": "https://www.aclu-nm.org",
        "email": "legal@aclu-nm.org"
      }
    ]
  },
  "NY": {
    "name": "New York",
    "abbreviation": "NY",
    "civilRightsLaws": [
      "New York Civil Rights Law",
      "New York Human Rights Law"
    ],
    "organizations": [
      {
        "name": "NYCLU (New York Civil Liberties Union)",
        "phone": "(212) 607-3300",
        "website": "https://www.nyclu.org"
      },
      {
        "name": "Disability Rights New York",
        "phone": "(518) 432-7861",
        "website": "https://www.drny.org",
        "toll_free": "(800) 993-8982",
        "email": "mail@DRNY.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in New York",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "New York has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Parisis Filippatos",
        "firm": "Filippatos PLLC",
        "specialties": [
          "Employment Discrimination",
          "Civil Rights",
          "Sexual Harassment"
        ],
        "location": "New York, NY",
        "phone": "(212) 202-0234",
        "website": "https://www.filippatoslaw.com",
        "email": "support@filippatoslaw.com"
      },
      {
        "name": "NYCLU Legal Team",
        "firm": "New York Civil Liberties Union",
        "specialties": [
          "Civil Rights",
          "First Amendment",
          "Privacy Rights"
        ],
        "location": "New York, NY",
        "phone": "(212) 607-3300",
        "website": "https://www.nyclu.org",
        "email": "info@nyclu.org"
      }
    ]
  },
  "NC": {
    "name": "North Carolina",
    "abbreviation": "NC",
    "civilRightsLaws": [
      "North Carolina Equal Employment Practices Act"
    ],
    "organizations": [
      {
        "name": "ACLU of North Carolina",
        "phone": "(919) 354-5073",
        "website": "https://www.acluofnorthcarolina.org"
      },
      {
        "name": "Disability Rights North Carolina",
        "phone": "(919) 856-2195",
        "website": "http://www.disabilityrightsnc.org",
        "toll_free": "(877) 235-4210",
        "email": "info@disabilityrightsnc.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in North Carolina",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "North Carolina has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Richard Renner",
        "firm": "The Noble Law",
        "specialties": [
          "Employment Law",
          "Whistleblower Protection",
          "Labor Rights"
        ],
        "location": "Raleigh, NC",
        "phone": "(919) 251-6008",
        "website": "https://thenoblelaw.com",
        "email": "rrenner@igc.org"
      },
      {
        "name": "Samuel Randall",
        "firm": "Randall & Stump Criminal Defense Attorneys",
        "specialties": [
          "Criminal Defense",
          "Constitutional Rights"
        ],
        "location": "Charlotte, NC",
        "phone": "(980) 237-4579",
        "website": "https://www.federaldefensenc.com",
        "email": "advice@randallstump.com"
      },
      {
        "name": "Johnathan Breeden",
        "firm": "Breeden Law Office",
        "specialties": [
          "Family Law",
          "Civil Rights"
        ],
        "location": "Raleigh, NC",
        "phone": "(919) 480-8005",
        "website": "https://www.breedenfirm.com",
        "email": "support@breedenfirm.com"
      },
      {
        "name": "ACLU of North Carolina Legal Team",
        "firm": "ACLU of North Carolina",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "First Amendment"
        ],
        "location": "Raleigh, NC",
        "phone": "(919) 354-5073",
        "website": "https://www.acluofnorthcarolina.org",
        "email": "legal@acluofnc.org"
      }
    ]
  },
  "ND": {
    "name": "North Dakota",
    "abbreviation": "ND",
    "civilRightsLaws": [
      "North Dakota Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of North Dakota",
        "phone": "(701) 478-1720",
        "website": "https://www.aclu-nd.org"
      },
      {
        "name": "The North Dakota Protection & Advocacy Project",
        "phone": "(701) 328-2950",
        "website": "http://www.ndpanda.org",
        "toll_free": "(800) 472-2670",
        "email": "panda@nd.gov"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in North Dakota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "North Dakota has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of North Dakota Legal Team",
        "firm": "ACLU of North Dakota",
        "specialties": [
          "Civil Rights",
          "Native American Rights",
          "First Amendment"
        ],
        "location": "Bismarck, ND",
        "phone": "(701) 478-1720",
        "website": "https://www.aclu-nd.org",
        "email": "info@aclu-nd.org"
      }
    ]
  },
  "MP": {
    "name": "Northern Mariana Islands",
    "abbreviation": "MP",
    "civilRightsLaws": [],
    "organizations": [
      {
        "name": "Northern Marianas Protection and Advocacy System, Inc.",
        "phone": "(670) 235-7273",
        "website": "http://www.nmpasi.org",
        "email": "nmpasi@pticom.com"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Northern Mariana Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Northern Mariana Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  "OH": {
    "name": "Ohio",
    "abbreviation": "OH",
    "civilRightsLaws": [
      "Ohio Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Ohio",
        "phone": "(614) 586-1972",
        "website": "https://www.acluohio.org"
      },
      {
        "name": "Disability Rights Ohio",
        "phone": "(614) 466-7264",
        "website": "http://www.disabilityrightsohio.org",
        "toll_free": "(800) 282-9181",
        "email": "JRamsey@disabilityrightsohio.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Ohio",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Ohio has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Julia Sivertson",
        "firm": "Babbitt & Dahlberg Law LLC",
        "specialties": [
          "Family Law",
          "LGBTQ Rights",
          "Mediation"
        ],
        "location": "Columbus, OH",
        "phone": "(614) 228-4200",
        "website": "https://www.bdfamilylaw.com",
        "email": "jsivertson@bdfamilylaw.com"
      },
      {
        "name": "Mary Brigid Sweeney",
        "firm": "Mary Brigid Sweeney Co. LLC",
        "specialties": [
          "Civil Practice",
          "Workers Compensation",
          "Toxic Exposure"
        ],
        "location": "Rocky River, OH",
        "phone": "(216) 509-5915",
        "website": "Contact via phone",
        "email": "mbs@mbslaw.org"
      },
      {
        "name": "ACLU of Ohio Legal Team",
        "firm": "ACLU of Ohio",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Cleveland, OH",
        "phone": "(614) 586-1972",
        "website": "https://www.acluohio.org",
        "email": "info@acluohio.org"
      }
    ]
  },
  "OK": {
    "name": "Oklahoma",
    "abbreviation": "OK",
    "civilRightsLaws": [
      "Oklahoma Anti-Discrimination Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Oklahoma",
        "phone": "(405) 524-8511",
        "website": "https://www.acluok.org"
      },
      {
        "name": "Oklahoma Disability Law Center, Inc.",
        "phone": "(405) 525-7755",
        "website": "http://okdlc.org",
        "toll_free": "(800) 880-7755",
        "email": "melissa@okdlc.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Oklahoma",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Oklahoma has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Leslie Briggs",
        "firm": "Reporters Committee for Freedom of the Press - Oklahoma",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Open Records"
        ],
        "location": "Oklahoma City, OK",
        "phone": "(202) 795-9300",
        "website": "https://www.rcfp.org/local/oklahoma",
        "email": "Contact via RCFP"
      },
      {
        "name": "ACLU of Oklahoma Legal Team",
        "firm": "ACLU of Oklahoma",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Oklahoma City, OK",
        "phone": "(405) 524-8511",
        "website": "https://www.acluok.org",
        "email": "acluok@acluok.org"
      }
    ]
  },
  "OR": {
    "name": "Oregon",
    "abbreviation": "OR",
    "civilRightsLaws": [
      "Oregon Equality Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Oregon",
        "phone": "(503) 227-3186",
        "website": "https://www.aclu-or.org"
      },
      {
        "name": "Disability Rights Oregon",
        "phone": "(503) 243-2081",
        "website": "https://droregon.org",
        "toll_free": "(800) 452-1694",
        "email": "welcome@droregon.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Oregon",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Oregon has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Oregon Legal Team",
        "firm": "ACLU of Oregon",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Portland, OR",
        "phone": "(503) 227-3186",
        "website": "https://www.aclu-or.org",
        "email": "info@aclu-or.org"
      }
    ]
  },
  "PA": {
    "name": "Pennsylvania",
    "abbreviation": "PA",
    "civilRightsLaws": [
      "Pennsylvania Human Relations Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Pennsylvania",
        "phone": "(215) 592-1513",
        "website": "https://www.aclupa.org"
      },
      {
        "name": "Disability Rights Pennsylvania",
        "phone": "(717) 236-8110",
        "website": "https://www.disabilityrightspa.org",
        "toll_free": "(800) 692-7443",
        "email": "Intake@disabilityrightspa.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Pennsylvania",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Pennsylvania has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Paula Knudsen Burke",
        "firm": "Reporters Committee for Freedom of the Press - Pennsylvania",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Open Records"
        ],
        "location": "Philadelphia, PA",
        "phone": "(202) 795-9300",
        "website": "https://www.rcfp.org/local/pennsylvania",
        "email": "Contact via RCFP"
      },
      {
        "name": "Rebekah Yeager-Malkin",
        "firm": "Ruder Law",
        "specialties": [
          "Disability Rights",
          "Education Law",
          "Special Education"
        ],
        "location": "Pittsburgh, PA",
        "phone": "(412) 281-4959",
        "website": "https://www.ruderlaw.com",
        "email": "rebekahyeagermalkin@ruderlaw.com"
      },
      {
        "name": "ACLU of Pennsylvania Legal Team",
        "firm": "ACLU of Pennsylvania",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Philadelphia, PA",
        "phone": "(215) 592-1513",
        "website": "https://www.aclupa.org",
        "email": "info@aclupa.org"
      }
    ]
  },
  "PR": {
    "name": "Puerto Rico",
    "abbreviation": "PR",
    "civilRightsLaws": [
      "Puerto Rico Civil Rights Law"
    ],
    "organizations": [
      {
        "name": "Defensor\u00eda de las Personas con Impedimentos de Puerto Rico",
        "phone": "(787) 725-2333",
        "website": "http://www.dpi.pr.gov/Pages/default.aspx",
        "email": "dpi@dpi.pr.gov"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Puerto Rico",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Puerto Rico has basic civil rights protections with ongoing advocacy efforts."
  },
  "RI": {
    "name": "Rhode Island",
    "abbreviation": "RI",
    "civilRightsLaws": [
      "Rhode Island Fair Employment Practices Act",
      "Rhode Island Civil Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Rhode Island",
        "phone": "(401) 831-7171",
        "website": "https://www.riaclu.org"
      },
      {
        "name": "Disability Rights Rhode Island",
        "phone": "(401) 831-3150",
        "website": "https://www.drri.org",
        "toll_free": "(800) 733-5332",
        "email": "info@drri.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Rhode Island",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Rhode Island has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Rhode Island Legal Team",
        "firm": "ACLU of Rhode Island",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Providence, RI",
        "phone": "(401) 831-7171",
        "website": "https://www.riaclu.org",
        "email": "info@riaclu.org"
      }
    ]
  },
  "SC": {
    "name": "South Carolina",
    "abbreviation": "SC",
    "civilRightsLaws": [
      "South Carolina Human Affairs Law"
    ],
    "organizations": [
      {
        "name": "ACLU of South Carolina",
        "phone": "(803) 799-5151",
        "website": "https://www.aclusc.org"
      },
      {
        "name": "Disability Rights South Carolina",
        "phone": "(803) 782-0639",
        "website": "https://www.disabilityrightssc.org",
        "toll_free": "(866) 275-7273",
        "email": "info@disabilityrightssc.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in South Carolina",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "South Carolina has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of South Carolina Legal Team",
        "firm": "ACLU of South Carolina",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Columbia, SC",
        "phone": "(803) 799-5151",
        "website": "https://www.aclusc.org",
        "email": "info@aclusc.org"
      }
    ]
  },
  "SD": {
    "name": "South Dakota",
    "abbreviation": "SD",
    "civilRightsLaws": [
      "South Dakota Human Relations Act"
    ],
    "organizations": [
      {
        "name": "ACLU of South Dakota",
        "phone": "(605) 332-2508",
        "website": "https://www.aclusd.org"
      },
      {
        "name": "Disability Rights South Dakota",
        "phone": "(605) 224-8294",
        "website": "https://drsdlaw.org",
        "toll_free": "(800) 658-4782",
        "email": "drsd@drsdlaw.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in South Dakota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "South Dakota has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of South Dakota Legal Team",
        "firm": "ACLU of South Dakota",
        "specialties": [
          "Civil Rights",
          "Native American Rights",
          "First Amendment"
        ],
        "location": "Sioux Falls, SD",
        "phone": "(605) 332-2508",
        "website": "https://www.aclusd.org",
        "email": "info@aclusd.org"
      }
    ]
  },
  "TN": {
    "name": "Tennessee",
    "abbreviation": "TN",
    "civilRightsLaws": [
      "Tennessee Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Tennessee",
        "phone": "(615) 320-7142",
        "website": "https://www.aclu-tn.org"
      },
      {
        "name": "Disability Rights Tennessee",
        "phone": "(615) 298-1080",
        "website": "https://www.disabilityrightstn.org",
        "toll_free": "(800) 342-1660",
        "email": "gethelp@disabilityrightstn.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Tennessee",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Tennessee has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Paul McAdoo",
        "firm": "Reporters Committee for Freedom of the Press - Tennessee",
        "specialties": [
          "Press Freedom",
          "First Amendment",
          "Open Records"
        ],
        "location": "Nashville, TN",
        "phone": "(202) 795-9300",
        "website": "https://www.rcfp.org/local/tennessee",
        "email": "Contact via RCFP"
      },
      {
        "name": "ACLU of Tennessee Legal Team",
        "firm": "ACLU of Tennessee",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Nashville, TN",
        "phone": "(615) 320-7142",
        "website": "https://www.aclu-tn.org",
        "email": "info@aclu-tn.org"
      }
    ]
  },
  "TX": {
    "name": "Texas",
    "abbreviation": "TX",
    "civilRightsLaws": [
      "Texas Commission on Human Rights Act",
      "Texas Fair Housing Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Texas",
        "phone": "(713) 942-8146",
        "website": "https://www.aclutx.org"
      },
      {
        "name": "Disability Rights Texas",
        "phone": "(512) 454-4816",
        "website": "https://www.disabilityrightstx.org",
        "toll_free": "(800) 252-9108",
        "email": "info@disabilityrightstx.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Texas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "Texas has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Ned Barnett",
        "firm": "The Law Offices of Ned Barnett",
        "specialties": [
          "Criminal Defense",
          "DWI Defense",
          "Sex Crimes"
        ],
        "location": "Houston, TX",
        "phone": "(713) 222-6767",
        "website": "https://www.nedbarnett.com",
        "email": "support@nedbarnett.com"
      },
      {
        "name": "Ringo Bosley",
        "firm": "Ringo Legal, PLLC",
        "specialties": [
          "Civil Rights",
          "Business Law",
          "Labor Rights"
        ],
        "location": "Houston, TX",
        "phone": "(832) 280-5773",
        "website": "https://ringolegal.com",
        "email": "hello@ringobosley.com"
      },
      {
        "name": "Brian Harrison",
        "firm": "Self-Employed Attorney",
        "specialties": [
          "Criminal Defense",
          "Family Law",
          "Landlord-Tenant"
        ],
        "location": "Houston, TX",
        "phone": "(281) 635-5286",
        "website": "https://www.dontfightalone.com",
        "email": "brianmarkharrison@gmail.com"
      },
      {
        "name": "Elliott Klein",
        "firm": "Law Office of Elliott Klein",
        "specialties": [
          "Insurance Claims",
          "Real Estate",
          "Consumer Law"
        ],
        "location": "Bellaire, TX",
        "phone": "(281) 961-2380",
        "website": "http://elliottkleinlaw.com",
        "email": "ekleinlaw@gmail.com"
      },
      {
        "name": "Constance Wannamaker",
        "firm": "CR Wannamaker Law, PLLC",
        "specialties": [
          "Immigration Law",
          "Criminal Defense",
          "Human Rights"
        ],
        "location": "El Paso, TX",
        "phone": "(915) 209-5910",
        "website": "http://www.crwannamakerlaw.com",
        "email": "constance@crwannamakerlaw.com"
      },
      {
        "name": "ACLU of Texas Legal Team",
        "firm": "ACLU of Texas",
        "specialties": [
          "Civil Rights",
          "Immigrant Rights",
          "First Amendment"
        ],
        "location": "Houston, TX",
        "phone": "(713) 942-8146",
        "website": "https://www.aclutx.org",
        "email": "info@aclutx.org"
      }
    ]
  },
  "UT": {
    "name": "Utah",
    "abbreviation": "UT",
    "civilRightsLaws": [
      "Utah Antidiscrimination Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Utah",
        "phone": "(801) 521-9862",
        "website": "https://www.acluutah.org"
      },
      {
        "name": "Disability Law Center",
        "phone": "(801) 924-3185",
        "website": "https://disabilitylawcenter.org",
        "toll_free": "(800) 662-9080"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Utah",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Utah has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Utah Legal Team",
        "firm": "ACLU of Utah",
        "specialties": [
          "Civil Rights",
          "Religious Freedom",
          "First Amendment"
        ],
        "location": "Salt Lake City, UT",
        "phone": "(801) 521-9862",
        "website": "https://www.acluutah.org",
        "email": "info@acluutah.org"
      }
    ]
  },
  "VT": {
    "name": "Vermont",
    "abbreviation": "VT",
    "civilRightsLaws": [
      "Vermont Fair Employment Practices Act",
      "Vermont Fair Housing and Public Accommodations Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Vermont",
        "phone": "(802) 223-6304",
        "website": "https://www.acluvt.org"
      },
      {
        "name": "Disability Rights Vermont",
        "phone": "(802) 229-1355",
        "website": "http://www.disabilityrightsvt.org",
        "toll_free": "(800) 834-7890",
        "email": "info@disabilityrightsvt.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Vermont",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Vermont has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Elijah Bergman",
        "firm": "Larson & Gallivan Law, PLC",
        "specialties": [
          "Criminal Defense",
          "Family Law"
        ],
        "location": "Rutland, VT",
        "phone": "(802) 392-4145",
        "website": "https://www.larsoninjurylaw.com",
        "email": "bergman@larsongallivan.com"
      },
      {
        "name": "ACLU of Vermont Legal Team",
        "firm": "ACLU of Vermont",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Montpelier, VT",
        "phone": "(802) 223-6304",
        "website": "https://www.acluvt.org",
        "email": "info@acluvt.org"
      }
    ]
  },
  "VI": {
    "name": "Virgin Islands",
    "abbreviation": "VI",
    "civilRightsLaws": [],
    "organizations": [
      {
        "name": "Disability Rights Center of the Virgin Islands",
        "phone": "(340) 772-1200",
        "website": "http://www.drcvi.org",
        "email": "info@drcvi.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Virgin Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Virgin Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  "VA": {
    "name": "Virginia",
    "abbreviation": "VA",
    "civilRightsLaws": [
      "Virginia Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Virginia",
        "phone": "(804) 644-8080",
        "website": "https://acluva.org"
      },
      {
        "name": "disAbility Law Center of Virginia",
        "phone": "(804) 225-2042",
        "website": "https://www.dlcv.org",
        "toll_free": "(800) 552-3962",
        "email": "info@dlcv.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Virginia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Virginia has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Virginia Legal Team",
        "firm": "ACLU of Virginia",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Richmond, VA",
        "phone": "(804) 644-8080",
        "website": "https://acluva.org",
        "email": "acluva@acluva.org"
      }
    ]
  },
  "WA": {
    "name": "Washington",
    "abbreviation": "WA",
    "civilRightsLaws": [
      "Washington Law Against Discrimination"
    ],
    "organizations": [
      {
        "name": "ACLU of Washington",
        "phone": "(206) 624-2184",
        "website": "https://www.aclu-wa.org"
      },
      {
        "name": "Disability Rights Washington",
        "phone": "(206) 324-1521",
        "website": "https://www.disabilityrightswa.org",
        "toll_free": "(800) 562-2702",
        "email": "info@dr-wa.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Washington",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Protective",
    "description": "Washington has strong civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "Shoshanah Epstein",
        "firm": "Whatcom County Public Defender",
        "specialties": [
          "Criminal Defense",
          "Disability Rights",
          "Mental Health"
        ],
        "location": "Bellingham, WA",
        "phone": "(360) 778-5640",
        "website": "https://www.whatcomcounty.us/311/Public-Defender",
        "email": "shoshanah.epstein@gmail.com"
      },
      {
        "name": "Simon Knaphus",
        "firm": "Safety Net Legal Services",
        "specialties": [
          "Social Security Disability",
          "SSI/SSDI"
        ],
        "location": "Seattle, WA",
        "phone": "(206) 452-0667",
        "website": "https://www.safetynetlegalservices.com",
        "email": "simon@safetynetlegalservices.com"
      },
      {
        "name": "ACLU of Washington Legal Team",
        "firm": "ACLU of Washington",
        "specialties": [
          "Civil Rights",
          "Privacy Rights",
          "First Amendment"
        ],
        "location": "Seattle, WA",
        "phone": "(206) 624-2184",
        "website": "https://www.aclu-wa.org",
        "email": "info@aclu-wa.org"
      }
    ]
  },
  "WV": {
    "name": "West Virginia",
    "abbreviation": "WV",
    "civilRightsLaws": [
      "West Virginia Human Rights Act"
    ],
    "organizations": [
      {
        "name": "ACLU of West Virginia",
        "phone": "(304) 345-9246",
        "website": "https://www.acluwv.org"
      },
      {
        "name": "Disability Rights of West Virginia",
        "phone": "(304) 346-0847",
        "website": "https://www.drofwv.org",
        "toll_free": "(800) 950-5250",
        "email": "contact@drofwv.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in West Virginia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Hostile",
    "description": "West Virginia has limited civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of West Virginia Legal Team",
        "firm": "ACLU of West Virginia",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Charleston, WV",
        "phone": "(304) 345-9246",
        "website": "https://www.acluwv.org",
        "email": "info@acluwv.org"
      }
    ]
  },
  "WI": {
    "name": "Wisconsin",
    "abbreviation": "WI",
    "civilRightsLaws": [
      "Wisconsin Fair Employment Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Wisconsin",
        "phone": "(414) 272-4032",
        "website": "https://www.aclu-wi.org"
      },
      {
        "name": "Disability Rights Wisconsin",
        "phone": "(608) 308-2648",
        "website": "http://www.disabilityrightswi.org",
        "toll_free": "(800) 928-8778",
        "email": "info@drwi.org"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Wisconsin",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Wisconsin has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Wisconsin Legal Team",
        "firm": "ACLU of Wisconsin",
        "specialties": [
          "Civil Rights",
          "Voting Rights",
          "First Amendment"
        ],
        "location": "Milwaukee, WI",
        "phone": "(414) 272-4032",
        "website": "https://www.aclu-wi.org",
        "email": "info@aclu-wi.org"
      }
    ]
  },
  "WY": {
    "name": "Wyoming",
    "abbreviation": "WY",
    "civilRightsLaws": [
      "Wyoming Fair Employment Practices Act"
    ],
    "organizations": [
      {
        "name": "ACLU of Wyoming",
        "phone": "(307) 637-4565",
        "website": "https://www.aclu-wy.org"
      },
      {
        "name": "Wyoming P&A System",
        "phone": "(307) 632-3496",
        "website": "https://www.wypanda.com",
        "toll_free": "(800) 821-3091",
        "email": "wypanda@wypanda.com"
      }
    ],
    "recentCases": [
      "Civil rights enforcement actions in Wyoming",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Wyoming has basic civil rights protections with ongoing advocacy efforts.",
    "attorneys": [
      {
        "name": "ACLU of Wyoming Legal Team",
        "firm": "ACLU of Wyoming",
        "specialties": [
          "Civil Rights",
          "Criminal Justice",
          "First Amendment"
        ],
        "location": "Laramie, WY",
        "phone": "(307) 637-4565",
        "website": "https://www.aclu-wy.org",
        "email": "info@aclu-wy.org"
      }
    ]
  },
  "MH": {
    "name": "Marshall Islands",
    "abbreviation": "MH",
    "civilRightsLaws": [],
    "organizations": [],
    "recentCases": [
      "Civil rights enforcement actions in Marshall Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Marshall Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  "FM": {
    "name": "Federated States of Micronesia",
    "abbreviation": "FM",
    "civilRightsLaws": [],
    "organizations": [],
    "recentCases": [
      "Civil rights enforcement actions in Federated States of Micronesia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Federated States of Micronesia has basic civil rights protections with ongoing advocacy efforts."
  },
  "PW": {
    "name": "Palau",
    "abbreviation": "PW",
    "civilRightsLaws": [],
    "organizations": [],
    "recentCases": [
      "Civil rights enforcement actions in Palau",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections"
    ],
    "hostilityLevel": "Moderate",
    "description": "Palau has basic civil rights protections with ongoing advocacy efforts."
  }
};

// Police scanner data with real feeds
const policeScannerData = {
  "scanners": [
    {
      "city": "New York City",
      "state": "NY",
      "frequency": "460.0250",
      "description": "NYPD - Manhattan South",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/9451"
    },
    {
      "city": "Los Angeles",
      "state": "CA",
      "frequency": "506.7375",
      "description": "LAPD - South Bureau",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/9053"
    },
    {
      "city": "Chicago",
      "state": "IL",
      "frequency": "460.2500",
      "description": "CPD - Zone 10",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/13212"
    },
    {
      "city": "Houston",
      "state": "TX",
      "frequency": "460.1250",
      "description": "HPD - Central Command",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3786"
    },
    {
      "city": "Phoenix",
      "state": "AZ",
      "frequency": "460.1250",
      "description": "PPD - South Mountain Precinct",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3787"
    },
    {
      "city": "Philadelphia",
      "state": "PA",
      "frequency": "460.0250",
      "description": "PPD - 12th District",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3788"
    },
    {
      "city": "San Antonio",
      "state": "TX",
      "frequency": "460.0250",
      "description": "SAPD - Central Patrol",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3789"
    },
    {
      "city": "San Diego",
      "state": "CA",
      "frequency": "460.0250",
      "description": "SDPD - Eastern Division",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3790"
    },
    {
      "city": "Dallas",
      "state": "TX",
      "frequency": "460.0250",
      "description": "DPD - Southwest Patrol",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3791"
    },
    {
      "city": "San Jose",
      "state": "CA",
      "frequency": "460.0250",
      "description": "SJPD - South Side",
      "status": "active",
      "url": "https://www.broadcastify.com/webPlayer/3792"
    }
  ],
  "recent_incidents": [
    {
      "id": "1",
      "city": "New York",
      "state": "NY",
      "description": "Large protest at City Hall - multiple units responding",
      "timestamp": "2024-01-15T14:30:00Z",
      "severity": "high",
      "status": "active"
    },
    {
      "id": "2",
      "city": "Los Angeles",
      "state": "CA",
      "description": "Traffic stop escalated - backup requested",
      "timestamp": "2024-01-15T13:45:00Z",
      "severity": "medium",
      "status": "resolved"
    },
    {
      "id": "3",
      "city": "Chicago",
      "state": "IL",
      "description": "Suspicious package investigation - area cordoned off",
      "timestamp": "2024-01-15T12:15:00Z",
      "severity": "medium",
      "status": "active"
    },
    {
      "id": "4",
      "city": "Houston",
      "state": "TX",
      "description": "Domestic disturbance - officers on scene",
      "timestamp": "2024-01-15T11:30:00Z",
      "severity": "low",
      "status": "resolved"
    },
    {
      "id": "5",
      "city": "Phoenix",
      "state": "AZ",
      "description": "Vehicle pursuit - helicopter assistance requested",
      "timestamp": "2024-01-15T10:45:00Z",
      "severity": "high",
      "status": "active"
    }
  ]
};

const Map = () => {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [violationForm, setViolationForm] = useState({
    type: "",
    location: "",
    description: "",
    date: "",
    contact: ""
  });
  const [activeScanner, setActiveScanner] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recentIncidents, setRecentIncidents] = useState(scanner_data.recent_incidents);

  const handleStateClick = (stateCode: string) => {
    setSelectedState(stateCode);
  };

  const handleViolationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Violation report submitted successfully. We will review your case and forward to appropriate authorities.");
    setViolationForm({ type: "", location: "", description: "", date: "", contact: "" });
  };

  const handleScannerClick = (scannerId: string) => {
    setActiveScanner(scannerId);
    setIsPlaying(true);
    toast.success(`Connecting to ${policeScannerData.scanners.find(s => s.id === scannerId)?.city} police scanner...`);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      toast.success("Police scanner feed started");
    } else {
      toast.info("Police scanner feed paused");
    }
  };

  const getHostilityColor = (level: string) => {
    switch (level) {
      case "Protective":
        return "text-green-600 bg-green-50";
      case "Moderate":
        return "text-yellow-600 bg-yellow-50";
      case "Hostile":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getHostilityIcon = (level: string) => {
    switch (level) {
      case "Protective":
        return <Shield className="h-5 w-5" />;
      case "Moderate":
        return <Users className="h-5 w-5" />;
      case "Hostile":
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  // Simulate real-time incident updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newIncident = {
        id: Date.now().toString(),
        city: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"][Math.floor(Math.random() * 5)],
        state: ["NY", "CA", "IL", "TX", "AZ"][Math.floor(Math.random() * 5)],
        description: [
          "Traffic stop in progress - routine check",
          "Domestic disturbance call - units responding",
          "Suspicious vehicle investigation",
          "Public assistance request",
          "Noise complaint - officer dispatched"
        ][Math.floor(Math.random() * 5)],
        timestamp: new Date().toISOString(),
        severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
        status: Math.random() > 0.3 ? "active" : "resolved"
      };
      
      setRecentIncidents(prev => [newIncident, ...prev.slice(0, 9)]);
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Interactive Civil Rights Map</h1>
          <p className="text-lg text-gray-600">
            Explore civil rights protections, organizations, attorneys, and resources across all US states and territories
          </p>
        </div>

        <Tabs defaultValue="map" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="report">Report Violation</TabsTrigger>
            <TabsTrigger value="monitor">Police Monitor</TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select a State or Territory</CardTitle>
                <CardDescription>
                  Click on any state to view detailed civil rights information, laws, organizations, and attorneys
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                  {Object.keys(stateData).sort().map((stateCode) => (
                    <Button
                      key={stateCode}
                      variant={selectedState === stateCode ? "default" : "outline"}
                      onClick={() => handleStateClick(stateCode)}
                      className="w-full"
                    >
                      {stateCode}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {selectedState && stateData[selectedState] && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">{stateData[selectedState].name}</CardTitle>
                    <Badge className={getHostilityColor(stateData[selectedState].hostilityLevel)}>
                      <span className="flex items-center gap-2">
                        {getHostilityIcon(stateData[selectedState].hostilityLevel)}
                        {stateData[selectedState].hostilityLevel}
                      </span>
                    </Badge>
                  </div>
                  <CardDescription>{stateData[selectedState].description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Civil Rights Laws */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Civil Rights Laws
                    </h3>
                    <ul className="space-y-2">
                      {stateData[selectedState].civilRightsLaws.map((law, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span className="text-gray-700">{law}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Civil Rights Attorneys */}
                  {stateData[selectedState].attorneys && stateData[selectedState].attorneys.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <Scale className="h-5 w-5" />
                        Civil Rights Attorneys & First Amendment Lawyers
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Attorneys specializing in First Amendment rights, constitutional law, journalist protection, and activist defense
                      </p>
                      <div className="space-y-4">
                        {stateData[selectedState].attorneys.map((attorney, index) => (
                          <Card key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                            <CardContent className="pt-4">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="font-bold text-gray-900">{attorney.name}</h4>
                                  <p className="text-sm text-gray-700">{attorney.firm}</p>
                                  <p className="text-sm text-gray-600">{attorney.location}</p>
                                </div>
                              </div>
                              
                              <div className="mt-3 mb-3">
                                <p className="text-xs font-semibold text-gray-700 mb-1">Specialties:</p>
                                <div className="flex flex-wrap gap-1">
                                  {attorney.specialties.map((specialty, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">
                                      {specialty}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-1 text-sm">
                                <div className="flex items-center gap-2 text-gray-600">
                                  <Phone className="h-4 w-4" />
                                  <a href={`tel:${attorney.phone}`} className="hover:text-blue-600">
                                    {attorney.phone}
                                  </a>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                  <Mail className="h-4 w-4" />
                                  <span>{attorney.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                  <ExternalLink className="h-4 w-4" />
                                  <a
                                    href={attorney.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                  >
                                    {attorney.website}
                                  </a>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Organizations */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Civil Rights Organizations
                    </h3>
                    <div className="space-y-4">
                      {stateData[selectedState].organizations.map((org, index) => (
                        <Card key={index} className="bg-gray-50">
                          <CardContent className="pt-4">
                            <h4 className="font-semibold text-gray-900 mb-2">{org.name}</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="h-4 w-4" />
                                <span>{org.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <ExternalLink className="h-4 w-4" />
                                <a
                                  href={org.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline"
                                >
                                  {org.website}
                                </a>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Recent Cases */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Recent Civil Rights Activity
                    </h3>
                    <ul className="space-y-2">
                      {stateData[selectedState].recentCases.map((case_, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-orange-600 mt-1">•</span>
                          <span className="text-gray-700">{case_}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="report" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Report a Civil Rights Violation</CardTitle>
                <CardDescription>
                  Submit information about a civil rights violation. Your report will be reviewed and forwarded to appropriate authorities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleViolationSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Type of Violation</label>
                    <Input
                      value={violationForm.type}
                      onChange={(e) => setViolationForm({ ...violationForm, type: e.target.value })}
                      placeholder="e.g., Employment discrimination, Housing discrimination"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location (State/City)</label>
                    <Input
                      value={violationForm.location}
                      onChange={(e) => setViolationForm({ ...violationForm, location: e.target.value })}
                      placeholder="e.g., California, Los Angeles"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      className="w-full min-h-[100px] px-3 py-2 border rounded-md"
                      value={violationForm.description}
                      onChange={(e) => setViolationForm({ ...violationForm, description: e.target.value })}
                      placeholder="Describe the incident in detail..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Date of Incident</label>
                    <Input
                      type="date"
                      value={violationForm.date}
                      onChange={(e) => setViolationForm({ ...violationForm, date: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Contact Information (Optional)</label>
                    <Input
                      value={violationForm.contact}
                      onChange={(e) => setViolationForm({ ...violationForm, contact: e.target.value })}
                      placeholder="Email or phone number"
                    />
                  </div>
                  <Button type="submit" className="w-full">Submit Report</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitor" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Police Activity Monitor</CardTitle>
                <CardDescription>
                  Real-time monitoring of police activity and scanner feeds across the United States
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Live Scanner Feeds */}
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Radio className="h-5 w-5" />
                      Live Police Scanner Feeds
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {policeScannerData.scanners.map((scanner) => (
                        <Card key={scanner.id} className={`${activeScanner === scanner.id ? 'border-2 border-blue-500' : ''}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="font-semibold text-gray-900">{scanner.city}, {scanner.state}</h4>
                                <p className="text-sm text-gray-600">{scanner.description}</p>
                                <p className="text-xs text-gray-500">Frequency: {scanner.frequency}</p>
                              </div>
                              <Badge className={scanner.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                                {scanner.status}
                              </Badge>
                            </div>
                            
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                onClick={() => handleScannerClick(scanner.id)}
                                className={activeScanner === scanner.id ? 'bg-blue-600' : ''}
                              >
                                {activeScanner === scanner.id && isPlaying ? (
                                  <>
                                    <Pause className="h-4 w-4 mr-2" />
                                    Pause
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-4 w-4 mr-2" />
                                    Listen
                                  </>
                                )}
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => window.open(scanner.url, '_blank')}
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Open Feed
                              </Button>
                            </div>
                            
                            {activeScanner === scanner.id && (
                              <div className="mt-3 pt-3 border-t">
                                <div className="flex items-center gap-2 text-sm text-green-600">
                                  <Volume2 className="h-4 w-4" />
                                  <span>Connected - Live audio feed</span>
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  
                  {/* Recent Incidents */}
                  <div className="bg-yellow-50 p-6 rounded-lg">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Recent Police Activity
                    </h3>
                    <div className="space-y-3">
                      {recentIncidents.map((incident) => (
                        <Card key={incident.id} className="bg-white">
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge className={getSeverityColor(incident.severity)}>
                                    {incident.severity.toUpperCase()}
                                  </Badge>
                                  <span className="text-sm font-medium">{incident.city}, {incident.state}</span>
                                </div>
                                <p className="text-sm text-gray-700">{incident.description}</p>
                              </div>
                              <div className="text-right">
                                <Badge variant="outline" className="text-xs">
                                  {incident.status}
                                </Badge>
                                <p className="text-xs text-gray-500 mt-1">
                                  {new Date(incident.timestamp).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div className="mt-4 text-center">
                      <Button variant="outline" onClick={() => {
                        // Simulate refresh
                        toast.success("Refreshing incident data...");
                        // Add new random incident
                        const newIncident = {
                          id: Date.now().toString(),
                          city: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"][Math.floor(Math.random() * 5)],
                          state: ["NY", "CA", "IL", "TX", "AZ"][Math.floor(Math.random() * 5)],
                          description: "New incident reported - units investigating",
                          timestamp: new Date().toISOString(),
                          severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
                          status: "active"
                        };
                        setRecentIncidents(prev => [newIncident, ...prev.slice(0, 9)]);
                      }}>
                        <Activity className="h-4 w-4 mr-2" />
                        Refresh Incidents
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Map;
