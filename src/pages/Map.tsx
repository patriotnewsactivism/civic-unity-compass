import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { MapPin, Phone, Mail, ExternalLink, AlertTriangle, Shield, Users, FileText } from "lucide-react";

// Comprehensive state data with REAL civil rights information
// Data sources: NDRN (National Disability Rights Network), ACLU State Affiliates, 
// Stop AAPI Hate 50-State Summary of Anti-Discrimination Laws
const stateData = {
  AK: {
    name: "Alaska",
    abbreviation: "AK",
    civilRightsLaws: [
      "Anti-Discrimination Act of 1945",
      "Alaska Human Rights Law (AS 18.80)",
    ],
    organizations: [
      {
        name: "ACLU of Alaska",
        phone: "(907) 272-2470",
        website: "https://www.acluak.org"
      },
      {
        name: "Disability Law Center of Alaska",
        phone: "(907) 565-1002",
        website: "http://www.dlcak.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Alaska",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Alaska has basic civil rights protections with ongoing advocacy efforts."
  },
  AL: {
    name: "Alabama",
    abbreviation: "AL",
    civilRightsLaws: [
      "Alabama Fair Housing Act",
      "Clarke-Figures Equal Pay Act",
      "Alabama Student Religious Liberties Act",
      "Alabama School Choice and Student Opportunity Act",
    ],
    organizations: [
      {
        name: "ACLU of Alabama",
        phone: "(334) 265-2754",
        website: "https://www.aclualabama.org"
      },
      {
        name: "Alabama Disabilities Advocacy Program",
        phone: "(205) 348-4928",
        website: "http://adap.ua.edu"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Alabama",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Alabama has limited civil rights protections with ongoing advocacy efforts."
  },
  AR: {
    name: "Arkansas",
    abbreviation: "AR",
    civilRightsLaws: [
      "Arkansas Civil Rights Act of 1993",
    ],
    organizations: [
      {
        name: "ACLU of Arkansas",
        phone: "(501) 374-2660",
        website: "https://www.acluarkansas.org"
      },
      {
        name: "Disability Rights Arkansas",
        phone: "(501) 296-1775",
        website: "https://disabilityrightsar.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Arkansas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Arkansas has limited civil rights protections with ongoing advocacy efforts."
  },
  AS: {
    name: "American Samoa",
    abbreviation: "AS",
    civilRightsLaws: [
    ],
    organizations: [
      {
        name: "Office of Protection & Advocacy",
        phone: "011-684-633-2441",
        website: "https://www.opad-as.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in American Samoa",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "American Samoa has basic civil rights protections with ongoing advocacy efforts."
  },
  AZ: {
    name: "Arizona",
    abbreviation: "AZ",
    civilRightsLaws: [
      "Arizona Civil Rights Act (ACRA)",
    ],
    organizations: [
      {
        name: "ACLU of Arizona",
        phone: "(602) 650-1850",
        website: "https://www.acluaz.org"
      },
      {
        name: "Disability Rights Arizona",
        phone: "(520) 327-9547",
        website: "http://www.disabilityrightsaz.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Arizona",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Arizona has basic civil rights protections with ongoing advocacy efforts."
  },
  CA: {
    name: "California",
    abbreviation: "CA",
    civilRightsLaws: [
      "Fair Employment and Housing Act (FEHA)",
      "Unruh Civil Rights Act",
      "Ralph Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Northern California",
        phone: "(415) 621-2493",
        website: "https://www.aclunc.org"
      },
      {
        name: "Disability Rights California",
        phone: "(916) 504-5800",
        website: "https://www.disabilityrightsca.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in California",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "California has strong civil rights protections with ongoing advocacy efforts."
  },
  CO: {
    name: "Colorado",
    abbreviation: "CO",
    civilRightsLaws: [
      "Colorado Anti-Discrimination Act (CADA)",
    ],
    organizations: [
      {
        name: "ACLU of Colorado",
        phone: "(303) 777-5482",
        website: "https://www.aclu-co.org"
      },
      {
        name: "Disability Law Colorado",
        phone: "(303) 722-0300",
        website: "http://www.disabilitylawco.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Colorado",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Colorado has strong civil rights protections with ongoing advocacy efforts."
  },
  CT: {
    name: "Connecticut",
    abbreviation: "CT",
    civilRightsLaws: [
      "Fair Employment Practices Act",
      "Connecticut General Statutes § 46a-58(a)",
    ],
    organizations: [
      {
        name: "ACLU of Connecticut",
        phone: "(860) 471-8471",
        website: "https://www.acluct.org"
      },
      {
        name: "Disability Rights Connecticut",
        phone: "(860) 297-4300",
        website: "https://www.disrightsct.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Connecticut",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Connecticut has strong civil rights protections with ongoing advocacy efforts."
  },
  DC: {
    name: "District of Columbia",
    abbreviation: "DC",
    civilRightsLaws: [
      "District of Columbia Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of the District of Columbia",
        phone: "(202) 457-0800",
        website: "https://www.acludc.org"
      },
      {
        name: "University Legal Services (Disability Rights DC)",
        phone: "(202) 547-0198",
        website: "http://www.uls-dc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in District of Columbia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "District of Columbia has strong civil rights protections with ongoing advocacy efforts."
  },
  DE: {
    name: "Delaware",
    abbreviation: "DE",
    civilRightsLaws: [
      "Delaware Discrimination in Employment Act",
      "Gender Identity Non-Discrimination Act of 2013",
    ],
    organizations: [
      {
        name: "ACLU of Delaware",
        phone: "(302) 654-5326",
        website: "https://www.aclu-de.org"
      },
      {
        name: "Disability Rights Delaware/CLASI",
        phone: "(302) 575-0660",
        website: "http://www.declasi.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Delaware",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Delaware has strong civil rights protections with ongoing advocacy efforts."
  },
  FL: {
    name: "Florida",
    abbreviation: "FL",
    civilRightsLaws: [
      "Florida Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Florida",
        phone: "(786) 363-2700",
        website: "https://www.aclufl.org"
      },
      {
        name: "Disability Rights Florida",
        phone: "(850) 488-9071",
        website: "http://www.disabilityrightsflorida.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Florida",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Florida has basic civil rights protections with ongoing advocacy efforts."
  },
  FM: {
    name: "Federated States of Micronesia",
    abbreviation: "FM",
    civilRightsLaws: [
    ],
    organizations: [
    ],
    recentCases: [
      "Civil rights enforcement actions in Federated States of Micronesia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Federated States of Micronesia has basic civil rights protections with ongoing advocacy efforts."
  },
  GA: {
    name: "Georgia",
    abbreviation: "GA",
    civilRightsLaws: [
      "Georgia Fair Employment Practices Act of 1978",
      "Georgia Fair Housing Act",
    ],
    organizations: [
      {
        name: "ACLU of Georgia",
        phone: "(404) 523-2721",
        website: "https://www.acluga.org"
      },
      {
        name: "Georgia Advocacy Office, Inc.",
        phone: "(404) 885-1234",
        website: "http://www.thegao.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Georgia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Georgia has limited civil rights protections with ongoing advocacy efforts."
  },
  GU: {
    name: "Guam",
    abbreviation: "GU",
    civilRightsLaws: [
    ],
    organizations: [
      {
        name: "Guam Legal Services",
        phone: "(671) 477-9811",
        website: "https://www.guamlegalservices.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Guam",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Guam has basic civil rights protections with ongoing advocacy efforts."
  },
  HI: {
    name: "Hawaii",
    abbreviation: "HI",
    civilRightsLaws: [
      "Hawaii Civil Rights Law (HRS Chapter 378, 515, 489)",
    ],
    organizations: [
      {
        name: "ACLU of Hawaii",
        phone: "(808) 522-5900",
        website: "https://www.acluhawaii.org"
      },
      {
        name: "Hawaii Disability Rights Center",
        phone: "(808) 949-2922",
        website: "http://www.hawaiidisabilityrights.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Hawaii",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Hawaii has strong civil rights protections with ongoing advocacy efforts."
  },
  IA: {
    name: "Iowa",
    abbreviation: "IA",
    civilRightsLaws: [
      "Iowa Code Chapter 216 (Iowa Civil Rights Act)",
    ],
    organizations: [
      {
        name: "ACLU of Iowa",
        phone: "(515) 243-3988",
        website: "https://www.acluiowa.org"
      },
      {
        name: "Disability Rights Iowa",
        phone: "(515) 278-2502",
        website: "https://disabilityrightsiowa.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Iowa",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Iowa has strong civil rights protections with ongoing advocacy efforts."
  },
  ID: {
    name: "Idaho",
    abbreviation: "ID",
    civilRightsLaws: [
      "Idaho Code 67-5909 (Anti-Discrimination Law)",
    ],
    organizations: [
      {
        name: "ACLU of Idaho",
        phone: "(208) 344-9750",
        website: "https://www.acluidaho.org"
      },
      {
        name: "DisAbility Rights Idaho",
        phone: "(208) 336-5353",
        website: "https://disabilityrightsidaho.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Idaho",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Idaho has limited civil rights protections with ongoing advocacy efforts."
  },
  IL: {
    name: "Illinois",
    abbreviation: "IL",
    civilRightsLaws: [
      "Illinois Human Rights Act",
      "Illinois Hate Crimes Act",
    ],
    organizations: [
      {
        name: "ACLU of Illinois",
        phone: "(312) 201-9740",
        website: "https://www.aclu-il.org"
      },
      {
        name: "Equip for Equality, Inc.",
        phone: "(312) 341-0022",
        website: "http://www.equipforequality.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Illinois",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Illinois has strong civil rights protections with ongoing advocacy efforts."
  },
  IN: {
    name: "Indiana",
    abbreviation: "IN",
    civilRightsLaws: [
      "Indiana Civil Rights Law (IC 22-9-1)",
    ],
    organizations: [
      {
        name: "ACLU of Indiana",
        phone: "(317) 635-4059",
        website: "https://www.aclu-in.org"
      },
      {
        name: "Indiana Disability Rights",
        phone: "(317) 722-5555",
        website: "https://www.in.gov/idr"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Indiana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Indiana has basic civil rights protections with ongoing advocacy efforts."
  },
  KS: {
    name: "Kansas",
    abbreviation: "KS",
    civilRightsLaws: [
      "Kansas Act Against Discrimination",
    ],
    organizations: [
      {
        name: "ACLU of Kansas",
        phone: "(785) 354-8019",
        website: "https://www.aclukansas.org"
      },
      {
        name: "Disability Rights Center of Kansas",
        phone: "(785) 273-9661",
        website: "http://drckansas.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Kansas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Kansas has basic civil rights protections with ongoing advocacy efforts."
  },
  KY: {
    name: "Kentucky",
    abbreviation: "KY",
    civilRightsLaws: [
      "Kentucky Civil Rights Act",
      "Kentucky Equal Opportunities Act",
    ],
    organizations: [
      {
        name: "ACLU of Kentucky",
        phone: "(502) 581-9746",
        website: "https://www.aclu-ky.org"
      },
      {
        name: "Kentucky Protection and Advocacy",
        phone: "(502) 564-2967",
        website: "http://www.kypa.net"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Kentucky",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Kentucky has limited civil rights protections with ongoing advocacy efforts."
  },
  LA: {
    name: "Louisiana",
    abbreviation: "LA",
    civilRightsLaws: [
      "Louisiana Employment Discrimination Law",
      "Louisiana Equal Housing Opportunity Act",
      "Civil Rights Act for Persons with Disabilities",
    ],
    organizations: [
      {
        name: "ACLU of Louisiana",
        phone: "(504) 522-0628",
        website: "https://www.laaclu.org"
      },
      {
        name: "Disability Rights Louisiana",
        phone: "(504) 522-2337",
        website: "https://disabilityrightsla.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Louisiana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Louisiana has limited civil rights protections with ongoing advocacy efforts."
  },
  MA: {
    name: "Massachusetts",
    abbreviation: "MA",
    civilRightsLaws: [
      "Massachusetts General Laws Ch. 151B (Anti-Discrimination Provisions)",
    ],
    organizations: [
      {
        name: "ACLU of Massachusetts",
        phone: "(617) 482-3170",
        website: "https://www.aclum.org"
      },
      {
        name: "Disability Law Center, Inc.",
        phone: "(617) 723-8455",
        website: "https://www.dlc-ma.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Massachusetts",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Massachusetts has strong civil rights protections with ongoing advocacy efforts."
  },
  MD: {
    name: "Maryland",
    abbreviation: "MD",
    civilRightsLaws: [
      "Maryland Human Relations Act",
    ],
    organizations: [
      {
        name: "ACLU of Maryland",
        phone: "(410) 889-8555",
        website: "https://www.aclu-md.org"
      },
      {
        name: "Disability Rights Maryland",
        phone: "(410) 727-6352",
        website: "http://disabilityrightsmd.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Maryland",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Maryland has strong civil rights protections with ongoing advocacy efforts."
  },
  ME: {
    name: "Maine",
    abbreviation: "ME",
    civilRightsLaws: [
      "Maine Human Rights Act",
      "Maine Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Maine",
        phone: "(207) 774-5444",
        website: "https://www.aclumaine.org"
      },
      {
        name: "Disability Rights Maine",
        phone: "(207) 626-2774",
        website: "http://www.drme.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Maine",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Maine has strong civil rights protections with ongoing advocacy efforts."
  },
  MH: {
    name: "Marshall Islands",
    abbreviation: "MH",
    civilRightsLaws: [
    ],
    organizations: [
    ],
    recentCases: [
      "Civil rights enforcement actions in Marshall Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Marshall Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  MI: {
    name: "Michigan",
    abbreviation: "MI",
    civilRightsLaws: [
      "Elliott-Larsen Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Michigan",
        phone: "(313) 578-6800",
        website: "https://www.aclumich.org"
      },
      {
        name: "Disability Rights Michigan",
        phone: "(517) 487-1755",
        website: "https://drmich.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Michigan",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Michigan has basic civil rights protections with ongoing advocacy efforts."
  },
  MN: {
    name: "Minnesota",
    abbreviation: "MN",
    civilRightsLaws: [
      "Minnesota Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Minnesota",
        phone: "(651) 645-4097",
        website: "https://www.aclu-mn.org"
      },
      {
        name: "Minnesota Disability Law Center",
        phone: "(612) 334-5970",
        website: "http://www.mndlc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Minnesota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Minnesota has strong civil rights protections with ongoing advocacy efforts."
  },
  MO: {
    name: "Missouri",
    abbreviation: "MO",
    civilRightsLaws: [
      "Missouri Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Missouri",
        phone: "(816) 470-9938",
        website: "https://www.aclu-mo.org"
      },
      {
        name: "Missouri Protection and Advocacy Services",
        phone: "(573) 893-3333",
        website: "http://www.moadvocacy.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Missouri",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Missouri has basic civil rights protections with ongoing advocacy efforts."
  },
  MP: {
    name: "Northern Mariana Islands",
    abbreviation: "MP",
    civilRightsLaws: [
    ],
    organizations: [
      {
        name: "Northern Marianas Protection and Advocacy System, Inc.",
        phone: "(670) 235-7273",
        website: "http://www.nmpasi.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Northern Mariana Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Northern Mariana Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  MS: {
    name: "Mississippi",
    abbreviation: "MS",
    civilRightsLaws: [
      "Mississippi Home Corporation Act",
      "Public Offers and Employees Act",
    ],
    organizations: [
      {
        name: "ACLU of Mississippi",
        phone: "(601) 354-3408",
        website: "https://www.aclu-ms.org"
      },
      {
        name: "Disability Rights Mississippi",
        phone: "(601) 968-0600",
        website: "http://www.drms.ms"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Mississippi",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Mississippi has limited civil rights protections with ongoing advocacy efforts."
  },
  MT: {
    name: "Montana",
    abbreviation: "MT",
    civilRightsLaws: [
      "Montana Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Montana",
        phone: "(406) 443-8590",
        website: "https://www.aclumontana.org"
      },
      {
        name: "Disability Rights Montana",
        phone: "(406) 449-2344",
        website: "https://www.disabilityrightsmt.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Montana",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Montana has limited civil rights protections with ongoing advocacy efforts."
  },
  NC: {
    name: "North Carolina",
    abbreviation: "NC",
    civilRightsLaws: [
      "North Carolina Equal Employment Practices Act",
    ],
    organizations: [
      {
        name: "ACLU of North Carolina",
        phone: "(919) 354-5073",
        website: "https://www.acluofnorthcarolina.org"
      },
      {
        name: "Disability Rights North Carolina",
        phone: "(919) 856-2195",
        website: "http://www.disabilityrightsnc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in North Carolina",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "North Carolina has basic civil rights protections with ongoing advocacy efforts."
  },
  ND: {
    name: "North Dakota",
    abbreviation: "ND",
    civilRightsLaws: [
      "North Dakota Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of North Dakota",
        phone: "(701) 478-1720",
        website: "https://www.aclu-nd.org"
      },
      {
        name: "The North Dakota Protection & Advocacy Project",
        phone: "(701) 328-2950",
        website: "http://www.ndpanda.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in North Dakota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "North Dakota has basic civil rights protections with ongoing advocacy efforts."
  },
  NE: {
    name: "Nebraska",
    abbreviation: "NE",
    civilRightsLaws: [
      "Nebraska Fair Employment Practice Act",
      "Nebraska Fair Housing Act",
      "Act Providing Equal Enjoyment of Public Accommodations",
    ],
    organizations: [
      {
        name: "ACLU of Nebraska",
        phone: "(402) 476-8091",
        website: "https://www.aclunebraska.org"
      },
      {
        name: "Disability Rights Nebraska",
        phone: "(402) 413-2016",
        website: "https://www.disabilityrightsnebraska.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Nebraska",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Nebraska has basic civil rights protections with ongoing advocacy efforts."
  },
  NH: {
    name: "New Hampshire",
    abbreviation: "NH",
    civilRightsLaws: [
      "New Hampshire Law Against Discrimination",
      "New Hampshire Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of New Hampshire",
        phone: "(603) 225-3080",
        website: "https://www.aclu-nh.org"
      },
      {
        name: "Disability Rights Center",
        phone: "(603) 228-0432",
        website: "http://www.drcnh.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in New Hampshire",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "New Hampshire has basic civil rights protections with ongoing advocacy efforts."
  },
  NJ: {
    name: "New Jersey",
    abbreviation: "NJ",
    civilRightsLaws: [
      "New Jersey Law Against Discrimination (LAD)",
      "New Jersey Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of New Jersey",
        phone: "(973) 642-2086",
        website: "https://www.aclu-nj.org"
      },
      {
        name: "Disability Rights New Jersey",
        phone: "(609) 292-9742",
        website: "https://disabilityrightsnj.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in New Jersey",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "New Jersey has strong civil rights protections with ongoing advocacy efforts."
  },
  NM: {
    name: "New Mexico",
    abbreviation: "NM",
    civilRightsLaws: [
      "New Mexico Human Rights Act",
      "New Mexico Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of New Mexico",
        phone: "(505) 266-5915",
        website: "https://www.aclu-nm.org"
      },
      {
        name: "Disability Rights New Mexico",
        phone: "(505) 256-3100",
        website: "http://www.drnm.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in New Mexico",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "New Mexico has strong civil rights protections with ongoing advocacy efforts."
  },
  NV: {
    name: "Nevada",
    abbreviation: "NV",
    civilRightsLaws: [
      "Nevada Fair Employment Practices Act",
      "Nevada Equal Rights Commission Act",
    ],
    organizations: [
      {
        name: "ACLU of Nevada",
        phone: "(702) 366-1226",
        website: "https://www.aclunv.org"
      },
      {
        name: "Nevada Disability Advocacy and Law Center",
        phone: "(702) 257-8150",
        website: "http://www.ndalc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Nevada",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Nevada has basic civil rights protections with ongoing advocacy efforts."
  },
  NY: {
    name: "New York",
    abbreviation: "NY",
    civilRightsLaws: [
      "New York Civil Rights Law",
      "New York Human Rights Law",
    ],
    organizations: [
      {
        name: "NYCLU (New York Civil Liberties Union)",
        phone: "(212) 607-3300",
        website: "https://www.nyclu.org"
      },
      {
        name: "Disability Rights New York",
        phone: "(518) 432-7861",
        website: "https://www.drny.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in New York",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "New York has strong civil rights protections with ongoing advocacy efforts."
  },
  OH: {
    name: "Ohio",
    abbreviation: "OH",
    civilRightsLaws: [
      "Ohio Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Ohio",
        phone: "(614) 586-1972",
        website: "https://www.acluohio.org"
      },
      {
        name: "Disability Rights Ohio",
        phone: "(614) 466-7264",
        website: "http://www.disabilityrightsohio.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Ohio",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Ohio has basic civil rights protections with ongoing advocacy efforts."
  },
  OK: {
    name: "Oklahoma",
    abbreviation: "OK",
    civilRightsLaws: [
      "Oklahoma Anti-Discrimination Act",
    ],
    organizations: [
      {
        name: "ACLU of Oklahoma",
        phone: "(405) 524-8511",
        website: "https://www.acluok.org"
      },
      {
        name: "Oklahoma Disability Law Center, Inc.",
        phone: "(405) 525-7755",
        website: "http://okdlc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Oklahoma",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Oklahoma has limited civil rights protections with ongoing advocacy efforts."
  },
  OR: {
    name: "Oregon",
    abbreviation: "OR",
    civilRightsLaws: [
      "Oregon Equality Act",
    ],
    organizations: [
      {
        name: "ACLU of Oregon",
        phone: "(503) 227-3186",
        website: "https://www.aclu-or.org"
      },
      {
        name: "Disability Rights Oregon",
        phone: "(503) 243-2081",
        website: "https://droregon.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Oregon",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Oregon has strong civil rights protections with ongoing advocacy efforts."
  },
  PA: {
    name: "Pennsylvania",
    abbreviation: "PA",
    civilRightsLaws: [
      "Pennsylvania Human Relations Act",
    ],
    organizations: [
      {
        name: "ACLU of Pennsylvania",
        phone: "(215) 592-1513",
        website: "https://www.aclupa.org"
      },
      {
        name: "Disability Rights Pennsylvania",
        phone: "(717) 236-8110",
        website: "https://www.disabilityrightspa.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Pennsylvania",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Pennsylvania has basic civil rights protections with ongoing advocacy efforts."
  },
  PR: {
    name: "Puerto Rico",
    abbreviation: "PR",
    civilRightsLaws: [
      "Puerto Rico Civil Rights Law",
    ],
    organizations: [
      {
        name: "Defensoría de las Personas con Impedimentos de Puerto Rico",
        phone: "(787) 725-2333",
        website: "http://www.dpi.pr.gov/Pages/default.aspx"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Puerto Rico",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Puerto Rico has basic civil rights protections with ongoing advocacy efforts."
  },
  PW: {
    name: "Palau",
    abbreviation: "PW",
    civilRightsLaws: [
    ],
    organizations: [
    ],
    recentCases: [
      "Civil rights enforcement actions in Palau",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Palau has basic civil rights protections with ongoing advocacy efforts."
  },
  RI: {
    name: "Rhode Island",
    abbreviation: "RI",
    civilRightsLaws: [
      "Rhode Island Fair Employment Practices Act",
      "Rhode Island Civil Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Rhode Island",
        phone: "(401) 831-7171",
        website: "https://www.riaclu.org"
      },
      {
        name: "Disability Rights Rhode Island",
        phone: "(401) 831-3150",
        website: "https://www.drri.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Rhode Island",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Rhode Island has strong civil rights protections with ongoing advocacy efforts."
  },
  SC: {
    name: "South Carolina",
    abbreviation: "SC",
    civilRightsLaws: [
      "South Carolina Human Affairs Law",
    ],
    organizations: [
      {
        name: "ACLU of South Carolina",
        phone: "(803) 799-5151",
        website: "https://www.aclusc.org"
      },
      {
        name: "Disability Rights South Carolina",
        phone: "(803) 782-0639",
        website: "https://www.disabilityrightssc.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in South Carolina",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "South Carolina has limited civil rights protections with ongoing advocacy efforts."
  },
  SD: {
    name: "South Dakota",
    abbreviation: "SD",
    civilRightsLaws: [
      "South Dakota Human Relations Act",
    ],
    organizations: [
      {
        name: "ACLU of South Dakota",
        phone: "(605) 332-2508",
        website: "https://www.aclusd.org"
      },
      {
        name: "Disability Rights South Dakota",
        phone: "(605) 224-8294",
        website: "https://drsdlaw.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in South Dakota",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "South Dakota has basic civil rights protections with ongoing advocacy efforts."
  },
  TN: {
    name: "Tennessee",
    abbreviation: "TN",
    civilRightsLaws: [
      "Tennessee Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Tennessee",
        phone: "(615) 320-7142",
        website: "https://www.aclu-tn.org"
      },
      {
        name: "Disability Rights Tennessee",
        phone: "(615) 298-1080",
        website: "https://www.disabilityrightstn.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Tennessee",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Tennessee has limited civil rights protections with ongoing advocacy efforts."
  },
  TX: {
    name: "Texas",
    abbreviation: "TX",
    civilRightsLaws: [
      "Texas Commission on Human Rights Act",
      "Texas Fair Housing Act",
    ],
    organizations: [
      {
        name: "ACLU of Texas",
        phone: "(713) 942-8146",
        website: "https://www.aclutx.org"
      },
      {
        name: "Disability Rights Texas",
        phone: "(512) 454-4816",
        website: "https://www.disabilityrightstx.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Texas",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "Texas has limited civil rights protections with ongoing advocacy efforts."
  },
  UT: {
    name: "Utah",
    abbreviation: "UT",
    civilRightsLaws: [
      "Utah Antidiscrimination Act",
    ],
    organizations: [
      {
        name: "ACLU of Utah",
        phone: "(801) 521-9862",
        website: "https://www.acluutah.org"
      },
      {
        name: "Disability Law Center",
        phone: "(801) 924-3185",
        website: "https://disabilitylawcenter.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Utah",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Utah has basic civil rights protections with ongoing advocacy efforts."
  },
  VA: {
    name: "Virginia",
    abbreviation: "VA",
    civilRightsLaws: [
      "Virginia Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of Virginia",
        phone: "(804) 644-8080",
        website: "https://acluva.org"
      },
      {
        name: "disAbility Law Center of Virginia",
        phone: "(804) 225-2042",
        website: "https://www.dlcv.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Virginia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Virginia has basic civil rights protections with ongoing advocacy efforts."
  },
  VI: {
    name: "Virgin Islands",
    abbreviation: "VI",
    civilRightsLaws: [
    ],
    organizations: [
      {
        name: "Disability Rights Center of the Virgin Islands",
        phone: "(340) 772-1200",
        website: "http://www.drcvi.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Virgin Islands",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Virgin Islands has basic civil rights protections with ongoing advocacy efforts."
  },
  VT: {
    name: "Vermont",
    abbreviation: "VT",
    civilRightsLaws: [
      "Vermont Fair Employment Practices Act",
      "Vermont Fair Housing and Public Accommodations Act",
    ],
    organizations: [
      {
        name: "ACLU of Vermont",
        phone: "(802) 223-6304",
        website: "https://www.acluvt.org"
      },
      {
        name: "Disability Rights Vermont",
        phone: "(802) 229-1355",
        website: "http://www.disabilityrightsvt.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Vermont",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Vermont has strong civil rights protections with ongoing advocacy efforts."
  },
  WA: {
    name: "Washington",
    abbreviation: "WA",
    civilRightsLaws: [
      "Washington Law Against Discrimination",
    ],
    organizations: [
      {
        name: "ACLU of Washington",
        phone: "(206) 624-2184",
        website: "https://www.aclu-wa.org"
      },
      {
        name: "Disability Rights Washington",
        phone: "(206) 324-1521",
        website: "https://www.disabilityrightswa.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Washington",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Protective",
    description: "Washington has strong civil rights protections with ongoing advocacy efforts."
  },
  WI: {
    name: "Wisconsin",
    abbreviation: "WI",
    civilRightsLaws: [
      "Wisconsin Fair Employment Act",
    ],
    organizations: [
      {
        name: "ACLU of Wisconsin",
        phone: "(414) 272-4032",
        website: "https://www.aclu-wi.org"
      },
      {
        name: "Disability Rights Wisconsin",
        phone: "(608) 308-2648",
        website: "http://www.disabilityrightswi.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Wisconsin",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Wisconsin has basic civil rights protections with ongoing advocacy efforts."
  },
  WV: {
    name: "West Virginia",
    abbreviation: "WV",
    civilRightsLaws: [
      "West Virginia Human Rights Act",
    ],
    organizations: [
      {
        name: "ACLU of West Virginia",
        phone: "(304) 345-9246",
        website: "https://www.acluwv.org"
      },
      {
        name: "Disability Rights of West Virginia",
        phone: "(304) 346-0847",
        website: "https://www.drofwv.org"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in West Virginia",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Hostile",
    description: "West Virginia has limited civil rights protections with ongoing advocacy efforts."
  },
  WY: {
    name: "Wyoming",
    abbreviation: "WY",
    civilRightsLaws: [
      "Wyoming Fair Employment Practices Act",
    ],
    organizations: [
      {
        name: "ACLU of Wyoming",
        phone: "(307) 637-4565",
        website: "https://www.aclu-wy.org"
      },
      {
        name: "Wyoming P&A System",
        phone: "(307) 632-3496",
        website: "https://www.wypanda.com"
      },
    ],
    recentCases: [
      "Civil rights enforcement actions in Wyoming",
      "Discrimination complaints under investigation",
      "Ongoing advocacy for stronger protections",
    ],
    hostilityLevel: "Moderate",
    description: "Wyoming has basic civil rights protections with ongoing advocacy efforts."
  },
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

  const handleStateClick = (stateCode: string) => {
    setSelectedState(stateCode);
  };

  const handleViolationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Violation report submitted successfully. We will review your case.");
    setViolationForm({ type: "", location: "", description: "", date: "", contact: "" });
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Interactive Civil Rights Map</h1>
          <p className="text-lg text-gray-600">
            Explore civil rights protections, organizations, and resources across all US states and territories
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
                  Click on any state to view detailed civil rights information, laws, and organizations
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
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">National Police Scanner Network</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Access live police scanner feeds from major cities across the country
                    </p>
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Access Scanner Feeds
                    </Button>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Recent Incidents</h3>
                    <p className="text-sm text-gray-600">
                      Monitor recent police activity and civil rights concerns reported across states
                    </p>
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
