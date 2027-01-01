import 'server-only'
import { ApplicationByStatus, ApplicationStatus } from '@/api/type/board'

export function getStatus(): ApplicationStatus[] {
    return Object.values(ApplicationStatus)
}

export function getApplicationList(): ApplicationByStatus {
    return {
        [ApplicationStatus.WISHLIST]: [
            {
                id: "app-1",
                company: "Contoso",
                role: "Senior Software Engineer",
                location: "London",
                workMode: "Hybrid",
                appliedAt: null,
                status: ApplicationStatus.WISHLIST,
                jobUrl: "https://example.com/jobs/1"
            },
            {
                id: "app-2",
                company: "Wingtip Toys",
                role: "Frontend Engineer",
                location: null,
                workMode: "Remote",
                appliedAt: null,
                status: ApplicationStatus.WISHLIST,
                jobUrl: "https://example.com/jobs/2"
            }
        ],
        [ApplicationStatus.APPLIED]: [
            {
                id: "app-3",
                company: "Acme Ltd",
                role: "Senior Full-stack Engineer",
                location: "Ipswich",
                workMode: "Hybrid",
                appliedAt: new Date("2026-12-18"),
                status: ApplicationStatus.APPLIED,
                jobUrl: "https://example.com/jobs/3"
            },
            {
                id: "app-4",
                company: "Northwind Traders International Logistics Group",
                role: "Backend Engineer",
                location: "Manchester",
                workMode: "On-site",
                appliedAt: new Date("2026-12-15"),
                status: ApplicationStatus.APPLIED,
                jobUrl: "https://example.com/jobs/4"
            },
            {
                id: "app-5",
                company: "Fabrikam",
                role: "Senior Full-stack TypeScript Engineer, Customer Payments and Billing Platform (12-month contract)",
                location: "Bristol",
                workMode: "Hybrid",
                appliedAt: new Date("2026-12-10"),
                status: ApplicationStatus.APPLIED,
                jobUrl: "https://example.com/jobs/5"
            },
            {
                id: "app-6",
                company: "Litware",
                role: "Node.js Engineer",
                location: null,
                workMode: "Remote",
                appliedAt: new Date("2026-12-01"),
                status: ApplicationStatus.APPLIED,
                jobUrl: "https://example.com/jobs/6"
            }
        ],
        [ApplicationStatus.INTERVIEWING]: [
            {
                id: "app-7",
                company: "Proseware",
                role: "Lead Software Engineer",
                location: "Cambridge",
                workMode: "Hybrid",
                appliedAt: new Date("2026-11-24"),
                status: ApplicationStatus.INTERVIEWING,
                jobUrl: "https://example.com/jobs/7"
            },
            {
                id: "app-8",
                company: "Globex",
                role: "Senior React Engineer",
                location: "Leeds",
                workMode: "Remote",
                appliedAt: new Date("2026-11-17"),
                status: ApplicationStatus.INTERVIEWING,
                jobUrl: "https://example.com/jobs/8"
            }
        ],
        // No OFFER key on purpose, so one column shows the empty state
        [ApplicationStatus.REJECTED]: [
            {
                id: "app-9",
                company: "Initech",
                role: "Full-stack Engineer",
                location: "Reading",
                workMode: "On-site",
                appliedAt: new Date("2026-11-03"),
                status: ApplicationStatus.REJECTED,
                jobUrl: "https://example.com/jobs/9"
            }
        ],
        [ApplicationStatus.WITHDRAWN]: [
            {
                id: "app-10",
                company: "Tailspin Toys",
                role: "Platform Engineer",
                location: "Edinburgh",
                workMode: "Hybrid",
                appliedAt: new Date("2026-10-27"),
                status: ApplicationStatus.WITHDRAWN,
                jobUrl: "https://example.com/jobs/10"
            }
        ]
    }
}