import { Application } from "@/api/type/board"
import ApplicationCard from "./ApplicationCard"

interface BoardColumnProps {
    title: string
    applicationList: Application[] | undefined
}

export default function BoardColumn({ title, applicationList }: BoardColumnProps) {
    return (
        <>
            <div className="w-50 bg-gray-100 border-1 border-solid border-taupe-300 rounded-md">
                <div className="border-b-1 border-solid-bottom border-taupe-300 p-3 bg-white rounded-tl-md rounded-tr-md">
                    <h5 className="font-sans text-sm font-semibold">{title}</h5>
                </div>
                <div className="p-2 gap-2 flex flex-col">
                    {
                        !applicationList && <div className="rounded-md border border-dashed border-taupe-300 px-3 py-6 text-sm text-center text-zinc-600"><h3>Nothing to list</h3></div>
                    }
                    {
                        applicationList && applicationList.map((application) => {
                            return (
                                <ApplicationCard key={application.id} { ...application } />
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}