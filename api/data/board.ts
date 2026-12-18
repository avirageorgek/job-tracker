import 'server-only'
import { ApplicationByStatus, ApplicationStatus } from '@/api/type/board'

export function getStatus(): ApplicationStatus[] {
    return Object.values(ApplicationStatus)
}

export function getApplicationList(): ApplicationByStatus {
    return {
        [ApplicationStatus.WISHLIST]: [
            {
                id: "123",
                company: "Amazon",
                role: "Senior Software Engineer",
                workMode: "Remote",
                appliedAt: new Date("2026-12-26"),
                status: ApplicationStatus.WISHLIST,
                jobUrl: "https://www.example.co.uk/"
            }
        ]
    }
}