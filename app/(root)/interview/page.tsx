import { getCurrentUser } from "@/lib/actions/auth.action";
import { getInterviewsByUserId, getFeedbackByInterviewId } from "@/lib/actions/general.action";
import InterviewCard from "@/components/InterviewCard";

const InterviewsPage = async () => {
    const user = await getCurrentUser();
    
    if (!user) {
        return <div>Please sign in to view your interviews.</div>;
    }

    console.log("=== DEBUG INFO ===");
    console.log("Current user:", user);
    console.log("User ID:", user.id);
    console.log("User ID type:", typeof user.id);
    console.log("User ID length:", user.id?.length);

    let interviews;
    try {
        console.log("Fetching interviews for user ID:", user.id);
        interviews = await getInterviewsByUserId(user.id);
        
        console.log("Raw interviews result:", interviews);
        console.log("Interviews is array:", Array.isArray(interviews));
        console.log("Interviews length:", interviews?.length);
        
        if (interviews && interviews.length > 0) {
            interviews.forEach((interview, index) => {
                console.log(`\n--- Interview ${index} ---`);
                console.log("Full interview object:", interview);
                console.log("Interview ID:", interview.id);
                console.log("Interview ID type:", typeof interview.id);
                console.log("Interview userId:", interview.userId);
                console.log("Interview role:", interview.role);
                console.log("All keys:", Object.keys(interview));
            });
        } else {
            console.log("No interviews found for user:", user.id);
        }
    } catch (error) {
        console.error("Error fetching interviews:", error);
        return <div>Error loading interviews: {error instanceof Error ? error.message : 'Unknown error'}</div>;
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-row items-center justify-between">
                <h1 className="text-3xl font-bold">My Interviews</h1>
            </div>
            
            {/* Temporary debug info - REMOVE AFTER TESTING */}
            <div className="bg-yellow-100 border border-yellow-400 p-4 rounded-lg text-sm">
                <p><strong>🔍 DEBUG INFO (Remove after testing):</strong></p>
                <p><strong>Your User ID:</strong> <span className="bg-gray-200 px-2 py-1 rounded font-mono text-xs">{user.id}</span></p>
                <p><strong>Interviews found:</strong> {interviews?.length || 0}</p>
                {interviews && interviews.length > 0 && (
                    <p><strong>First interview ID:</strong> {interviews[0]?.id || 'undefined'}</p>
                )}
            </div>

            {!interviews || interviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                    <h2 className="text-xl font-semibold mb-4">No interviews yet</h2>
                    <p className="text-gray-600 mb-6">
                        You haven't created any interviews yet. Start practicing now!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {interviews
                        .filter(interview => interview.id && interview.id !== 'undefined')
                        .map((interview) => {
                            console.log("=== MAPPING INTERVIEW ===");
                            console.log("Full interview object:", interview);
                            console.log("Interview.id:", interview.id);
                            console.log("Interview.id type:", typeof interview.id);
                            console.log("Interview keys:", Object.keys(interview));
                            
                            // Convert Firestore Timestamp to string
                            let createdAtString: string;
                            if (interview.createdAt) {
                                if (typeof interview.createdAt === 'string') {
                                    createdAtString = interview.createdAt;
                                } else if (interview.createdAt && typeof interview.createdAt === 'object' && 'toDate' in interview.createdAt) {
                                    // Firestore Timestamp object
                                    createdAtString = (interview.createdAt as any).toDate().toISOString();
                                } else {
                                    createdAtString = new Date().toISOString();
                                }
                            } else {
                                createdAtString = new Date().toISOString();
                            }
                            
                            console.log("About to render InterviewCard with interviewId:", interview.id);
                            
                            return (
                                <InterviewCard
                                    key={interview.id}
                                    interviewId={interview.id}
                                    userId={user.id}
                                    role={interview.role}
                                    type={interview.type}
                                    techstack={interview.techstack}
                                    createdAt={createdAtString}
                                    feedback={null}
                                />
                            );
                        })
                    }
                </div>
            )}
        </div>
    );
};

export default InterviewsPage;