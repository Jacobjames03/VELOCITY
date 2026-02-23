import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = ({ className = '' }) => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className={`flex items-center gap-2 text-gray-400 hover:text-white transition-colors hover:bg-white/5 px-4 py-2 rounded-lg ${className}`}
        >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
        </button>
    );
};

export default BackButton;
