import { ApplicationByStatus, ApplicationStatus } from "@/api/type/board";
import BoardColumn from "./BoardColumn";

interface KanbanBoardProps {
    titleList: ApplicationStatus[],
    applicationByStatus: ApplicationByStatus
}

export default function KanbanBoard({
    titleList,
    applicationByStatus
}: KanbanBoardProps) {

    

    return (
        <>
            <div className="w-full flex flex-row gap-4 mt-5 mr-2 h-screen">
                {
                    titleList.map((item) => {
                        return (
                            <BoardColumn key={item} title={item} applicationList={applicationByStatus[item]}/>
                        )
                    })
                }
            </div>
        </>
    )
}