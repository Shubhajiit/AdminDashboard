import { ArrowLeft, Camera, Image as ImageIcon, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AddMedicine = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#EEF1FA] px-6 py-6 space-y-6 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>


          S
          <h2 className="tracking-widest text-slate-600 font-medium text-sm">
            ADD MEDICINE
          </h2>
        </div>

        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
          className="w-8 h-8 rounded-full object-cover"
          alt="profile"
        />
      </div>

      <main className="max-w-6xl mx-auto">
        <form
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* LEFT SIDE */}
          <section className="lg:col-span-5 space-y-6">
            {/* Images */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="uppercase text-xs tracking-[0.2em] font-semibold text-slate-500 mb-5">
                Medicine Images
              </h3>

              <div className="relative border-2 border-dashed border-indigo-200 bg-indigo-50/40 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer group">
                <div className="bg-primary/10 p-4 rounded-2xl mb-4">
                  <Camera className="w-9 h-9 text-primary" />
                </div>
                <p className="text-base font-medium text-primary">
                  Upload Medicine Photo
                </p>
                <p className="text-sm text-slate-500">
                  Camera or Gallery – Max 5 images
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-4 gap-3 mt-6">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-slate-50 rounded-xl flex items-center justify-center border"
                  >
                    <ImageIcon className="w-5 h-5 text-slate-400" />
                  </div>
                ))}
                <div className="aspect-square bg-slate-50 rounded-xl flex items-center justify-center border opacity-60">
                  <Plus className="w-5 h-5 text-slate-400" />
                </div>
              </div>
            </div>

            <button
              className="hidden lg:block w-full bg-slate-200 hover:bg-primary hover:text-white text-slate-600 py-4 rounded-2xl font-medium transition-all"
              type="submit"
            >
              Save Medicine
            </button>
          </section>

          {/* RIGHT SIDE */}
          <section className="lg:col-span-7 space-y-6">
            {/* Basic Info */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="uppercase text-xs tracking-[0.2em] font-semibold text-slate-500 mb-7">
                Basic Information
              </h3>

              <div className="space-y-6">
                <input
                  placeholder="Medicine Name (Paracetamol 500mg)"
                  className="w-full bg-slate-50 border rounded-2xl px-5 py-4"
                />
                <input
                  placeholder="Brand Name (Cipla / Sun Pharma)"
                  className="w-full bg-slate-50 border rounded-2xl px-5 py-4"
                />
                <textarea
                  rows={5}
                  placeholder="Dosage, side effects, storage..."
                  className="w-full bg-slate-50 border rounded-2xl px-5 py-4 resize-none"
                />
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="uppercase text-xs tracking-[0.2em] font-semibold text-slate-500 mb-7">
                Pricing
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {["MRP", "Selling Price", "Agent Price", "GST (%)"].map(
                  (label) => (
                    <input
                      key={label}
                      type="number"
                      placeholder={label}
                      className="w-full bg-slate-50 border rounded-2xl px-5 py-4"
                    />
                  )
                )}
              </div>
            </div>

            {/* Dosage & Legal */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="uppercase text-xs tracking-[0.2em] font-semibold text-slate-500 mb-7">
                Dosage & Legal
              </h3>

              <div className="space-y-6">
                <select className="w-full bg-slate-50 border rounded-2xl px-5 py-4">
                  <option>Select dosage form</option>
                  <option>Tablet</option>
                  <option>Capsule</option>
                  <option>Syrup</option>
                  <option>Injection</option>
                  <option>Ointment</option>
                </select>

                <select className="w-full bg-slate-50 border rounded-2xl px-5 py-4">
                  <option>RX</option>
                  <option>OTC</option>
                </select>
              </div>
            </div>

            {/* Search & Discovery */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="uppercase text-xs tracking-[0.2em] font-semibold text-slate-500 mb-7">
                Search & Discovery
              </h3>

              <div className="space-y-6">
                <input
                  placeholder="Tags (fever, pain)"
                  className="w-full bg-slate-50 border rounded-2xl px-5 py-4"
                />
                <input
                  placeholder="Therapeutic Use"
                  className="w-full bg-slate-50 border rounded-2xl px-5 py-4"
                />
              </div>
            </div>

            <button
              className="lg:hidden w-full bg-slate-200 hover:bg-primary hover:text-white text-slate-600 py-4 rounded-2xl font-medium transition-all"
              type="submit"
            >
              Save Medicine
            </button>
          </section>
        </form>
      </main>
    </div>
  );
};

export default AddMedicine;
