
import InterviewCardClient from "@/components/InterviewCardClient";

import { getFeedbackByInterviewId, getLatestInterviews } from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";

// Server component for data fetching
const InterviewCard = async ({
                                 interviewId,
                                 userId,
                                 role,
                                 type,
                                 techstack,
                                 createdAt,
                             }: InterviewCardProps) => {
    const feedback =
        userId && interviewId
            ? await getFeedbackByInterviewId({
                interviewId,
                userId,
            })
            : null;

    // Convert Firestore Timestamp to string for client component
    const createdAtString = createdAt && typeof createdAt === 'object' && '_seconds' in createdAt
        ? new Date((createdAt as any)._seconds * 1000).toISOString()
        : createdAt;

    return (
        <InterviewCardClient
            interviewId={interviewId}
            userId={userId}
            role={role}
            type={type}
            techstack={techstack}
            createdAt={createdAtString}
            feedback={feedback}
        />
    );
};

const HomePage = async () => {
    const user = await getCurrentUser();
    
    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <h2 className="text-xl font-semibold mb-4">Welcome to PrepWise</h2>
                <p className="text-gray-600 mb-6">Please sign in to start practicing interviews.</p>
            </div>
        );
    }

    // Get latest interviews for the user
    const interviews = await getLatestInterviews({ userId: user.id, limit: 6 });

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-row items-center justify-between">
                <h1 className="text-3xl font-bold">Latest Interviews</h1>
            </div>

            {!interviews || interviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                    <h2 className="text-xl font-semibold mb-4">No interviews available</h2>
                    <p className="text-gray-600 mb-6">
                        No interviews found. Create your first interview to get started!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {interviews.map((interview) => {
                        console.log("Home page rendering interview with ID:", interview.id);
                        return (
                            <InterviewCard
                                key={interview.id}
                                interviewId={interview.id}
                                userId={user.id}
                                role={interview.role}
                                type={interview.type}
                                techstack={interview.techstack}
                                createdAt={interview.createdAt}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default HomePage;