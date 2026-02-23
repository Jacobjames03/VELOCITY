import { Car, Calendar } from 'lucide-react';

const Step1BasicInfo = ({ data, update, next }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (!data.brand || !data.model || !data.year || !data.contactNumber) return;
        next();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Basic Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Brand</label>
                    <input
                        type="text"
                        placeholder="e.g. BMW, Toyota"
                        value={data.brand}
                        onChange={e => update({ brand: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Model</label>
                    <input
                        type="text"
                        placeholder="e.g. M4, Camry"
                        value={data.model}
                        onChange={e => update({ model: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Year</label>
                    <input
                        type="number"
                        placeholder="2024"
                        value={data.year}
                        onChange={e => update({ year: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">WhatsApp Number</label>
                    <input
                        type="text"
                        placeholder="e.g. 9876543210"
                        value={data.contactNumber || ''}
                        onChange={e => update({ contactNumber: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        required
                        maxLength={10}
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit mobile number"
                    />
                    <p className="text-xs text-gray-500 mt-1">+91 will be added automatically</p>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Body Type</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['Sedan', 'SUV', 'Coupe', 'Hatchback', 'Convertible', 'Wagon', 'Pickup', 'Van'].map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => update({ bodyType: type })}
                                className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${data.bodyType === type
                                    ? 'bg-blue-600 border-blue-600 text-white'
                                    : 'bg-black/30 border-white/10 text-gray-400 hover:bg-white/5'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-6">
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20"
                >
                    Next Step
                </button>
            </div>
        </form>
    );
};

export default Step1BasicInfo;
