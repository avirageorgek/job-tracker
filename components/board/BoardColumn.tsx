import { Application } from "@/api/type/board"

interface BoardColumnProps {
    title: string
    applicationList: Application[] | undefined
}

export default function BoardColumn({ title, applicationList }: BoardColumnProps) {
    return (
        <>
            <div className="h-screen w-50 bg-gray-100 border-1 border-solid border-taupe-300 rounded-md">
                <div className="border-b-1 border-solid-bottom border-taupe-300 p-3 bg-white rounded-tl-md rounded-tr-md">
                    <h5 className="font-sans text-sm font-semibold">{title}</h5>
                </div>
                <div>
                    {
                        !applicationList && <div><h3>Nothing to list</h3></div>
                    }
                </div>
            </div>
        </>
    )
}