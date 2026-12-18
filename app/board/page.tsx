import KanbanBoard from "@/components/board/KanbanBoard"
import { getStatus, getApplicationList } from "@/api/data/board"

const Page = () => {
    const statusColumns = getStatus()
    const applicationByStatus =  getApplicationList()
    
    return  (
        <div className="flex flex-row">
            <div className="flex flex-col w-56">

            </div>
            <div className="flex flex-row gap-10">
                <KanbanBoard titleList={statusColumns} applicationByStatus={applicationByStatus} />
            </div>
        </div>
    )
}

export default Page