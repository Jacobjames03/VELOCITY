import { Fuel, Settings, Gauge } from 'lucide-react';

const Step2Specs = ({ data, update, next, back }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.price || !data.mileage) return;
        next();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Technical Specifications</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Mileage (km)</label>
                    <div className="relative">
                        <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="number"
                            placeholder="e.g. 15000"
                            value={data.mileage}
                            onChange={e => update({ mileage: e.target.value })}
                            className="w-full bg-black/30 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Engine Size</label>
                    <input
                        type="text"
                        placeholder="e.g. 3.0L Twin Turbo"
                        value={data.engineSize}
                        onChange={e => update({ engineSize: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Fuel Type</label>
                    <select
                        value={data.fuelType}
                        onChange={e => update({ fuelType: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                    >
                        {['Petrol', 'Diesel', 'Electric', 'Hybrid'].map(type => (
                            <option key={type} value={type} className="bg-[#111]">{type}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Transmission</label>
                    <select
                        value={data.transmission}
                        onChange={e => update({ transmission: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                    >
                        {['Automatic', 'Manual', 'CVT'].map(type => (
                            <option key={type} value={type} className="bg-[#111]">{type}</option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Price ($)</label>
                    <input
                        type="number"
                        placeholder="e.g. 45000"
                        value={data.price}
                        onChange={e => update({ price: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors text-lg font-bold"
                        required
                    />
                </div>
            </div>

            <div className="flex justify-between pt-6">
                <button
                    type="button"
                    onClick={back}
                    className="text-gray-400 hover:text-white px-6 py-3 font-medium transition-colors"
                >
                    Back
                </button>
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

export default Step2Specs;
