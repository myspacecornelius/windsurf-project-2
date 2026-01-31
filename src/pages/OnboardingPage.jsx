import { useNavigate } from 'react-router-dom';
import OnboardingSurvey from '../components/OnboardingSurvey';

export default function OnboardingPage() {
    const navigate = useNavigate();

    const handleComplete = (answers) => {
        if (answers) {
            // Answers saved in localStorage by the component
            navigate('/learning-plan');
        } else {
            // Skipped
            navigate('/');
        }
    };

    return <OnboardingSurvey onComplete={handleComplete} />;
}
