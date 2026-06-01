import { NextResponse } from "next/server";

const featureWork = [
    {
        title: "Carbonify",
        description: "A project focused on sustainability and carbon impact awareness.",
        roles: ["Full-Stack Developer"],
        image: "/images/feature-work/feature-img-1.png"
    },
    {
        title: "PsychPrep",
        description: "A reviewer and practice tool to help psychology students prepare for their board exam.",
        roles: ["Full-Stack Developer"],
        image: "/images/feature-work/feature-img-2.png"
    },
    {
        title: "Moto Track",
        description: "A tracker for motorcycle drivers to log gas expenses, travels, and parts maintenance.",
        roles: ["Full-Stack Developer"],
        image: "/images/feature-work/feature-img-1.png"
    }
]

export const GET = async () => {
    return NextResponse.json({
        featureWork
    });
};