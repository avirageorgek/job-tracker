import { Application } from "@/api/type/board"

export default function ApplicationCard({
    company,
    role,
    workMode,
    location,
    appliedAt,
}: Application) {

    const appliedDate = appliedAt?.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

    return (
        <div className="rounded-md bg-white border-taupe-300 border border-solid p-3">
            <p className="truncate text-[16px] font-semibold text-zinc-900">{company}</p>
            <p className="line-clamp-2 text-sm text-zinc-600">{role}</p>
            <div className="flex flex-row gap-1 text-xs text-zinc-600">
                <p>{workMode}</p> 
                {
                    location && 
                    <>
                        <div> · </div>
                        <p>{location}</p>
                    </>
                }
            </div>
            { 
                appliedDate && 
                <p className=" text-xs text-zinc-600">
                    Applied { appliedDate }
                </p>
            }    
        </div>
    )
}