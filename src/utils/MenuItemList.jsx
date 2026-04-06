import { Children } from "react";

export const govtMenuItems = [
  {
    text: "Dashboard",
    // icon: <DashboardIcon />,
    path: "/govt/govtdashboard",
  },
  {
    text: "Colleges",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Verified Colleges",
        path: "/govt/govtcolleges/verifiedcolleges",
      },
      {
        text: "Pending Verification",
        path: "/govt/govtcolleges/pendingverification",
      },
      {
        text: "College Performance",
        path: "/govt/govtcolleges/collegeperformance",
      },
    ],
  },
  {
    text: "Industry Partners",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Verified Partners",
        path: "/govt/industrypartners/verifiedpartners",
      },
      {
        text: "Pending Approvals",
        path: "/govt/industrypartners/pendingapprovals",
      },
      {
        text: "Active Internships",
        path: "/govt/industrypartners/activeinternships",
      },
    ],
  },
  {
    text: "Program Config",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Credit Policy Templates",
        path: "/govt/programconfig/creditpolicytemplates",
      },
      {
        text: "Evaluation Criteria",
        path: "/govt/programconfig/evaluationcriteria",
      },
      {
        text: "Skill Module Repository",
        path: "/govt/programconfig/skillmodulerepository",
      },
    ],
  },
  {
    text: "Reports & Exports",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Internship Summary Report",
        path: "/govt/reportsandexports/internshipsummaryreport",
      },
      {
        text: "Credit Allocation Report",
        path: "/govt/reportsandexports/creditallocationreport",
      },
      { text: "Export Data", path: "/govt/reportsandexports/exportdata" },
    ],
  },
  {
    text: "Audit Trail",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Certificate Logs", path: "/govt/audittrail/certificatelogs" },
      { text: "System Logs", path: "/govt/audittrail/systemlogs" },
      { text: "Verification Logs", path: "/govt/audittrail/verificationlogs" },
    ],
  },
  {
    text: "Settings & User Management",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Manage Users", path: "/govt/settings/manageusers" },
      { text: "Roles & Permissions", path: "/govt/settings/rolespermissions" },
      { text: "Security Settings", path: "/govt/settings/securitysettings" },
    ],
  },
];

export const industryMenuItems = [
  {
    text: "Dashboard",
    // icon: <DashboardIcon />,
    path: "/industry/industrydashboard",
  },
  {
    text: "My Postings",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {text: "Manage Postings", path:"/industry/mypostings/managepostings"},
      {text: "Add Postings", path:"/industry/mypostings/addpostings"}
      // { text: "Active Postings", path: "/industry/mypostings/activepostings" },
      // { text: "Drafts", path: "/industry/mypostings/drafts" },
      // { text: "Closed Postings", path: "/industry/mypostings/closedpostings" },
    ],
  },
  {
    text: "Applicants",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "All Applicants", path: "/industry/applicants/allapplicants" },
      { text: "Shortlisted", path: "/industry/applicants/shortlisted" },
      { text: "Rejected", path: "/industry/applicants/rejected" },
    ],
  },
  {
    text: "Interviews",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Scheduled Interviews",
        path: "/industry/interviews/scheduledinterviews",
      },
      {
        text: "Completed Interviews",
        path: "/industry/interviews/completedinterviews",
      },
      {
        text: "Interview Feedback",
        path: "/industry/interviews/interviewfeedback",
      },
    ],
  },
  {
    text: "Internships",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Active Interns", path: "/industry/internships/activeinterns" },
      {
        text: "Intern Progress Logs",
        path: "/industry/internships/internprogresslogs",
      },
      {
        text: "Completed Internships",
        path: "/industry/internships/completedinternships",
      },
    ],
  },
  {
    text: "Assessment",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Pending Assessments",
        path: "/industry/assessment/pendingassessments",
      },
      {
        text: "Submitted Assessments",
        path: "/industry/assessment/submittedassessments",
      },
      {
        text: "Performance Reports",
        path: "/industry/assessment/performancereports",
      },
    ],
  },
  {
    text: "Company Profile",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Profile Overview",
        path: "/industry/companyprofile/profileoverview",
      },
      {
        text: "MoUs & Partnerships",
        path: "/industry/companyprofile/mouspartnerships",
      },
      {
        text: "Manage Contacts",
        path: "/industry/companyprofile/managecontacts",
      },
    ],
  },
  {
    text: "API Integration",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "API Keys", path: "/industry/apiintegration/apikeys" },
      { text: "Webhook Logs", path: "/industry/apiintegration/webhooklogs" },
      {
        text: "Integration Docs",
        path: "/industry/apiintegration/integrationdocs",
      },
    ],
  },
];

export const collegeMenuItems = [
  {
    text: "Dashboard",
    // icon: <DashboardIcon />,
    path: "/college/collegedashboard",
  },
  {
    text: "Manage Postings",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "All Postings", path: "/college/managepostings/allpostings" },
      {
        text: "Pending Approvals",
        path: "/college/managepostings/pendingapprovals",
      },
      {
        text: "Published Postings",
        path: "/college/managepostings/publishedpostings",
      },
    ],
  },
  {
    text: "Student Management",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "All Students", path: "/college/studentmanagement/allstudents" },
      {
        text: "Pending Verification",
        path: "/college/studentmanagement/pendingverification",
      },
      {
        text: "Credit Allotment",
        path: "/college/studentmanagement/creditallotment",
      },
    ],
  },
  {
    text: "Faculty Management",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Faculty Directory",
        path: "/college/facultymanagement/facultydirectory",
      },
      {
        text: "Assign Mentors",
        path: "/college/facultymanagement/assignmentors",
      },
      {
        text: "Approval Logs",
        path: "/college/facultymanagement/approvallogs",
      },
    ],
  },
  {
    text: "MoUs & Industry Partners",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Pending MoUs",
        path: "/college/mousandindustrypartners/pendingmous",
      },

      {
        text: "Active Partners",
        path: "/college/mousandindustrypartners/activepartners",
      },
    ],
  },
  {
    text: "Credit & Curriculum Mapping",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Credit Mapping", path: "/college/creditmapping/creditmapping" },
      {
        text: "Approved Credits",
        path: "/college/creditmapping/approvedcredits",
      },
      {
        text: "Curriculum Alignment",
        path: "/college/creditmapping/curriculumalignment",
      },
    ],
  },
  {
    text: "Reports & Exports",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Internship Summary Report",
        path: "/college/reportsexports/internshipsummaryreport",
      },
      { text: "Credit Report", path: "/college/reportsexports/creditreport" },
      { text: "Export Data", path: "/college/reportsexports/exportdata" },
    ],
  },
  {
    text: "Settings",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "System Settings", path: "/college/settings/systemssettings" },
      {
        text: "User Roles & Permissions",
        path: "/college/settings/userrolespermissions",
      },
      { text: "Backup & Restore", path: "/college/settings/backuprestore" },
    ],
  },
];

export const facultyMenuItems = [
  {
    text: "Dashboard",
    // icon: <DashboardIcon />,
    path: "/faculty/facultydashboard",
  },
  {
    text: "Students",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "My Mentees", path: "/faculty/students/mymentees" },
      {
        text: "Student Progress Overview",
        path: "/faculty/students/studentprogressoverview",
      },
      {
        text: "Performance Review",
        path: "/faculty/students/performancereview",
      },
    ],
  },
  {
    text: "Internship Approvals",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Pending Applications",
        path: "/faculty/internshipapprovals/pendingapplications",
      },
      {
        text: "Approved / Rejected",
        path: "/faculty/internshipapprovals/approvedrejected",
      },
      {
        text: "Approval History",
        path: "/faculty/internshipapprovals/approvalhistory",
      },
    ],
  },
  {
    text: "Logbook Reviews",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Pending Logbooks",
        path: "/faculty/logbookreviews/pendinglogbooks",
      },
      {
        text: "Reviewed Entries",
        path: "/faculty/logbookreviews/reviewedentries",
      },
      {
        text: "Comments & Feedback",
        path: "/faculty/logbookreviews/commentsfeedback",
      },
    ],
  },
  {
    text: "Skill Module Management",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Assigned Modules",
        path: "/faculty/skillmodulemanagement/assignedmodules",
      },
      {
        text: "Create New Module",
        path: "/faculty/skillmodulemanagement/createnewmodule",
      },
      {
        text: "Assessment Reports",
        path: "/faculty/skillmodulemanagement/assessmentreports",
      },
    ],
  },
  {
    text: "Reports",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Credit Issuance Requests",
        path: "/faculty/reports/creditissuancerequests",
      },
      {
        text: "Student Internship Reports",
        path: "/faculty/reports/studentinternshipreports",
      },
      {
        text: "Performance Analytics",
        path: "/faculty/reports/performanceanalytics",
      },
    ],
  },
  {
    text: "MoU & Industry Connect",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Active Partnerships",
        path: "/faculty/mouindustryconnect/activepartnerships",
      },
      {
        text: "Request New Tie-up",
        path: "/faculty/mouindustryconnect/requestnewtieup",
      },
      {
        text: "Industry Interaction History",
        path: "/faculty/mouindustryconnect/industryinteractionhistory",
      },
    ],
  },
  {
    text: "Profile",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Personal Info", path: "/faculty/profile/personalinfo" },
      {
        text: "Mentor Assignments",
        path: "/faculty/profile/mentorassignments",
      },
      {
        text: "Change Password / Settings",
        path: "/faculty/profile/changepassword",
      },
    ],
  },
];

export const studentMenuItems = [
  {
    text: "Dashboard",
    // icon: <DashboardIcon />,
    path: "/student/studentdashboard",
  },
  {
    text: "Browse Internships",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "All Opportunities",
        path: "/student/browseinternships/allopportunities",
      },
      { text: "Saved", path: "/student/browseinternships/saved" },
      {
        text: "Company Details",
        path: "/student/browseinternships/companydetails",
      },
    ],
  },
  {
    text: "My Applications",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Active Applications",
        path: "/student/myapplications/activeapplications",
      },
      {
        text: "Accepted / Rejected",
        path: "/student/myapplications/acceptedrejected",
      },
      {
        text: "Applications History",
        path: "/student/myapplications/applicationshistory",
      },
    ],
  },
  {
    text: "My Internships",
    //   icon: <AccountBalanceWalletIcon />,
    path: "/student/myinternships",
  },
  {
    text: "Logbook",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Daily / Weekly Entries",
        path: "/student/logbook/dailyweeklyentries",
      },
      {
        text: "Attachments & Proofs",
        path: "/student/logbook/attachmentsproofs",
      },
      {
        text: "Faculty Feedback",
        path: "/student/logbook/facultyfeedback",
      },
    ],
  },
  {
    text: "Track Skills",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Assigned Skills", path: "/student/trackskills/assignedskills" },
      {
        text: "Progress Tracker",
        path: "/student/trackskills/progresstracker",
      },
      { text: "Assessments", path: "/student/trackskills/assessments" },
    ],
  },
  {
    text: "Transcripts & Credits",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Credit Summary",
        path: "/student/transcriptscredits/creditsummary",
      },
      {
        text: "Request Re-evaluation",
        path: "/student/transcriptscredits/requestreevaluation",
      },
      {
        text: "NEP Alignment Report",
        path: "/student/transcriptscredits/nepalignmentreport",
      },
    ],
  },
  {
    text: "Reports & Certificates",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      {
        text: "Issued Certificates",
        path: "/student/reportscertificates/issuedcertificates",
      },
      {
        text: "Verification Status",
        path: "/student/reportscertificates/verificationstatus",
      },
      {
        text: "Generate Internship Report",
        path: "/student/reportscertificates/generateinternshipreport",
      },
    ],
  },
  {
    text: "Help & FAQs",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "FAQs", path: "/student/helpfaqs/faqs" },
      {
        text: "Support Chat / Raise Ticket",
        path: "/student/helpfaqs/supportchat",
      },
    ],
  },
  {
    text: "Profile & Documents",
    //   icon: <AccountBalanceWalletIcon />,
    children: [
      { text: "Personal Info", path: "/student/profiledocuments/personalinfo" },
      {
        text: "Resume & ID Proofs",
        path: "/student/profiledocuments/resumeidproofs",
      },
      { text: "Skill Tags", path: "/student/profiledocuments/skilltags" },
    ],
  },
];

const MenuItemList = () => {
  return <div>MenuItemList</div>;
};

export default MenuItemList;
