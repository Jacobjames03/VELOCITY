import { Plus, X, Image as ImageIcon } from 'lucide-react';

const Step3Photos = ({ data, update, submit, back, isSubmitting, error }) => {
    const handleAddImage = () => {
        update({ images: [...data.images, ''] });
    };

    const handleImageChange = (index, value) => {
        const newImages = [...data.images];
        newImages[index] = value;
        update({ images: newImages });
    };

    const handleRemoveImage = (index) => {
        const newImages = data.images.filter((_, i) => i !== index);
        update({ images: newImages });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submit();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Photos & Description</h2>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm mb-6 text-center">
                    {error}
                </div>
            )}

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                <textarea
                    rows="4"
                    placeholder="Tell us about the condition, features, and history..."
                    value={data.description}
                    onChange={e => update({ description: e.target.value })}
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    required
                ></textarea>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-4">Image URLs</label>

                <div className="space-y-3">
                    {data.images.map((url, index) => (
                        <div key={index} className="flex gap-2">
                            <div className="relative flex-1">
                                <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="https://example.com/car-image.jpg"
                                    value={url}
                                    onChange={e => handleImageChange(index, e.target.value)}
                                    className="w-full bg-black/30 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            {data.images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(index)}
                                    className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl border border-red-500/20 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={handleAddImage}
                    className="mt-4 flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors text-sm"
                >
                    <Plus className="w-4 h-4" /> Add another image URL
                </button>
            </div>

            <div className="flex justify-between pt-6">
                <button
                    type="button"
                    onClick={back}
                    disabled={isSubmitting}
                    className="text-gray-400 hover:text-white px-6 py-3 font-medium transition-colors disabled:opacity-50"
                >
                    Back
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 disabled:opacity-70 flex items-center gap-2"
                >
                    {isSubmitting ? 'Posting...' : 'Post Listing'}
                </button>
            </div>
        </form>
    );
};

export default Step3Photos;
