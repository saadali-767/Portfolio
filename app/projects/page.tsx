import ContentUp  from "../components/Projects/ContentUp";
import ContentMid from "../components/Projects/ContentMid";
export default function Page() {
    return(
        <>
            <div className="mb-10">
                <ContentUp />
                <ContentMid />
            </div>
        </>
    );
}