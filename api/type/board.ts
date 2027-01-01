export enum ApplicationStatus {
    WISHLIST = "Wishlist",
    APPLIED = "Applied",
    INTERVIEWING = "Interviewing",
    OFFER = "Offer",
    REJECTED = "Rejected",
    WITHDRAWN = "Withdrawn"
}

export type WorkMode = 'On-site' | 'Remote' | 'Hybrid' 

export interface Application {
    id: string
    company: string
    role: string
    location?: string | null
    workMode: WorkMode
    appliedAt: Date | null
    status: ApplicationStatus
    jobUrl: string
}

//Short hand
export type ApplicationByStatus = Partial<Record<ApplicationStatus, Application[]>>