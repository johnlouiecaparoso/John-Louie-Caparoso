import { NextResponse } from "next/server";

const experienceData = [
    {
        icon: "/images/icon/tailwind-icon.svg",
        role: "Internship — Caraga State University (Admin Building, Office of Strategic Foresight and Future Thinking)",
        location: "Caraga State University",
        startYear: "Feb 2026",
        endYear: "Jun 2026",
        bulletPoints: [
            "Balance Score Card System — developed a KPI analysis system for Caraga State University",
            "Biometric Internship — developed a biometric-based tracker for internship attendance",
            "Animarka — developed a system where students can view their grades and scores"
        ]
    },
]

const educationData = [
    {
        date: "2022 - 2026",
        title: "Bachelor of Science in Information System",
        subtitle: "Caraga State University"
    }
];


const projectOverview = {
    caseStudies: [
        { name: "Wellnest", url: "#" },
        { name: "ScoutHire", url: "#" },
    ],
    sideProjects: [
        { name: "Formless", url: "#" },
        { name: "Gridsnap", comingSoon: true },
        { name: "OrbitPay Mobile App", comingSoon: true },
        { name: "Siteflow Page Builder", comingSoon: true },
    ]
};


export const GET = async () => {
    return NextResponse.json({
        experienceData,
        educationData,
        projectOverview
    });
};